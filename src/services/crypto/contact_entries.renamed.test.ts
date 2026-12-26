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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  kinds: new Map<string, "internal" | "external">(),
  before_read: null as null | ((key: string) => void),
  before_move: null as null | ((from: string, to: string) => void),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));

vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
  secure_clear_array: () => undefined,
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
  encrypted_get: vi.fn(async (key: string) => {
    h.before_read?.(key);

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null;
  }),
  encrypted_move: vi.fn(async (from: string, to: string) => {
    h.before_move?.(from, to);

    if (!h.store.has(from)) return "missing";

    const kept = h.store.has(to);

    if (!kept) h.store.set(to, h.store.get(from));
    h.store.delete(from);

    return kept ? "kept_existing" : "moved";
  }),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) =>
    email.trim().toLowerCase().endsWith("@astermail.org"),
}));

vi.mock("@/services/recipient_classification", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/recipient_classification")
  >()),
  get_cached_recipient_classification: (email: string) =>
    h.kinds.get(email.trim().toLowerCase()) ?? null,
  classify_recipients: async (emails: string[]) =>
    new Map(emails.map((email) => [email, h.kinds.get(email) ?? "external"])),
}));

import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  check_owner_key_pin,
  lookup_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import {
  OWNER_KEY_PIN_PREFIX,
  canonical_storage_name,
  migrate_storage_names,
  reset_storage_name_state,
  scoped_storage_name,
  stored_names,
} from "@/services/crypto/storage_key_names";

const contact = "dana@customer.example";
const earlier_name = `${OWNER_KEY_PIN_PREFIX}acct-1_${contact}`;

function current_name(): Promise<string> {
  return canonical_storage_name(OWNER_KEY_PIN_PREFIX, "acct-1", contact);
}

function rename(from: string, to: string): void {
  if (!h.store.has(from)) return;

  h.store.set(to, h.store.get(from));
  h.store.delete(from);
}

async function save_under_earlier_name(): Promise<string> {
  await check_owner_key_pin(contact, "key");

  const current = await current_name();

  rename(current, earlier_name);
  reset_storage_name_state();
  reset_contact_entry_state();
  await stored_names();

  return current;
}

beforeEach(() => {
  h.store.clear();
  h.kinds.clear();
  h.kinds.set(contact, "internal");
  h.before_read = null;
  h.before_move = null;
  reset_storage_name_state();
  reset_contact_entry_state();
});

describe("a saved contact renamed by another tab", () => {
  it("is still found when the rename lands during a read", async () => {
    const current = await save_under_earlier_name();

    h.before_read = (key) => {
      if (key === earlier_name) rename(earlier_name, current);
    };

    expect(await lookup_owner_key_pin(contact)).toMatchObject({
      fingerprint: "fp_key",
    });
  });

  it("still reports a different key when the rename lands during a check", async () => {
    const current = await save_under_earlier_name();

    h.before_read = (key) => {
      if (key === earlier_name) rename(earlier_name, current);
    };

    expect(
      await check_owner_key_pin(contact, "other", undefined, false, "mail"),
    ).toBe("changed");
    expect(await check_owner_key_pin(contact, "key")).toBe("ok");
  });

  it("is listed under its new name when the other tab renamed it first", async () => {
    await save_under_earlier_name();

    const renamed = await scoped_storage_name(
      OWNER_KEY_PIN_PREFIX,
      "acct-1",
      contact,
    );

    h.before_move = (from, to) => rename(from, to);
    await migrate_storage_names("acct-1");

    const listed = await stored_names();

    expect(listed.has(renamed)).toBe(true);
    expect(listed.has(earlier_name)).toBe(false);
  });
});

describe("a saved contact nobody renames", () => {
  it("is read under its earlier name", async () => {
    await save_under_earlier_name();

    expect(await check_owner_key_pin(contact, "key")).toBe("ok");
    expect(await check_owner_key_pin(contact, "other")).toBe("changed");
  });

  it("is saved as new only when nothing is stored for it", async () => {
    expect(await lookup_owner_key_pin(contact)).toBeNull();
    expect(await check_owner_key_pin(contact, "key")).toBe("first");
    expect(await check_owner_key_pin(contact, "key")).toBe("ok");
  });
});
