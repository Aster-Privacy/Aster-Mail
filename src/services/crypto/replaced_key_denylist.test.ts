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
import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  unreadable: new Set<string>(),
  served: null as {
    kem: string | null;
    owner: string | null;
    signed_at?: number | null;
    scoped?: boolean;
  } | null,
}));

const FRESH = Date.now() + 30 * 60 * 1000;

function served_binding() {
  return h.served?.kem
    ? {
        kem_identity_key: h.served.kem,
        signed_prekey: "prekey",
        signed_prekey_signature: `signed:${h.served.owner}:${h.served.signed_at === undefined ? FRESH : h.served.signed_at}`,
        pq_kem_public_key: null,
      }
    : null;
}

vi.mock("@/services/crypto/address_identity_directory", () => ({
  is_directory_trust_rejected: () => false,
  resolve_recipient_identity: async () => null,
  resolve_recipient_bundle: async () => {
    const entry = served_binding();

    if (!entry) return null;

    return h.served?.scoped
      ? {
          entry: { ...entry, signed_prekey_signature: "entry" },
          scoped: true,
          signed_at: h.served.signed_at,
        }
      : { entry, scoped: false };
  },
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  verify_ratchet_prekey_bundle_detailed: async (
    signature: string,
    _kem: string,
    _prekey: string,
    owner: string | null,
  ) => {
    const [, signer, at] = signature.split(":");

    return signer === owner
      ? { verdict: "verified", signed_at: at === "null" ? null : Number(at) }
      : { verdict: "invalid" };
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  is_crypto_module_load_error: () => false,
  load_openpgp: async () => ({
    readKey: async ({ armoredKey }: { armoredKey: string }) => ({
      getFingerprint: () => armoredKey,
    }),
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) && !h.unreadable.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.unreadable.delete(key);
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.unreadable.delete(key);
    h.store.delete(key);
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: async () =>
    h.served?.owner
      ? { data: { public_key: h.served.owner } }
      : { error: "x", code: "NOT_FOUND" },
  is_internal_email: (email: string) =>
    (email.split("@")[1] ?? "") === "astermail.org",
}));

vi.mock("@/services/recipient_classification", () => ({
  get_cached_recipient_classification: () => null,
  classify_recipients: async (emails: string[]) =>
    new Map(emails.map((email) => [email, "external"])),
}));

import {
  base64_to_array,
  compute_hash,
} from "@/services/crypto/key_manager_core";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_identity_pin_record,
  replace_owner_key_pin,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  RecipientKeysChangedError,
  describe_recipient_identity_change,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const KEY_C = btoa("identity-key-cccccccccccccccccccccccc");
const KEY_D = btoa("identity-key-dddddddddddddddddddddddd");
const DAY = 24 * 60 * 60 * 1000;
const OWNER = "00aa".repeat(10);
const OWNER_NEW = "00bb".repeat(10);
const PLAIN = "ab@astermail.org";

const fingerprint_of = (key: string) => compute_hash(base64_to_array(key));

type LooseCall = (...args: unknown[]) => Promise<unknown>;

async function record() {
  const found = await lookup_identity_pin_record(PLAIN);

  return found && found !== "unreadable" ? found : null;
}

async function trust_served_keys_on_every_flag(): Promise<unknown[]> {
  const outcomes: unknown[] = [];

  for (const extra of [[], [true]]) {
    const shown = (await describe_recipient_identity_change(PLAIN)).keys;

    outcomes.push(
      await (trust_recipient_identity as unknown as LooseCall)(
        PLAIN,
        shown,
        ...extra,
      ).catch((error: Error) => error.name),
    );
  }

  return outcomes;
}

async function pin_a_then_trust_b_without_time(signed_at: number) {
  await check_and_pin_identity(
    PLAIN,
    KEY_A,
    true,
    false,
    false,
    null,
    false,
    signed_at,
  );
  await expect(
    trust_recipient_keys(PLAIN, KEY_B, null, null, false, true, null),
  ).resolves.toBe("trusted");
}

beforeEach(() => {
  h.store.clear();
  h.unreadable.clear();
  h.served = { kem: KEY_A, owner: OWNER };
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("replaced contact keys stay refused", () => {
  it("refuses a replaced key replayed after a pin with no signing time", async () => {
    const first = Date.now() - 2 * DAY;

    await pin_a_then_trust_b_without_time(first);
    h.served = { kem: KEY_A, owner: OWNER, signed_at: Date.now() - DAY };

    expect(await trust_served_keys_on_every_flag()).not.toContain("trusted");
    expect((await record())?.fingerprint).toBe(await fingerprint_of(KEY_B));
  });

  it("keeps the signing time floor after a pin with no signing time", async () => {
    const first = Date.now() - 2 * DAY;

    await pin_a_then_trust_b_without_time(first);
    await expect(
      trust_recipient_keys(PLAIN, KEY_C, null, null, false, true, first - DAY),
    ).resolves.toBe("retired");
  });

  it("refuses a replaced key signed again later", async () => {
    await check_and_pin_identity(PLAIN, KEY_A, true);
    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true, Date.now()),
    ).resolves.toBe("trusted");
    h.served = { kem: KEY_A, owner: OWNER, signed_at: Date.now() + DAY / 48 };

    expect(await trust_served_keys_on_every_flag()).not.toContain("trusted");
    for (const extra of [[], [true]]) {
      await expect(
        (trust_recipient_keys as unknown as LooseCall)(
          PLAIN,
          KEY_A,
          null,
          null,
          false,
          true,
          Date.now() + DAY / 48,
          ...extra,
        ),
      ).resolves.toBe("retired");
    }
    await expect(
      check_and_pin_identity(
        PLAIN,
        KEY_A,
        true,
        false,
        false,
        null,
        false,
        Date.now() + DAY / 48,
      ),
    ).resolves.not.toBe("rotated");
    expect((await record())?.fingerprint).toBe(await fingerprint_of(KEY_B));
  });

  it("refuses a replaced owner key signed again later", async () => {
    h.served = { kem: null, owner: OWNER };
    await check_owner_key_pin(PLAIN, OWNER);
    await replace_owner_key_pin(PLAIN, OWNER_NEW);

    expect(await trust_served_keys_on_every_flag()).not.toContain("trusted");
    await expect(check_owner_key_pin(PLAIN, OWNER)).resolves.not.toBe("ok");
    await expect(check_owner_key_pin(PLAIN, OWNER_NEW)).resolves.toBe("ok");
  });

  it("still trusts a contact's new key after a replay is refused", async () => {
    await pin_a_then_trust_b_without_time(Date.now() - 2 * DAY);
    h.served = { kem: KEY_A, owner: OWNER, signed_at: Date.now() - DAY };
    await trust_served_keys_on_every_flag();

    h.served = { kem: KEY_D, owner: OWNER };

    const shown = (await describe_recipient_identity_change(PLAIN)).keys;

    await expect(trust_recipient_identity(PLAIN, shown)).resolves.toBe(
      "trusted",
    );
    expect((await record())?.fingerprint).toBe(await fingerprint_of(KEY_D));
  });
});

describe("an offered key without a signing time", () => {
  async function pin_a(signed_at: number | null) {
    await check_and_pin_identity(
      PLAIN,
      KEY_A,
      true,
      false,
      false,
      null,
      false,
      signed_at,
    );
  }

  it("is marked when the saved key has a signing time and can still be trusted", async () => {
    await pin_a(Date.now() - DAY);
    h.served = { kem: KEY_B, owner: OWNER, signed_at: null };

    const change = await describe_recipient_identity_change(PLAIN);

    expect(change.undated).toBe(true);
    await expect(trust_recipient_identity(PLAIN, change.keys)).resolves.toBe(
      "trusted",
    );
    expect((await record())?.fingerprint).toBe(await fingerprint_of(KEY_B));
  });

  it("is not trusted when the signing time disappears after the prompt", async () => {
    await pin_a(Date.now() - DAY);
    h.served = { kem: KEY_B, owner: OWNER, signed_at: FRESH, scoped: true };

    const shown = await describe_recipient_identity_change(PLAIN);

    h.served = { kem: KEY_B, owner: OWNER, signed_at: null, scoped: true };
    await expect(
      trust_recipient_identity(PLAIN, shown.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
    expect((await record())?.fingerprint).toBe(await fingerprint_of(KEY_A));

    const next = await describe_recipient_identity_change(PLAIN);

    expect(next.undated).toBe(true);
    await expect(trust_recipient_identity(PLAIN, next.keys)).resolves.toBe(
      "trusted",
    );
  });

  it.each([
    ["the saved key has no signing time", null, KEY_B, null],
    ["the offered key has a signing time", Date.now() - DAY, KEY_B, FRESH],
    ["the offered key is the saved key", Date.now() - DAY, KEY_A, null],
  ])("is not marked when %s", async (_, pinned_at, kem, signed_at) => {
    await pin_a(pinned_at);
    h.served = { kem, owner: OWNER, signed_at };

    const change = await describe_recipient_identity_change(PLAIN);

    expect(change.undated).toBeUndefined();
  });
});
