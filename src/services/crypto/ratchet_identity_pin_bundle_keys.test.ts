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
  key: new Uint8Array(32).fill(7) as Uint8Array | null,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => (h.key ? new Uint8Array(h.key) : null),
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

import {
  check_and_pin_identity,
  read_recipient_pins,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  canonical_storage_name,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");

function pin_name(prefix: string, peer: string): Promise<string> {
  return canonical_storage_name(prefix, "acct-1", peer);
}

const HOUR_MS = 60 * 60 * 1000;
const T0 = Date.UTC(2026, 10, 1);

const SPK_1 = btoa("signed-prekey-1111111111111111111111");
const SPK_2 = btoa("signed-prekey-2222222222222222222222");

describe("ratchet identity pin bundle keys", () => {
  beforeEach(() => {
    h.store.clear();
    reset_storage_name_state();
    reset_contact_entry_state();
    h.key = new Uint8Array(32).fill(7);
    clear_ratchet_verification_status();
  });

  function pin(
    peer: string,
    key: string,
    signed_at: number,
    signed_prekey: string,
    endorsed = false,
  ) {
    return check_and_pin_identity(
      peer,
      key,
      !endorsed,
      true,
      false,
      null,
      true,
      signed_at,
      endorsed,
      { signed_prekey, pq_kem_public_key: null },
    );
  }

  it("refuses an older bundle that brings back replaced prekeys", async () => {
    expect(await pin("ivy", KEY_A, T0, SPK_1)).toBe("first");
    expect(await pin("ivy", KEY_A, T0 + 24 * HOUR_MS, SPK_2)).toBe("ok");
    expect(await pin("ivy", KEY_A, T0, SPK_1)).toBe("drift");
    expect(await pin("ivy", KEY_A, T0, SPK_2)).toBe("ok");
    expect(await pin("ivy", KEY_A, T0 + 24 * HOUR_MS, SPK_2)).toBe("ok");
  });

  function trust(peer: string, signed_at: number) {
    return trust_recipient_keys(peer, KEY_A, null, null, true, true, signed_at);
  }

  it("still refuses replaced prekeys after the same key is trusted again", async () => {
    await pin("lou", KEY_A, T0, SPK_1);
    await pin("lou", KEY_A, T0 + 24 * HOUR_MS, SPK_2);
    await trust("lou", T0 + 24 * HOUR_MS);

    expect(await pin("lou", KEY_A, T0, SPK_1)).toBe("drift");
  });

  it("accepts older prekeys that were trusted on purpose", async () => {
    await pin("max", KEY_A, T0, SPK_1);
    await pin("max", KEY_A, T0 + 24 * HOUR_MS, SPK_2);
    await trust("max", T0);

    expect(await pin("max", KEY_A, T0, SPK_1)).toBe("ok");
  });

  it("accepts prekeys signed within the clock skew window", async () => {
    await pin("jay", KEY_A, T0, SPK_1);
    expect(await pin("jay", KEY_A, T0 - 30 * 60 * 1000, SPK_2)).toBe("ok");
  });

  it("records an endorsed rotation as a visible identity change", async () => {
    await pin("kit", KEY_A, T0, SPK_1);
    expect(await pin("kit", KEY_B, T0 + HOUR_MS, SPK_2, true)).toBe("rotated");

    const change = (await read_recipient_pins("kit")).change;
    const stored = h.store.get(
      await pin_name("ratchet_identity_pin_", "kit"),
    ) as { rotated?: boolean };

    expect(change?.previous_fingerprint).toBeTruthy();
    expect(change?.fingerprint).not.toBe(change?.previous_fingerprint);
    expect(stored.rotated).toBeUndefined();
  });
});
