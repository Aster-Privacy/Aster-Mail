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
import type { InboxEmail } from "@/types/email";

import {
  device_encrypt,
  device_decrypt,
} from "@/services/crypto/secure_storage";
import { get_current_account_id } from "@/services/account_manager";
import {
  get_app_lock_config,
  is_server_wrapped_config,
} from "@/services/app_lock_store";
import {
  cancel_pending_list_snapshots,
  drop_list_snapshot,
} from "@/services/list_snapshot_store";
import { release_on_version_change } from "@/lib/idb_release";

const DB_NAME = "astermail_offline_cache";
const STORE_NAME = "email_lists";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_EMAILS_PER_VIEW = 200;

const SNAPSHOT_KEY_PREFIX = "snapshot:";

export type SnapshotClearScope =
  "current_account" | "none" | { account_id: string };

interface CacheEntry {
  emails: InboxEmail[];
  cached_at: number;
}

async function resolve_snapshot_prefix(
  snapshots: SnapshotClearScope,
): Promise<string | null> {
  if (snapshots === "none") return null;

  const account_id =
    snapshots === "current_account"
      ? await get_current_account_id().catch(() => null)
      : snapshots.account_id;

  return account_id
    ? `${SNAPSHOT_KEY_PREFIX}${account_id}:`
    : SNAPSHOT_KEY_PREFIX;
}

async function build_cache_key(view: string): Promise<string> {
  const account_id = await get_current_account_id();

  if (!account_id) {
    throw new Error("No current account. Offline cache is unavailable.");
  }

  return `${account_id}:${view}`;
}

function open_db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () =>
      resolve(release_on_version_change(request.result));
    request.onerror = () => reject(request.error);
  });
}

export async function cache_email_list(
  view: string,
  emails: InboxEmail[],
): Promise<void> {
  try {
    const account_id = await get_current_account_id();

    if (!account_id) {
      throw new Error("No current account. Offline cache is unavailable.");
    }

    if (is_server_wrapped_config(get_app_lock_config(account_id))) return;

    const trimmed = emails.slice(0, MAX_EMAILS_PER_VIEW);
    const entry: CacheEntry = {
      emails: trimmed,
      cached_at: Date.now(),
    };
    const serialized = JSON.stringify(entry);
    const encrypted = await device_encrypt(serialized);
    const db = await open_db();

    if ((await get_current_account_id()) !== account_id) {
      db.close();

      return;
    }

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);

      store.put(encrypted, `${account_id}:${view}`);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
  } catch (e) {
    const is_quota =
      e instanceof DOMException && e.name === "QuotaExceededError";

    console.warn(
      "offline_email_cache: failed to cache view",
      view,
      is_quota ? "(quota exceeded)" : "",
      e,
    );

    return;
  }
}

export async function get_cached_email_list(
  view: string,
): Promise<InboxEmail[] | null> {
  try {
    const cache_key = await build_cache_key(view);
    const db = await open_db();

    const encrypted = await new Promise<string | undefined>(
      (resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const request = store.get(cache_key);

        request.onsuccess = () => resolve(request.result as string | undefined);
        request.onerror = () => reject(request.error);
      },
    );

    db.close();

    if (!encrypted) return null;

    const decrypted = await device_decrypt(encrypted);
    const entry: CacheEntry = JSON.parse(decrypted);

    if (Date.now() - entry.cached_at > CACHE_TTL_MS) return null;

    return entry.emails;
  } catch {
    return null;
  }
}

export async function clear_email_cache(
  snapshots: SnapshotClearScope = "current_account",
): Promise<void> {
  cancel_pending_list_snapshots();

  try {
    const snapshot_prefix = await resolve_snapshot_prefix(snapshots);
    const list_prefix =
      snapshot_prefix !== null && snapshot_prefix !== SNAPSHOT_KEY_PREFIX
        ? snapshot_prefix.slice(SNAPSHOT_KEY_PREFIX.length)
        : null;
    const db = await open_db();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const keys_request = store.getAllKeys();

      keys_request.onsuccess = () => {
        for (const key of keys_request.result) {
          const is_snapshot =
            typeof key === "string" && key.startsWith(SNAPSHOT_KEY_PREFIX);

          if (is_snapshot) {
            if (
              snapshot_prefix !== null &&
              (key as string).startsWith(snapshot_prefix)
            ) {
              store.delete(key);
            }
          } else if (
            list_prefix === null ||
            (typeof key === "string" && key.startsWith(list_prefix))
          ) {
            store.delete(key);
          }
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
  } catch (e) {
    console.warn("offline_email_cache: failed to clear cache", e);

    return;
  }
}

export async function clear_account_list_cache(
  account_id: string,
): Promise<void> {
  try {
    const db = await open_db();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const keys_request = store.getAllKeys();

      keys_request.onsuccess = () => {
        for (const key of keys_request.result) {
          if (typeof key === "string" && key.startsWith(`${account_id}:`)) {
            store.delete(key);
          }
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });

    db.close();
  } catch {
    return;
  }
}

export async function clear_view_cache(view: string): Promise<void> {
  await drop_list_snapshot(`view:${view}`);

  try {
    const cache_key = await build_cache_key(view);
    const db = await open_db();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);

      store.delete(cache_key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
  } catch {
    return;
  }
}

export async function delete_email_cache_db(): Promise<void> {
  try {
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.deleteDatabase(DB_NAME);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
      request.onblocked = () => resolve();
    });
  } catch {
    return;
  }
}
