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
import type { EncryptedVault } from "./key_manager_core";

import { get_vault_from_memory } from "./memory_key_store";
import { with_vault_write_lock } from "./vault_write_lock";

export const REPLAY_FLUSH_DELAY_MS = 2000;
export const MAX_REPLAY_FLUSH_ATTEMPTS = 5;

export interface ReplaySync<T> {
  queue(batch: T): void;
  pending(): T | null;
  flush(): Promise<boolean>;
  restore(): Promise<void>;
  reset(): void;
}

export interface PendingReplay<T> {
  owner: string;
  batch: T;
}

export interface ReplayStore<T> {
  load(): Promise<PendingReplay<T> | null>;
  save(pending: PendingReplay<T>): Promise<void>;
  clear(): Promise<void>;
}

function vault_owner(vault: EncryptedVault): string {
  return typeof vault.identity_key === "string" ? vault.identity_key : "";
}

function is_owned_by(vault: EncryptedVault, owner: string): boolean {
  return (
    vault_owner(vault) === owner ||
    (owner !== "" && (vault.previous_keys ?? []).includes(owner))
  );
}

export function create_replay_sync<T>(
  merge: (primary: T, secondary: T) => T,
  apply: (vault: EncryptedVault, batch: T) => EncryptedVault,
  covers: (held: T, batch: T) => boolean = () => false,
  store?: ReplayStore<T>,
): ReplaySync<T> {
  let held: PendingReplay<T> | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let attempts = 0;
  let epoch = 0;
  let stored = false;
  let restoring: Promise<void> | null = null;

  const keep = async (taken: PendingReplay<T>): Promise<void> => {
    if (!store) return;

    stored = true;

    try {
      const saved = await store.load();

      await store.save(
        saved && saved.owner === taken.owner
          ? { owner: taken.owner, batch: merge(taken.batch, saved.batch) }
          : taken,
      );
    } catch {
      return;
    }
  };

  const forget = async (written: PendingReplay<T>): Promise<void> => {
    if (!store || !stored) return;

    try {
      const saved = await store.load();
      const vault = get_vault_from_memory();

      if (!saved || !vault || !is_owned_by(vault, saved.owner)) return;
      if (!covers(written.batch, saved.batch)) return;

      await store.clear();
      stored = false;
    } catch {
      return;
    }
  };

  const schedule = (): void => {
    if (timer !== null) return;

    timer = setTimeout(
      () => {
        timer = null;
        void flush();
      },
      REPLAY_FLUSH_DELAY_MS * (attempts + 1),
    );
  };

  const requeue = (taken: PendingReplay<T>): void => {
    if (!held) held = taken;
    else if (held.owner === taken.owner) {
      held = { owner: held.owner, batch: merge(held.batch, taken.batch) };
    }

    attempts += 1;

    if (attempts < MAX_REPLAY_FLUSH_ATTEMPTS) schedule();

    void keep(taken);
  };

  const queue = (batch: T): void => {
    const vault = get_vault_from_memory();

    if (!vault) return;

    const owner = vault_owner(vault);
    const current = held && held.owner === owner ? held : null;

    if (!current || !covers(current.batch, batch)) attempts = 0;

    held = current
      ? { owner, batch: merge(batch, current.batch) }
      : { owner, batch };

    if (attempts < MAX_REPLAY_FLUSH_ATTEMPTS) schedule();
  };

  const stop_timer = (): void => {
    if (timer === null) return;

    clearTimeout(timer);
    timer = null;
  };

  const reset = (): void => {
    stop_timer();
    epoch += 1;
    held = null;
    attempts = 0;
    stored = false;
    restoring = null;
  };

  const load_kept = async (): Promise<void> => {
    if (!store) return;

    const started = epoch;

    try {
      const saved = await store.load();
      const vault = get_vault_from_memory();

      if (!saved || !vault || started !== epoch) return;
      if (!is_owned_by(vault, saved.owner)) return;

      stored = true;
      queue(saved.batch);
    } catch {
      restoring = null;
    }
  };

  const restore = (): Promise<void> => {
    restoring ??= load_kept();

    return restoring;
  };

  const flush = async (): Promise<boolean> => {
    stop_timer();

    if (!held) return true;

    const taken = held;
    const started = epoch;

    held = null;

    try {
      const { write_vault_merged } = await import("./vault_cas_write");
      const outcome = await with_vault_write_lock(async () => {
        const vault = get_vault_from_memory();

        if (!vault) return "retry" as const;
        if (!is_owned_by(vault, taken.owner)) return "dropped" as const;

        const result = await write_vault_merged({
          next: apply(vault, taken.batch),
          base: vault,
        });

        return result.status === "written"
          ? ("written" as const)
          : ("retry" as const);
      });

      if (started !== epoch) return outcome === "written";
      if (outcome === "written") attempts = 0;
      if (outcome === "retry") requeue(taken);
      if (outcome === "written") await forget(taken);

      return outcome === "written";
    } catch {
      if (started === epoch) requeue(taken);

      return false;
    }
  };

  const flush_on_hide = (): void => {
    if (held) void flush();
  };

  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", flush_on_hide);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flush_on_hide();
    });
  }

  return {
    queue,
    pending: () => (held ? held.batch : null),
    flush,
    reset,
    restore,
  };
}
