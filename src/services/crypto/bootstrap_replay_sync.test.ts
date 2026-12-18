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
  writes: [] as Array<{
    next: Record<string, unknown>;
    base: unknown;
    user_id?: string;
  }>,
  account: "first-account" as string | null,
  on_recall: null as (() => void) | null,
  status: "written" as string,
  merged: null as Record<string, unknown> | null,
  secrets: new Map<string, { secret: string; generation: number }>(),
  gate: null as Promise<void> | null,
}));

vi.mock("./bootstrap_seen_local", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  recall_bootstrap_seen_secret: vi.fn(async (scope: string | null) => {
    h.on_recall?.();

    return scope ? (h.secrets.get(scope) ?? null) : null;
  }),
  remember_bootstrap_seen_secret: vi.fn(
    async (
      scope: string | null,
      value: { secret: string; generation: number } | null,
    ) => {
      if (scope && value) h.secrets.set(scope, value);
    },
  ),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_vault_owner_id: () => "tab_owner",
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.account,
}));

vi.mock("./vault_write_lock", () => ({
  with_vault_write_lock: <T>(fn: () => Promise<T>) => fn(),
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: vi.fn(
    async (request: {
      next: Record<string, unknown>;
      base: unknown;
      user_id?: string;
    }) => {
      h.writes.push(request);

      if (h.gate) await h.gate;

      return h.merged
        ? { status: h.status, vault: h.merged }
        : { status: h.status };
    },
  ),
}));

import {
  BOOTSTRAP_REPLAY_FLUSH_DELAY_MS,
  MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS,
  flush_bootstrap_replay,
  pending_bootstrap_seen,
  queue_bootstrap_seen,
  reset_bootstrap_seen_queue,
  stash_bootstrap_seen,
  vault_bootstrap_replay,
  vault_bootstrap_seen,
} from "./bootstrap_replay_sync";
import {
  add_bootstrap_seen,
  BOOTSTRAP_SEEN_ENTRIES,
  bootstrap_seen_count,
  bootstrap_seen_provisional,
  bootstrap_seen_secret,
  bootstrap_seen_view,
  merge_bootstrap_seen_maps,
  pack_bootstrap_seen_entry,
  shrink_bootstrap_seen,
} from "./bootstrap_seen_map";
import {
  bootstrap_seen_scope,
  stash_bootstrap_seen_items,
} from "./bootstrap_seen_local";

const SENDER = "sender@example.com";
const reloads: Array<typeof import("./bootstrap_replay_sync")> = [];

async function reload(): Promise<typeof import("./bootstrap_replay_sync")> {
  const module = await import("./bootstrap_replay_sync");

  reloads.push(module);

  return module;
}

function digest(label: string): string {
  return btoa(label.padEnd(16, "#").slice(-16));
}

const PREKEY_OLD = btoa("old".padEnd(32, "#"));
const PREKEY_NEW = btoa("new".padEnd(32, "#"));

function cut_sender_vault(): Record<string, unknown> {
  const crowded = add_bootstrap_seen(null, [
    pack_bootstrap_seen_entry(SENDER, digest("k0"), digest("m0"))!,
    ...Array.from(
      { length: BOOTSTRAP_SEEN_ENTRIES },
      (_, index) =>
        pack_bootstrap_seen_entry(
          `filler${index}@example.net`,
          digest(`f${index}`),
          digest(`g${index}`),
        )!,
    ),
  ]);

  return {
    identity_key: "id",
    ratchet_signed_prekey_public: PREKEY_NEW,
    ratchet_previous_keys: [{ ratchet_signed_prekey_public: PREKEY_OLD }],
    bootstrap_seen: shrink_bootstrap_seen(
      crowded,
      BOOTSTRAP_SEEN_ENTRIES,
      PREKEY_OLD,
    ),
  };
}

