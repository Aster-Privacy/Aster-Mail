import { zero_uint8_array } from "@/services/crypto/secure_memory";
import { HASH_ALG } from "@/services/crypto/constants";
import {
  decrypt_aes_gcm_with_fallback,
  decrypt_with_legacy_derived_keys,
} from "@/services/crypto/legacy_keks";
import {
  get_derived_encryption_key,
  get_vault_owner_id,
} from "@/services/crypto/memory_key_store";
import { get_local_password_bases } from "@/services/crypto/password_storage_keys";
import {
  account_write_epoch,
  storage_write_refused,
} from "@/services/crypto/account_write_gate";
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
const DB_NAME = "astermail_secure_db";
const DB_VERSION = 1;
const STORE_NAME = "encrypted_data";

interface EncryptedEntry {
  iv: Uint8Array;
  ciphertext: Uint8Array;
  version: number;
  timestamp: number;
}

const CURRENT_VERSION = 1;
const PARSE_YIELD_BYTES = 256 * 1024;
const ID_IN_NAME =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

let db_instance: IDBDatabase | null = null;
let db_promise: Promise<IDBDatabase> | null = null;

async function open_database(): Promise<IDBDatabase> {
  if (db_instance) {
    return db_instance;
  }

  if (db_promise) {
    return db_promise;
  }

  const opening = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(new Error("Failed to open encrypted storage database"));
    };

    request.onsuccess = () => {
      db_instance = request.result;
      db_instance.onclose = () => {
        db_instance = null;
        db_promise = null;
      };
      db_instance.onversionchange = () => {
        close_database();
      };
      resolve(db_instance);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });

  db_promise = opening;
  opening.catch(() => {
    if (db_promise === opening) db_promise = null;
  });

  return opening;
}

function drop_stale_connection(): void {
  const stale = db_instance;

  db_instance = null;
  db_promise = null;

  try {
    stale?.close();
  } catch {
    return;
  }
}

function is_stale_connection_error(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { name?: string }).name === "InvalidStateError"
  );
}

async function with_connection<T>(
  task: (db: IDBDatabase) => Promise<T>,
): Promise<T> {
  try {
    return await task(await open_database());
  } catch (error) {
    if (!is_stale_connection_error(error)) throw error;

    drop_stale_connection();

    return task(await open_database());
  }
}

async function derive_storage_key_from_hkdf_key(
  key_material: CryptoKey,
  purpose: string,
): Promise<CryptoKey> {
  const encoder = new TextEncoder();

  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt: encoder.encode(`astermail_encrypted_storage_${purpose}`),
      info: encoder.encode("aes-gcm-key"),
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function decrypt_entry_with_legacy_storage_keys(
  purpose: string,
  ciphertext: BufferSource,
  iv: BufferSource,
): Promise<ArrayBuffer | null> {
  return decrypt_with_legacy_derived_keys(
    (base) => derive_storage_key_from_hkdf_key(base, purpose),
    ciphertext,
    iv,
  );
}

async function derive_current_storage_key(purpose: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const salt = encoder.encode(`astermail_encrypted_storage_${purpose}`);

  const key_bytes = get_derived_encryption_key();

  if (!key_bytes) {
    throw new Error("No encryption key available");
  }

  const key_material = await crypto.subtle.importKey(
    "raw",
    key_bytes,
    "HKDF",
    false,
    ["deriveKey"],
  );

  zero_uint8_array(key_bytes);

  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt,
      info: encoder.encode("aes-gcm-key"),
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function seal_entry(
  key: string,
  value: unknown,
  timestamp: number = Date.now(),
): Promise<EncryptedEntry> {
  const storage_key = await derive_current_storage_key(key);

  const encoder = new TextEncoder();
  const plaintext = encoder.encode(JSON.stringify(value));

  return seal_with_storage_key(storage_key, plaintext, timestamp);
}

async function seal_with_storage_key(
  storage_key: CryptoKey,
  plaintext: Uint8Array,
  timestamp: number,
): Promise<EncryptedEntry> {
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const encrypted_buffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    storage_key,
    plaintext,
  );

  zero_uint8_array(plaintext);

  return {
    iv,
    ciphertext: new Uint8Array(encrypted_buffer),
    version: CURRENT_VERSION,
    timestamp,
  };
}

function read_raw_entry(key: string): Promise<EncryptedEntry | null> {
  return with_connection(
    (db) =>
      new Promise<EncryptedEntry | null>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readonly");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(key);

        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () =>
          reject(new Error("Failed to retrieve encrypted data"));
      }),
  );
}

