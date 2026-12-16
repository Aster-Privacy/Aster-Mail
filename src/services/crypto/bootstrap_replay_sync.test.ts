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
  BOOTSTRAP_REPLAY_FLUSH_DELAY_MS,
  flush_bootstrap_replay,
  pending_bootstrap_seen,
  queue_bootstrap_seen,
  vault_bootstrap_replay,
  vault_bootstrap_seen,
} from "./bootstrap_replay_sync";
import { bootstrap_seen_count } from "./bootstrap_seen_map";

const SENDER = "sender@example.com";

function digest(label: string): string {
  return btoa(label.padEnd(16, "#").slice(-16));
}

describe("bootstrap replay sync", () => {
  beforeEach(async () => {
    h.vault = { identity_key: "id" } as unknown as Record<string, unknown>;
    h.writes = [];
    h.status = "written";
    await flush_bootstrap_replay();
    h.writes = [];
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("reads the record for one sender from the vault", () => {
    h.vault = {
      bootstrap_replay: { [SENDER]: { f: 4, e: [{ k: "k", m: "m", t: 5 }] } },
    };

    expect(vault_bootstrap_replay(SENDER)).toEqual({
      f: 4,
      e: [{ k: "k", m: "m", t: 5 }],
    });
    expect(vault_bootstrap_replay("other@example.com")).toEqual({ f: 0, e: [] });
  });

  it("writes queued session starts into the vault", async () => {
    h.vault = { identity_key: "id" };

    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(true);
    expect(h.writes).toHaveLength(1);

    const [write] = h.writes;

    expect(write.base).toBe(h.vault);
    expect(write.next.identity_key).toBe("id");
    expect(bootstrap_seen_count(write.next.bootstrap_seen)).toBe(1);
    expect(pending_bootstrap_seen()).toHaveLength(0);

    h.vault = write.next;

    expect(vault_bootstrap_seen(SENDER, digest("k1"), digest("m1"))).toEqual({
      prior: "same_message",
      complete: true,
    });
    expect(vault_bootstrap_seen(SENDER, digest("k1"), digest("m2"))).toEqual({
      prior: "replayed",
      complete: true,
    });
  });

  it("treats a missing vault as incomplete", () => {
    h.vault = null;

    expect(vault_bootstrap_seen(SENDER, digest("k1"), digest("m1"))).toEqual({
      prior: "absent",
      complete: false,
    });
  });

  it("keeps the queued session start when the write does not land", async () => {
    h.status = "conflict";
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(false);
    expect(pending_bootstrap_seen()).toHaveLength(1);

    h.status = "written";

    expect(await flush_bootstrap_replay()).toBe(true);
    expect(pending_bootstrap_seen()).toHaveLength(0);
  });

  it("flushes on its own after the delay", async () => {
    vi.useFakeTimers();
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(h.writes).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(BOOTSTRAP_REPLAY_FLUSH_DELAY_MS);

    expect(h.writes).toHaveLength(1);
  });
});
