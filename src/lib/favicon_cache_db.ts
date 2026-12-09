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
import { read_logo_look, type LogoLook } from "@/lib/logo_tone";

export const FAVICON_DB_NAME = "astermail_favicon_cache_v2";
export const RETIRED_FAVICON_DB_NAMES: readonly string[] = [
  "astermail_favicon_cache",
];
const STORE = "favicons";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;

const IDB_OPEN_TIMEOUT_MS = 5000;
const IDB_TX_TIMEOUT_MS = 8000;

const MAX_LIVE_URLS = 600;
const live_urls: Map<string, string> = new Map();

function touch_live_url(domain: string): string | undefined {
  const url = live_urls.get(domain);

  if (url === undefined) return undefined;

  live_urls.delete(domain);
  live_urls.set(domain, url);

  return url;
}

function remember_live_url(domain: string, url: string): void {
  live_urls.delete(domain);
  live_urls.set(domain, url);

  while (live_urls.size > MAX_LIVE_URLS) {
    const oldest = live_urls.entries().next();

    if (oldest.done) break;

    const [stale_domain, stale_url] = oldest.value;

    live_urls.delete(stale_domain);
    try {
      URL.revokeObjectURL(stale_url);
    } catch (caught) {
      ignore_error("lib/favicon_cache_db:remember_live_url", caught);
    }
  }
}
const in_flight: Map<string, Promise<string | null>> = new Map();
const looks: Map<string, LogoLook | null> = new Map();
const look_listeners = new Set<() => void>();

interface FaviconEntry {
  domain: string;
  blob: Blob;
  ts: number;
  look?: LogoLook | null;
}

function same_look(left: LogoLook | null, right: LogoLook | null): boolean {
  if (left === null || right === null) return left === right;

  return (
    left.tone === right.tone &&
    left.fill === right.fill &&
    left.tile === right.tile
  );
}

function set_look(domain: string, look: LogoLook | null): void {
  const current = looks.get(domain);

  if (current !== undefined && same_look(current, look)) return;
  looks.set(domain, look);
  for (const listener of look_listeners) listener();
}

export function peek_favicon_look(domain: string): LogoLook | null {
  return looks.get(domain) ?? null;
}

export function subscribe_favicon_looks(listener: () => void): () => void {
  look_listeners.add(listener);

  return () => {
    look_listeners.delete(listener);
  };
}

let db_promise: Promise<IDBDatabase> | null = null;
let retired_dbs_deleted = false;

function delete_retired_favicon_dbs(): void {
  if (retired_dbs_deleted) return;
  retired_dbs_deleted = true;

  for (const name of RETIRED_FAVICON_DB_NAMES) {
    try {
      indexedDB.deleteDatabase(name);
    } catch (caught) {
      ignore_error("lib/favicon_cache_db:delete_retired_favicon_dbs", caught);
    }
  }
}

function open_connection(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const timeout_id = setTimeout(() => {
      reject(new Error("favicon IndexedDB open timed out"));
    }, IDB_OPEN_TIMEOUT_MS);

    const request = indexedDB.open(FAVICON_DB_NAME, 1);

    request.onerror = () => {
      clearTimeout(timeout_id);
      reject(request.error);
    };
    request.onsuccess = () => {
      clearTimeout(timeout_id);
      const db = request.result;

      db.onclose = () => {
        db_promise = null;
      };
      db.onversionchange = () => {
        db_promise = null;
        try {
          db.close();
        } catch (caught) {
          ignore_error("lib/favicon_cache_db:onversionchange", caught);
        }
      };
      resolve(db);
    };
    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "domain" });
      }
    };
    request.onblocked = () => {
      clearTimeout(timeout_id);
      reject(new Error("favicon IndexedDB blocked"));
    };
  });
}

function open_favicon_db(): Promise<IDBDatabase> {
  delete_retired_favicon_dbs();

  if (!db_promise) {
    db_promise = open_connection().catch((caught) => {
      db_promise = null;
      throw caught;
    });
  }

  return db_promise;
}

async function read_entry(domain: string): Promise<FaviconEntry | null> {
  let db: IDBDatabase;

  try {
    db = await open_favicon_db();
  } catch {
    return null;
  }

  return new Promise<FaviconEntry | null>((resolve) => {
    const timeout_id = setTimeout(() => resolve(null), IDB_TX_TIMEOUT_MS);

    const tx = db.transaction(STORE, "readonly");
    const store = tx.objectStore(STORE);
    const request = store.get(domain);

    request.onerror = () => {
      clearTimeout(timeout_id);
      resolve(null);
    };
    request.onsuccess = () => {
      clearTimeout(timeout_id);
      resolve((request.result as FaviconEntry) ?? null);
    };
  });
}

