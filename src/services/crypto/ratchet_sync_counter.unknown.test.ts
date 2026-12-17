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
import { describe, it, expect, vi, beforeEach } from "vitest";

const h = vi.hoisted(() => ({
  get: vi.fn(),
  set: vi.fn(),
  has: vi.fn(),
  key: true,
  owner: "user-1" as string | null,
  current: "user-1",
}));

vi.mock("./memory_key_store", () => ({
  has_vault_in_memory: () => true,
  get_vault_owner_id: () => h.owner,
}));

vi.mock("./storage_write_key", async (actual) => ({
  ...(await actual<typeof import("./storage_write_key")>()),
  load_storage_write_key_bytes: async () =>
    h.key ? new Uint8Array(32).fill(7) : null,
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_has: (name: string) => h.has(name),
}));

vi.mock("./storage_key_names", () => ({
  scoped_get: (...args: unknown[]) => h.get(...args),
  scoped_set: (...args: unknown[]) => h.set(...args),
  scoped_storage_name: async (prefix: string, uid: string, id: string) =>
    `${prefix}${uid}_${id}`,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.current,
}));

import {
  raise_sync_counter,
  read_known_sync_counter,
  SyncCounterUnknownError,
} from "./ratchet_sync_counter";
import {
  account_write_epoch,
  begin_account_write_block,
  end_account_write_block,
  reset_account_write_gate,
} from "./account_write_gate";

describe("reading the sync counter for a send", () => {
  beforeEach(() => {
    h.get.mockReset();
    h.set.mockReset();
    h.has.mockReset();
    h.key = true;
    h.owner = "user-1";
    h.current = "user-1";
  });

  it("reports zero only when no counter was ever stored", async () => {
    h.get.mockResolvedValue(null);
    h.has.mockResolvedValue(false);

    await expect(read_known_sync_counter("p_", "conv")).resolves.toBe(0);
  });

  it("treats a stored counter that cannot be read as unknown", async () => {
    h.get.mockResolvedValue(null);
    h.has.mockResolvedValue(true);

    await expect(read_known_sync_counter("p_", "conv")).rejects.toBeInstanceOf(
      SyncCounterUnknownError,
    );
  });

  it("treats a failed read as unknown", async () => {
    h.get.mockRejectedValue(new Error("storage unavailable"));

    await expect(read_known_sync_counter("p_", "conv")).rejects.toThrow();
  });

  it("treats a missing storage key as unknown", async () => {
    h.key = false;

    await expect(read_known_sync_counter("p_", "conv")).rejects.toBeInstanceOf(
      SyncCounterUnknownError,
    );
  });

  it("reports a refused counter write", async () => {
    h.get.mockResolvedValue(1);
    h.set.mockRejectedValue(new Error("quota exceeded"));

    await expect(raise_sync_counter("p_", "conv", 2)).rejects.toThrow();
  });

  it("drops a counter raise when the account starts removal during the read", async () => {
    reset_account_write_gate();
    h.get.mockImplementation(async () => {
      begin_account_write_block("user-1");

      return 1;
    });

    await raise_sync_counter("p_", "conv", 2);
    end_account_write_block("user-1");

    expect(h.set).not.toHaveBeenCalled();
  });

  it("drops a counter raise when a removal ran while it was in flight", async () => {
    reset_account_write_gate();
    h.get.mockImplementation(async () => {
      begin_account_write_block("user-1");
      end_account_write_block("user-1");

      return 1;
    });

    await raise_sync_counter("p_", "conv", 2);

    expect(h.set).not.toHaveBeenCalled();
  });

  it("files nothing under another account when the current account changes", async () => {
    reset_account_write_gate();
    h.get.mockResolvedValue(1);
    h.current = "user-2";

    await raise_sync_counter("p_", "conv", 2);

    expect(h.set).not.toHaveBeenCalled();
  });

  it("gates the raise on the account it was started for", async () => {
    reset_account_write_gate();
    h.get.mockResolvedValue(1);

    const since = account_write_epoch();

    h.owner = "user-2";
    h.current = "user-2";
    begin_account_write_block("user-1");

    await raise_sync_counter("p_", "conv", 2, since, "user-1");
    end_account_write_block("user-1");

    expect(h.set).not.toHaveBeenCalled();
  });

  it("writes the raise for the account that owns it", async () => {
    reset_account_write_gate();
    h.get.mockResolvedValue(1);

    await raise_sync_counter("p_", "conv", 2);

    expect(h.set).toHaveBeenCalledTimes(1);
    expect(h.set.mock.calls[0]?.[1]).toBe("user-1");
  });
});
