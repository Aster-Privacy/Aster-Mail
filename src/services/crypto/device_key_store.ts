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
import { release_on_version_change } from "@/lib/idb_release";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

const DB_NAME = "astermail_device_key";
const DB_VERSION = 1;
const STORE_NAME = "wrap_keys";
const WRAP_KEY_IDS = [
  "device_wrap_key_v2",
  "device_wrap_key_v2_spare_1",
  "device_wrap_key_v2_spare_2",
  "device_wrap_key_v2_spare_3",
];
const FAILURE_MARKER_KEY = "astermail_wrap_key_failure";
const FAILURE_SPACING_MS = 30_000;
const FAILURE_LASTING_COUNT = 3;
const FAILURE_LASTING_AGE_MS = 10 * 60_000;
const KEY_CHECK_ATTEMPTS = 3;
const KEY_CHECK_RETRY_MS = 150;

type KeySlot =
  | { id: string; state: "absent" | "broken" }
  | { id: string; state: "ready"; key: CryptoKey };

interface DeviceKeys {
  main: CryptoKey | null;
  others: CryptoKey[];
}

let cached_wrap_key: CryptoKey | null = null;
let cached_other_keys: CryptoKey[] = [];
let wrap_key_promise: Promise<CryptoKey | null> | null = null;
let keychain_reset_requested = false;

async function request_native_keychain_reset(): Promise<void> {
  if (keychain_reset_requested) return;
  keychain_reset_requested = true;

  if (!has_tauri_runtime()) return;

  try {
    const { invoke } = await import("@tauri-apps/api/core");

    await invoke("reset_webkit_crypto_keychain");
  } catch {
    return;
  }
}

function indexed_db_available(): boolean {
  try {
    return typeof indexedDB !== "undefined" && indexedDB !== null;
  } catch {
    return false;
  }
}

function is_crypto_key(value: unknown): value is CryptoKey {
  if (typeof CryptoKey !== "undefined" && value instanceof CryptoKey) {
    return true;
  }

  return (
    typeof value === "object" &&
    value !== null &&
    "algorithm" in value &&
    "type" in value &&
    "usages" in value
  );
}

function open_device_key_db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () =>
      reject(request.error ?? new Error("device_key_store: open failed"));
    request.onblocked = () =>
      reject(new Error("device_key_store: open blocked"));
    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () =>
      resolve(release_on_version_change(request.result));
  });
}

function read_stored_record(db: IDBDatabase, id: string): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).get(id);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("device_key_store: read failed"));
  });
}

function delete_stored_key(db: IDBDatabase, id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = () => resolve();
    transaction.onabort = () =>
      reject(transaction.error ?? new Error("device_key_store: delete aborted"));
    transaction.onerror = () =>
      reject(transaction.error ?? new Error("device_key_store: delete failed"));
  });
}

async function key_survives_round_trip(key: CryptoKey): Promise<boolean> {
  try {
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const probe = new Uint8Array([1]);
    const sealed = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      probe,
    );
    const opened = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      sealed,
    );

    return new Uint8Array(opened)[0] === 1;
  } catch {
    return false;
  }
}

function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function key_usable_after_retries(key: CryptoKey): Promise<boolean> {
  for (let attempt = 0; attempt < KEY_CHECK_ATTEMPTS; attempt++) {
    if (await key_survives_round_trip(key)) {
      return true;
    }

    if (attempt < KEY_CHECK_ATTEMPTS - 1) {
      await pause(KEY_CHECK_RETRY_MS * (attempt + 1));
    }
  }

  return false;
}

async function read_stored_record_with_retries(
  db: IDBDatabase,
  id: string,
): Promise<unknown> {
  let last_error: unknown = null;

  for (let attempt = 0; attempt < KEY_CHECK_ATTEMPTS; attempt++) {
    try {
      return await read_stored_record(db, id);
    } catch (caught) {
      last_error = caught;
    }

    if (attempt < KEY_CHECK_ATTEMPTS - 1) {
      await pause(KEY_CHECK_RETRY_MS * (attempt + 1));
    }
  }

  throw last_error ?? new Error("device_key_store: read failed");
}

async function inspect_slot(db: IDBDatabase, id: string): Promise<KeySlot> {
  let record: unknown;

  try {
    record = await read_stored_record_with_retries(db, id);
  } catch {
    return { id, state: "broken" };
  }

  if (record === undefined) return { id, state: "absent" };

  if (is_crypto_key(record) && (await key_usable_after_retries(record))) {
    return { id, state: "ready", key: record };
  }

  return { id, state: "broken" };
}

