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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  vault: null as Record<string, unknown> | null,
  writes: [] as Array<{ next: Record<string, unknown>; base: unknown }>,
  status: "written" as string,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
}));

vi.mock("./vault_write_lock", () => ({
  with_vault_write_lock: <T>(fn: () => Promise<T>) => fn(),
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: vi.fn(
    async (request: { next: Record<string, unknown>; base: unknown }) => {
      h.writes.push(request);

      return { status: h.status };
    },
  ),
}));

import {
  DELIVERY_LOG_VAULT_LIMIT,
  pack_delivery_entry,
  type DeliveryEntry,
} from "./delivery_log";
import {
  flush_delivery_log,
  pending_delivery_log,
  queue_delivery_log,
  vault_delivery_log,
} from "./delivery_log_sync";
import { REPLAY_FLUSH_DELAY_MS } from "./replay_sync";

function packed(index: number, time: number, sender = 1): string {
  const entry: DeliveryEntry = {
    k: `k${String(index).padStart(21, "0")}`,
    m: `m${String(index).padStart(21, "0")}`,
    s: `s${String(sender).padStart(7, "0")}`,
    t: time,
  };

  return pack_delivery_entry(entry);
}

describe("delivery log sync", () => {
  beforeEach(async () => {
    h.vault = { identity_key: "id" };
    h.writes = [];
    h.status = "written";
    await flush_delivery_log();
    h.writes = [];
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("reads the synced log from the vault", () => {
    h.vault = { identity_key: "id", delivery_log: [packed(1, 5)] };

    expect(vault_delivery_log()).toEqual([packed(1, 5)]);

    h.vault = null;

    expect(vault_delivery_log()).toBeUndefined();
  });

  it("writes queued entries merged into the vault", async () => {
    h.vault = { identity_key: "id", delivery_log: [packed(1, 3)] };

    queue_delivery_log([packed(2, 4)]);
    queue_delivery_log([]);

    expect(await flush_delivery_log()).toBe(true);
    expect(h.writes).toHaveLength(1);
    expect(h.writes[0].base).toBe(h.vault);
    expect(h.writes[0].next.identity_key).toBe("id");
    expect(h.writes[0].next.delivery_log).toEqual([packed(1, 3), packed(2, 4)]);
    expect(pending_delivery_log()).toEqual([]);
  });

  it("holds the vault copy to its own limit", async () => {
    h.vault = {
      identity_key: "id",
      delivery_log: Array.from(
        { length: DELIVERY_LOG_VAULT_LIMIT },
        (_, index) => packed(index, 100 + index, index % 7),
      ),
    };

    queue_delivery_log([packed(90_000, 50_000, 3), packed(90_001, 50_001, 4)]);

    expect(await flush_delivery_log()).toBe(true);

    const written = h.writes[0].next.delivery_log as string[];

    expect(written).toHaveLength(DELIVERY_LOG_VAULT_LIMIT);
    expect(written).toContain(packed(90_000, 50_000, 3));
    expect(written).toContain(packed(90_001, 50_001, 4));
  });

  it("keeps the queued entries when the write does not land", async () => {
    h.status = "conflict";
    queue_delivery_log([packed(1, 3)]);

    expect(await flush_delivery_log()).toBe(false);
    expect(pending_delivery_log()).toEqual([packed(1, 3)]);

    h.status = "written";

    expect(await flush_delivery_log()).toBe(true);
    expect(pending_delivery_log()).toEqual([]);
  });

  it("does not carry queued entries into another account's vault", async () => {
    queue_delivery_log([packed(1, 3)]);
    h.vault = { identity_key: "someone-else" };

    expect(await flush_delivery_log()).toBe(false);
    expect(h.writes).toHaveLength(0);
    expect(pending_delivery_log()).toEqual([]);
  });

  it("flushes on its own after the delay", async () => {
    vi.useFakeTimers();
    queue_delivery_log([packed(1, 3)]);

    expect(h.writes).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(REPLAY_FLUSH_DELAY_MS);

    expect(h.writes).toHaveLength(1);
  });
});
