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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  kinds: new Map<string, "internal" | "external">(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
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
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_saved_key,
  replace_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";

const contact = "dana@customer.example";
const tagged = "dana+news@customer.example";

beforeEach(() => {
  h.store.clear();
  h.kinds.clear();
  h.kinds.set(contact, "internal");
  h.kinds.set(tagged, "external");
  reset_storage_name_state();
  reset_contact_entry_state();
});

describe("a tagged address the server reports as outside", () => {
  it("does not save a key from received mail that differs from the contact's saved key", async () => {
    expect(await check_owner_key_pin(contact, "key")).toBe("first");

    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("changed");
    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_key",
      conflict: false,
      owner: true,
    });
  });

  it("saves a key from received mail that matches the contact's saved key", async () => {
    await check_owner_key_pin(contact, "key");

    expect(
      await check_owner_key_pin(tagged, "key", undefined, true, "mail"),
    ).toBe("first");
    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_key",
      conflict: false,
      owner: true,
    });
  });

  it("reports a conflict when an earlier saved key differs from the contact's saved key", async () => {
    await check_owner_key_pin(tagged, "forged", undefined, true, "mail");
    await check_owner_key_pin(contact, "key");

    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_forged",
      conflict: true,
      owner: true,
    });
  });

  it("keeps a key the user accepted for the tagged address", async () => {
    await check_owner_key_pin(tagged, "forged", undefined, true, "mail");
    await check_owner_key_pin(contact, "key");
    await replace_owner_key_pin(tagged, "forged");

    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_forged",
      conflict: false,
      owner: true,
    });
  });

  it("does not save a key from received mail when the contact has only a saved identity key", async () => {
    await check_and_pin_identity(contact, "aWRlbnRpdHk=");

    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("unknown");
    expect(await lookup_saved_key(tagged)).toMatchObject({ owner: false });
  });

  it("treats an older unconfirmed key as unconfirmed when the contact has only a saved identity key", async () => {
    await check_owner_key_pin(tagged, "forged", undefined, true, "mail");
    await check_and_pin_identity(contact, "aWRlbnRpdHk=");

    expect(await lookup_saved_key(tagged)).toMatchObject({ owner: false });
    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("unknown");
  });

  it("does not verify received mail with an earlier saved key that differs from the contact's saved key", async () => {
    await check_owner_key_pin(tagged, "forged", undefined, true, "mail");
    await check_owner_key_pin(contact, "key");

    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("changed");
  });

  it("verifies received mail with a tagged key the user accepted", async () => {
    await check_owner_key_pin(tagged, "forged", undefined, true, "mail");
    await check_owner_key_pin(contact, "key");
    await replace_owner_key_pin(tagged, "forged");

    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("ok");
  });
});
