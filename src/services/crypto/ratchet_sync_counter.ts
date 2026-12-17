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
import { get_vault_owner_id, has_vault_in_memory } from "./memory_key_store";
import {
  load_storage_write_key_bytes,
  StorageWriteKeyUnavailableError,
} from "./storage_write_key";
import { encrypted_has } from "./encrypted_storage";
import {
  account_write_epoch,
  account_write_refused,
} from "./account_write_gate";
import {
  scoped_get,
  scoped_set,
  scoped_storage_name,
} from "./storage_key_names";

import { zero_uint8_array } from "@/services/crypto/secure_memory";

interface CounterScope {
  storage_key: CryptoKey;
  uid: string | null;
}

async function counter_scope(): Promise<CounterScope | null> {
  if (!has_vault_in_memory()) return null;

  const raw = await load_storage_write_key_bytes();

  if (!raw) return null;

  const storage_key = await crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  zero_uint8_array(raw);

  const { get_current_account_id } = await import("@/services/account_manager");

  return { storage_key, uid: await get_current_account_id() };
}

export class SyncCounterUnknownError extends Error {
  constructor() {
    super("Sync counter could not be read");
    this.name = "SyncCounterUnknownError";
  }
}

async function stored_counter(
  scope: CounterScope,
  prefix: string,
  conversation_id: string,
): Promise<number> {
  const stored = await scoped_get<number>(
    prefix,
    scope.uid,
    conversation_id,
    scope.storage_key,
    { include_unscoped: false },
  );

  if (stored === null || stored === undefined) {
    const name = await scoped_storage_name(prefix, scope.uid, conversation_id);

    if (await encrypted_has(name)) throw new SyncCounterUnknownError();

    return 0;
  }

  if (typeof stored !== "number" || !Number.isSafeInteger(stored)) {
    throw new SyncCounterUnknownError();
  }

  return stored;
}

function vault_owner_now(): string | null {
  try {
    return get_vault_owner_id();
  } catch {
    return null;
  }
}

function counter_write_refused(
  scope: CounterScope,
  owner: string | null,
  since: number,
): boolean {
  if (owner !== null && scope.uid !== owner) return true;

  return (
    account_write_refused(owner, since) ||
    account_write_refused(scope.uid, since)
  );
}

async function known_scope(): Promise<CounterScope> {
  const scope = await counter_scope();

  if (!scope) throw new SyncCounterUnknownError();

  return scope;
}

async function counter_without_storage_key(
  prefix: string,
  conversation_id: string,
): Promise<number> {
  const { get_current_account_id } = await import("@/services/account_manager");
  const name = await scoped_storage_name(
    prefix,
    await get_current_account_id(),
    conversation_id,
  );

  if (await encrypted_has(name)) throw new SyncCounterUnknownError();

  return 0;
}

export async function read_known_sync_counter(
  prefix: string,
  conversation_id: string,
): Promise<number> {
  let scope: CounterScope;

  try {
    scope = await known_scope();
  } catch (caught) {
    if (
      has_vault_in_memory() &&
      caught instanceof StorageWriteKeyUnavailableError &&
      caught.reason === "missing_data_kek"
    ) {
      return counter_without_storage_key(prefix, conversation_id);
    }

    throw caught;
  }

  return stored_counter(scope, prefix, conversation_id);
}

export async function read_sync_counter(
  prefix: string,
  conversation_id: string,
): Promise<number> {
  try {
    return await read_known_sync_counter(prefix, conversation_id);
  } catch {
    return 0;
  }
}

export async function raise_sync_counter(
  prefix: string,
  conversation_id: string,
  sync_version: number,
  since: number = account_write_epoch(),
  owner: string | null = vault_owner_now(),
): Promise<void> {
  if (!Number.isSafeInteger(sync_version)) return;

  const scope = await known_scope();

  if (counter_write_refused(scope, owner, since)) return;

  const current = await stored_counter(scope, prefix, conversation_id).catch(
    () => 0,
  );

  if (sync_version <= current) return;
  if (counter_write_refused(scope, owner, since)) return;

  await scoped_set(
    prefix,
    scope.uid,
    conversation_id,
    sync_version,
    scope.storage_key,
    since,
  );
}
