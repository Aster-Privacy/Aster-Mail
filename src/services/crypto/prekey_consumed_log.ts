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
import { encrypted_get, encrypted_set } from "./encrypted_storage";
import { has_vault_in_memory } from "./memory_key_store";
import { load_storage_write_key_bytes } from "./storage_write_key";

export const MAX_PREKEY_CONSUMED_ENTRIES = 4096;

export type PrekeyConsumedRecord = Record<string, string>;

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

export function with_prekey_consumed(
  record: PrekeyConsumedRecord,
  key_id: number,
  ephemeral_b64: string,
): PrekeyConsumedRecord {
  const id = String(key_id);

  if (record[id] !== undefined) return record;

  const entries = Object.entries(record);

  entries.push([id, ephemeral_b64]);

  return Object.fromEntries(
    entries.slice(Math.max(0, entries.length - MAX_PREKEY_CONSUMED_ENTRIES)),
  );
}

export function union_consumed(
  stored: PrekeyConsumedRecord,
  remembered: PrekeyConsumedRecord,
): PrekeyConsumedRecord {
  let merged = stored;

  for (const [id, ephemeral] of Object.entries(remembered)) {
    const key_id = Number(id);

    if (typeof ephemeral !== "string" || !Number.isSafeInteger(key_id)) {
      continue;
    }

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

  async function read(scope: string): Promise<PrekeyConsumedRecord> {
    try {
      const stored = await encrypted_get<PrekeyConsumedRecord>(
        scope,
        await get_storage_key(),
      );
      const record = union_consumed(
        stored && typeof stored === "object" && !Array.isArray(stored)
          ? stored
          : {},
        memory.get(scope) ?? {},
      );

      memory.set(scope, record);

      return record;
    } catch {
      return memory.get(scope) ?? {};
    }
  }

  async function scope_key(): Promise<string> {
    return `${storage_prefix}${(await current_account_uid()) ?? "unknown"}`;
  }

  return {
    async consumer(key_id) {
      const consumer = (await read(await scope_key()))[String(key_id)];

      return typeof consumer === "string" ? consumer : null;
    },
    async record(key_id, ephemeral_b64) {
      const scope = await scope_key();
      const current = await read(scope);
      const next = with_prekey_consumed(current, key_id, ephemeral_b64);

      if (next === current) return;

      memory.set(scope, next);

      await encrypted_set(scope, next, await get_storage_key());
    },
  };
}