async function decrypt_entry_with_local_password_keys(
  purpose: string,
  entry: EncryptedEntry,
): Promise<ArrayBuffer | null> {
  for (const base of get_local_password_bases()) {
    const password_key = await derive_storage_key_from_hkdf_key(base, purpose);

    try {
      return await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: entry.iv },
        password_key,
        entry.ciphertext,
      );
    } catch {
      continue;
    }
  }

  return null;
}

async function decrypt_entry_buffer(
  key: string,
  entry: EncryptedEntry,
  storage_key: CryptoKey,
): Promise<ArrayBuffer> {
  try {
    return await decrypt_aes_gcm_with_fallback(
      storage_key,
      entry.ciphertext,
      entry.iv,
      (base) => derive_storage_key_from_hkdf_key(base, key),
    );
  } catch (primary_error) {
    const recovered =
      (await decrypt_entry_with_legacy_storage_keys(
        key,
        entry.ciphertext,
        entry.iv,
      )) ?? (await decrypt_entry_with_local_password_keys(key, entry));

    if (!recovered) {
      throw primary_error;
    }

    return recovered;
  }
}

async function open_entry<T>(
  key: string,
  entry: EncryptedEntry,
): Promise<T | null> {
  if (entry.version > CURRENT_VERSION) {
    throw new Error(
      "Data encrypted with newer version. Please update the application.",
    );
  }

  const storage_key = await derive_current_storage_key(key);

  try {
    const decrypted_buffer = await decrypt_entry_buffer(
      key,
      entry,
      storage_key,
    );

    const decoder = new TextDecoder();
    const json_string = decoder.decode(decrypted_buffer);
    const decrypted_bytes = new Uint8Array(decrypted_buffer);

    zero_uint8_array(decrypted_bytes);

    if (decrypted_bytes.length >= PARSE_YIELD_BYTES) {
      await new Promise<void>((r) => setTimeout(r, 0));
    }

    return JSON.parse(json_string) as T;
  } catch {
    return null;
  }
}

export async function encrypted_set(
  key: string,
  value: unknown,
  since: number = account_write_epoch(),
): Promise<void> {
  const entry = await seal_entry(key, value);

  return with_connection((db) =>
    storage_write_refused(key, since)
      ? Promise.resolve()
      : put_entry(db, key, entry),
  );
}

export async function encrypted_set_plaintext(
  key: string,
  plaintext: Uint8Array,
  since: number = account_write_epoch(),
): Promise<void> {
  try {
    const storage_key = await derive_current_storage_key(key);
    const entry = await seal_with_storage_key(
      storage_key,
      plaintext,
      Date.now(),
    );

    return await with_connection((db) =>
      storage_write_refused(key, since)
        ? Promise.resolve()
        : put_entry(db, key, entry),
    );
  } finally {
    zero_uint8_array(plaintext);
  }
}

function put_entry(
  db: IDBDatabase,
  key: string,
  entry: EncryptedEntry,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    transaction.oncomplete = () => resolve();
    transaction.onerror = transaction.onabort = () =>
      reject(new Error("Failed to store encrypted data"));
    store.put(entry, key);
  });
}

export async function encrypted_get<T>(key: string): Promise<T | null> {
  const db_entry = await read_raw_entry(key);

  if (!db_entry) {
    return null;
  }

  return open_entry<T>(key, db_entry);
}

export async function encrypted_has(key: string): Promise<boolean> {
  return (await read_raw_entry(key)) !== null;
}

function same_stored_entry(a: EncryptedEntry, b: EncryptedEntry): boolean {
  if (a.timestamp !== b.timestamp) return false;
  if (a.iv.length !== b.iv.length) return false;

  for (let i = 0; i < a.iv.length; i++) {
    if (a.iv[i] !== b.iv[i]) return false;
  }

  return true;
}

export type EncryptedMoveOutcome =
  "moved" | "missing" | "unreadable" | "kept_existing";

const MOVE_ATTEMPTS = 3;

type MoveStep = EncryptedMoveOutcome | "changed";

