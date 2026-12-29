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
import type { EncryptedVault } from "../key_manager_core";

import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  vault: null as Record<string, unknown> | null,
  rewrap: vi.fn(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-1" } }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => ({ data: {} }),
    post: async () => ({ data: {} }),
    put: async () => ({ data: {} }),
  },
}));

vi.mock("../encrypted_storage", () => ({
  rewrap_legacy_entries: state.rewrap,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => state.vault,
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/vault_cas_write")
  >()),
  write_vault_merged: async ({ next }: { next: Record<string, unknown> }) => {
    state.vault = next;

    return "written";
  },
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock_bounded: async <T>(task: () => Promise<T>) => task(),
}));

vi.mock("@/services/crypto/storage_write_key", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/storage_write_key")
  >()),
  derive_password_storage_keys: async () => [],
}));

vi.mock("./legacy_sweep", async (import_original) => ({
  ...(await import_original<typeof import("./legacy_sweep")>()),
  run_legacy_key_sweep: async () => ({
    status: "done",
    held_rows: 0,
    refused_writes: 0,
    unreadable_rows: 0,
    unsettled_ratchet_rows: 0,
  }),
}));

import { array_to_base64 } from "../base64";
import { retired_storage_kek_id } from "../retired_storage_keks";
import { start_legacy_key_sweep } from "./background";

const OLD_KEK = array_to_base64(new Uint8Array(32).fill(2));

function old_keks(): string[] {
  const keks = (state.vault?.legacy_keks ?? []) as { k: string }[];

  return keks.map((entry) => entry.k);
}

describe("retiring old storage keys after a sweep", () => {
  beforeEach(() => {
    localStorage.clear();
    state.rewrap.mockReset();
    state.vault = {
      identity_key: "identity",
      recovery_codes: [],
      data_kek: array_to_base64(new Uint8Array(32).fill(1)),
      data_kek_random: true,
      legacy_keks: [{ k: OLD_KEK, added_at: "2026-01-01T00:00:00.000Z" }],
      pending_retire_kek_ids: [
        retired_storage_kek_id(new Uint8Array(32).fill(2)),
      ],
    } as unknown as EncryptedVault as unknown as Record<string, unknown>;
  });

  it("waits until the entries saved on this device are resealed", async () => {
    state.rewrap.mockRejectedValue(new Error("interrupted"));

    await start_legacy_key_sweep("password");

    expect(state.rewrap).toHaveBeenCalled();
    expect(old_keks()).toContain(OLD_KEK);

    state.rewrap.mockResolvedValue({ changed: 1 });
    await start_legacy_key_sweep("password");

    expect(old_keks()).toContain(OLD_KEK);

    state.rewrap.mockResolvedValue({ changed: 0 });
    await start_legacy_key_sweep("password");

    expect(old_keks()).not.toContain(OLD_KEK);
  });

  it("keeps the old key while an entry on this device does not open", async () => {
    state.rewrap.mockResolvedValue({ changed: 0, unreadable: 1 });

    await start_legacy_key_sweep("password");
    await start_legacy_key_sweep("password");

    expect(old_keks()).toContain(OLD_KEK);
    expect(state.rewrap).toHaveBeenCalledTimes(1);
  });
});
