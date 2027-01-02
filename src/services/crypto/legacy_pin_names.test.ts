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
  uid: "acct-1",
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.uid,
  get_current_account: async () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => h.uid,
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

import {
  delete_contact_entry,
  open_contact_as,
  read_contact_entry,
  reset_contact_entry_state,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_saved_key,
} from "@/services/crypto/ratchet_identity_pin";
import {
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  canonical_storage_name,
  forget_stored_names,
  reset_storage_name_state,
  scoped_storage_name,
} from "@/services/crypto/storage_key_names";

const contact = "dana@customer.example";
const ACCOUNT_UUID = "11111111-2222-4333-8444-555555555555";
const OTHER_UUID = "99999999-8888-4777-8666-555555555555";

function reset_state(uid: string): void {
  h.store.clear();
  h.kinds.clear();
  h.uid = uid;
  h.kinds.set(contact, "internal");
  reset_storage_name_state();
  reset_contact_entry_state();
}

async function move_to_plain(prefix: string, address: string, to: string) {
  const source = await canonical_storage_name(prefix, h.uid, address);

  expect(h.store.has(source)).toBe(true);
  h.store.set(to, h.store.get(source));
  h.store.delete(source);
  forget_stored_names();
}

async function seed_scoped_plain_pin(uid: string): Promise<string> {
  const name = `${OWNER_KEY_PIN_PREFIX}${uid}_${contact}`;

  await check_owner_key_pin(contact, "key");
  await move_to_plain(OWNER_KEY_PIN_PREFIX, contact, name);
  reset_storage_name_state();
  reset_contact_entry_state();

  return name;
}

beforeEach(() => reset_state("acct-1"));

describe("a sender whose address repeats an account-scoped name", () => {
  for (const uid of ["acct-1", ACCOUNT_UUID]) {
    for (const forged of new Set([
      `${uid}_${contact}`,
      `${uid.toUpperCase()}_${contact}`,
      `${uid}_${contact.toUpperCase()}`,
      ` ${uid}_${contact}. `,
    ])) {
      it(`leaves the contact's earlier saved key alone for ${forged.trim()}`, async () => {
        reset_state(uid);
        const name = await seed_scoped_plain_pin(uid);

        h.kinds.set(forged.trim().toLowerCase(), "internal");
        expect(
          await check_owner_key_pin(forged, "forged", undefined, true, "mail"),
        ).toBe("first");
        expect(h.store.has(name)).toBe(true);
        expect(
          await check_owner_key_pin(contact, "forged", undefined, true, "mail"),
        ).toBe("changed");
        expect(await check_owner_key_pin(contact, "key")).toBe("ok");
      });
    }
  }

  it("leaves an identity key saved under the scoped name alone", async () => {
    const name = `${IDENTITY_PIN_PREFIX}acct-1_${contact}`;

    await check_and_pin_identity(contact, "aWRlbnRpdHk=");
    await move_to_plain(IDENTITY_PIN_PREFIX, contact, name);
    reset_storage_name_state();
    reset_contact_entry_state();

    h.kinds.set(`acct-1_${contact}`, "internal");
    expect(await check_and_pin_identity(`acct-1_${contact}`, "Zm9yZ2Vk")).toBe(
      "first",
    );
    expect(h.store.has(name)).toBe(true);
    expect(await check_and_pin_identity(contact, "Zm9yZ2Vk")).not.toBe("first");
  });

  it("never reads another account's saved key", async () => {
    reset_state(ACCOUNT_UUID);
    const name = `${OWNER_KEY_PIN_PREFIX}${OTHER_UUID}_${contact}`;

    h.store.set(name, { fingerprint: "fp_other" });
    forget_stored_names();

    expect(
      await check_owner_key_pin(
        `${OTHER_UUID}_${contact}`,
        "forged",
        undefined,
        true,
        "mail",
      ),
    ).toBe("first");
    expect(h.store.get(name)).toEqual({ fingerprint: "fp_other" });
  });

  it("keeps addresses that nest the account name apart", async () => {
    const name = await seed_scoped_plain_pin("acct-1");

    for (const forged of [
      `acct-1__${contact}`,
      `acct-1_acct-1_${contact}`,
      `_acct-1_${contact}`,
    ]) {
      h.kinds.set(forged, "internal");
      expect(await check_owner_key_pin(forged, "forged")).toBe("first");
    }
    expect(h.store.has(name)).toBe(true);
    expect(await check_owner_key_pin(contact, "key")).toBe("ok");
  });
});