export async function encrypted_move(
  from_key: string,
  to_key: string,
  since: number = account_write_epoch(),
): Promise<EncryptedMoveOutcome> {
  if (from_key === to_key) return "kept_existing";

  const db = await open_database();

  for (let attempt = 0; attempt < MOVE_ATTEMPTS; attempt++) {
    const source = await read_raw_entry(from_key);

    if (!source) return "missing";

    const value = await open_entry<unknown>(from_key, source);

    if (value === null) return "unreadable";

    const sealed = await seal_entry(to_key, value, source.timestamp);

    if (storage_write_refused(to_key, since)) return "unreadable";

    const step = await new Promise<MoveStep>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      let result: MoveStep = "changed";

      transaction.oncomplete = () => resolve(result);
      transaction.onerror = () =>
        reject(new Error("Failed to move encrypted data"));
      transaction.onabort = () =>
        reject(new Error("Failed to move encrypted data"));

      const source_request = store.get(from_key);

      source_request.onsuccess = () => {
        const live_source = source_request.result as EncryptedEntry | undefined;

        if (!live_source) {
          result = "missing";

          return;
        }

        if (!same_stored_entry(live_source, source)) {
          result = "changed";

          return;
        }

        const target_request = store.get(to_key);

        target_request.onsuccess = () => {
          const target = target_request.result as EncryptedEntry | undefined;

          if (target && target.timestamp >= live_source.timestamp) {
            result = "kept_existing";
          } else {
            store.put(sealed, to_key);
            result = "moved";
          }

          store.delete(from_key);
        };
      };
    });

    if (step !== "changed") return step;
  }

  return "unreadable";
}

export async function encrypted_set_if_absent(
  key: string,
  value: unknown,
  since: number = account_write_epoch(),
  still_valid: () => boolean = () => true,
): Promise<boolean> {
  const db = await open_database();
  const entry = await seal_entry(key, value);

  if (storage_write_refused(key, since) || !still_valid()) return false;

  return new Promise<boolean>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    let stored = false;

    transaction.oncomplete = () => resolve(stored);
    transaction.onerror = () =>
      reject(new Error("Failed to store encrypted data"));
    transaction.onabort = () =>
      reject(new Error("Failed to store encrypted data"));

    const existing = store.get(key);

    existing.onsuccess = () => {
      if (existing.result) return;

      store.put(entry, key);
      stored = true;
    };
  });
}

export async function encrypted_delete_where(
  matches: (key: string) => boolean,
): Promise<number> {
  const db = await open_database();

  return new Promise<number>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    let removed = 0;

    transaction.oncomplete = () => resolve(removed);
    transaction.onerror = () =>
      reject(new Error("Failed to delete encrypted data"));
    transaction.onabort = () =>
      reject(new Error("Failed to delete encrypted data"));

    const request = store.getAllKeys();

    request.onsuccess = () => {
      for (const key of request.result) {
        if (typeof key !== "string" || !matches(key)) continue;

        store.delete(key);
        removed += 1;
      }
    };
  });
}

export async function encrypted_delete(key: string): Promise<void> {
  const db = await open_database();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    transaction.oncomplete = () => resolve();
    transaction.onerror = transaction.onabort = () =>
      reject(new Error("Failed to delete encrypted data"));
    store.delete(key);
  });
}

export async function encrypted_clear_all(): Promise<void> {
  const db = await open_database();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();

    request.onsuccess = () => resolve();
    request.onerror = () =>
      reject(new Error("Failed to clear encrypted storage"));
  });
}

export interface LegacyRewrapCounts {
  rewrapped: number;
  current: number;
  unreadable: number;
  changed: number;
}

type RewrapStep = keyof LegacyRewrapCounts | "skipped";

async function opens_under(
  storage_key: CryptoKey,
  entry: EncryptedEntry,
): Promise<boolean> {
  try {
    const opened = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: entry.iv },
      storage_key,
      entry.ciphertext,
    );

    zero_uint8_array(new Uint8Array(opened));

    return true;
  } catch {
    return false;
  }
}

function replace_if_unchanged(
  db: IDBDatabase,
  key: string,
  expected: EncryptedEntry | null,
  sealed: EncryptedEntry | null,
): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(key);
    let replaced = false;

    transaction.oncomplete = () => resolve(replaced);
    transaction.onerror = () =>
      reject(new Error("Failed to rewrap encrypted data"));
    transaction.onabort = () =>
      reject(new Error("Failed to rewrap encrypted data"));

    request.onsuccess = () => {
      const live = request.result as EncryptedEntry | undefined;

      const unchanged = expected
        ? !!live && same_stored_entry(live, expected)
        : !live;

      if (!unchanged) return;

      if (sealed) store.put(sealed, key);
      else store.delete(key);
      replaced = true;
    };
  });
}

function names_another_account(
  key: string,
  owner_id: string | null,
): boolean {
  const ids = key.match(ID_IN_NAME);

  return !!ids && (!owner_id || !ids.includes(owner_id));
}

