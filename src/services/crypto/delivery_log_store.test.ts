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
  stored: null as unknown,
  state: "absent" as "found" | "absent" | "unreadable" | "unknown",
  local_writes: 0,
  synced: undefined as unknown,
  queued: [] as string[][],
  fail_write: false,
  drop_sync: false,
}));

vi.mock("./contact_entries", () => {
  let chain: Promise<unknown> = Promise.resolve();

  return {
    open_contact_as: async (raw: string) => ({
      contact: { id: raw },
      uid: "u",
      storage_key: null,
    }),
    with_contact_lock: <T>(_slot: unknown, task: () => Promise<T>) => {
      const next = chain.then(task, task);

      chain = next.catch(() => undefined);

      return next;
    },
    read_contact_entry: async () => {
      await Promise.resolve();

      return h.state === "found"
        ? { state: "found", value: h.stored, conflict: false }
        : { state: h.state };
    },
    write_contact_entry: async (
      _prefix: string,
      _slot: unknown,
      value: unknown,
    ) => {
      await Promise.resolve();

      if (h.fail_write) throw new Error("storage is full");

      h.stored = value;
      h.state = "found";
      h.local_writes += 1;
    },
  };
});

vi.mock("./delivery_log_sync", () => ({
  vault_delivery_log: () => h.synced,
  queue_delivery_log: (entries: string[]) => {
    if (entries.length === 0) return;

    h.queued.push(entries);

    if (!h.drop_sync) h.synced = merge_delivery_logs(entries, h.synced);
  },
}));

import {
  judge_delivery,
  claim_delivery_partner,
  merge_delivery_logs,
  pack_delivery_entry,
  type DeliveryEntry,
} from "./delivery_log";
import { with_delivery_log } from "./delivery_log_store";

function label(prefix: string, index: number): string {
  return `${prefix}${String(index).padStart(21, "0")}`;
}

const X = label("k", 1);
const Y = label("k", 2);
const SENDER = "s0000001";

function open(key: string, item: string, siblings: string[] = []) {
  return with_delivery_log((entries) => {
    const judged = judge_delivery({
      entries,
      key,
      item,
      sender: SENDER,
      now: 1000,
      record: true,
      siblings,
    });

    return { result: judged.verdict, changed: judged.changed };
  });
}

function link(partner: string, item: string) {
  return with_delivery_log((entries) => {
    const outcome = claim_delivery_partner({
      entries,
      partner,
      item,
      sender: SENDER,
      now: 1001,
    });

    return { result: outcome.claimed, changed: outcome.changed };
  });
}

function claimed(key: string, item: string, time = 500): string {
  const entry: DeliveryEntry = { k: key, m: item, s: SENDER, t: time };

  return pack_delivery_entry(entry);
}