describe("a key saved under an earlier plain name", () => {
  it("is still found under the account-scoped name", async () => {
    const name = await seed_scoped_plain_pin("acct-1");

    expect(
      await check_owner_key_pin(contact, "forged", undefined, true, "mail"),
    ).toBe("changed");
    expect(await check_owner_key_pin(contact, "key")).toBe("ok");
    expect(h.store.has(name)).toBe(false);
  });

  it("is still found under the name from before accounts were scoped", async () => {
    const name = `${OWNER_KEY_PIN_PREFIX}${contact}`;

    await check_owner_key_pin(contact, "key");
    await move_to_plain(OWNER_KEY_PIN_PREFIX, contact, name);
    reset_storage_name_state();
    reset_contact_entry_state();

    expect(await lookup_saved_key(contact)).toMatchObject({
      fingerprint: "fp_key",
    });
    expect(await check_owner_key_pin(contact, "forged")).toBe("changed");
  });

  it("is still found under a dotted built-in spelling", async () => {
    const address = "jdoe@astermail.org";
    const name = `${OWNER_KEY_PIN_PREFIX}acct-1_j.doe@astermail.org`;

    await check_owner_key_pin(address, "key");
    await move_to_plain(OWNER_KEY_PIN_PREFIX, address, name);
    reset_storage_name_state();
    reset_contact_entry_state();

    expect(await check_owner_key_pin("j.doe@astermail.org", "forged")).toBe(
      "changed",
    );
    expect(await check_owner_key_pin(address, "key")).toBe("ok");
  });
});

describe("a contact on an internationalized domain", () => {
  const unicode_contact = "dana@b\u00fccher.example";
  const ascii_contact = "dana@xn--bcher-kva.example";

  for (const [saved, arriving] of [
    [unicode_contact, ascii_contact],
    [ascii_contact, unicode_contact],
  ]) {
    it(`finds a key saved as ${saved} when mail arrives from ${arriving}`, async () => {
      h.kinds.set(unicode_contact, "internal");
      h.kinds.set(ascii_contact, "internal");
      await check_owner_key_pin(saved, "key");
      await move_to_plain(
        OWNER_KEY_PIN_PREFIX,
        ascii_contact,
        `${OWNER_KEY_PIN_PREFIX}acct-1_${saved}`,
      );
      reset_storage_name_state();
      reset_contact_entry_state();

      expect(
        await check_owner_key_pin(arriving, "forged", undefined, true, "mail"),
      ).toBe("changed");
      expect(await check_owner_key_pin(arriving, "key")).toBe("ok");
    });
  }

  it("finds a key saved under the Unicode form of the stored name", async () => {
    h.kinds.set(unicode_contact, "internal");
    h.kinds.set(ascii_contact, "internal");
    await check_owner_key_pin(ascii_contact, "key");

    const source = await canonical_storage_name(
      OWNER_KEY_PIN_PREFIX,
      "acct-1",
      ascii_contact,
    );
    const target = await canonical_storage_name(
      OWNER_KEY_PIN_PREFIX,
      "acct-1",
      unicode_contact,
    );

    h.store.set(target, h.store.get(source));
    h.store.delete(source);
    forget_stored_names();
    reset_contact_entry_state();

    expect(
      await check_owner_key_pin(
        ascii_contact,
        "forged",
        undefined,
        true,
        "mail",
      ),
    ).toBe("changed");
  });
});

describe("an address written with a look-alike at sign", () => {
  for (const at of ["\uff20", "\ufe6b"]) {
    it(`never saves a key for an address with U+${at.charCodeAt(0).toString(16).toUpperCase()}`, async () => {
      await check_owner_key_pin(contact, "key");
      const before = [...h.store.keys()].sort();
      const address = `dana${at}customer.example`;

      await expect(
        check_owner_key_pin(address, "forged", undefined, true, "mail"),
      ).rejects.toThrow();
      expect([...h.store.keys()].sort()).toEqual(before);
    });
  }
});