export function adopt_favicon_blob(domain: string, blob: Blob): string {
  const existing = touch_live_url(domain);

  if (existing) return existing;
  const url = URL.createObjectURL(blob);

  remember_live_url(domain, url);

  return url;
}

async function write_entry(entry: FaviconEntry): Promise<void> {
  let db: IDBDatabase;

  try {
    db = await open_favicon_db();
  } catch {
    return;
  }

  await new Promise<void>((resolve) => {
    const timeout_id = setTimeout(resolve, IDB_TX_TIMEOUT_MS);

    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const request = store.put(entry);

    request.onerror = () => {
      clearTimeout(timeout_id);
      resolve();
    };
    tx.oncomplete = () => {
      clearTimeout(timeout_id);
      resolve();
    };
  });
}

function analyze_stored_entry(entry: FaviconEntry): void {
  read_logo_look(entry.blob)
    .then((look) => {
      if (live_urls.has(entry.domain)) set_look(entry.domain, look);

      return write_entry({ ...entry, look });
    })
    .catch((caught) =>
      ignore_error("lib/favicon_cache_db:analyze_stored_entry", caught),
    );
}

export function peek_favicon_object_url(domain: string): string | null {
  return touch_live_url(domain) ?? null;
}

export function get_favicon_object_url(domain: string): Promise<string | null> {
  const cached = touch_live_url(domain);

  if (cached !== undefined) {
    return Promise.resolve(cached);
  }

  const existing = in_flight.get(domain);

  if (existing) return existing;

  const promise = read_entry(domain)
    .then((entry) => {
      in_flight.delete(domain);

      if (!entry || Date.now() - entry.ts > TTL_MS) {
        return null;
      }

      const url = URL.createObjectURL(entry.blob);

      remember_live_url(domain, url);

      if (entry.look !== undefined) {
        set_look(domain, entry.look);
      } else {
        analyze_stored_entry(entry);
      }

      return url;
    })
    .catch(() => {
      in_flight.delete(domain);

      return null;
    });

  in_flight.set(domain, promise);

  return promise;
}

export async function cache_favicon_blob(
  domain: string,
  blob: Blob,
): Promise<void> {
  if (blob.size > 200 * 1024) return;

  const look = await read_logo_look(blob);

  set_look(domain, look);

  await write_entry({ domain, blob, ts: Date.now(), look });
}

export async function evict_stale_favicons(): Promise<void> {
  let db: IDBDatabase;

  try {
    db = await open_favicon_db();
  } catch {
    return;
  }

  await new Promise<void>((resolve) => {
    const timeout_id = setTimeout(resolve, IDB_TX_TIMEOUT_MS);

    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const request = store.openCursor();
    const now = Date.now();

    request.onerror = () => {
      clearTimeout(timeout_id);
      resolve();
    };
    request.onsuccess = () => {
      const cursor = request.result as IDBCursorWithValue | null;

      if (!cursor) return;

      const entry = cursor.value as FaviconEntry;

      if (now - entry.ts > TTL_MS) {
        const stale_url = live_urls.get(entry.domain);

        if (stale_url) {
          try {
            URL.revokeObjectURL(stale_url);
          } catch (caught) {
            ignore_error("lib/favicon_cache_db:evict_stale_favicons", caught);
          }
          live_urls.delete(entry.domain);
        }
        looks.delete(entry.domain);
        cursor.delete();
      }

      cursor.continue();
    };
    tx.oncomplete = () => {
      clearTimeout(timeout_id);
      resolve();
    };
  });
}

export async function purge_favicon_cache(): Promise<void> {
  for (const url of live_urls.values()) {
    try {
      URL.revokeObjectURL(url);
    } catch (caught) {
      ignore_error("lib/favicon_cache_db:purge_favicon_cache", caught);
    }
  }

  live_urls.clear();
  in_flight.clear();
  looks.clear();
  retired_dbs_deleted = false;
  delete_retired_favicon_dbs();
  for (const listener of look_listeners) listener();

  let db: IDBDatabase;

  try {
    db = await open_favicon_db();
  } catch {
    return;
  }

  await new Promise<void>((resolve) => {
    const timeout_id = setTimeout(resolve, IDB_TX_TIMEOUT_MS);

    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const request = store.clear();

    request.onerror = () => {
      clearTimeout(timeout_id);
      resolve();
    };
    request.onsuccess = () => {
      clearTimeout(timeout_id);
    };
    tx.oncomplete = () => {
      clearTimeout(timeout_id);
      resolve();
    };
  });
}
