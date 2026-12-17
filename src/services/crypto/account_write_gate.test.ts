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

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(5),
}));

import {
  encrypted_clear_all,
  encrypted_get,
  encrypted_set,
  encrypted_set_if_absent,
  encrypted_update,
} from "./encrypted_storage";
import {
  begin_account_write_block,
  end_account_write_block,
  reset_account_write_gate,
} from "./account_write_gate";

const database = create_transactional_indexed_db();

Object.assign(globalThis.indexedDB, {
  open: database.factory.open,
  deleteDatabase: database.factory.deleteDatabase,
});

const master = {} as CryptoKey;
const REMOVED = "6f0c2d1e-9a7b-4c3d-8e5f-1a2b3c4d5e6f";
const KEPT = "0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9";

describe("writes for an account that is being removed", () => {
  beforeEach(async () => {
    reset_account_write_gate();
    await encrypted_clear_all();
  });

  it("drops a write that started before the removal began", async () => {
    const removed_key = `ratchet_sync_floor_${REMOVED}_h1_aaaa`;
    const kept_key = `ratchet_sync_floor_${KEPT}_h1_aaaa`;
    const pending = encrypted_set(removed_key, { value: 1 }, master);
    const other = encrypted_set(kept_key, { value: 2 }, master);

    begin_account_write_block(REMOVED);
    await Promise.all([pending, other]);
    end_account_write_block(REMOVED);

    expect(await encrypted_get(removed_key, master)).toBeNull();
    expect(await encrypted_get(kept_key, master)).toEqual({ value: 2 });
  });

  it("refuses a first write and an update for the removed account", async () => {
    const first_key = `ratchet_sync_sealed_${REMOVED}_h1_bbbb`;
    const update_key = `ratchet_sync_counter_${REMOVED}_h1_cccc`;
    const first = encrypted_set_if_absent(first_key, { value: 1 }, master);
    const update = encrypted_update(update_key, () => ({ value: 3 }), master);

    begin_account_write_block(REMOVED);

    await expect(first).resolves.toBe(false);
    await update;
    end_account_write_block(REMOVED);

    expect(await encrypted_get(first_key, master)).toBeNull();
    expect(await encrypted_get(update_key, master)).toBeNull();
  });

  it("drops a write that started during the removal even after it ends", async () => {
    const key = `ratchet_sync_floor_${REMOVED}_h1_dddd`;

    begin_account_write_block(REMOVED);

    const pending = encrypted_set(key, { value: 1 }, master);

    end_account_write_block(REMOVED);
    await pending;

    expect(await encrypted_get(key, master)).toBeNull();
  });

  it("keeps blocking a removed account whose keys are still open", async () => {
    const key = `ratchet_sync_floor_${REMOVED}_h1_eeee`;

    begin_account_write_block(REMOVED);
    end_account_write_block(REMOVED, { keep_blocked: true });
    await encrypted_set(key, { value: 1 }, master);

    expect(await encrypted_get(key, master)).toBeNull();
  });

  it("accepts writes for the account once it signs in again", async () => {
    const key = `ratchet_sync_floor_${REMOVED}_h1_ffff`;

    begin_account_write_block(REMOVED);
    end_account_write_block(REMOVED);
    await encrypted_set(key, { value: 4 }, master);

    expect(await encrypted_get(key, master)).toEqual({ value: 4 });
  });
});
