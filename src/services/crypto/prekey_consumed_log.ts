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
  encrypted_set,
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

export interface PrekeyConsumedLog {
  consumer(key_id: number): Promise<string | null>;
  record(key_id: number, ephemeral_b64: string): Promise<void>;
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

const remembered_logs = new Set<Map<string, PrekeyConsumedRecord>>();

export function clear_prekey_consumed_memory(): void {
  for (const memory of remembered_logs) memory.clear();
}

export function prekey_consumed_log(storage_prefix: string): PrekeyConsumedLog {
  const memory = new Map<string, PrekeyConsumedRecord>();

  remembered_logs.add(memory);

  async function read(
    scope: string,
  ): Promise<{ record: PrekeyConsumedRecord; readable: boolean }> {
    try {
      const stored = await encrypted_get<unknown>(
        scope,
        await get_storage_key(),
      );

      if (stored === null && (await encrypted_has(scope))) {
        throw new PrekeyConsumedLogUnreadableError();
      }

      const record = union_consumed(stored, memory.get(scope) ?? []);

      memory.set(scope, record);

      return { record, readable: true };
    } catch {
      return { record: memory.get(scope) ?? [], readable: false };
    }
  }

  async function scope_key(): Promise<string> {
    return `${storage_prefix}${(await current_account_uid()) ?? "unknown"}`;
  }

  return {
    async consumer(key_id) {
      const { record } = await read(await scope_key());

      return prekey_consumer_in(record, key_id);
    },
    async record(key_id, ephemeral_b64) {
      const scope = await scope_key();
      const { record: current, readable } = await read(scope);
      const next = with_prekey_consumed(current, key_id, ephemeral_b64);

      if (next !== current) memory.set(scope, next);
      if (!readable) throw new PrekeyConsumedLogUnreadableError();
      if (next === current) return;

      await encrypted_set(scope, next, await get_storage_key());
    },
  };
}
