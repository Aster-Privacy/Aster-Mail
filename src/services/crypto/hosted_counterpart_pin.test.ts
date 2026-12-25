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
  unreadable: new Set<string>(),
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
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) && !h.unreadable.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null,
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
import {
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  canonical_storage_name,
  forget_stored_names,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";

const contact = "dana@customer.example";
const tagged = "dana+news@customer.example";

beforeEach(() => {
  h.store.clear();
  h.kinds.clear();
  h.unreadable.clear();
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

describe("a tagged address the server starts to report as hosted", () => {
  beforeEach(async () => {
    expect(await check_owner_key_pin(tagged, "key")).toBe("first");
    h.kinds.set(tagged, "internal");
  });

  it("reports a different key as changed and does not save it", async () => {
    expect(await check_owner_key_pin(tagged, "other")).toBe("changed");
    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_key",
      conflict: false,
      owner: true,
    });
  });

  it("goes on with the key that was saved for the exact address", async () => {
    expect(await check_owner_key_pin(tagged, "key")).toBe("first");
    expect(await check_owner_key_pin(tagged, "key")).toBe("ok");
  });

  it("reports a conflict when the plain address already has another key", async () => {
    await check_owner_key_pin(contact, "other");

    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_other",
      conflict: true,
      owner: true,
    });
    expect(await check_owner_key_pin(tagged, "other")).toBe("changed");
    expect(await check_owner_key_pin(contact, "other")).toBe("ok");
  });

  it("goes on with a different key after the user accepts it", async () => {
    await replace_owner_key_pin(tagged, "other");

    expect(await check_owner_key_pin(tagged, "other")).toBe("ok");
    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_other",
      conflict: false,
      owner: true,
    });
  });

  it("does not save a key while the earlier entry cannot be read", async () => {
    const name = await canonical_storage_name(
      OWNER_KEY_PIN_PREFIX,
      "acct-1",
      tagged,
    );

    h.unreadable.add(name);

    expect(await lookup_saved_key(tagged)).toBe("unreadable");
    expect(await check_owner_key_pin(tagged, "other")).toBe("unknown");

    await replace_owner_key_pin(tagged, "other");

    expect(await check_owner_key_pin(tagged, "other")).toBe("ok");
  });
});

const unicode_contact = "dana@b\u00fccher.example";
const ascii_contact = "dana@xn--bcher-kva.example";

const same_contact_variants: {
  name: string;
  address: string;
  plain: string;
}[] = [
  {
    name: "tagged with a trailing dot",
    address: "dana+news@customer.example.",
    plain: tagged,
  },
  {
    name: "untagged with a trailing dot",
    address: "dana@customer.example.",
    plain: contact,
  },
  {
    name: "in capitals",
    address: "DANA+News@Customer.EXAMPLE.",
    plain: tagged,
  },
  {
    name: "with spaces around it",
    address: "  dana+news@customer.example.  ",
    plain: tagged,
  },
  {
    name: "with a display name",
    address: "Dana <dana+news@customer.example.>",
    plain: tagged,
  },
  {
    name: "with a full-width dot",
    address: "dana+news@customer\uff0eexample",
    plain: tagged,
  },
  {
    name: "with an ideographic full stop",
    address: "dana@customer\u3002example\u3002",
    plain: contact,
  },
];

const rejected_variants: { name: string; address: string }[] = [
  { name: "two trailing dots", address: "dana+news@customer.example.." },
  { name: "an empty label", address: "dana+news@customer..example" },
  { name: "a leading dot", address: "dana+news@.customer.example" },
  { name: "a zero-width space", address: "dana+news@custo\u200bmer.example" },
  { name: "a soft hyphen", address: "dana+news@custo\u00admer.example" },
  { name: "two at signs", address: "dana@news@customer.example" },
  { name: "a percent escape", address: "dana+news@customer.ex%61mple" },
];

