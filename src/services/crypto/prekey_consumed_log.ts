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
import {
  encrypted_get,
  encrypted_has,
  encrypted_update,
} from "./encrypted_storage";
import { has_vault_in_memory } from "./memory_key_store";
import { load_storage_write_key_bytes } from "./storage_write_key";

export const MAX_PREKEY_CONSUMED_ENTRIES = 4096;

export type PrekeyConsumedRecord = ReadonlyArray<readonly [string, string]>;

export class PrekeyConsumedLogUnreadableError extends Error {
  constructor() {
    super("Prekey consumed log could not be read");
    this.name = "PrekeyConsumedLogUnreadableError";
  }
}

function unreadable_log(): PrekeyConsumedLogUnreadableError {
  return new PrekeyConsumedLogUnreadableError();
}

export interface PrekeyConsumedLog {
  consumer(key_id: number): Promise<string | null>;
  used_among(key_ids: ReadonlyArray<number>): Promise<number[]>;
  record(key_id: number, ephemeral_b64: string): Promise<void>;
  defer_delete(key_id: number): Promise<void>;
  retry_deletes(remove: (key_id: number) => Promise<boolean>): Promise<void>;
}

export function prekey_accepts(
  consumer: string | null | undefined,
  ephemeral_b64: string,
): boolean {
  return !consumer || consumer === ephemeral_b64;
}

export function prekey_consumer_in(
  record: PrekeyConsumedRecord,
  key_id: number,
): string | null {
  const id = String(key_id);

  return record.find(([entry_id]) => entry_id === id)?.[1] ?? null;
}

export function with_prekey_consumed(
  record: PrekeyConsumedRecord,
  key_id: number,
  ephemeral_b64: string,
): PrekeyConsumedRecord {
  if (prekey_consumer_in(record, key_id) !== null) return record;

  const entries = [...record, [String(key_id), ephemeral_b64] as const];

  return entries.slice(
    Math.max(0, entries.length - MAX_PREKEY_CONSUMED_ENTRIES),
  );
}

function stored_entries(stored: unknown): Array<[string, string]> {
  if (Array.isArray(stored)) {
    return stored.filter(
      (entry): entry is [string, string] =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        typeof entry[0] === "string" &&
        typeof entry[1] === "string",
    );
  }

  if (stored && typeof stored === "object") {
    return Object.entries(stored).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    );
  }

  return [];
}

export function union_consumed(
  stored: unknown,
  remembered: PrekeyConsumedRecord,
): PrekeyConsumedRecord {
  let merged: PrekeyConsumedRecord = [];

  for (const [id, ephemeral] of [...stored_entries(stored), ...remembered]) {
    const key_id = Number(id);

    if (!Number.isSafeInteger(key_id)) continue;

    merged = with_prekey_consumed(merged, key_id, ephemeral);
  }

  return merged;
}

