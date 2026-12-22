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
  unreadable: new Set<string>(),
  refuse_deletes: false,
  uid: "u1" as string | null,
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
  encrypted_get: async (key: string) =>
    h.unreadable.has(key) ? null : (h.storage.get(key) ?? null),
  encrypted_has: async (key: string) =>
    h.unreadable.has(key) || h.storage.has(key),
  encrypted_set: async (key: string, value: unknown) => {
    h.storage.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_update: async (
    key: string,
    build: (current: unknown) => unknown,
  ) => {
    h.storage.set(
      key,
      JSON.parse(JSON.stringify(build(h.storage.get(key) ?? null))),
    );
  },
  encrypted_delete: async (key: string) => {
    if (h.refuse_deletes) throw new Error("storage busy");
    h.storage.delete(key);
  },
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.uid,
}));

import {
  consume_ec_prekey,
  ec_prekey_consumer,
  load_unused_ec_one_time_secret,
  retry_ec_prekey_deletes,
} from "./ec_prekey_consumed";
import {
  capture_decrypt_readiness,
  is_definitive_failure,
  settle_decrypt_failure,
} from "./decrypt_readiness";
import { load_ec_one_time_secret } from "./ec_prekey_store";
import {
  MAX_PREKEY_CONSUMED_ENTRIES,
  PREKEY_EVICTED_CONSUMER,
  PrekeyConsumedLogUnreadableError,
  prekey_accepts,
  prekey_consumed_log,
} from "./prekey_consumed_log";

describe("one-time ec prekey consumption", () => {
  beforeEach(() => {
    h.delete_mock.mockReset();
    h.refuse_deletes = false;
    h.get_mock.mockReset();
    h.get_mock.mockResolvedValue({ error: "not found", code: "NOT_FOUND" });
    h.delete_mock.mockResolvedValue({ data: { deleted: true } });
    h.unreadable.clear();
    h.uid = "u1";
  });

  it("removes a used secret later when the first local delete fails", async () => {
    const stored = "ec_one_time_prekey_secret_u1_611";

    h.storage.set(stored, { key_id: 611, secret_key_b64: "AQID" });
    h.refuse_deletes = true;
    await consume_ec_prekey(611, "eph-a");
    expect(h.storage.has(stored)).toBe(true);

    h.refuse_deletes = false;
    await retry_ec_prekey_deletes();
    expect(h.storage.has(stored)).toBe(false);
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

  it("throws a retryable error and never fetches from the server when the log is unreadable", async () => {
    h.unreadable.add("ec_prekey_consumed_u1");
    h.get_mock.mockResolvedValue({ data: { key_id: 71, d: "AQID" } });
    const before = capture_decrypt_readiness();

    const caught = await load_unused_ec_one_time_secret(71, "eph-a").catch(
      (error: unknown) => error,
    );

    expect(caught).toBeInstanceOf(PrekeyConsumedLogUnreadableError);
    expect(h.get_mock).not.toHaveBeenCalled();
    expect(is_definitive_failure(before)).toBe(true);
    expect(settle_decrypt_failure("m71", before, caught)).toBe("pending");
  });

  it("refuses to log a key when the account is unknown instead of sharing a scope", async () => {
    h.uid = null;
    h.get_mock.mockResolvedValue({ data: { key_id: 72, d: "AQID" } });
    const before = capture_decrypt_readiness();

    await expect(ec_prekey_consumer(72)).rejects.toBeInstanceOf(
      PrekeyConsumedLogUnreadableError,
    );
    const caught = await load_unused_ec_one_time_secret(72, "eph-a").catch(
      (error: unknown) => error,
    );

    expect(caught).toBeInstanceOf(PrekeyConsumedLogUnreadableError);
    expect(h.get_mock).not.toHaveBeenCalled();
    expect(is_definitive_failure(before)).toBe(true);
    expect(settle_decrypt_failure("m72", before, caught)).toBe("pending");
    expect([...h.storage.keys()].some((key) => key.includes("unknown"))).toBe(
      false,
    );
  });

  it("keeps refusing a key after it falls out of the consumed list", async () => {
    h.uid = "u-evict";
    await consume_ec_prekey(900_000, "eph-first");

    h.storage.set(
      "ec_prekey_consumed_u-evict",
      Array.from({ length: MAX_PREKEY_CONSUMED_ENTRIES - 1 }, (_, i) => [
        String(1_000_000 + i),
        `eph-${i}`,
      ]).concat([["900000", "eph-first"]]),
    );
    await consume_ec_prekey(2_000_000, "eph-new");
    h.get_mock.mockResolvedValue({ data: { key_id: 1_000_000, d: "AQID" } });

    expect(await ec_prekey_consumer(1_000_000)).toBe(PREKEY_EVICTED_CONSUMER);
    await expect(
      load_unused_ec_one_time_secret(1_000_000, "eph-replay"),
    ).rejects.toThrow("already used");
    expect(h.get_mock).not.toHaveBeenCalled();
  });

  it("retries a failed server delete on the next consumption", async () => {
    h.uid = "u-retry";
    h.delete_mock.mockRejectedValue(new Error("offline"));

    await consume_ec_prekey(81, "eph-a");

    expect(h.storage.get("ec_prekey_consumed_u-retry_extras")).toMatchObject({
      pending: [81],
    });

    h.delete_mock.mockReset();
    h.delete_mock.mockResolvedValue({ data: { deleted: true } });

    await consume_ec_prekey(82, "eph-b");

    expect(h.delete_mock).toHaveBeenCalledWith("/crypto/v1/keys/ec-prekeys/81");
    expect(h.storage.get("ec_prekey_consumed_u-retry_extras")).toMatchObject({
      pending: [],
    });
  });

  it("saves a deferred delete when the pending list is already at the cap", async () => {
    h.uid = "u-cap";
    const full = Array.from(
      { length: MAX_PREKEY_CONSUMED_ENTRIES },
      (_, i) => 3_000_000 + i,
    );

    h.storage.set("cap_log_u-cap_extras", { evicted: [], pending: full });

    await prekey_consumed_log("cap_log_").defer_delete(91);

    const saved = h.storage.get("cap_log_u-cap_extras") as {
      pending: number[];
    };

    expect(saved.pending).toHaveLength(MAX_PREKEY_CONSUMED_ENTRIES);
    expect(saved.pending.at(-1)).toBe(91);
    expect(saved.pending).not.toContain(3_000_000);
  });
});