describe("a key saved under a tagged address", () => {
  const news = "dana+news@customer.example";
  const evil = "dana+evil@customer.example";
  const news_name = `${OWNER_KEY_PIN_PREFIX}acct-1_${news}`;

  async function seed_tagged_plain_pin(): Promise<void> {
    await check_owner_key_pin(news, "key");
    await move_to_plain(OWNER_KEY_PIN_PREFIX, news, news_name);
    reset_storage_name_state();
    reset_contact_entry_state();
  }

  function same_pin(left: unknown, right: unknown): boolean {
    return JSON.stringify(left) === JSON.stringify(right);
  }

  beforeEach(() => {
    h.kinds.delete(contact);
  });

  it("stays with its own address when a sibling tag sends mail", async () => {
    await seed_tagged_plain_pin();

    await check_owner_key_pin(evil, "evil", undefined, true, "mail");

    expect(h.store.get(news_name)).toMatchObject({
      fingerprint: "fp_key",
    });
    expect(
      await check_owner_key_pin(news, "evil", undefined, true, "mail"),
    ).toBe("changed");
    expect(await lookup_saved_key(news)).toMatchObject({
      fingerprint: "fp_key",
    });
  });

  for (const address of [evil, contact, "DANA+NEWS2@customer.example"]) {
    it(`is not read through a hosted slot for ${address}`, async () => {
      await seed_tagged_plain_pin();
      const slot = await open_contact_as(address, "hosted");

      expect(
        await read_contact_entry(OWNER_KEY_PIN_PREFIX, slot, same_pin),
      ).toEqual({ state: "absent" });
      expect(h.store.get(news_name)).toMatchObject({
        fingerprint: "fp_key",
      });
    });
  }

  it("is not removed when a sibling tag's key is saved or cleared", async () => {
    h.store.set(news_name, null);
    forget_stored_names();

    for (const address of [evil, contact]) {
      const slot = await open_contact_as(address, "hosted");

      await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
        fingerprint: "fp_evil",
      });
      await delete_contact_entry(OWNER_KEY_PIN_PREFIX, slot);
    }

    expect(h.store.has(news_name)).toBe(true);
  });

  for (const kind of ["hosted", "external"] as const) {
    it(`still moves to the canonical name when ${news} itself is read as ${kind}`, async () => {
      await seed_tagged_plain_pin();
      const slot = await open_contact_as(` DANA+NEWS@Customer.Example. `, kind);

      expect(
        await read_contact_entry(OWNER_KEY_PIN_PREFIX, slot, same_pin),
      ).toMatchObject({
        state: "found",
        value: { fingerprint: "fp_key" },
        conflict: false,
      });
      expect(h.store.has(news_name)).toBe(false);
    });
  }
});

describe("an address with an accented local part", () => {
  const composed = "r\u00e9my@customer.example";
  const decomposed = "re\u0301my@customer.example";

  const forms: Array<[string, (address: string) => Promise<string>]> = [
    ["plain", async (address) => `${OWNER_KEY_PIN_PREFIX}acct-1_${address}`],
    [
      "opaque",
      (address) => scoped_storage_name(OWNER_KEY_PIN_PREFIX, "acct-1", address),
    ],
    [
      "canonical",
      (address) =>
        canonical_storage_name(OWNER_KEY_PIN_PREFIX, "acct-1", address),
    ],
  ];

  for (const hosted of [false, true]) {
    for (const [label, name_for] of forms) {
      for (const [saved, arriving] of [
        [decomposed, composed],
        [composed, decomposed],
      ]) {
        const spelled = saved === composed ? "composed" : "decomposed";

        it(`finds a ${hosted ? "hosted" : "external"} key under the ${spelled} ${label} name`, async () => {
          if (hosted) h.kinds.set(composed, "internal");
          await check_owner_key_pin(composed, "key");

          const source = await canonical_storage_name(
            OWNER_KEY_PIN_PREFIX,
            "acct-1",
            composed,
          );
          const target = await name_for(saved);

          if (target !== source) {
            h.store.set(target, h.store.get(source));
            h.store.delete(source);
          }
          forget_stored_names();
          reset_storage_name_state();
          reset_contact_entry_state();

          expect(
            await check_owner_key_pin(
              arriving,
              "forged",
              undefined,
              true,
              "mail",
            ),
          ).toBe("changed");
          expect(await check_owner_key_pin(arriving, "key")).toBe("ok");
        });
      }
    }
  }
});