function add_key(
  db: IDBDatabase,
  id: string,
  candidate: CryptoKey,
): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const request = transaction.objectStore(STORE_NAME).add(candidate, id);
    let added = true;

    request.onerror = (event) => {
      if (request.error?.name !== "ConstraintError") return;
      event.preventDefault();
      added = false;
    };

    transaction.oncomplete = () => resolve(added);
    transaction.onabort = () =>
      reject(transaction.error ?? new Error("device_key_store: write aborted"));
    transaction.onerror = () => {
      if (!added) return;
      reject(transaction.error ?? new Error("device_key_store: write failed"));
    };
  });
}

function record_key_failure(): boolean {
  const now = Date.now();

  try {
    const stored = JSON.parse(
      localStorage.getItem(FAILURE_MARKER_KEY) ?? "null",
    ) as { first?: number; count?: number; last?: number } | null;
    const marker = {
      first: stored?.first ?? now,
      count: stored?.count ?? 1,
      last: stored?.last ?? now,
    };

    if (now - marker.last >= FAILURE_SPACING_MS) {
      marker.count += 1;
      marker.last = now;
    }

    localStorage.setItem(FAILURE_MARKER_KEY, JSON.stringify(marker));

    return (
      marker.count >= FAILURE_LASTING_COUNT &&
      now - marker.first >= FAILURE_LASTING_AGE_MS
    );
  } catch {
    return false;
  }
}

function forget_key_failure(): void {
  try {
    localStorage.removeItem(FAILURE_MARKER_KEY);
  } catch {
    return;
  }
}

async function create_key_in_slot(
  db: IDBDatabase,
  id: string,
): Promise<{ key: CryptoKey | null; created_unusable: boolean }> {
  const candidate = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  if (!(await add_key(db, id, candidate))) {
    const winner = await inspect_slot(db, id);

    return {
      key: winner.state === "ready" ? winner.key : null,
      created_unusable: false,
    };
  }

  const claimed = await read_stored_record(db, id);

  if (is_crypto_key(claimed) && (await key_usable_after_retries(claimed))) {
    return { key: claimed, created_unusable: false };
  }

  await delete_stored_key(db, id);

  return { key: null, created_unusable: true };
}

async function select_device_keys(db: IDBDatabase): Promise<DeviceKeys> {
  const slots: KeySlot[] = [];

  for (const id of WRAP_KEY_IDS) {
    slots.push(await inspect_slot(db, id));
  }

  const ready = slots.flatMap((slot) =>
    slot.state === "ready" ? [slot.key] : [],
  );

  if (ready.length > 0) {
    forget_key_failure();

    return { main: ready[ready.length - 1], others: ready.slice(0, -1) };
  }

  const holds_a_key = slots.some((slot) => slot.state === "broken");
  const lasting = holds_a_key && record_key_failure();

  if (holds_a_key && !lasting) return { main: null, others: [] };

  const free = slots.find((slot) => slot.state === "absent");
  const created = free ? await create_key_in_slot(db, free.id) : null;

  if (created?.key) {
    forget_key_failure();

    return { main: created.key, others: [] };
  }

  if (!created || created.created_unusable) {
    await request_native_keychain_reset();
  }

  return { main: null, others: [] };
}

async function load_wrap_keys(): Promise<DeviceKeys> {
  if (!indexed_db_available()) {
    return { main: null, others: [] };
  }

  let db: IDBDatabase | null = null;

  try {
    db = await open_device_key_db();

    return await select_device_keys(db);
  } catch {
    return { main: null, others: [] };
  } finally {
    db?.close();
  }
}

export async function get_device_wrap_key(): Promise<CryptoKey | null> {
  if (cached_wrap_key) {
    return cached_wrap_key;
  }

  if (!wrap_key_promise) {
    wrap_key_promise = load_wrap_keys().then(({ main, others }) => {
      cached_wrap_key = main;
      cached_other_keys = others;
      wrap_key_promise = null;

      return main;
    });
  }

  return wrap_key_promise;
}

export async function get_other_device_wrap_keys(): Promise<CryptoKey[]> {
  await get_device_wrap_key();

  return cached_other_keys;
}

export function clear_device_wrap_key_cache(): void {
  cached_wrap_key = null;
  cached_other_keys = [];
  wrap_key_promise = null;
}

export async function delete_device_wrap_key(): Promise<void> {
  clear_device_wrap_key_cache();

  if (!indexed_db_available()) {
    return;
  }

  await new Promise<void>((resolve) => {
    const request = indexedDB.deleteDatabase(DB_NAME);

    request.onsuccess = () => resolve();
    request.onerror = () => resolve();
    request.onblocked = () => resolve();
  });
}
