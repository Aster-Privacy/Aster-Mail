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
  key: new Uint8Array(32).fill(7),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_derived_encryption_key: () => new Uint8Array(h.key),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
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

const unreadable = vi.hoisted(() => ({ prefixes: new Set<string>() }));
const unwritable = vi.hoisted(() => ({ prefixes: new Set<string>() }));

vi.mock("./contact_entries", async (import_original) => {
  const actual = await import_original<typeof import("./contact_entries")>();

  return {
    ...actual,
    read_contact_entry: vi.fn(
      async (...args: Parameters<typeof actual.read_contact_entry>) =>
        unreadable.prefixes.has(args[0])
          ? { state: "unreadable" }
          : actual.read_contact_entry(...args),
    ),
    write_contact_entry: vi.fn(
      async (...args: Parameters<typeof actual.write_contact_entry>) => {
        if (unwritable.prefixes.has(args[0])) throw new Error("storage");

        return actual.write_contact_entry(...args);
      },
    ),
  };
});

import {
  delete_contact_entry,
  open_contact,
  read_contact_entry,
  reset_contact_entry_state,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import { reopen_first_contact_in_lock } from "./first_contact_comparison";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  first_contact_standing,
  is_identity_confirmed_by_user,
  is_only_first_contact,
} from "./ratchet_identity_pin";
import { recovery_lane_verdict } from "./recovery_lane_trust";
import { note_hand_verified_pin_in_lock } from "./sender_history_source";
import {
  FIRST_CONTACT_PREFIX,
  IDENTITY_PIN_PREFIX,
  SENDER_HISTORY_PREFIX,
  SENDER_HISTORY_SOURCE_PREFIX,
  reset_storage_name_state,
} from "./storage_key_names";

const SASHA = "sasha@astermail.org";
const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");

const print_of = (key: string) => compute_hash(base64_to_array(key));

let slot: ContactSlot;

async function pin(key: string, extra: Record<string, unknown> = {}) {
  await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
    fingerprint: await print_of(key),
    verified: true,
    pinned_at: 1,
    ...extra,
  });
}

const remember = (keys: string[]) =>
  write_contact_entry(SENDER_HISTORY_PREFIX, slot, keys);

const record = (pending: string[], confirmed: string[] = []) =>
  write_contact_entry(FIRST_CONTACT_PREFIX, slot, { pending, confirmed });

async function stored(prefix: string) {
  unreadable.prefixes.clear();

  const read = await read_contact_entry<unknown>(
    prefix,
    slot,
    () => true,
    (left) => left,
  );

  return read.state === "found" ? read.value : null;
}

const compare = (checked: string | null) =>
  with_contact_lock(slot, () =>
    note_hand_verified_pin_in_lock(SASHA, slot, checked),
  );

const clear = (compared?: string) =>
  with_contact_lock(slot, () =>
    reopen_first_contact_in_lock(SASHA, slot, compared),
  );

const unpin = () => delete_contact_entry(IDENTITY_PIN_PREFIX, slot);

beforeEach(async () => {
  h.store.clear();
  unreadable.prefixes.clear();
  unwritable.prefixes.clear();
  reset_contact_entry_state();
  reset_storage_name_state();
  slot = (await open_contact(SASHA))!;
  await pin(KEY_A);
  await remember([KEY_A]);
  await record([KEY_A]);
});

