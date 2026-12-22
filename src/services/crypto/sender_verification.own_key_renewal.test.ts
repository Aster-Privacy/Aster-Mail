//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  published: new Map<string, { current: string; previous: string[] }>(),
  vault: null as unknown,
  server_vault: null as unknown,
  sealed: "sealed-1",
  requests: 0,
  stored: 0,
  own_email: "",
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "pass",
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.stored++;
    h.vault = vault;
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({
    user: { id: "acct-1", email: h.own_email },
  }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => {
      h.requests++;

      return { data: { encrypted_vault: h.sealed, vault_nonce: "nonce" } };
    }),
  },
}));

vi.mock("@/services/crypto/key_manager", () => ({
  decrypt_vault: vi.fn(async () => h.server_vault),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) => email.endsWith("@astermail.org"),
  extract_username_from_email: (email: string) => email.split("@")[0],
  discover_external_key: vi.fn(async () => ({ data: null })),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => {
    const entry = h.published.get(email);

    return {
      data: {
        public_key: entry?.current ?? "",
        previous_public_keys: entry?.previous ?? [],
      },
    };
  }),
}));

vi.mock("@/services/opportunistic_key_trust", () => ({
  is_recipient_controlled_key: () => false,
}));

import {
  check_owner_key_pin,
  lookup_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import {
  resolve_sender_verification_keys,
  settle_sender_verification,
  verify_with_sender_key_history,
} from "@/services/crypto/sender_verification";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { reset_own_key_refresh_state } from "@/services/crypto/own_key_refresh";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";

interface TestKey {
  private_key: string;
  public_key: string;
}

let first_own: TestKey;
let renewed_own: TestKey;
let stranger: TestKey;
let counter = 0;

async function make_key(date: Date): Promise<TestKey> {
  const { privateKey, publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    format: "armored",
    date,
  });

  return { private_key: privateKey, public_key: publicKey };
}

function vault_holding(identity: TestKey, previous: TestKey[]) {
  return {
    identity_key: identity.private_key,
    previous_keys: previous.map((key) => key.private_key),
    vault_generation: 5,
    ratchet_identity_public: "ratchet-public",
  };
}

function own_address(current: TestKey, previous: TestKey[]): string {
  const email = `renewal${counter}@astermail.org`;

  h.published.set(email, {
    current: current.public_key,
    previous: previous.map((key) => key.public_key),
  });

  return email;
}

async function judge(email: string, signer: TestKey): Promise<string> {
  const sender_keys = await resolve_sender_verification_keys(email);
  const verify = async (keys: string[]) =>
    keys.includes(signer.public_key) ? "verified" : "invalid";
  const is_own_signature = async () => true;
  const history = await verify_with_sender_key_history(
    email,
    sender_keys,
    verify,
    is_own_signature,
  );

  return settle_sender_verification(
    email,
    sender_keys,
    history,
    is_own_signature,
  );
}

beforeAll(async () => {
  first_own = await make_key(new Date("2024-01-01T00:00:00.000Z"));
  renewed_own = await make_key(new Date("2025-01-01T00:00:00.000Z"));
  stranger = await make_key(new Date("2025-06-01T00:00:00.000Z"));
}, 30000);

beforeEach(() => {
  counter++;
  h.store.clear();
  h.published.clear();
  h.sealed = `sealed-${counter}`;
  h.requests = 0;
  h.stored = 0;
  h.own_email = "";
  h.vault = vault_holding(first_own, []);
  h.server_vault = h.vault;
  localStorage.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
  reset_vault_refresh_state();
  reset_own_key_refresh_state();
});

describe("own mail after a key renewal", () => {
  it("stays verified when this session holds the renewed key beside the first", async () => {
    const email = own_address(renewed_own, [first_own]);

    h.vault = vault_holding(first_own, [renewed_own]);
    h.server_vault = h.vault;
    await check_owner_key_pin(email, first_own.public_key);

    expect(await judge(email, renewed_own)).toBe("verified");
    expect(await judge(email, first_own)).toBe("verified");
    expect(h.stored).toBe(0);
  });

  it("stays verified when the saved copy holds the renewed key beside the first", async () => {
    const email = own_address(renewed_own, [first_own]);

    h.server_vault = vault_holding(first_own, [renewed_own]);
    await check_owner_key_pin(email, first_own.public_key);

    expect(await judge(email, renewed_own)).toBe("verified");
    expect(h.requests).toBe(1);
    expect(h.stored).toBe(1);
  });

  it("stays verified when the saved copy has the renewed key in first place", async () => {
    const email = own_address(renewed_own, [first_own]);

    h.server_vault = vault_holding(renewed_own, [first_own]);
    await check_owner_key_pin(email, first_own.public_key);

    expect(await judge(email, renewed_own)).toBe("verified");
    expect(h.requests).toBe(1);
    expect(h.stored).toBe(1);
  });

  it("is not verified under a key the saved copy does not hold", async () => {
    const email = own_address(stranger, [first_own]);

    h.server_vault = vault_holding(first_own, [renewed_own]);
    await check_owner_key_pin(email, first_own.public_key);

    expect(await judge(email, stranger)).not.toBe("verified");
  });

  it("is not verified when the saved copy holds other keys only", async () => {
    const email = own_address(stranger, [first_own]);

    h.server_vault = vault_holding(stranger, []);
    await check_owner_key_pin(email, first_own.public_key);

    expect(await judge(email, stranger)).not.toBe("verified");
    expect(h.stored).toBe(0);
  });
});

describe("own mail in a browser that has no saved key for the address", () => {
  it.each(["first", "renewed"])(
    "is verified after a renewal elsewhere when signed by the %s key",
    async (signer) => {
      const email = own_address(renewed_own, [first_own]);

      h.own_email = email;
      h.server_vault = vault_holding(first_own, [renewed_own]);

      expect(
        await judge(email, signer === "first" ? first_own : renewed_own),
      ).toBe("verified");
      expect(h.requests).toBe(1);
      expect(h.stored).toBe(1);
    },
  );

  it("is not verified under a key that no copy of the vault holds", async () => {
    const email = own_address(stranger, [first_own]);

    h.own_email = email;
    h.server_vault = vault_holding(first_own, [renewed_own]);

    expect(await judge(email, stranger)).not.toBe("verified");
    expect(await judge(email, first_own)).not.toBe("verified");
    expect(await lookup_owner_key_pin(email)).toBeNull();
  });

  it("requests no keys for an address that is not an own address", async () => {
    const email = own_address(renewed_own, [first_own]);

    h.server_vault = vault_holding(first_own, [renewed_own]);

    expect(await judge(email, first_own)).not.toBe("verified");
    expect(h.requests).toBe(0);
  });
});

describe("own mail while an earlier own key is published", () => {
  it.each([
    ["with", true],
    ["without", false],
  ])("is verified %s a saved key for the address", async (_label, pinned) => {
    const email = own_address(first_own, []);

    h.own_email = email;
    h.vault = vault_holding(first_own, [renewed_own]);
    h.server_vault = h.vault;
    if (pinned) await check_owner_key_pin(email, first_own.public_key);

    expect(await judge(email, first_own)).toBe("verified");
    expect(h.requests).toBe(0);
  });

  it("is not verified under a contact's address", async () => {
    const email = own_address(first_own, []);

    h.vault = vault_holding(first_own, [renewed_own]);
    h.server_vault = h.vault;
    await check_owner_key_pin(email, stranger.public_key);

    expect(await judge(email, first_own)).not.toBe("verified");
  });
});
