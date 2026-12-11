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

const h = vi.hoisted(() => ({
  vault: null as unknown,
  newer_vault: null as unknown,
  adoption_accepted: true,
  vault_requests: 0,
  pin_checks_before_adoption: [] as number[],
  sender_keys: new Map<string, string>(),
  previous_sender_keys: new Map<string, string[]>(),
  pin_checks: [] as string[],
  pinned: null as { fingerprint: string; conflict: boolean } | null,
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  check_owner_key_pin: async (pin_id: string) => {
    h.pin_checks.push(pin_id);

    return "changed";
  },
  lookup_owner_key_pin: async () => h.pinned,
}));

vi.mock("@/services/crypto/vault_refresh", () => ({
  count_served_vaults: () => h.vault_requests,
  fetch_refreshed_vault: async () => {
    h.vault_requests++;

    return h.newer_vault
      ? {
          vault: h.newer_vault,
          encrypted_vault: "sealed",
          vault_nonce: "nonce",
          user_id: "user-1",
        }
      : null;
  },
  adopt_refreshed_vault: async (refreshed: { vault: unknown }) => {
    h.pin_checks_before_adoption.push(h.pin_checks.length);

    if (!h.adoption_accepted) return false;

    h.vault = refreshed.vault;

    return true;
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "own key refresh passphrase",
  get_passphrase_bytes: () => new Uint8Array(32).fill(1),
  has_vault_in_memory: () => h.vault !== null,
  wait_for_keys_ready: vi.fn(async () => {}),
  store_vault_in_memory: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ code: "NOT_FOUND" })),
    put: vi.fn(async () => ({ data: {} })),
    post: vi.fn(async () => ({ data: {} })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => ({
    data: {
      public_key: h.sender_keys.get(email) ?? "",
      previous_public_keys: h.previous_sender_keys.get(email) ?? [],
    },
  })),
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
}));

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { array_to_base64 } from "@/services/crypto/envelope";
import { reset_own_key_refresh_state } from "@/services/crypto/own_key_refresh";

const PASSPHRASE = "own key refresh passphrase";

interface TestKey {
  private_key: string;
  public_key: string;
}

let earlier_key: TestKey;
let newer_key: TestKey;
let unrelated_key: TestKey;
let sender_counter = 0;

async function generate(): Promise<TestKey> {
  const { privateKey, publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    passphrase: PASSPHRASE,
    format: "armored",
  });

  return { private_key: privateKey, public_key: publicKey };
}

async function unlock(key: TestKey): Promise<openpgp.PrivateKey> {
  return openpgp.decryptKey({
    privateKey: await openpgp.readPrivateKey({ armoredKey: key.private_key }),
    passphrase: PASSPHRASE,
  });
}

async function fingerprint_of(key: TestKey): Promise<string> {
  return (await openpgp.readKey({ armoredKey: key.public_key }))
    .getFingerprint()
    .toLowerCase();
}

function next_own_address(served: TestKey, previous: TestKey[]): string {
  sender_counter++;
  const email = `own${sender_counter}@astermail.org`;

  h.sender_keys.set(email, served.public_key);
  h.previous_sender_keys.set(
    email,
    previous.map((key) => key.public_key),
  );

  return email;
}

async function sealed_copy(email: string, key: TestKey): Promise<string> {
  const text = JSON.stringify({
    version: 1,
    subject: "Signed copy",
    body_text: "Body text",
    body_html: "<p>Body text</p>",
    from: { name: "", email },
    to: [{ name: "", email: "friend@example.com" }],
    cc: [],
    bcc: [],
    sent_at: "2026-09-19T10:00:00.000Z",
  });

  return (await openpgp.encrypt({
    message: await openpgp.createMessage({ text }),
    encryptionKeys: await openpgp.readKey({ armoredKey: key.public_key }),
    signingKeys: await unlock(key),
    format: "armored",
  })) as string;
}

async function open(armored: string) {
  return decrypt_mail_envelope<{
    subject?: string;
    sender_verification?: string;
  }>(array_to_base64(new TextEncoder().encode(armored)), "");
}

