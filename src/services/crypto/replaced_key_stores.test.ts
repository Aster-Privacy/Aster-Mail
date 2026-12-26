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
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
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
  acknowledge_identity_change,
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  read_recipient_pins,
  replace_owner_key_pin,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  clear_ratchet_verification_status,
  get_peer_identity_event,
} from "@/services/crypto/ratchet_verification_status";
import {
  IDENTITY_CHANGE_PREFIX,
  IDENTITY_PIN_PREFIX,
  IDENTITY_UNTRUSTED_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  canonical_storage_name,
  forget_stored_names,
  reset_storage_name_state,
  scoped_storage_name,
} from "@/services/crypto/storage_key_names";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const KEY_C = btoa("identity-key-cccccccccccccccccccccccc");
const KEY_D = btoa("identity-key-dddddddddddddddddddddddd");
const PLAIN = "ab@astermail.org";
const DOTTED = "a.b@astermail.org";

const fingerprint_of = (key: string) => compute_hash(base64_to_array(key));

function current_name(prefix: string): Promise<string> {
  return canonical_storage_name(prefix, "acct-1", PLAIN);
}

function earlier_name(prefix: string): Promise<string> {
  return scoped_storage_name(prefix, "acct-1", DOTTED);
}

function place(name: string, value: unknown): string {
  h.store.set(name, value);
  forget_stored_names();
  reset_contact_entry_state();

  return name;
}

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
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("trust over records that cannot be read", () => {
  it("refuses and keeps an unreadable identity pin", async () => {
    await replace_a_with_b();

    const name = await current_name(IDENTITY_PIN_PREFIX);

    h.unreadable.add(name);

    const before = snapshot_store();

    await expect(
      trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
    ).resolves.toBe("unreadable");
    expect(snapshot_store()).toBe(before);
    expect(h.unreadable.has(name)).toBe(true);
  });

  it("refuses and keeps an unreadable pending change", async () => {
    await replace_a_with_b();

    const name = await current_name(IDENTITY_CHANGE_PREFIX);

    expect(h.store.has(name)).toBe(true);
    h.unreadable.add(name);

    const before = snapshot_store();

    await expect(
      trust_recipient_keys(PLAIN, KEY_C, null, null, false, true),
    ).resolves.toBe("unreadable");
    expect(snapshot_store()).toBe(before);
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_B));
  });
});

describe("replaced keys across conflicting stored entries", () => {
  async function seed_conflict(): Promise<void> {
    place(await current_name(IDENTITY_PIN_PREFIX), {
      fingerprint: await fingerprint_of(KEY_B),
      verified: false,
      pinned_at: 1,
      retired: [await fingerprint_of(KEY_A)],
    });
    place(await earlier_name(IDENTITY_PIN_PREFIX), {
      fingerprint: await fingerprint_of(KEY_C),
      verified: false,
      pinned_at: 2,
      retired: [await fingerprint_of(KEY_D)],
    });
  }

  it("remembers the replaced keys of every entry", async () => {
    await seed_conflict();

    const pins = await read_recipient_pins(PLAIN);

    expect(pins.health).toBe("conflict");
    expect(pins.retired).toEqual(
      expect.arrayContaining([
        await fingerprint_of(KEY_A),
        await fingerprint_of(KEY_D),
      ]),
    );
  });

  for (const [label, key] of [
    ["first", KEY_A],
    ["second", KEY_D],
  ] as const) {
    it(`refuses a key replaced in the ${label} entry`, async () => {
      await seed_conflict();

      await expect(
        trust_recipient_keys(PLAIN, key, null, null, false, true),
      ).resolves.toBe("retired");
    });
  }
});

describe("replaced owner keys", () => {
  it("remembers a replaced owner key when trust moves to a new one", async () => {
    await check_owner_key_pin(PLAIN, "old");

    await expect(replace_owner_key_pin(PLAIN, "new")).resolves.toBe("trusted");

    const pins = await read_recipient_pins(PLAIN);

    expect(pins.owner_fingerprint).toBe("fp_new");
    expect(pins.owner_retired).toEqual(["fp_old"]);
  });

  it("refuses to return to a replaced owner key", async () => {
    await check_owner_key_pin(PLAIN, "old");
    await replace_owner_key_pin(PLAIN, "new");

    const before = snapshot_store();

    await expect(replace_owner_key_pin(PLAIN, "old")).resolves.toBe("retired");
    expect(snapshot_store()).toBe(before);
    expect(await lookup_owner_key_pin(PLAIN)).toMatchObject({
      fingerprint: "fp_new",
    });
  });

  it("refuses a replaced owner key offered with the identity key", async () => {
    await check_and_pin_identity(PLAIN, KEY_A, true);
    await trust_recipient_keys(PLAIN, KEY_A, "old");
    await trust_recipient_keys(PLAIN, KEY_A, "new");

    const before = snapshot_store();

    await expect(
      trust_recipient_keys(PLAIN, KEY_A, "old", null, false, true),
    ).resolves.toBe("retired");
    expect(snapshot_store()).toBe(before);
  });

  it("keeps the replaced owner keys of every conflicting entry", async () => {
    place(await current_name(OWNER_KEY_PIN_PREFIX), {
      fingerprint: "fp_new",
      pinned_at: 1,
      retired: ["fp_old"],
    });
    place(await earlier_name(OWNER_KEY_PIN_PREFIX), {
      fingerprint: "fp_other",
      pinned_at: 2,
      retired: ["fp_older"],
    });

    await expect(replace_owner_key_pin(PLAIN, "old")).resolves.toBe("retired");
    await expect(replace_owner_key_pin(PLAIN, "older")).resolves.toBe(
      "retired",
    );
  });

  it("still trusts an owner key that was never replaced", async () => {
    await check_owner_key_pin(PLAIN, "old");
    await replace_owner_key_pin(PLAIN, "new");

    await expect(replace_owner_key_pin(PLAIN, "newest")).resolves.toBe(
      "trusted",
    );
    await expect(replace_owner_key_pin(PLAIN, "newest")).resolves.toBe(
      "trusted",
    );
  });
});