describe("stored delivery log", () => {
  beforeEach(() => {
    h.stored = null;
    h.state = "absent";
    h.local_writes = 0;
    h.synced = undefined;
    h.queued = [];
    h.fail_write = false;
    h.drop_sync = false;
  });

  it("stores a first opening on this device and queues it for the vault", async () => {
    expect(await open(X, label("m", 1))).toBe("first");
    expect(h.local_writes).toBe(1);
    expect(h.stored).toEqual([claimed(X, label("m", 1), 1000)]);
    expect(h.queued).toEqual([[claimed(X, label("m", 1), 1000)]]);
    expect(await open(X, label("m", 1))).toBe("same_item");
    expect(await open(X, label("m", 2))).toBe("repeat");
    expect(h.local_writes).toBe(1);
    expect(h.queued).toHaveLength(1);
  });

  it("uses the synced log when this device has not opened the message", async () => {
    h.synced = [claimed(X, label("m", 1))];

    expect(await open(X, label("m", 2))).toBe("repeat");
    expect(await open(X, label("m", 1))).toBe("same_item");
    expect(h.local_writes).toBe(0);
  });

  it("still uses the synced log when the stored log cannot be read", async () => {
    h.state = "unreadable";
    h.synced = [claimed(X, label("m", 1))];

    expect(await open(X, label("m", 2))).toBe("repeat");
    expect(await open(X, label("m", 1))).toBe("same_item");
  });

  it("does not write over a stored log it cannot read and still queues the opening", async () => {
    h.state = "unreadable";

    expect(await open(X, label("m", 1))).toBe("first");
    expect(h.local_writes).toBe(0);
    expect(h.queued).toEqual([[claimed(X, label("m", 1), 1000)]]);

    h.state = "unknown";

    expect(await open(Y, label("m", 3))).toBe("first");
    expect(h.local_writes).toBe(0);
    expect(h.queued).toHaveLength(2);
  });

  it("gives no verdict when the log cannot be stored", async () => {
    h.fail_write = true;

    expect(await open(X, label("m", 1))).toBeNull();
  });

  it("keeps one honest item clean when two views claim the same entry at once", async () => {
    const verdicts = await Promise.all([
      open(X, label("m", 1)),
      open(X, label("m", 1)),
      open(X, label("m", 1)),
    ]);

    expect(verdicts.sort()).toEqual(["first", "same_item", "same_item"]);
    expect(h.local_writes).toBe(1);
  });

  it("marks exactly one of two different items that claim the same entry at once", async () => {
    const verdicts = await Promise.all([
      open(X, label("m", 1)),
      open(X, label("m", 2)),
    ]);

    expect(verdicts.sort()).toEqual(["first", "repeat"]);
  });

  it("claims one partner when two views of the same item claim it at once", async () => {
    await open(X, label("m", 1), [Y]);

    expect(await open(X, label("m", 2), [Y])).toBe("repeat");

    const linked = await Promise.all([
      link(Y, label("m", 2)),
      link(Y, label("m", 2)),
    ]);

    expect(linked).toEqual([true, true]);
    expect(await open(X, label("m", 2), [Y])).toBe("partner");
    expect(await open(X, label("m", 3), [Y])).toBe("repeat");
    expect(h.queued).toHaveLength(2);
  });

  it("gives a partner entry to only one of two items claiming it at once", async () => {
    await open(X, label("m", 1), [Y]);

    const claims = await Promise.all([
      link(Y, label("m", 2)),
      link(Y, label("m", 3)),
    ]);

    expect(claims.sort()).toEqual([false, true]);
  });

  it("sends an opening again when its vault write was lost", async () => {
    h.drop_sync = true;

    expect(await open(X, label("m", 1))).toBe("first");
    expect(h.queued).toEqual([[claimed(X, label("m", 1), 1000)]]);

    h.queued = [];

    expect(await open(X, label("m", 1))).toBe("same_item");
    expect(h.queued).toEqual([[claimed(X, label("m", 1), 1000)]]);

    h.queued = [];
    h.drop_sync = false;
    h.synced = [claimed(X, label("m", 1), 1000)];

    expect(await open(X, label("m", 1))).toBe("same_item");
    expect(h.queued).toEqual([]);
  });

  it("sends a stored opening that a stale vault copy lacks", async () => {
    h.state = "found";
    h.stored = [claimed(X, label("m", 1), 400)];
    h.synced = [claimed(Y, label("m", 2), 300)];

    expect(await open(Y, label("m", 2))).toBe("same_item");
    expect(h.queued).toEqual([[claimed(X, label("m", 1), 400)]]);
  });

  it("sends the earlier claim when the vault holds a later one for the same entry", async () => {
    h.state = "found";
    h.stored = [claimed(X, label("m", 1), 400)];
    h.synced = [claimed(X, label("m", 2), 900)];

    expect(await open(X, label("m", 2))).toBe("repeat");
    expect(h.queued).toEqual([[claimed(X, label("m", 1), 400)]]);
  });
});