describe("bootstrap replay sync", () => {
  beforeEach(async () => {
    h.vault = { identity_key: "id" } as unknown as Record<string, unknown>;
    h.writes = [];
    h.status = "written";
    h.merged = null;
    h.secrets.clear();
    h.gate = null;
    h.account = "first-account";
    h.on_recall = null;
    reset_bootstrap_seen_queue();
    localStorage.clear();
  });

  afterEach(() => {
    for (const module of reloads.splice(0)) module.reset_bootstrap_seen_queue();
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

  it("treats a vault without the record as incomplete and creates the record", async () => {
    h.vault = { identity_key: "id" };

    expect(vault_bootstrap_seen(SENDER, digest("k1"), digest("m1"))).toEqual({
      prior: "absent",
      complete: false,
    });
    expect(await flush_bootstrap_replay()).toBe(true);
    expect(h.writes).toHaveLength(1);

    const seen = h.writes[0].next.bootstrap_seen as Record<string, unknown>;

    expect(typeof seen.s).toBe("string");

    h.vault = h.writes[0].next;

    expect(vault_bootstrap_seen(SENDER, digest("k1"), digest("m1"))).toEqual({
      prior: "absent",
      complete: true,
    });
  });

  it("holds the sender incomplete until failed session starts are written", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "conflict";
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    for (
      let attempt = 0;
      attempt < MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS;
      attempt++
    ) {
      expect(await flush_bootstrap_replay()).toBe(false);
    }

    expect(pending_bootstrap_seen()).toHaveLength(1);
    expect(
      vault_bootstrap_seen(SENDER, digest("k2"), digest("m2")).complete,
    ).toBe(false);
    expect(
      vault_bootstrap_seen("other@example.com", digest("k2"), digest("m2"))
        .complete,
    ).toBe(true);

    h.status = "written";

    expect(await flush_bootstrap_replay()).toBe(true);

    h.vault = h.writes[h.writes.length - 1].next;

    expect(pending_bootstrap_seen()).toHaveLength(0);
    expect(
      vault_bootstrap_seen(SENDER, digest("k1"), digest("m2")).prior,
    ).toBe("replayed");
    expect(
      vault_bootstrap_seen(SENDER, digest("k2"), digest("m2")).complete,
    ).toBe(true);
  });

  it("checks a cut sender when the opening used a newer signed prekey", () => {
    h.vault = cut_sender_vault();

    expect(
      vault_bootstrap_seen(SENDER, digest("k9"), digest("m9"), PREKEY_NEW),
    ).toEqual({ prior: "absent", complete: true });
    expect(
      vault_bootstrap_seen(SENDER, digest("k9"), digest("m9"), PREKEY_OLD)
        .complete,
    ).toBe(false);
    expect(
      vault_bootstrap_seen(SENDER, digest("k9"), digest("m9")).complete,
    ).toBe(false);
  });

  it("keeps a failed sender incomplete after a reload", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "conflict";
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    for (
      let attempt = 0;
      attempt < MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS;
      attempt++
    ) {
      await flush_bootstrap_replay();
    }

    vi.resetModules();

    const reloaded = await reload();

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"))
        .complete,
    ).toBe(false);
    expect(
      reloaded.vault_bootstrap_seen(
        "other@example.com",
        digest("k2"),
        digest("m2"),
      ).complete,
    ).toBe(true);
  });

  it("marks queued senders lost when the page is hidden before a flush", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "conflict";
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));
    window.dispatchEvent(new Event("pagehide"));

    vi.resetModules();

    const reloaded = await reload();

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"))
        .complete,
    ).toBe(false);
  });

  it("clears the stashed senders once the queued starts are written", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));
    stash_bootstrap_seen();

    expect(await flush_bootstrap_replay()).toBe(true);

    vi.resetModules();

    const reloaded = await reload();

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"))
        .complete,
    ).toBe(true);
  });

  it("restores the remembered secret when the vault record lost it", async () => {
    h.vault = { identity_key: "id" };
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(true);

    const first = h.writes[h.writes.length - 1].next.bootstrap_seen;

    h.vault = {
      identity_key: "id",
      bootstrap_seen: { v: 1, e: "" },
    };
    queue_bootstrap_seen(SENDER, digest("k2"), digest("m2"));

    expect(await flush_bootstrap_replay()).toBe(true);

    const second = h.writes[h.writes.length - 1].next.bootstrap_seen;

    expect(bootstrap_seen_secret(second)).toEqual(bootstrap_seen_secret(first));
    expect(
      bootstrap_seen_view(
        merge_bootstrap_seen_maps(first, second),
        SENDER,
        digest("k1"),
        digest("m1"),
      ),
    ).toEqual({ prior: "same_message", complete: true });
  });

  it("rewrites the batch under the secret the merged vault kept", async () => {
    const remote: Record<string, unknown> = {
      ...(add_bootstrap_seen(null, []) as unknown as Record<string, unknown>),
      n: 5,
    };

    h.vault = { identity_key: "id", bootstrap_seen: add_bootstrap_seen(null, []) };
    h.merged = { identity_key: "id", bootstrap_seen: remote };
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(true);
    expect(pending_bootstrap_seen()).toHaveLength(1);

    h.vault = h.merged;
    h.merged = null;

    expect(await flush_bootstrap_replay()).toBe(true);

    const seen = h.writes[h.writes.length - 1].next.bootstrap_seen;

    expect(bootstrap_seen_secret(seen)?.secret).toBe(remote.s);
    expect(
      bootstrap_seen_view(seen, SENDER, digest("k1"), digest("m1")),
    ).toEqual({ prior: "same_message", complete: true });
  });

  it("keeps an unfinished write when the page is hidden during it", async () => {
    let release = (): void => undefined;

    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "conflict";
    h.gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    const running = flush_bootstrap_replay();

    await vi.waitFor(() => expect(h.writes).toHaveLength(1));
    window.dispatchEvent(new Event("pagehide"));
    h.gate = null;
    release();

    expect(await running).toBe(false);

    vi.resetModules();

    const reloaded = await reload();

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"))
        .complete,
    ).toBe(false);

    h.status = "written";
    h.writes = [];

    expect(await reloaded.flush_bootstrap_replay()).toBe(true);

    h.vault = h.writes[h.writes.length - 1].next;

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k1"), digest("m2")).prior,
    ).toBe("replayed");
  });

  it("keeps a stalled write stashed across a reload", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.gate = new Promise<void>(() => undefined);
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));
    void flush_bootstrap_replay();
    await vi.waitFor(() => expect(h.writes).toHaveLength(1));
    stash_bootstrap_seen();

    vi.resetModules();
    h.gate = null;

    const reloaded = await reload();

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"))
        .complete,
    ).toBe(false);
    expect(reloaded.pending_bootstrap_seen()).toHaveLength(1);
  });

  it("leaves other stashed senders when one write lands", async () => {
    const other = "other@example.com";
    let release = (): void => undefined;

    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    const running = flush_bootstrap_replay();

    await vi.waitFor(() => expect(h.writes).toHaveLength(1));
    h.gate = null;
    queue_bootstrap_seen(other, digest("k3"), digest("m3"));
    release();

    expect(await running).toBe(true);

    vi.resetModules();

    const reloaded = await reload();

    expect(
      reloaded.vault_bootstrap_seen(other, digest("k4"), digest("m4"))
        .complete,
    ).toBe(false);
  });

  it("clears the mark once a stashed start is written after a reload", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "conflict";
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));
    window.dispatchEvent(new Event("pagehide"));
    await vi.waitFor(() => expect(h.writes).toHaveLength(1));
    await new Promise((resolve) => setTimeout(resolve, 0));

    vi.resetModules();
    h.status = "written";
    h.writes = [];

    const reloaded = await reload();

    expect(await reloaded.flush_bootstrap_replay()).toBe(true);

    h.vault = h.writes[h.writes.length - 1].next;

    expect(
      reloaded.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"))
        .complete,
    ).toBe(true);

    vi.resetModules();

    const again = await reload();

    expect(
      again.vault_bootstrap_seen(SENDER, digest("k2"), digest("m2")).complete,
    ).toBe(true);
  });

  it("does not carry queued starts into another account", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "conflict";
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(false);

    h.vault = {
      identity_key: "second",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    h.status = "written";
    h.writes = [];

    expect(pending_bootstrap_seen()).toHaveLength(1);
    expect(
      vault_bootstrap_seen(SENDER, digest("k2"), digest("m2")).complete,
    ).toBe(true);
    expect(pending_bootstrap_seen()).toHaveLength(0);

    await flush_bootstrap_replay();

    for (const write of h.writes) {
      expect(
        bootstrap_seen_view(
          write.next.bootstrap_seen,
          SENDER,
          digest("k1"),
          digest("m2"),
        ).prior,
      ).toBe("absent");
    }
  });

  it("confirms a freshly made secret with a second write", async () => {
    vi.useFakeTimers();
    h.vault = { identity_key: "id" };
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));
    await vi.advanceTimersByTimeAsync(BOOTSTRAP_REPLAY_FLUSH_DELAY_MS);

    expect(h.writes).toHaveLength(1);
    expect(bootstrap_seen_provisional(h.writes[0].next.bootstrap_seen)).toBe(
      true,
    );

    h.vault = h.writes[0].next;
    await vi.advanceTimersByTimeAsync(BOOTSTRAP_REPLAY_FLUSH_DELAY_MS);

    expect(h.writes).toHaveLength(2);
    expect(bootstrap_seen_provisional(h.writes[1].next.bootstrap_seen)).toBe(
      false,
    );
  });

  it("holds a start queued before switching away and back", () => {
    const first = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };

    h.vault = first;
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));
    reset_bootstrap_seen_queue();
    h.vault = {
      identity_key: "second",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    vault_bootstrap_seen(SENDER, digest("k2"), digest("m2"));
    reset_bootstrap_seen_queue();
    h.vault = first;

    expect(
      vault_bootstrap_seen(SENDER, digest("k2"), digest("m2")).complete,
    ).toBe(false);
  });

  it("writes under the account that started the flush", async () => {
    h.vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(true);
    expect(h.writes[0].user_id).toBe("first-account");
  });

  it("skips the write when the account changes mid flush", async () => {
    h.vault = { identity_key: "id" };
    h.on_recall = () => {
      h.account = "second-account";
    };
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    expect(await flush_bootstrap_replay()).toBe(false);
    expect(h.writes).toHaveLength(0);
  });

  it("skips the write when the queue resets mid flush", async () => {
    h.vault = { identity_key: "id" };
    h.on_recall = () => reset_bootstrap_seen_queue();
    queue_bootstrap_seen(SENDER, digest("k1"), digest("m1"));

    await flush_bootstrap_replay();

    expect(h.writes).toHaveLength(0);
  });

  it("writes starts that a closed tab left stashed", async () => {
    const other = "other@example.com";
    const vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };

    h.vault = vault;
    vault_bootstrap_seen(SENDER, digest("k0"), digest("m0"));
    stash_bootstrap_seen_items(
      bootstrap_seen_scope(vault),
      [pack_bootstrap_seen_entry(other, digest("k3"), digest("m3"))!],
      new Set(),
    );

    expect(await flush_bootstrap_replay()).toBe(true);
    expect(h.writes).toHaveLength(1);
    expect(
      bootstrap_seen_view(
        h.writes[0].next.bootstrap_seen,
        other,
        digest("k3"),
        digest("m4"),
      ).prior,
    ).toBe("replayed");
  });

  it("holds a sender another tab stashed once the storage event arrives", () => {
    const other = "other@example.com";
    const vault = {
      identity_key: "id",
      bootstrap_seen: add_bootstrap_seen(null, []),
    };

    h.vault = vault;
    vault_bootstrap_seen(SENDER, digest("k0"), digest("m0"));
    stash_bootstrap_seen_items(
      bootstrap_seen_scope(vault),
      [pack_bootstrap_seen_entry(other, digest("k3"), digest("m3"))!],
      new Set(),
    );
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: `astermail_bootstrap_seen_queue_${bootstrap_seen_scope(vault)}`,
      }),
    );

    expect(
      vault_bootstrap_seen(other, digest("k4"), digest("m4")).complete,
    ).toBe(false);
  });
});
