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
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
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
}));

import {
  adopt_endorsed_identity_in_lock,
  check_and_pin_identity,
  flag_recipient_untrusted,
  is_recipient_bundle_accepted,
  is_recipient_flagged_untrusted,
  lookup_identity_pin_record,
  open_pin_contact,
  read_recipient_pins,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  canonical_storage_name,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import {
  reset_contact_entry_state,
  with_contact_lock,
} from "@/services/crypto/contact_entries";
import {
  base64_to_array,
  compute_hash,
} from "@/services/crypto/key_manager_core";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const KEY_C = btoa("identity-key-cccccccccccccccccccccccc");
const BUNDLE_A = {
  kem_identity_key: KEY_A,
  signed_prekey: "old-signed-prekey",
  signed_prekey_signature: "old-signature",
  pq_kem_public_key: "old-pq-key" as string | null,
};

const rotate_to = (pin_id: string, key: string) =>
  check_and_pin_identity(
    pin_id,
    key,
    true,
    false,
    false,
    null,
    false,
    Date.now() + 1000,
  );

const fingerprint_of = (key: string) => compute_hash(base64_to_array(key));

async function pinned_fingerprint(peer: string): Promise<string | null> {
  const found = await lookup_identity_pin_record(peer);

  return found && found !== "unreadable" ? found.fingerprint : null;
}

function snapshot_store(): string {
  return JSON.stringify([...h.store.entries()].sort());
}

async function replace_a_with_b(peer: string): Promise<void> {
  await check_and_pin_identity(peer, KEY_A, true);
  expect(await rotate_to(peer, KEY_B)).toBe("rotated");
}

describe("trusting a key that was already replaced", () => {
  beforeEach(() => {
    h.store.clear();
    reset_storage_name_state();
    reset_contact_entry_state();
    clear_ratchet_verification_status();
  });

  it("refuses to pin a replaced key and writes nothing", async () => {
    await replace_a_with_b("alice");
    await flag_recipient_untrusted("alice");

    const before = snapshot_store();

    await expect(
      trust_recipient_keys("alice", KEY_A, null, BUNDLE_A, false, true),
    ).resolves.toBe("retired");

    expect(snapshot_store()).toBe(before);
    expect(await pinned_fingerprint("alice")).toBe(await fingerprint_of(KEY_B));
    expect(await is_recipient_flagged_untrusted("alice")).toBe(true);
    expect(await is_recipient_bundle_accepted("alice", BUNDLE_A)).toBe(false);
    expect(await check_and_pin_identity("alice", KEY_A)).toBe("drift");
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("ok");
  });

  it("refuses a replaced key while the change is still unacknowledged", async () => {
    await replace_a_with_b("alice");

    const pins = await read_recipient_pins("alice");

    expect(pins.retired).toEqual([await fingerprint_of(KEY_A)]);
    await expect(
      trust_recipient_keys("alice", KEY_A, null, null, false, true),
    ).resolves.toBe("retired");
    expect(await pinned_fingerprint("alice")).toBe(await fingerprint_of(KEY_B));
  });

  it("refuses a replaced key that only the pending change remembers", async () => {
    await replace_a_with_b("alice");

    const pin_key = await canonical_storage_name(
      "ratchet_identity_pin_",
      "acct-1",
      "alice",
    );
    const stored = h.store.get(pin_key) as Record<string, unknown>;

    expect(stored.retired).toBeDefined();
    delete stored.retired;
    h.store.set(pin_key, stored);
    reset_contact_entry_state();

    const before = snapshot_store();

    await expect(
      trust_recipient_keys("alice", KEY_A, null, BUNDLE_A, false, true),
    ).resolves.toBe("retired");
    expect(snapshot_store()).toBe(before);
  });

  it("does not adopt an endorsed key that only the pending change remembers", async () => {
    await replace_a_with_b("alice");

    const pin_key = await canonical_storage_name(
      "ratchet_identity_pin_",
      "acct-1",
      "alice",
    );
    const stored = h.store.get(pin_key) as Record<string, unknown>;

    delete stored.retired;
    delete stored.rotated;
    h.store.set(pin_key, stored);
    reset_contact_entry_state();

    const slot = await open_pin_contact("alice");

    expect(slot).not.toBeNull();

    const adopted = await with_contact_lock(slot!, () =>
      adopt_endorsed_identity_in_lock(slot!, KEY_A),
    );

    expect(adopted).toBeNull();
    expect(await pinned_fingerprint("alice")).toBe(await fingerprint_of(KEY_B));
  });

  it("still trusts a new key that was never replaced", async () => {
    await replace_a_with_b("alice");
    await flag_recipient_untrusted("alice");

    await expect(
      trust_recipient_keys("alice", KEY_C, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(await pinned_fingerprint("alice")).toBe(await fingerprint_of(KEY_C));
    expect(await is_recipient_flagged_untrusted("alice")).toBe(false);
  });

  it("still re-confirms the current key", async () => {
    await replace_a_with_b("alice");

    await expect(
      trust_recipient_keys("alice", KEY_B, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(await pinned_fingerprint("alice")).toBe(await fingerprint_of(KEY_B));
  });

  it("still pins a first contact", async () => {
    await expect(
      trust_recipient_keys("bob", KEY_A, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(await pinned_fingerprint("bob")).toBe(await fingerprint_of(KEY_A));
  });

  it("still accepts an endorsed rotation to a new key", async () => {
    await replace_a_with_b("alice");

    expect(await rotate_to("alice", KEY_C)).toBe("rotated");
    expect(await pinned_fingerprint("alice")).toBe(await fingerprint_of(KEY_C));
  });
});
