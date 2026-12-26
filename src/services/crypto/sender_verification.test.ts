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
  owner_pin_read: "ok" as "ok" | "throws",
  vault: null as { identity_key: string; previous_keys: string[] } | null,
  own_email: "",
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => h.vault,
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
    if (key.startsWith("ratchet_owner_key_pin_")) {
      if (h.owner_pin_read === "throws") throw new Error("read failed");
    }

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null;
  }),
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
  owner_key_fingerprint,
  replace_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { get_recipient_public_key } from "@/services/api/keys";
import {
  clear_sender_verification_cache,
  resolve_sender_verification_keys,
  settle_sender_verification,
  verify_with_sender_key_history,
} from "@/services/crypto/sender_verification";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  OWNER_KEY_PIN_PREFIX,
  forget_stored_names,
  reset_storage_name_state,
  scoped_storage_name,
} from "@/services/crypto/storage_key_names";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";

interface TestKey {
  private_key: string;
  public_key: string;
}

let first_key: TestKey;
let second_key: TestKey;
let unknown_key: TestKey;
let own_old: TestKey;
let own_new: TestKey;
let sender_counter = 0;

async function make_key(): Promise<TestKey> {
  const { privateKey, publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "sender@astermail.org" }],
    format: "armored",
  });

  return { private_key: privateKey, public_key: publicKey };
}

function next_sender(current: TestKey, previous: TestKey[]): string {
  sender_counter++;
  const email = `history${sender_counter}@astermail.org`;

  h.published.set(email, {
    current: current.public_key,
    previous: previous.map((key) => key.public_key),
  });

  return email;
}

function signed_by(signer: TestKey) {
  const offered: string[][] = [];
  const verify = async (keys: string[]) => {
    offered.push(keys);

    return keys.includes(signer.public_key) ? "verified" : "invalid";
  };

  return { offered, verify };
}

async function judge(
  email: string,
  signer: TestKey,
  own_signature = false,
): Promise<{ history: string; settled: string; offered: string[][] }> {
  const sender_keys = await resolve_sender_verification_keys(email);
  const { offered, verify } = signed_by(signer);
  const is_own_signature = async () => own_signature;
  const history = await verify_with_sender_key_history(
    email,
    sender_keys,
    verify,
    is_own_signature,
  );
  const settled = await settle_sender_verification(
    email,
    sender_keys,
    history,
    is_own_signature,
  );

  return { history, settled, offered };
}

beforeAll(async () => {
  first_key = await make_key();
  second_key = await make_key();
  unknown_key = await make_key();
  own_old = await make_key();
  own_new = await make_key();
}, 30000);

beforeEach(() => {
  h.own_email = "";
  h.store.clear();
  h.published.clear();
  h.owner_pin_read = "ok";
  h.vault = {
    identity_key: own_new.private_key,
    previous_keys: [own_old.private_key],
  };
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("remembered sender keys", () => {
  it("asks again once the remembered keys were cleared", async () => {
    const email = next_sender(first_key, []);

    expect(await resolve_sender_verification_keys(email)).toEqual([
      first_key.public_key,
    ]);
    h.published.set(email, { current: second_key.public_key, previous: [] });
    expect(await resolve_sender_verification_keys(email)).toEqual([
      first_key.public_key,
    ]);

    clear_sender_verification_cache();

    expect(await resolve_sender_verification_keys(email)).toEqual([
      second_key.public_key,
    ]);
  });

  it("does not remember an answer that arrives after a clear", async () => {
    const email = next_sender(second_key, []);
    let answer = () => {};

    vi.mocked(get_recipient_public_key).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          answer = () =>
            resolve({ data: { public_key: first_key.public_key } } as never);
        }),
    );

    const pending = resolve_sender_verification_keys(email);

    clear_sender_verification_cache();
    answer();
    await pending;

    expect(await resolve_sender_verification_keys(email)).toEqual([
      second_key.public_key,
    ]);
  });
});

describe("earlier sender keys", () => {
  it("verifies mail signed with the sender's current key", async () => {
    const email = next_sender(second_key, [first_key]);

    expect(await judge(email, second_key)).toMatchObject({
      history: "verified",
      settled: "unknown",
      offered: [[second_key.public_key]],
    });
  });

  it("does not mark a key first learned from mail as verified until it is accepted", async () => {
    const email = next_sender(second_key, []);

    expect(await judge(email, second_key)).toMatchObject({ settled: "unknown" });
    expect(await judge(email, second_key)).toMatchObject({ settled: "unknown" });

    await replace_owner_key_pin(email, second_key.public_key);

    expect(await judge(email, second_key)).toMatchObject({
      settled: "verified",
    });
  });

  it("verifies mail signed with a key saved before writing to the sender", async () => {
    const email = next_sender(second_key, []);

    await check_owner_key_pin(email, second_key.public_key);

    expect(await judge(email, second_key)).toMatchObject({
      settled: "verified",
    });
  });

  it("does not verify mail signed with a key the sender no longer uses", async () => {
    const email = next_sender(second_key, [first_key]);

    await check_owner_key_pin(email, second_key.public_key);

    expect(await judge(email, first_key)).toEqual({
      history: "no_keys",
      settled: "no_keys",
      offered: [[second_key.public_key], [first_key.public_key]],
    });
  });

  it("reports a mismatch when no listed key made the signature", async () => {
    const email = next_sender(second_key, [first_key]);

    expect(await judge(email, unknown_key)).toMatchObject({
      history: "invalid",
      settled: "invalid",
    });
  });

  it("does not verify mail signed with the first seen key after another key is accepted", async () => {
    const email = next_sender(second_key, [first_key]);

    await check_owner_key_pin(email, first_key.public_key);
    await replace_owner_key_pin(email, second_key.public_key);

    expect(await judge(email, first_key)).toMatchObject({
      history: "no_keys",
      settled: "no_keys",
    });
    expect(await judge(email, second_key)).toMatchObject({
      settled: "verified",
    });
  });
});

