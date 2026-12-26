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
  MAX_REPLAY_FLUSH_ATTEMPTS,
  REPLAY_FLUSH_DELAY_MS,
  create_replay_sync,
} from "./replay_sync";

function make_sync() {
  return create_replay_sync<string[]>(
    (primary, secondary) => [...new Set([...primary, ...secondary])],
    (vault, batch) => ({ ...vault, noted: batch }) as typeof vault,
  );
}

describe("replay sync", () => {
  beforeEach(() => {
    h.vault = { identity_key: "account-a" };
    h.writes = [];
    h.status = "written";
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("writes a queued batch into the vault it was queued for", async () => {
    const sync = make_sync();

    sync.queue(["one"]);
    sync.queue(["two"]);

    expect(sync.pending()).toEqual(["two", "one"]);
    expect(await sync.flush()).toBe(true);
    expect(h.writes).toHaveLength(1);
    expect(h.writes[0].base).toBe(h.vault);
    expect(h.writes[0].next.noted).toEqual(["two", "one"]);
    expect(sync.pending()).toBeNull();
  });

  it("never writes a batch into the vault of another account", async () => {
    const sync = make_sync();

    sync.queue(["from-a"]);
    h.vault = { identity_key: "account-b" };

    expect(await sync.flush()).toBe(false);
    expect(h.writes).toHaveLength(0);
    expect(sync.pending()).toBeNull();

    h.vault = { identity_key: "account-a" };

    expect(await sync.flush()).toBe(true);
    expect(h.writes).toHaveLength(0);
  });

  it("drops a pending batch when another account queues", async () => {
    const sync = make_sync();

    sync.queue(["from-a"]);
    h.vault = { identity_key: "account-b" };
    sync.queue(["from-b"]);

    expect(sync.pending()).toEqual(["from-b"]);
    expect(await sync.flush()).toBe(true);
    expect(h.writes).toHaveLength(1);
    expect(h.writes[0].next.noted).toEqual(["from-b"]);
  });

  it("follows the account through a change of its identity key", async () => {
    const sync = make_sync();

    sync.queue(["from-a"]);
    h.vault = { identity_key: "account-a2", previous_keys: ["account-a"] };

    expect(await sync.flush()).toBe(true);
    expect(h.writes[0].next.noted).toEqual(["from-a"]);
  });

  it("queues nothing while no vault is open", async () => {
    const sync = make_sync();

    h.vault = null;
    sync.queue(["one"]);

    expect(sync.pending()).toBeNull();

    h.vault = { identity_key: "account-b" };

    expect(await sync.flush()).toBe(true);
    expect(h.writes).toHaveLength(0);
  });

  it("keeps a batch whose write did not land and merges later ones", async () => {
    const sync = make_sync();

    h.status = "conflict";
    sync.queue(["one"]);

    expect(await sync.flush()).toBe(false);
    expect(sync.pending()).toEqual(["one"]);

    sync.queue(["two"]);
    h.status = "written";

    expect(await sync.flush()).toBe(true);
    expect(h.writes[h.writes.length - 1].next.noted).toEqual(["two", "one"]);
    expect(sync.pending()).toBeNull();
  });

  it("keeps a batch while the vault is closed and writes it once it reopens", async () => {
    const sync = make_sync();

    sync.queue(["one"]);
    h.vault = null;

    expect(await sync.flush()).toBe(false);
    expect(sync.pending()).toEqual(["one"]);

    h.vault = { identity_key: "account-b" };

    expect(await sync.flush()).toBe(false);
    expect(h.writes).toHaveLength(0);
    expect(sync.pending()).toBeNull();
  });

  it("writes queued records when the page is hidden", async () => {
    const sync = make_sync();

    sync.queue(["before-hide"]);
    window.dispatchEvent(new Event("pagehide"));

    await vi.waitFor(() =>
      expect(h.writes.map((write) => write.next.noted)).toContainEqual([
        "before-hide",
      ]),
    );
    await vi.waitFor(() => expect(sync.pending()).toBeNull());
  });

  it("flushes on its own after the delay and stops retrying after the limit", async () => {
    vi.useFakeTimers();

    const sync = make_sync();

    h.status = "conflict";
    sync.queue(["one"]);

    expect(h.writes).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(REPLAY_FLUSH_DELAY_MS);

    expect(h.writes).toHaveLength(1);

    await vi.advanceTimersByTimeAsync(
      REPLAY_FLUSH_DELAY_MS *
        MAX_REPLAY_FLUSH_ATTEMPTS *
        (MAX_REPLAY_FLUSH_ATTEMPTS + 1),
    );

    expect(h.writes).toHaveLength(MAX_REPLAY_FLUSH_ATTEMPTS);
    expect(sync.pending()).toEqual(["one"]);
  });

  it("backs off when the same entries are queued again after failed writes", async () => {
    vi.useFakeTimers();

    const sync = create_replay_sync<string[]>(
      (primary, secondary) => [...new Set([...primary, ...secondary])],
      (vault, batch) => ({ ...vault, noted: batch }) as typeof vault,
      (held, batch) => batch.every((entry) => held.includes(entry)),
    );

    h.status = "conflict";
    sync.queue(["one"]);

    for (let access = 0; access < MAX_REPLAY_FLUSH_ATTEMPTS * 4; access += 1) {
      await vi.advanceTimersByTimeAsync(REPLAY_FLUSH_DELAY_MS);
      sync.queue(["one"]);
    }

    await vi.advanceTimersByTimeAsync(
      REPLAY_FLUSH_DELAY_MS *
        MAX_REPLAY_FLUSH_ATTEMPTS *
        (MAX_REPLAY_FLUSH_ATTEMPTS + 1),
    );

    expect(h.writes).toHaveLength(MAX_REPLAY_FLUSH_ATTEMPTS);

    sync.queue(["two"]);
    h.status = "written";
    await vi.advanceTimersByTimeAsync(REPLAY_FLUSH_DELAY_MS);

    expect(h.writes).toHaveLength(MAX_REPLAY_FLUSH_ATTEMPTS + 1);
    expect(h.writes[h.writes.length - 1].next.noted).toEqual(["two", "one"]);
    expect(sync.pending()).toBeNull();
  });

  it("forgets a batch on reset, also one whose write is still running", async () => {
    const sync = make_sync();

    sync.queue(["one"]);
    sync.reset();

    expect(sync.pending()).toBeNull();

    h.status = "conflict";
    sync.queue(["two"]);

    const running = sync.flush();

    sync.reset();

    expect(await running).toBe(false);
    expect(sync.pending()).toBeNull();
  });
});
