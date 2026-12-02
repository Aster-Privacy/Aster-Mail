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
  storage: new Map<string, unknown>(),
  delete_mock: vi.fn(),
  get_mock: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: (...args: unknown[]) => h.get_mock(...args),
    post: vi.fn(),
    delete: (...args: unknown[]) => h.delete_mock(...args),
  },
}));

vi.mock("./memory_key_store", () => ({
  has_vault_in_memory: () => true,
}));

vi.mock("./storage_write_key", () => ({
  load_storage_write_key_bytes: async () => new Uint8Array(32),
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_get: async (key: string) => h.storage.get(key) ?? null,
  encrypted_has: async (key: string) => h.storage.has(key),
  encrypted_set: async (key: string, value: unknown) => {
    h.storage.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_delete: async (key: string) => {
    h.storage.delete(key);
  },
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "u1",
}));

import { consume_ec_prekey, ec_prekey_consumer } from "./ec_prekey_consumed";
import { load_ec_one_time_secret } from "./ec_prekey_store";
import { prekey_accepts } from "./prekey_consumed_log";

describe("one-time ec prekey consumption", () => {
  beforeEach(() => {
    h.delete_mock.mockReset();
    h.get_mock.mockReset();
    h.get_mock.mockResolvedValue({ error: "not found", code: "NOT_FOUND" });
    h.delete_mock.mockResolvedValue({ data: { deleted: true } });
  });

  it("remembers the opening message that used a key and refuses another", async () => {
    await consume_ec_prekey(41, "eph-a");

    const consumer = await ec_prekey_consumer(41);

    expect(consumer).toBe("eph-a");
    expect(prekey_accepts(consumer, "eph-a")).toBe(true);
    expect(prekey_accepts(consumer, "eph-b")).toBe(false);
    expect(await ec_prekey_consumer(42)).toBeNull();
  });

  it("drops the local secret and retries the server delete", async () => {
    h.storage.set("ec_one_time_prekey_secret_u1_51", { key_id: 51, d: "AQID" });
    h.delete_mock
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ error: "busy", code: "INTERNAL" })
      .mockResolvedValueOnce({ data: { deleted: true } });

    await consume_ec_prekey(51, "eph-a");

    expect(h.storage.has("ec_one_time_prekey_secret_u1_51")).toBe(false);
    expect(h.delete_mock).toHaveBeenCalledTimes(3);
    expect(h.delete_mock).toHaveBeenCalledWith("/crypto/v1/keys/ec-prekeys/51");
  });

  it("never asks the server for a key it already used", async () => {
    expect(await load_ec_one_time_secret(61, false)).toBeNull();
    expect(h.get_mock).not.toHaveBeenCalled();
  });
});
