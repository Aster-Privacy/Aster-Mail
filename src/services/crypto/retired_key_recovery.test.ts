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
  safety: "unverified" as string | null,
  served: null as { kem: string | null; owner: string | null } | null,
  status: "retired" as string,
}));

vi.mock("@/services/crypto/safety_number_status", () => ({
  read_safety_number_state: async () => h.safety,
}));

vi.mock("@/services/crypto/recipient_identity_check", () => ({
  get_recipient_identity_status: async () => h.status,
  snapshot_recipient_keys: async (pin_id: string) =>
    h.served && {
      pin_id,
      scoped: false,
      binding: h.served.kem
        ? {
            kem_identity_key: h.served.kem,
            signed_prekey: "prekey",
            signed_prekey_signature: "signature",
            pq_kem_public_key: null,
          }
        : null,
      owner_public_key: h.served.owner,
    },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readKey: async ({ armoredKey }: { armoredKey: string }) => ({
      getFingerprint: () => `fp_${armoredKey}`,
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
  get_recipient_pin_health,
  is_recipient_flagged_untrusted,
  lookup_identity_pin_record,
  replace_owner_key_pin,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  allow_replaced_contact_keys,
  needs_replaced_key_recovery,
} from "@/services/crypto/retired_key_recovery";
import {
  IDENTITY_CHANGE_PREFIX,
  IDENTITY_PIN_PREFIX,
  IDENTITY_UNTRUSTED_PREFIX,
  SENDER_HISTORY_PREFIX,
  canonical_storage_name,
  forget_stored_names,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const PLAIN = "ab@astermail.org";
const VARIANT = " A.B+news@Astermail.org";

const fingerprint_of = (key: string) => compute_hash(base64_to_array(key));

function snapshot_store(): string {
  return JSON.stringify([...h.store.entries()].sort());
}

async function pinned_fingerprint(): Promise<string | null> {
  const found = await lookup_identity_pin_record(PLAIN);

  return found && found !== "unreadable" ? found.fingerprint : null;
}

async function replace_a_with_b(): Promise<void> {
  await check_and_pin_identity(PLAIN, KEY_A, true);
  expect(
    await check_and_pin_identity(
      PLAIN,
      KEY_B,
      true,
      false,
      false,
      null,
      false,
      Date.now() + 1000,
    ),
  ).toBe("rotated");
}

beforeEach(() => {
  h.store.clear();
  h.unreadable.clear();
  h.safety = "unverified";
  h.served = { kem: KEY_A, owner: null };
  h.status = "retired";
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("allowing a contact's replaced key again", () => {
  it("does nothing until the safety number is verified", async () => {
    await replace_a_with_b();

    for (const state of ["unverified", null]) {
      h.safety = state;

      const before = snapshot_store();

      await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe(
        "unverified",
      );
      expect(snapshot_store()).toBe(before);
      await expect(
        trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
      ).resolves.toBe("retired");
    }
  });

  it("lets the user trust the replaced key after verifying", async () => {
    await replace_a_with_b();
    h.safety = "verified";

    await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe("allowed");
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_B));
    await expect(
      trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_A));
  });

  it("allows only the key the server serves now", async () => {
    await replace_a_with_b();
    await trust_recipient_keys(
      PLAIN,
      btoa("identity-key-cccccccccccccccccccccccc"),
      null,
    );
    h.safety = "verified";
    h.served = { kem: KEY_B, owner: null };

    await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe("allowed");
    await expect(
      trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
    ).resolves.toBe("retired");
    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true),
    ).resolves.toBe("trusted");
  });

  it("allows a replaced owner key after verifying", async () => {
    await check_owner_key_pin(PLAIN, "old");
    await replace_owner_key_pin(PLAIN, "new");
    h.safety = "verified";
    h.served = { kem: null, owner: "old" };

    await expect(replace_owner_key_pin(PLAIN, "old")).resolves.toBe("retired");
    await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe("allowed");
    await expect(replace_owner_key_pin(PLAIN, "old")).resolves.toBe("trusted");
  });

  it("clears an unreadable identity pin after verifying", async () => {
    await replace_a_with_b();

    const name = await canonical_storage_name(
      IDENTITY_PIN_PREFIX,
      "acct-1",
      PLAIN,
    );

    h.unreadable.add(name);
    await expect(needs_replaced_key_recovery(PLAIN)).resolves.toBe(true);
    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true),
    ).resolves.toBe("unreadable");

    h.safety = "verified";

    h.served = { kem: KEY_B, owner: null };

    await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe("allowed");
    expect(h.unreadable.has(name)).toBe(false);
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_B));
    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true),
    ).resolves.toBe("trusted");
  });

  it("clears unreadable entries for good after verifying", async () => {
    const names = [
      `${IDENTITY_UNTRUSTED_PREFIX}${PLAIN}`,
      `${SENDER_HISTORY_PREFIX}${PLAIN}`,
      `${IDENTITY_PIN_PREFIX}${PLAIN}`,
    ];

    h.store.set(names[0], { flagged_at: 1, version: 2 });
    h.store.set(names[1], [KEY_A]);
    h.store.set(names[2], {
      fingerprint: await fingerprint_of(KEY_A),
      verified: false,
      pinned_at: 1,
    });
    names.forEach((name) => h.unreadable.add(name));
    forget_stored_names();
    reset_contact_entry_state();
    h.safety = "verified";
    h.served = { kem: KEY_B, owner: null };

    await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe("allowed");
    await expect(trust_recipient_keys(PLAIN, KEY_B, null)).resolves.toBe(
      "trusted",
    );
    reset_contact_entry_state();

    expect(await is_recipient_flagged_untrusted(PLAIN)).toBe(false);
    expect(await get_recipient_pin_health(PLAIN)).toBe("settled");
    expect(await check_and_pin_identity(PLAIN, KEY_B)).toBe("ok");
    expect(await check_and_pin_identity(VARIANT, KEY_B)).toBe("ok");
  });

  it("reports a failure when a pending change stays unreadable", async () => {
    await replace_a_with_b();

    const shared = `${IDENTITY_CHANGE_PREFIX}${PLAIN}`;

    h.store.set(shared, { previous_fingerprint: "x", fingerprint: "y" });
    h.unreadable.add(shared);
    await canonical_storage_name(IDENTITY_CHANGE_PREFIX, "acct-1", PLAIN).then(
      (name) => h.store.delete(name),
    );
    forget_stored_names();
    reset_contact_entry_state();
    h.safety = "verified";
    h.served = { kem: KEY_B, owner: null };

    await expect(allow_replaced_contact_keys(PLAIN)).resolves.toBe("failed");
    await expect(
      trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
    ).resolves.toBe("unreadable");
  });

  it("offers the step only when it is needed", async () => {
    await replace_a_with_b();

    await expect(needs_replaced_key_recovery(PLAIN)).resolves.toBe(true);
    h.status = "ok";
    await expect(needs_replaced_key_recovery(PLAIN)).resolves.toBe(false);
  });
});
