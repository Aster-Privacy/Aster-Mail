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
import { ignore_error } from "@/lib/ignore_error";
import { release_on_version_change } from "@/lib/idb_release";

const SESSION_KEY_DB_NAME = "astermail_session_keys";
const SESSION_KEY_STORE = "keys";
const SESSION_KEY_ID = "session_encryption_key";

const IDB_OPEN_TIMEOUT_MS = 10000;
const IDB_TX_TIMEOUT_MS = 8000;
const IDB_READ_STEP_TIMEOUT_MS = 4000;
const IDB_READ_ATTEMPTS = 3;

let session_encryption_key: CryptoKey | null = null;

export class RequiresReauthError extends Error {
  constructor(message: string = "session_requires_reauth") {
    super(message);
    this.name = "RequiresReauthError";
  }
}

function open_session_key_db(
  timeout_ms: number = IDB_OPEN_TIMEOUT_MS,
): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    let timed_out = false;
    const timeout_id = setTimeout(() => {
      timed_out = true;
      reject(new Error("IndexedDB open timed out"));
    }, timeout_ms);

    const request = indexedDB.open(SESSION_KEY_DB_NAME, 1);

    request.onerror = () => {
      clearTimeout(timeout_id);
      reject(request.error);
    };
    request.onsuccess = () => {
      clearTimeout(timeout_id);
      if (timed_out) {
        request.result.close();

        return;
      }
      resolve(release_on_version_change(request.result));
    };

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(SESSION_KEY_STORE)) {
        db.createObjectStore(SESSION_KEY_STORE, { keyPath: "id" });
      }
    };

    request.onblocked = () => {
      clearTimeout(timeout_id);
      reject(new Error("IndexedDB blocked by another connection"));
    };
  });
}

async function store_session_key_in_db(key: CryptoKey): Promise<void> {
  const db = await open_session_key_db();

  return new Promise((resolve, reject) => {
    const timeout_id = setTimeout(() => {
      try {
        db.close();
      } catch (caught) {
        ignore_error(
          "contexts/auth/session_key_db:store_session_key_in_db",
          caught,
        );
      }
      reject(new Error("IndexedDB store transaction timed out"));
    }, IDB_TX_TIMEOUT_MS);

    const tx = db.transaction(SESSION_KEY_STORE, "readwrite");
    const store = tx.objectStore(SESSION_KEY_STORE);
    const request = store.put({ id: SESSION_KEY_ID, key });

    request.onerror = () => {
      clearTimeout(timeout_id);
      reject(request.error);
    };
    request.onsuccess = () => {
      clearTimeout(timeout_id);
      resolve();
    };
    tx.oncomplete = () => db.close();
  });
}

async function delete_session_key_row(): Promise<void> {
  try {
    const db = await open_session_key_db();

    await new Promise<void>((resolve) => {
      const tx = db.transaction(SESSION_KEY_STORE, "readwrite");
      const store = tx.objectStore(SESSION_KEY_STORE);
      const request = store.delete(SESSION_KEY_ID);

      request.onerror = () => resolve();
      request.onsuccess = () => resolve();
      tx.oncomplete = () => db.close();
    });
  } catch {
    return;
  }
}

type SessionKeyRow = { key?: unknown; raw?: unknown };

type SessionKeyRead =
  | { status: "read"; row: SessionKeyRow | null }
  | { status: "failed" };

async function read_session_key_row(): Promise<SessionKeyRead> {
  let db: IDBDatabase;

  try {
    db = await open_session_key_db(IDB_READ_STEP_TIMEOUT_MS);
  } catch {
    return { status: "failed" };
  }

  return new Promise<SessionKeyRead>((resolve) => {
    const timeout_id = setTimeout(() => {
      try {
        db.close();
      } catch (caught) {
        ignore_error("contexts/auth/session_key_db:read_session_key_row", caught);
      }
      resolve({ status: "failed" });
    }, IDB_READ_STEP_TIMEOUT_MS);

    try {
      const tx = db.transaction(SESSION_KEY_STORE, "readonly");
      const store = tx.objectStore(SESSION_KEY_STORE);
      const request = store.get(SESSION_KEY_ID);

      request.onerror = () => {
        clearTimeout(timeout_id);
        resolve({ status: "failed" });
      };
      request.onsuccess = () => {
        clearTimeout(timeout_id);
        resolve({ status: "read", row: request.result ?? null });
      };
      tx.oncomplete = () => db.close();
    } catch {
      clearTimeout(timeout_id);
      db.close();
      resolve({ status: "failed" });
    }
  });
}

async function get_session_key_from_db(): Promise<CryptoKey | null> {
  let row: SessionKeyRow | null = null;

  for (let attempt = 0; attempt < IDB_READ_ATTEMPTS; attempt += 1) {
    const result = await read_session_key_row();

    if (result.status === "read") {
      row = result.row;
      break;
    }
  }

  if (!row) {
    return null;
  }

  if (row.key instanceof CryptoKey) {
    return row.key;
  }

  if (row.raw !== undefined) {
    await delete_session_key_row();
    throw new RequiresReauthError("legacy_raw_session_key_purged");
  }

  return null;
}

async function clear_session_key_from_db(): Promise<void> {
  await delete_session_key_row();
}

export async function get_or_create_session_key(): Promise<CryptoKey> {
  if (session_encryption_key) {
    return session_encryption_key;
  }

  const stored_key = await get_session_key_from_db();

  if (stored_key) {
    session_encryption_key = stored_key;

    return session_encryption_key;
  }

  session_encryption_key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  await store_session_key_in_db(session_encryption_key);

  return session_encryption_key;
}

export async function clear_session_key(): Promise<void> {
  session_encryption_key = null;
  await clear_session_key_from_db();
}

export function get_session_encryption_key(): CryptoKey | null {
  return session_encryption_key;
}

export function set_session_encryption_key(key: CryptoKey | null): void {
  session_encryption_key = key;
}

export { get_session_key_from_db };
