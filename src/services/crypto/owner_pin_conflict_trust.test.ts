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
  fail_read_once: null as string | null,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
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
    if (key === h.fail_read_once) {
      h.fail_read_once = null;
      throw new Error("read failed");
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
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  lookup_saved_key,
  read_recipient_pins,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { compute_hash } from "@/services/crypto/key_manager_core";
import {
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  canonical_storage_name,
  forget_stored_names,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";

const contact = "dana@customer.example";
const tagged = "dana+news@customer.example";
const identity = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const earlier_name = `${OWNER_KEY_PIN_PREFIX}acct-1_${contact}`;

function current_name(address = contact): Promise<string> {
  return canonical_storage_name(OWNER_KEY_PIN_PREFIX, "acct-1", address);
}

async function save_differing_records(address = contact): Promise<void> {
  h.store.set(await current_name(address), {
    fingerprint: "fp_key",
    pinned_at: 2,
    confirmed: true,
    retired: ["fp_old"],
  });
  h.store.set(`${OWNER_KEY_PIN_PREFIX}acct-1_${address}`, {
    fingerprint: "fp_other",
    pinned_at: 1,
    retired: ["fp_older"],
  });
  forget_stored_names();
}

async function save_identity_records(differing: boolean): Promise<string> {
  const fingerprint = await compute_hash(
    Uint8Array.from(atob(identity), (character) => character.charCodeAt(0)),
  );
  const reviewed = {
    fingerprint,
    verified: true,
    pinned_at: 2,
    confirmed: true,
  };

  h.store.set(
    await canonical_storage_name(IDENTITY_PIN_PREFIX, "acct-1", contact),
    reviewed,
  );
  if (differing) {
    h.store.set(`${IDENTITY_PIN_PREFIX}acct-1_${contact}`, {
      fingerprint: "other-identity",
      verified: false,
      pinned_at: 1,
    });
  }
  forget_stored_names();

  return fingerprint;
}

beforeEach(() => {
  h.store.clear();
  h.kinds.clear();
  h.kinds.set(contact, "internal");
  h.kinds.set(tagged, "external");
  h.fail_read_once = null;
  reset_storage_name_state();
  reset_contact_entry_state();
});

describe("accepting a contact without an account key on offer", () => {
  it("keeps the saved account key when two records differ", async () => {
    await save_differing_records();

    expect(await trust_recipient_keys(contact, identity, null)).toBe("trusted");

    const pins = await read_recipient_pins(contact);

    expect(pins.owner_fingerprint).toBe("fp_key");
    expect(pins.owner_unreviewed).toBe(true);
    expect([...(pins.owner_retired ?? [])].sort()).toEqual([
      "fp_old",
      "fp_older",
    ]);
    expect(h.store.has(earlier_name)).toBe(false);
    expect(await check_owner_key_pin(contact, "other")).toBe("changed");
  });

  it("still refuses a replaced account key afterwards", async () => {
    await save_differing_records();
    await trust_recipient_keys(contact, identity, null);

    expect(await trust_recipient_keys(contact, null, "old")).toBe("retired");
    expect(await trust_recipient_keys(contact, null, "older")).toBe("retired");
  });

  it("changes nothing when the saved account key fails to load", async () => {
    await check_owner_key_pin(contact, "key");
    h.fail_read_once = await current_name();

    expect(await trust_recipient_keys(contact, identity, null)).toBe(
      "unreadable",
    );
    expect(await lookup_owner_key_pin(contact)).toMatchObject({
      fingerprint: "fp_key",
    });
    expect(await trust_recipient_keys(contact, identity, null)).toBe("trusted");
    expect(await lookup_owner_key_pin(contact)).toMatchObject({
      fingerprint: "fp_key",
    });
  });

  it("keeps an account record that cannot be opened until the user confirms", async () => {
    const name = await current_name();

    h.store.set(name, null);
    forget_stored_names();

    expect(await trust_recipient_keys(contact, identity, null)).toBe(
      "unreadable",
    );
    expect(h.store.has(name)).toBe(true);
  });
});

describe("accepting a contact with an account key on offer", () => {
  for (const offered of ["key", "other", "next"]) {
    it(`settles two differing records on the accepted key ${offered}`, async () => {
      await save_differing_records();

      expect(
        await trust_recipient_keys(
          contact,
          identity,
          offered,
          null,
          false,
          true,
        ),
      ).toBe("trusted");
      expect((await read_recipient_pins(contact)).owner_fingerprint).toBe(
        `fp_${offered}`,
      );
      expect(await check_owner_key_pin(contact, offered)).toBe("ok");
    });
  }
});

describe("accepting a contact with two differing identity records", () => {
  it("reports the conflict until the user accepts the contact", async () => {
    await save_identity_records(true);
    expect(await lookup_identity_pin_record(contact)).toMatchObject({
      conflict: true,
    });

    await trust_recipient_keys(contact, identity, "key", null, false, true);
    expect(await lookup_identity_pin_record(contact)).toMatchObject({
      conflict: false,
    });
  });

  it("asks for a review again when no identity key is on offer", async () => {
    const fingerprint = await save_identity_records(true);

    expect(
      await trust_recipient_keys(contact, null, "key", null, false, true),
    ).toBe("trusted");

    const pins = await read_recipient_pins(contact);

    expect(pins.health).toBe("settled");
    expect(pins.identity_fingerprint).toBe(fingerprint);
    expect(pins.identity_unreviewed).toBe(true);
    expect(await lookup_identity_pin_record(contact)).toMatchObject({
      verified: false,
    });
  });

  it("asks for a review again when the kept key is saved without one", async () => {
    const fingerprint = await save_identity_records(true);

    expect(await trust_recipient_keys(contact, identity, "key")).toBe(
      "trusted",
    );

    const pins = await read_recipient_pins(contact);

    expect(pins.identity_fingerprint).toBe(fingerprint);
    expect(pins.identity_unreviewed).toBe(true);
  });

  it("records the review when the user accepts the identity key", async () => {
    await save_identity_records(true);

    expect(
      await trust_recipient_keys(contact, identity, "key", null, false, true),
    ).toBe("trusted");
    expect((await read_recipient_pins(contact)).identity_unreviewed).toBe(
      false,
    );
  });

  it("keeps the review of a contact whose records agree", async () => {
    await save_identity_records(false);

    expect(await trust_recipient_keys(contact, null, "key")).toBe("trusted");
    expect((await read_recipient_pins(contact)).identity_unreviewed).toBe(
      false,
    );
    expect(await trust_recipient_keys(contact, identity, "key")).toBe(
      "trusted",
    );
    expect((await read_recipient_pins(contact)).identity_unreviewed).toBe(
      false,
    );
  });
});

describe("looking up a kept account key that was not reviewed", () => {
  async function keep_unreviewed_key(): Promise<void> {
    await save_differing_records(tagged);
    expect(await trust_recipient_keys(tagged, identity, null)).toBe("trusted");
    expect(h.store.get(await current_name(tagged))).toMatchObject({
      fingerprint: "fp_key",
      confirmed: false,
    });
  }

  it("reports a conflict when the contact has a different saved key", async () => {
    await check_owner_key_pin(contact, "account");
    await keep_unreviewed_key();

    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_key",
      conflict: true,
      owner: true,
    });
  });

  it("returns the contact's identity key when no account key is saved", async () => {
    await check_and_pin_identity(contact, identity);
    await keep_unreviewed_key();

    expect(await lookup_saved_key(tagged)).toMatchObject({ owner: false });
  });

  it("cannot be read when the contact's saved key cannot be read", async () => {
    await keep_unreviewed_key();
    h.store.set(await current_name(), null);
    forget_stored_names();

    expect(await lookup_saved_key(tagged)).toBe("unreadable");
  });

  it("goes on with the key when the contact has the same saved key", async () => {
    await check_owner_key_pin(contact, "key");
    await keep_unreviewed_key();

    expect(await lookup_saved_key(tagged)).toEqual({
      fingerprint: "fp_key",
      conflict: false,
      owner: true,
    });
  });

  it("asks again before the kept key is used", async () => {
    await save_differing_records();
    h.store.set(await current_name(), {
      fingerprint: "fp_key",
      pinned_at: 2,
      confirmed: true,
      saved_late: false,
      retired: ["fp_old"],
    });

    expect(await trust_recipient_keys(contact, identity, null)).toBe("trusted");
    expect(await lookup_owner_key_pin(contact)).toMatchObject({
      fingerprint: "fp_key",
      conflict: false,
      late: true,
    });
  });
});