function vault_holding(current: TestKey, previous: TestKey[]) {
  return {
    identity_key: current.private_key,
    previous_keys: previous.map((key) => key.private_key),
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
  };
}

beforeAll(async () => {
  earlier_key = await generate();
  newer_key = await generate();
  unrelated_key = await generate();
}, 30000);

beforeEach(async () => {
  reset_own_key_refresh_state();
  h.vault = vault_holding(earlier_key, []);
  h.newer_vault = vault_holding(newer_key, [earlier_key]);
  h.adoption_accepted = true;
  h.vault_requests = 0;
  h.pin_checks = [];
  h.pin_checks_before_adoption = [];
  h.pinned = {
    fingerprint: await fingerprint_of(earlier_key),
    conflict: false,
  };
});

describe("own mail after the key changed on another device", () => {
  it("verifies the first own message sealed to the newer key", async () => {
    const email = next_own_address(newer_key, [earlier_key]);
    const opened = await open(await sealed_copy(email, newer_key));

    expect(opened?.subject).toBe("Signed copy");
    expect(opened?.sender_verification).toBe("verified");
    expect(h.pin_checks_before_adoption).toEqual([0]);
  });

  it("leaves the first own message unchecked when the newer vault is refused", async () => {
    const email = next_own_address(newer_key, [earlier_key]);

    h.adoption_accepted = false;

    const opened = await open(await sealed_copy(email, newer_key));

    expect(opened?.subject).toBe("Signed copy");
    expect(opened?.sender_verification).toBe("no_keys");
  });

  it("verifies older own mail once the newer vault is adopted", async () => {
    const email = next_own_address(newer_key, [earlier_key]);
    const opened = await open(await sealed_copy(email, earlier_key));

    expect(opened?.subject).toBe("Signed copy");
    expect(opened?.sender_verification).toBe("verified");
    expect(h.vault_requests).toBe(1);
  });

  it("leaves older own mail unchecked when the newer vault is refused", async () => {
    const email = next_own_address(newer_key, [earlier_key]);

    h.adoption_accepted = false;

    const opened = await open(await sealed_copy(email, earlier_key));

    expect(opened?.subject).toBe("Signed copy");
    expect(opened?.sender_verification).toBe("no_keys");
  });

  it("leaves older own mail unchecked when no newer vault is offered", async () => {
    const email = next_own_address(newer_key, [earlier_key]);

    h.newer_vault = null;

    const opened = await open(await sealed_copy(email, earlier_key));

    expect(opened?.sender_verification).toBe("no_keys");
  });

  it("leaves older own mail unchecked when the adopted vault holds another key", async () => {
    const email = next_own_address(unrelated_key, [earlier_key]);
    const opened = await open(await sealed_copy(email, earlier_key));

    expect(opened?.sender_verification).toBe("no_keys");
    expect(h.vault).toBe(h.newer_vault);
  });

  it("asks for a newer vault once for a served key that is not an own key", async () => {
    const email = next_own_address(unrelated_key, [earlier_key]);
    const other_address = next_own_address(unrelated_key, [earlier_key]);
    const copy = await sealed_copy(email, earlier_key);

    h.newer_vault = null;

    const together = await Promise.all([open(copy), open(copy), open(copy)]);
    const later = await open(await sealed_copy(other_address, earlier_key));

    expect(
      [...together, later].map((opened) => opened?.sender_verification),
    ).toEqual(["no_keys", "no_keys", "no_keys", "no_keys"]);
    expect(h.vault_requests).toBe(1);
  });

  it("does not ask for a newer vault for an address saved with another key", async () => {
    const email = next_own_address(newer_key, [earlier_key]);

    h.pinned = {
      fingerprint: await fingerprint_of(unrelated_key),
      conflict: false,
    };

    const opened = await open(await sealed_copy(email, earlier_key));

    expect(opened?.sender_verification).toBe("no_keys");
    expect(h.vault_requests).toBe(0);
  });
});
