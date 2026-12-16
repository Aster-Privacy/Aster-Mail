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
  served: null as { kem: string | null; owner: string | null } | null,
  own: "0123456789abcdef0123456789abcdef01234567" as string | null,
  verified: [] as unknown[],
}));

function served_snapshot(pin_id: string) {
  return (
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
    }
  );
}

vi.mock("@/services/crypto/safety_number_status", () => ({
  own_account_fingerprint: async () => h.own,
  mark_safety_number_verified: async (view: unknown) => {
    h.verified.push(view);

    return "verified";
  },
}));

vi.mock("@/services/crypto/recipient_identity_check", async () => {
  const { trust_recipient_keys } = await import(
    "@/services/crypto/ratchet_identity_pin"
  );

  class RecipientKeysChangedError extends Error {}

  return {
    RecipientKeysChangedError,
    base64_to_hex: (value: string) =>
      Array.from(atob(value), (c) =>
        c.charCodeAt(0).toString(16).padStart(2, "0"),
      ).join(""),
    snapshot_recipient_keys: async (pin_id: string) => served_snapshot(pin_id),
    trust_recipient_identity: async (
      pin_id: string,
      shown: ReturnType<typeof served_snapshot>,
      reinstate: boolean,
    ) => {
      if (JSON.stringify(shown) !== JSON.stringify(served_snapshot(pin_id))) {
        throw new RecipientKeysChangedError();
      }

      return trust_recipient_keys(
        pin_id,
        shown?.binding?.kem_identity_key ?? null,
        shown?.owner_public_key ?? null,
        shown?.binding ?? null,
        false,
        true,
        null,
        reinstate,
      );
    },
  };
});

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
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
  allow_replaced_contact_keys,
  load_replaced_key_view,
} from "@/services/crypto/retired_key_recovery";
import {
  IDENTITY_PIN_PREFIX,
  canonical_storage_name,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const KEY_C = btoa("identity-key-cccccccccccccccccccccccc");
const OWNER = "00aa".repeat(10);
const OWNER_NEW = "00bb".repeat(10);
const PLAIN = "ab@astermail.org";

const fingerprint_of = (key: string) => compute_hash(base64_to_array(key));

function snapshot_store(): string {
  return JSON.stringify([...h.store.entries()].sort());
}

async function pinned_fingerprint(): Promise<string | null> {
  const found = await lookup_identity_pin_record(PLAIN);

  return found && found !== "unreadable" ? found.fingerprint : null;
}

async function rotate_to(key: string, at: number): Promise<void> {
  expect(
    await check_and_pin_identity(
      PLAIN,
      key,
      true,
      false,
      false,
      null,
      false,
      at,
    ),
  ).toBe("rotated");
}

async function replace_a_then_b_with_c(): Promise<void> {
  await check_and_pin_identity(PLAIN, KEY_A, true);
  await rotate_to(KEY_B, Date.now() + 1000);
  await rotate_to(KEY_C, Date.now() + 2000);
}

beforeEach(() => {
  h.store.clear();
  h.unreadable.clear();
  h.served = { kem: KEY_A, owner: OWNER };
  h.own = "0123456789abcdef0123456789abcdef01234567";
  h.verified = [];
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("allowing a contact's replaced key again", () => {
  it("shows the replaced keys it would allow", async () => {
    await replace_a_then_b_with_c();

    const view = await load_replaced_key_view(PLAIN);

    expect(view?.shown.binding?.kem_identity_key).toBe(KEY_A);
    expect(view?.shown.owner_public_key).toBe(OWNER);
    expect(view?.safety.contact_fingerprint).toBe(OWNER);
    expect(view?.safety.groups.length).toBeGreaterThan(0);
    expect(view?.identity_groups.join("")).toBe(
      atob(await fingerprint_of(KEY_A))
        .split("")
        .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(""),
    );
  });

  it("offers nothing when no served key was replaced", async () => {
    await check_and_pin_identity(PLAIN, KEY_A, true);

    await expect(load_replaced_key_view(PLAIN)).resolves.toBeNull();
  });

  it("pins the shown replaced key in one step", async () => {
    await replace_a_then_b_with_c();

    const view = await load_replaced_key_view(PLAIN);

    await expect(allow_replaced_contact_keys(view!)).resolves.toBe("allowed");
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_A));
    await expect(check_and_pin_identity(PLAIN, KEY_A)).resolves.toBe("ok");
    expect(h.verified).toEqual([view!.safety]);
  });

  it("keeps every other replaced key refused", async () => {
    await replace_a_then_b_with_c();
    await allow_replaced_contact_keys((await load_replaced_key_view(PLAIN))!);

    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true),
    ).resolves.toBe("retired");
  });

  it("refuses when the served keys change after they were shown", async () => {
    await replace_a_then_b_with_c();

    const view = await load_replaced_key_view(PLAIN);

    h.served = { kem: KEY_B, owner: OWNER };

    const before = snapshot_store();

    await expect(allow_replaced_contact_keys(view!)).resolves.toBe("changed");
    expect(snapshot_store()).toBe(before);
    expect(h.verified).toEqual([]);
    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true),
    ).resolves.toBe("retired");
    await expect(
      trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
    ).resolves.toBe("retired");
  });

  it("refuses when the served owner key changes after it was shown", async () => {
    await replace_a_then_b_with_c();

    const view = await load_replaced_key_view(PLAIN);

    h.served = { kem: KEY_A, owner: "00cc".repeat(10) };

    await expect(allow_replaced_contact_keys(view!)).resolves.toBe("changed");
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_C));
  });

  it("refuses when your own key changed after it was shown", async () => {
    await replace_a_then_b_with_c();

    const view = await load_replaced_key_view(PLAIN);

    h.own = "fedcba9876543210fedcba9876543210fedcba98";

    await expect(allow_replaced_contact_keys(view!)).resolves.toBe("failed");
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_C));
  });

  it("allows a replaced owner key the same way", async () => {
    h.served = { kem: null, owner: OWNER };
    await check_owner_key_pin(PLAIN, OWNER);
    await replace_owner_key_pin(PLAIN, OWNER_NEW);

    const view = await load_replaced_key_view(PLAIN);

    expect(view?.identity_groups).toEqual([]);
    await expect(allow_replaced_contact_keys(view!)).resolves.toBe("allowed");
    await expect(check_owner_key_pin(PLAIN, OWNER)).resolves.toBe("ok");
  });

  it("offers nothing while the identity pin is unreadable", async () => {
    await replace_a_then_b_with_c();
    h.unreadable.add(
      await canonical_storage_name(IDENTITY_PIN_PREFIX, "acct-1", PLAIN),
    );
    reset_contact_entry_state();

    await expect(load_replaced_key_view(PLAIN)).resolves.toBeNull();
  });

  it("refuses when the identity pin turns unreadable after it was shown", async () => {
    await replace_a_then_b_with_c();

    const view = await load_replaced_key_view(PLAIN);
    const name = await canonical_storage_name(
      IDENTITY_PIN_PREFIX,
      "acct-1",
      PLAIN,
    );

    h.unreadable.add(name);
    reset_contact_entry_state();

    await expect(allow_replaced_contact_keys(view!)).resolves.toBe("failed");
    expect(h.unreadable.has(name)).toBe(true);
    expect(h.verified).toEqual([]);
  });
});