describe("own signatures", () => {
  it("keeps the user's own sent mail verified after the user's key is replaced", async () => {
    const email = next_sender(own_new, [own_old]);

    await check_owner_key_pin(email, own_old.public_key);

    expect(await judge(email, own_old, true)).toMatchObject({
      history: "verified",
      settled: "verified",
    });
    expect(await judge(email, own_new, true)).toMatchObject({
      history: "verified",
      settled: "verified",
    });
    expect(await lookup_owner_key_pin(email)).toMatchObject({
      fingerprint: await owner_key_fingerprint(own_old.public_key),
    });
  });

  it("keeps the user's own sent mail verified when nothing is saved for the address", async () => {
    const email = next_sender(own_new, [own_old]);

    h.own_email = email;

    expect(await judge(email, own_old, true)).toMatchObject({
      history: "verified",
      settled: "verified",
    });
  });

  it("does not verify own keys under an address that is not an own address", async () => {
    const email = next_sender(own_new, [own_old]);

    expect((await judge(email, own_old, true)).settled).not.toBe("verified");
  });

  it("saves nothing for an own address that publishes a key the vault lacks", async () => {
    const email = next_sender(first_key, []);

    h.own_email = email;

    expect(await judge(email, first_key, true)).toMatchObject({
      settled: "no_keys",
    });
    expect(await lookup_owner_key_pin(email)).toBeNull();
  });

  it("does not verify the user's own message shown as from a contact", async () => {
    const email = next_sender(own_new, [own_old]);

    await check_owner_key_pin(email, first_key.public_key);

    expect(await judge(email, own_new, true)).toMatchObject({
      history: "verified",
      settled: "no_keys",
    });
    expect(await judge(email, own_old, true)).toMatchObject({
      history: "no_keys",
      settled: "no_keys",
    });
  });

  it("does not verify the user's own signature under a contact's current key", async () => {
    const email = next_sender(second_key, []);

    await check_owner_key_pin(email, second_key.public_key);

    expect(await judge(email, own_new, true)).toMatchObject({
      history: "invalid",
      settled: "invalid",
    });
  });

  it("does not verify another signer's key listed as an earlier key of the user's address", async () => {
    const email = next_sender(own_new, [unknown_key]);

    expect(await judge(email, unknown_key, false)).toEqual({
      history: "no_keys",
      settled: "no_keys",
      offered: [[own_new.public_key], [unknown_key.public_key]],
    });

    await check_owner_key_pin(email, own_new.public_key);

    expect(await judge(email, unknown_key, false)).toMatchObject({
      history: "no_keys",
      settled: "no_keys",
    });
  });

  it("does not verify the user's earlier key listed for an address that serves another key", async () => {
    const email = next_sender(second_key, [own_old]);

    expect(await judge(email, own_old, true)).toMatchObject({
      history: "no_keys",
      settled: "no_keys",
    });
    expect(await lookup_owner_key_pin(email)).toBeNull();
  });

  it("does not apply the own signature rule when saved keys for the address disagree", async () => {
    const email = "ab@astermail.org";

    h.published.set(email, {
      current: own_new.public_key,
      previous: [own_old.public_key],
    });
    await check_owner_key_pin(email, own_new.public_key);
    h.store.set(
      await scoped_storage_name(
        OWNER_KEY_PIN_PREFIX,
        "acct-1",
        "a.b@astermail.org",
      ),
      {
        fingerprint: await owner_key_fingerprint(first_key.public_key),
        pinned_at: 1,
      },
    );
    forget_stored_names();

    expect(await lookup_owner_key_pin(email)).toEqual({
      fingerprint: await owner_key_fingerprint(own_new.public_key),
      conflict: true,
    });
    expect(await judge(email, own_old, true)).toMatchObject({
      history: "no_keys",
      settled: "no_keys",
    });
    expect(await judge(email, own_new, true)).toMatchObject({
      history: "verified",
      settled: "no_keys",
    });
  });

  it("does not apply the own signature rule when the saved key cannot be read", async () => {
    const email = next_sender(own_new, [own_old]);

    await check_owner_key_pin(email, own_old.public_key);
    h.owner_pin_read = "throws";

    expect(await judge(email, own_new, true)).toMatchObject({
      history: "verified",
      settled: "no_keys",
    });
    expect(await judge(email, own_old, true)).toMatchObject({
      history: "no_keys",
      settled: "no_keys",
    });
  });

  it("does not apply the own signature rule without a vault", async () => {
    const email = next_sender(own_new, [own_old]);

    await check_owner_key_pin(email, own_old.public_key);
    h.vault = null;

    expect(await judge(email, own_new, true)).toMatchObject({
      settled: "no_keys",
    });
  });
});