async function get_storage_key(): Promise<CryptoKey> {
  if (!has_vault_in_memory()) throw new Error("Session expired");

  const master = await load_storage_write_key_bytes();

  if (!master) throw new Error("Key material unavailable");

  try {
    return await crypto.subtle.importKey(
      "raw",
      master,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  } finally {
    master.fill(0);
  }
}

async function current_account_uid(): Promise<string | null> {
  try {
    const { get_current_account_id } =
      await import("@/services/account_manager");

    return await get_current_account_id();
  } catch {
    return null;
  }
}

const remembered_logs = new Set<Map<string, unknown>>();

export function clear_prekey_consumed_memory(): void {
  for (const memory of remembered_logs) memory.clear();
}

export const MAX_PREKEY_EVICTED_IDS = 32768;
export const PREKEY_EVICTED_CONSUMER = "evicted";

export interface PrekeyLogExtras {
  evicted: ReadonlyArray<number>;
  pending: ReadonlyArray<number>;
}

function stored_ids(value: unknown): number[] {
  return Array.isArray(value)
    ? value.filter((id): id is number => Number.isSafeInteger(id))
    : [];
}

function capped_union(
  a: ReadonlyArray<number>,
  b: ReadonlyArray<number>,
  cap: number,
): number[] {
  const merged = [...new Set([...a, ...b])];

  return merged.slice(Math.max(0, merged.length - cap));
}

function same_ids(a: ReadonlyArray<number>, b: ReadonlyArray<number>): boolean {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}

export function union_extras(
  stored: unknown,
  remembered: PrekeyLogExtras | undefined,
): PrekeyLogExtras {
  const parsed = (stored && typeof stored === "object" ? stored : {}) as {
    evicted?: unknown;
    pending?: unknown;
  };

  return {
    evicted: capped_union(
      stored_ids(parsed.evicted),
      remembered?.evicted ?? [],
      MAX_PREKEY_EVICTED_IDS,
    ),
    pending: capped_union(
      stored_ids(parsed.pending),
      remembered?.pending ?? [],
      MAX_PREKEY_CONSUMED_ENTRIES,
    ),
  };
}

export function evicted_ids(
  before: PrekeyConsumedRecord,
  after: PrekeyConsumedRecord,
): number[] {
  const kept = new Set(after.map(([id]) => id));

  return before.filter(([id]) => !kept.has(id)).map(([id]) => Number(id));
}

export function prekey_consumed_log(storage_prefix: string): PrekeyConsumedLog {
  const memory = new Map<string, unknown>();

  remembered_logs.add(memory);

  async function read_stored(scope: string): Promise<unknown> {
    try {
      await get_storage_key();
      const stored = await encrypted_get<unknown>(
        scope,
      );

      if (stored === null && (await encrypted_has(scope))) {
        throw unreadable_log();
      }

      return stored;
    } catch {
      throw unreadable_log();
    }
  }

  async function read(
    scope: string,
  ): Promise<{ record: PrekeyConsumedRecord; extras: PrekeyLogExtras }> {
    const [stored, stored_extras] = await Promise.all([
      read_stored(scope),
      read_stored(extras_key(scope)),
    ]);
    const record = union_consumed(
      stored,
      (memory.get(scope) as PrekeyConsumedRecord | undefined) ?? [],
    );
    const extras = union_extras(
      stored_extras,
      memory.get(extras_key(scope)) as PrekeyLogExtras | undefined,
    );

    memory.set(scope, record);
    memory.set(extras_key(scope), extras);

    return { record, extras };
  }

  function extras_key(scope: string): string {
    return `${scope}_extras`;
  }

  async function scope_key(): Promise<string> {
    const uid = await current_account_uid();

    if (!uid) throw unreadable_log();

    return `${storage_prefix}${uid}`;
  }

  async function update_stored<T>(
    key: string,
    merge: (stored: unknown) => T,
  ): Promise<void> {
    const last_read = await read_stored(key);

    await encrypted_update<unknown>(key, (stored) => {
      const merged = merge(stored ?? last_read);

      memory.set(key, merged);

      return merged;
    });
  }

  async function update_extras(
    scope: string,
    change: (extras: PrekeyLogExtras) => PrekeyLogExtras,
  ): Promise<void> {
    const key = extras_key(scope);
    const remembered = memory.get(key) as PrekeyLogExtras | undefined;

    await update_stored(key, (stored) =>
      change(union_extras(stored, remembered)),
    );
  }

  async function save_evicted(scope: string, evicted: number[]): Promise<void> {
    if (evicted.length === 0) return;

    await update_extras(scope, (extras) => ({
      ...extras,
      evicted: capped_union(extras.evicted, evicted, MAX_PREKEY_EVICTED_IDS),
    }));
  }

  async function update_pending(
    change: (pending: ReadonlyArray<number>) => number[],
  ): Promise<void> {
    const scope = await scope_key();
    const { extras } = await read(scope);

    if (same_ids(change(extras.pending), extras.pending)) return;

    await update_extras(scope, (latest) => ({
      ...latest,
      pending: change(latest.pending),
    }));
  }

  return {
    async consumer(key_id) {
      const { record, extras } = await read(await scope_key());
      const found = prekey_consumer_in(record, key_id);

      if (found !== null) return found;

      return extras.evicted.includes(key_id) ? PREKEY_EVICTED_CONSUMER : null;
    },
    async used_among(key_ids) {
      const { record, extras } = await read(await scope_key());
      const used = new Set([
        ...record.map(([id]) => Number(id)),
        ...extras.evicted,
      ]);

      return key_ids.filter((key_id) => used.has(key_id));
    },
    async record(key_id, ephemeral_b64) {
      const scope = await scope_key();
      let current: PrekeyConsumedRecord;

      try {
        ({ record: current } = await read(scope));
      } catch (caught) {
        const remembered =
          (memory.get(scope) as PrekeyConsumedRecord | undefined) ?? [];

        memory.set(
          scope,
          with_prekey_consumed(remembered, key_id, ephemeral_b64),
        );
        throw caught;
      }

      const next = with_prekey_consumed(current, key_id, ephemeral_b64);

      if (next === current) return;

      memory.set(scope, next);

      let evicted = evicted_ids(current, next);

      await save_evicted(scope, evicted);
      await update_stored(scope, (stored) => {
        const merged = union_consumed(stored, next);

        evicted = evicted_ids([...stored_entries(stored), ...next], merged);

        return merged;
      });
      await save_evicted(scope, evicted);
    },
    async defer_delete(key_id) {
      await update_pending((pending) =>
        capped_union(pending, [key_id], MAX_PREKEY_CONSUMED_ENTRIES),
      );
    },
    async retry_deletes(remove) {
      const { extras } = await read(await scope_key());
      const done: number[] = [];

      for (const key_id of extras.pending) {
        if (await remove(key_id).catch(() => false)) done.push(key_id);
      }

      if (done.length === 0) return;

      await update_pending((pending) =>
        pending.filter((key_id) => !done.includes(key_id)),
      );
    },
  };
}