describe("a completed safety number comparison", () => {
  it("confirms the compared sender key", async () => {
    expect(await is_only_first_contact(SASHA, KEY_A)).toBe(true);

    await compare(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("confirmed");
    expect(await is_only_first_contact(SASHA, KEY_A)).toBe(false);
  });

  it("confirms the compared key when no first contact was recorded", async () => {
    await record([]);

    await compare(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("confirmed");
  });

  it("leaves a second key from the same sender unconfirmed", async () => {
    await remember([KEY_A, KEY_B]);
    await record([KEY_A, KEY_B]);

    await compare(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("confirmed");
    expect(await first_contact_standing(SASHA, KEY_B)).toBe("pending");
  });

  it("confirms nothing when the pin changed after it was checked", async () => {
    const checked = await print_of(KEY_A);

    await remember([KEY_A, KEY_B]);
    await record([KEY_A, KEY_B]);
    await pin(KEY_B);

    await compare(checked);

    expect(await stored(FIRST_CONTACT_PREFIX)).toEqual({
      pending: [KEY_A, KEY_B],
      confirmed: [],
    });
    expect(await stored(SENDER_HISTORY_SOURCE_PREFIX)).toBeNull();
  });

  it("confirms the only received key when nothing is pinned", async () => {
    await unpin();

    await compare(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("confirmed");
    expect(await is_only_first_contact(SASHA, KEY_A)).toBe(false);
  });

  it("confirms nothing without a pin when two keys were received", async () => {
    await unpin();
    await remember([KEY_A, KEY_B]);
    await record([KEY_A, KEY_B]);

    await compare(await print_of(KEY_A));

    expect(await stored(FIRST_CONTACT_PREFIX)).toEqual({
      pending: [KEY_A, KEY_B],
      confirmed: [],
    });
    expect(await stored(SENDER_HISTORY_SOURCE_PREFIX)).toBeNull();
  });

  it("confirms nothing without a pin when another key was compared", async () => {
    await unpin();

    await compare(await print_of(KEY_B));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
  });

  it("leaves the key unconfirmed when the comparison covered no key", async () => {
    await unpin();
    await compare(null);

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
    expect(await stored(SENDER_HISTORY_SOURCE_PREFIX)).toBeNull();
  });

  it.each([
    ["first contact record", FIRST_CONTACT_PREFIX],
    ["history source", SENDER_HISTORY_SOURCE_PREFIX],
  ])(
    "fails and confirms nothing when the %s is not saved",
    async (_name, prefix) => {
      unwritable.prefixes.add(prefix);

      await expect(compare(await print_of(KEY_A))).rejects.toThrow();
      expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
    },
  );

  it("confirms nothing for a rotated pin", async () => {
    await pin(KEY_A, { rotated: true });

    await compare(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
  });

  it("confirms nothing for a key this device does not remember", async () => {
    await remember([KEY_B]);

    await compare(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
  });

  it.each([
    ["pin", IDENTITY_PIN_PREFIX],
    ["sender history", SENDER_HISTORY_PREFIX],
    ["first contact record", FIRST_CONTACT_PREFIX],
    ["history source", SENDER_HISTORY_SOURCE_PREFIX],
  ])(
    "fails without writing when the %s cannot be read",
    async (_name, prefix) => {
      await record([KEY_A], [KEY_B]);
      unreadable.prefixes.add(prefix);

      await expect(compare(await print_of(KEY_A))).rejects.toThrow();
      expect(await stored(FIRST_CONTACT_PREFIX)).toEqual({
        pending: [KEY_A],
        confirmed: [KEY_B],
      });
      expect(await stored(SENDER_HISTORY_SOURCE_PREFIX)).toBeNull();
    },
  );
});

describe("clearing a safety number verification", () => {
  it("makes the pinned key a first contact again", async () => {
    await compare(await print_of(KEY_A));
    await clear();

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
    expect(await is_only_first_contact(SASHA, KEY_A)).toBe(true);
  });

  it("reopens the pinned key after the pin rotated", async () => {
    await compare(await print_of(KEY_A));
    await pin(KEY_A, { rotated: true });
    await clear();

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
  });

  it("reopens the compared key and the current one after the pin moved", async () => {
    await compare(await print_of(KEY_A));
    await remember([KEY_A, KEY_B]);
    await record([], [KEY_A, KEY_B]);
    await pin(KEY_B);
    await clear(await print_of(KEY_A));

    expect(await first_contact_standing(SASHA, KEY_A)).toBe("pending");
    expect(await first_contact_standing(SASHA, KEY_B)).toBe("pending");
  });

  it("reopens the compared key when nothing is pinned", async () => {
    await unpin();
    await compare(await print_of(KEY_A));
    await clear(await print_of(KEY_A));

    expect(await is_only_first_contact(SASHA, KEY_A)).toBe(true);
  });

  it("reopens the compared key and fails when the pin cannot be read", async () => {
    await record([], [KEY_A]);
    unreadable.prefixes.add(IDENTITY_PIN_PREFIX);

    await expect(clear(await print_of(KEY_A))).rejects.toThrow();
    expect(await stored(FIRST_CONTACT_PREFIX)).toEqual({
      pending: [KEY_A],
      confirmed: [],
    });
  });

  it("keeps the other confirmed keys", async () => {
    await record([], [KEY_B, KEY_A]);
    await clear();

    expect(await stored(FIRST_CONTACT_PREFIX)).toEqual({
      pending: [KEY_A],
      confirmed: [KEY_B],
    });
  });

  it.each([
    ["pin", IDENTITY_PIN_PREFIX],
    ["first contact record", FIRST_CONTACT_PREFIX],
  ])("fails without writing when the %s cannot be read", async (_n, prefix) => {
    await record([], [KEY_A]);
    unreadable.prefixes.add(prefix);

    await expect(clear()).rejects.toThrow();
    expect(await stored(FIRST_CONTACT_PREFIX)).toEqual({
      pending: [],
      confirmed: [KEY_A],
    });
  });
});

describe("a recovery copy after a comparison", () => {
  const verdict = async (
    key: string,
    extra: Partial<Parameters<typeof recovery_lane_verdict>[0]> = {},
  ) =>
    recovery_lane_verdict({
      binding: "transcript",
      freshness: "fresh",
      continuity: "new",
      user_confirmed: await is_identity_confirmed_by_user(SASHA, key),
      sender_pin: "pinned",
      ...extra,
    });

  it("is accepted only for the compared key", async () => {
    await remember([KEY_A, KEY_B]);
    await record([KEY_A, KEY_B]);

    expect(await verdict(KEY_A)).toBe("unconfirmed");

    await compare(await print_of(KEY_A));

    expect(await verdict(KEY_A)).toBe("confirmed");
    expect(await verdict(KEY_B)).toBe("unconfirmed");
  });

  it("stays unconfirmed when replayed or without its commitment", async () => {
    await compare(await print_of(KEY_A));

    expect(await verdict(KEY_A)).toBe("confirmed");
    expect(await verdict(KEY_A, { freshness: "replayed" })).toBe("unconfirmed");
    expect(await verdict(KEY_A, { commitment: "missing" })).toBe("unconfirmed");
    expect(await verdict(KEY_A, { commitment: "refused" })).toBe("refused");
    expect(await verdict(KEY_A, { binding: "none" })).toBe("refused");
  });
});