describe("conflicting entries without an identity key", () => {
  it("keeps the replaced keys of every entry", async () => {
    place(await current_name(IDENTITY_PIN_PREFIX), {
      fingerprint: await fingerprint_of(KEY_B),
      verified: false,
      pinned_at: 1,
      retired: [await fingerprint_of(KEY_A)],
    });
    place(await earlier_name(IDENTITY_PIN_PREFIX), {
      fingerprint: await fingerprint_of(KEY_C),
      verified: false,
      pinned_at: 2,
      retired: [await fingerprint_of(KEY_D)],
    });

    await trust_recipient_keys(PLAIN, null, "owner", null, false, true);
    reset_contact_entry_state();

    for (const key of [KEY_A, KEY_D]) {
      await expect(
        trust_recipient_keys(PLAIN, key, null, null, false, true),
      ).resolves.toBe("retired");
    }
  });
});

describe("earlier entries that cannot be read", () => {
  it("refuses while an earlier entry of this account cannot be read", async () => {
    await replace_a_with_b();

    const name = place(await earlier_name(IDENTITY_PIN_PREFIX), {
      fingerprint: await fingerprint_of(KEY_C),
      verified: false,
      pinned_at: 2,
      retired: [await fingerprint_of(KEY_D)],
    });

    h.unreadable.add(name);

    const before = snapshot_store();

    await expect(
      trust_recipient_keys(PLAIN, KEY_D, null, null, false, true),
    ).resolves.toBe("unreadable");
    expect(snapshot_store()).toBe(before);
  });

  it("skips and keeps a shared earlier entry that cannot be read", async () => {
    await replace_a_with_b();

    const name = place(`${IDENTITY_PIN_PREFIX}${PLAIN}`, {
      fingerprint: await fingerprint_of(KEY_A),
      verified: false,
      pinned_at: 1,
    });

    h.unreadable.add(name);

    await expect(
      trust_recipient_keys(PLAIN, KEY_A, null, null, false, true),
    ).resolves.toBe("retired");
    await expect(
      trust_recipient_keys(PLAIN, KEY_C, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(h.store.has(name)).toBe(true);
  });

  it("lets a confirmed key take over from a shared entry that cannot be read", async () => {
    const name = place(`${IDENTITY_PIN_PREFIX}${PLAIN}`, {
      fingerprint: await fingerprint_of(KEY_A),
      verified: false,
      pinned_at: 1,
    });

    h.unreadable.add(name);

    await expect(trust_recipient_keys(PLAIN, KEY_B, null)).resolves.toBe(
      "unreadable",
    );
    await expect(
      trust_recipient_keys(PLAIN, KEY_B, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(await pinned_fingerprint()).toBe(await fingerprint_of(KEY_B));
    expect((await read_recipient_pins(PLAIN)).health).toBe("settled");
    expect(h.store.has(name)).toBe(true);
  });

  it("reports an untrusted flag that cannot be read until the key is confirmed", async () => {
    await check_and_pin_identity(PLAIN, KEY_A);

    h.unreadable.add(
      place(await current_name(IDENTITY_UNTRUSTED_PREFIX), {
        flagged_at: 1,
        version: 2,
      }),
    );

    expect((await read_recipient_pins(PLAIN)).flagged).toBe(true);

    await trust_recipient_keys(PLAIN, KEY_A, null, null, false, true);

    expect((await read_recipient_pins(PLAIN)).flagged).toBe(false);
  });

  it("keeps a key change when the pin behind it cannot be read", async () => {
    await replace_a_with_b();
    h.unreadable.add(await current_name(IDENTITY_PIN_PREFIX));

    await acknowledge_identity_change(PLAIN);

    expect((await read_recipient_pins(PLAIN)).change).not.toBeNull();
    expect(get_peer_identity_event(PLAIN)?.event).toBe("rotated");
  });
});

describe("confirming an owner key alone", () => {
  it("records the confirmation and keeps the identity change", async () => {
    await replace_a_with_b();
    await trust_recipient_keys(PLAIN, null, "owner", null, false, true);

    expect(
      h.store.get(await current_name(OWNER_KEY_PIN_PREFIX)),
    ).toMatchObject({ confirmed: true });
    expect((await read_recipient_pins(PLAIN)).change).not.toBeNull();
  });
});
