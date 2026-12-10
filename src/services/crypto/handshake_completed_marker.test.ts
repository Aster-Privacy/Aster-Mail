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
  key: new Uint8Array(32).fill(7),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(h.key),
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

import { with_contact_lock } from "@/services/crypto/contact_entries";
import { note_completed_handshake } from "@/services/crypto/handshake_keys/completed_handshake";
import {
  adopt_endorsed_identity_in_lock,
  check_and_pin_identity,
  open_pin_contact,
  read_peer_downgrade_floor,
  settle_account_bound_opening,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  merge_identity_pins,
  type StoredIdentityPin,
} from "@/services/crypto/ratchet_pin_records";
import {
  canonical_storage_name,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";

const PEER = "alice@astermail.org";
const OWN = "me@astermail.org";
const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");

async function pin_name(): Promise<string> {
  return canonical_storage_name("ratchet_identity_pin_", "acct-1", PEER);
}

async function stored_pin(): Promise<StoredIdentityPin> {
  return h.store.get(await pin_name()) as StoredIdentityPin;
}

function pin(identity_key = KEY_A, x3dh: number | null = 5) {
  return check_and_pin_identity(
    PEER,
    identity_key,
    true,
    true,
    false,
    x3dh,
    true,
  );
}

beforeEach(() => {
  h.store.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("completed account bound handshake marker", () => {
  it("is not written by an advertised version", async () => {
    await pin();

    expect((await stored_pin()).x3dh_seen).toBe(5);
    expect((await stored_pin()).x3dh_completed).toBeUndefined();
  });

  it("is written after an account bound start", async () => {
    await pin();
    await note_completed_handshake(PEER, KEY_A, 5);

    expect((await stored_pin()).x3dh_completed).toBe(true);
  });

  it("is not written for a lower start, another key or an unknown contact", async () => {
    await note_completed_handshake(PEER, KEY_A, 5);
    expect(await stored_pin()).toBeUndefined();

    await pin();

    for (const version of [undefined, 1, 2, 3, 4]) {
      await note_completed_handshake(PEER, KEY_A, version);
    }

    await note_completed_handshake(PEER, KEY_B, 5);

    expect((await stored_pin()).x3dh_completed).toBeUndefined();
  });

  it("never throws when the pin cannot be read", async () => {
    await expect(
      note_completed_handshake("", KEY_A, 5),
    ).resolves.toBeUndefined();
    await expect(
      note_completed_handshake(PEER, "not base64 %%%", 5),
    ).resolves.toBeUndefined();
  });

  it("is written after an authenticated account bound opening", async () => {
    await pin();

    expect(await settle_account_bound_opening(PEER, OWN, KEY_A, 1000)).toBe(
      "recorded",
    );
    expect((await stored_pin()).x3dh_completed).toBe(true);
  });

  it("is added to a pin that already covers the opening", async () => {
    await pin();
    await settle_account_bound_opening(PEER, OWN, KEY_A, 1000);

    const { x3dh_completed: _completed, ...older } = await stored_pin();

    h.store.set(await pin_name(), older);
    reset_contact_entry_state();

    expect(await settle_account_bound_opening(PEER, OWN, KEY_A, 2000)).toBe(
      "covered",
    );
    expect((await stored_pin()).x3dh_completed).toBe(true);
    expect((await stored_pin()).x3dh_bound_at).toEqual(older.x3dh_bound_at);
  });

  it("is not written by an opening for another key", async () => {
    await pin();

    expect(await settle_account_bound_opening(PEER, OWN, KEY_B, 1000)).toBe(
      "refused",
    );
    expect((await stored_pin()).x3dh_completed).toBeUndefined();
  });

  it("stays when the pin is rewritten", async () => {
    await pin(KEY_A, null);
    await note_completed_handshake(PEER, KEY_A, 5);

    await pin(KEY_A, 5);
    expect((await stored_pin()).x3dh_completed).toBe(true);

    await expect(pin(KEY_B)).resolves.toBe("rotated");
    expect((await stored_pin()).x3dh_completed).toBe(true);

    await trust_recipient_keys(PEER, KEY_A, null);
    expect((await stored_pin()).x3dh_completed).toBe(true);

    const slot = (await open_pin_contact(PEER))!;

    await with_contact_lock(slot, () =>
      adopt_endorsed_identity_in_lock(slot, KEY_B),
    );
    expect((await stored_pin()).x3dh_completed).toBe(true);
  });

  it("stays when two copies of a pin are merged", () => {
    const plain = { fingerprint: "a", verified: true, pinned_at: 1 };
    const marked = { ...plain, x3dh_completed: true as const };

    expect(merge_identity_pins(plain, marked).x3dh_completed).toBe(true);
    expect(merge_identity_pins(marked, plain).x3dh_completed).toBe(true);
    expect(merge_identity_pins(plain, plain)).not.toHaveProperty(
      "x3dh_completed",
    );
  });

  it("keeps the advertised version apart from the send floor", async () => {
    const keys = { signed_prekey: "spk", x3dh_max_version: 5 };
    const pin_advertised = (identity_key: string, signed: number | null) =>
      check_and_pin_identity(
        PEER,
        identity_key,
        true,
        true,
        false,
        signed,
        true,
        null,
        false,
        keys as Parameters<typeof check_and_pin_identity>[9],
      );

    await pin_advertised(KEY_A, null);
    expect((await stored_pin()).x3dh_advertised).toBeUndefined();

    await pin_advertised(KEY_A, 2);
    expect(await read_peer_downgrade_floor(PEER)).toMatchObject({
      x3dh_version: 5,
      x3dh_send_floor: 2,
    });

    await expect(pin_advertised(KEY_B, 2)).resolves.toBe("rotated");
    await trust_recipient_keys(PEER, KEY_A, null);
    expect(await read_peer_downgrade_floor(PEER)).toMatchObject({
      x3dh_version: 5,
      x3dh_send_floor: 2,
    });
  });

  it("raises the send floor to a started version of a signed bundle only", async () => {
    await pin(KEY_A, 2);
    await note_completed_handshake(PEER, KEY_A, 3, false);
    await note_completed_handshake(PEER, KEY_A, 2, true);
    expect((await stored_pin()).x3dh_seen).toBe(2);

    await note_completed_handshake(PEER, KEY_A, 4, true);
    expect((await stored_pin()).x3dh_seen).toBe(3);
    expect((await stored_pin()).x3dh_completed).toBeUndefined();
  });

  it("does not change what is read back for a contact", async () => {
    await pin(KEY_A, null);

    const before = await read_peer_downgrade_floor(PEER);

    await note_completed_handshake(PEER, KEY_A, 5);

    expect(await read_peer_downgrade_floor(PEER)).toEqual(before);
  });
});