async function rewrap_entry(
  db: IDBDatabase,
  key: string,
  entry: EncryptedEntry,
  owner_id: string | null,
): Promise<RewrapStep> {
  if (entry.version > CURRENT_VERSION) return "skipped";
  if (names_another_account(key, owner_id)) return "skipped";

  const storage_key = await derive_current_storage_key(key);

  if (await opens_under(storage_key, entry)) return "current";

  let plaintext: Uint8Array;

  try {
    plaintext = new Uint8Array(
      await decrypt_entry_buffer(key, entry, storage_key),
    );
  } catch {
    return "unreadable";
  }

  if (get_vault_owner_id() !== owner_id) {
    zero_uint8_array(plaintext);

    return "changed";
  }

  const sealed = await seal_with_storage_key(
    storage_key,
    plaintext,
    entry.timestamp,
  );

  return (await replace_if_unchanged(db, key, entry, sealed))
    ? "rewrapped"
    : "changed";
}

const MAX_UPDATE_ATTEMPTS = 8;

export class EncryptedUpdateContentionError extends Error {
  constructor() {
    super("Stored entry kept changing during update");
    this.name = "EncryptedUpdateContentionError";
  }
}

export async function encrypted_update<T>(
  key: string,
  build: (current: T | null) => unknown,
  since: number = account_write_epoch(),
): Promise<void> {
  for (let attempt = 0; attempt < MAX_UPDATE_ATTEMPTS; attempt++) {
    const snapshot = await read_raw_entry(key);
    const current = snapshot ? await open_entry<T>(key, snapshot) : null;
    const sealed = await seal_entry(key, build(current));
    const replaced = await with_connection((db) =>
      storage_write_refused(key, since)
        ? Promise.resolve(true)
        : replace_if_unchanged(db, key, snapshot, sealed),
    );

    if (replaced) return;
  }

  throw new EncryptedUpdateContentionError();
}

function is_failed_decrypt(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { name?: string }).name === "OperationError"
  );
}

export async function encrypted_replace_unopenable(
  key: string,
  value: unknown,
  still_allowed: () => boolean,
  since: number = account_write_epoch(),
): Promise<boolean> {
  const entry = await read_raw_entry(key);

  if (!entry || entry.version > CURRENT_VERSION) return false;

  const storage_key = await derive_current_storage_key(key);

  try {
    const opened = await decrypt_entry_buffer(key, entry, storage_key);

    zero_uint8_array(new Uint8Array(opened));

    return false;
  } catch (error) {
    if (!is_failed_decrypt(error)) return false;
  }

  const sealed = value === null ? null : await seal_entry(key, value);

  return with_connection((db) =>
    storage_write_refused(key, since) || !still_allowed()
      ? Promise.resolve(false)
      : replace_if_unchanged(db, key, entry, sealed),
  );
}

let rewrap_tail: Promise<unknown> = Promise.resolve();

export function rewrap_legacy_entries(): Promise<LegacyRewrapCounts> {
  const run = rewrap_tail.then(rewrap_every_entry, rewrap_every_entry);

  rewrap_tail = run.catch(() => undefined);

  return run;
}

async function rewrap_every_entry(): Promise<LegacyRewrapCounts> {
  const counts: LegacyRewrapCounts = {
    rewrapped: 0,
    current: 0,
    unreadable: 0,
    changed: 0,
  };
  const db = await open_database();
  const owner_id = get_vault_owner_id();

  for (const key of await encrypted_list_keys()) {
    const entry = await read_raw_entry(key);

    if (!entry) continue;

    const step = await rewrap_entry(db, key, entry, owner_id);

    if (step !== "skipped") counts[step] += 1;
  }

  return counts;
}

export async function encrypted_list_keys(): Promise<string[]> {
  const db = await open_database();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAllKeys();

    request.onsuccess = () => {
      const keys = request.result.filter(
        (k): k is string => typeof k === "string",
      );

      resolve(keys);
    };
    request.onerror = () =>
      reject(new Error("Failed to list encrypted storage keys"));
  });
}

export function close_database(): void {
  if (db_instance) {
    db_instance.close();
    db_instance = null;
    db_promise = null;
  }
}

export async function delete_database(): Promise<void> {
  close_database();

  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DB_NAME);

    request.onsuccess = () => resolve();
    request.onerror = () =>
      reject(new Error("Failed to delete encrypted storage database"));
    request.onblocked = () => {
      resolve();
    };
  });
}

export async function secure_overwrite_and_delete(key: string): Promise<void> {
  const db = await open_database();

  const random_data: EncryptedEntry = {
    iv: crypto.getRandomValues(new Uint8Array(12)),
    ciphertext: crypto.getRandomValues(new Uint8Array(256)),
    version: 0,
    timestamp: 0,
  };

  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(random_data, key);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(new Error("Failed to overwrite data"));
  });

  await encrypted_delete(key);
}