describe("another spelling of the contact's address", () => {
  for (const { name, address, plain } of same_contact_variants) {
    it(`does not verify received mail from an address ${name} with a different key`, async () => {
      await check_owner_key_pin(contact, "key");

      expect(
        await check_owner_key_pin(address, "forged", undefined, true, "mail"),
      ).toBe("changed");
      expect(await lookup_saved_key(address)).toMatchObject({
        fingerprint: "fp_key",
        owner: true,
      });
    });

    it(`treats an address ${name} like its plain form when only an identity key is saved`, async () => {
      await check_and_pin_identity(contact, "aWRlbnRpdHk=");
      const plain_result = await check_owner_key_pin(
        plain,
        "forged",
        undefined,
        true,
        "mail",
      );
      const plain_saved = await lookup_saved_key(plain);

      h.store.clear();
      reset_storage_name_state();
      reset_contact_entry_state();
      await check_and_pin_identity(contact, "aWRlbnRpdHk=");

      expect(
        await check_owner_key_pin(address, "forged", undefined, true, "mail"),
      ).toBe(plain_result);
      expect(await lookup_saved_key(address)).toEqual(plain_saved);
    });

    it(`does not send to a different key for an address ${name}`, async () => {
      await check_owner_key_pin(contact, "key");

      expect(await check_owner_key_pin(address, "forged")).toBe("changed");
      expect(await lookup_saved_key(contact)).toEqual({
        fingerprint: "fp_key",
        conflict: false,
        owner: true,
      });
    });

    it(`accepts the contact's own key from an address ${name}`, async () => {
      await check_owner_key_pin(contact, "key");

      expect(
        await check_owner_key_pin(address, "key", undefined, true, "mail"),
      ).not.toBe("changed");
    });
  }

  for (const { name, address } of rejected_variants) {
    it(`never saves a key for an address with ${name}`, async () => {
      await check_owner_key_pin(contact, "key");
      const before = [...h.store.keys()].sort();

      await expect(
        check_owner_key_pin(address, "forged", undefined, true, "mail"),
      ).rejects.toThrow();
      await expect(check_owner_key_pin(address, "forged")).rejects.toThrow();
      expect(await lookup_saved_key(address)).toBe("unreadable");
      expect([...h.store.keys()].sort()).toEqual(before);
    });
  }

  it("matches a contact saved under the Unicode domain from its ASCII form", async () => {
    h.kinds.set(unicode_contact, "internal");
    h.kinds.set(ascii_contact, "internal");
    h.kinds.set("dana+news@xn--bcher-kva.example", "external");
    await check_owner_key_pin(unicode_contact, "key");

    expect(
      await check_owner_key_pin(
        "dana+news@xn--bcher-kva.example",
        "forged",
        undefined,
        true,
        "mail",
      ),
    ).toBe("changed");
    expect(await check_owner_key_pin(ascii_contact, "forged")).toBe("changed");
  });

  it("keeps different addresses apart", async () => {
    await check_owner_key_pin(contact, "key");

    for (const other of [
      "dan.a@customer.example",
      "dana@customer.example.net",
      "dana@sub.customer.example",
      "dana2@customer.example",
    ]) {
      expect(await check_owner_key_pin(other, "other")).toBe("first");
    }
    expect(await lookup_saved_key(contact)).toEqual({
      fingerprint: "fp_key",
      conflict: false,
      owner: true,
    });
  });
});

async function move_entry(prefix: string, from: string, to: string) {
  const source = await canonical_storage_name(prefix, "acct-1", from);
  const target = await canonical_storage_name(prefix, "acct-1", to);

  if (!h.store.has(source)) return;
  h.store.set(target, h.store.get(source));
  h.store.delete(source);
  forget_stored_names();
}

describe("a key saved under an earlier spelling", () => {
  it("is still found after the address form changes", async () => {
    await check_owner_key_pin(contact, "key");
    await move_entry(OWNER_KEY_PIN_PREFIX, contact, `${contact}.`);

    expect(await check_owner_key_pin(contact, "key")).toBe("ok");
    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("changed");
  });

  it("is still found when it was saved under the Unicode domain", async () => {
    h.kinds.set(unicode_contact, "internal");
    h.kinds.set(ascii_contact, "internal");
    await check_owner_key_pin(unicode_contact, "key");
    await move_entry(OWNER_KEY_PIN_PREFIX, ascii_contact, unicode_contact);
    await move_entry(IDENTITY_PIN_PREFIX, ascii_contact, unicode_contact);

    expect(await check_owner_key_pin(unicode_contact, "key")).toBe("ok");
    expect(await check_owner_key_pin(unicode_contact, "forged")).toBe(
      "changed",
    );
  });

  it("reports a conflict when an earlier spelling holds a different key", async () => {
    const name = await canonical_storage_name(
      OWNER_KEY_PIN_PREFIX,
      "acct-1",
      contact,
    );

    await check_owner_key_pin(contact, "key");
    const saved = h.store.get(name);

    await move_entry(OWNER_KEY_PIN_PREFIX, contact, `${contact}.`);
    h.store.delete(
      await canonical_storage_name(
        OWNER_KEY_PIN_PREFIX,
        "acct-1",
        `${contact}.`,
      ),
    );
    await check_owner_key_pin(contact, "forged");
    await move_entry(OWNER_KEY_PIN_PREFIX, contact, `${contact}.`);
    h.store.set(name, saved);
    forget_stored_names();

    expect(await lookup_saved_key(contact)).toMatchObject({
      fingerprint: "fp_key",
      conflict: true,
    });
    expect(
      await check_owner_key_pin(tagged, "forged", undefined, true, "mail"),
    ).toBe("changed");
  });
});
