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

export const ICON_CACHE_STORAGE_KEY = "aster_icon_cache_v12";
export const RETIRED_ICON_CACHE_STORAGE_KEYS: readonly string[] = [
  "aster_icon_cache_v11",
  "aster_icon_cache_v10",
  "aster_icon_cache_v9",
];
const STORAGE_KEY = ICON_CACHE_STORAGE_KEY;
const RETIRED_STORAGE_KEYS = RETIRED_ICON_CACHE_STORAGE_KEYS;
const OK_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const FAIL_TTL_MS = 6 * 60 * 60 * 1000;
const MIN_FAIL_TTL_MS = 60 * 1000;
const DEFAULT_FAIL_TTL_MS = 5 * 60 * 1000;

interface StoredEntry {
  status: "ok" | "fail";
  ts: number;
  ttl?: number;
}

function entry_ttl(entry: StoredEntry): number {
  if (entry.status === "ok") return OK_TTL_MS;

  return entry.ttl ?? FAIL_TTL_MS;
}

const memory_cache = new Map<string, StoredEntry>();

function remove_retired_keys(): void {
  for (const key of RETIRED_STORAGE_KEYS) {
    try {
      localStorage.removeItem(key);
    } catch (caught) {
      ignore_error("lib/icon_cache:remove_retired_keys", caught);
    }
  }
}

function load_from_storage(): void {
  remove_retired_keys();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return;

    const entries: Record<string, StoredEntry> = JSON.parse(raw);
    const now = Date.now();
    let pruned = false;

    for (const [domain, entry] of Object.entries(entries)) {
      if (now - entry.ts > entry_ttl(entry)) {
        pruned = true;
        continue;
      }

      memory_cache.set(domain, entry);
    }

    if (pruned) {
      schedule_flush();
    }
  } catch (caught) {
    ignore_error("lib/icon_cache:load_from_storage", caught);
  }
}

let flush_timer: ReturnType<typeof setTimeout> | null = null;

function schedule_flush(): void {
  if (flush_timer) return;
  flush_timer = setTimeout(() => {
    flush_timer = null;

    try {
      const entries: Record<string, StoredEntry> = {};

      for (const [domain, entry] of memory_cache) {
        entries[domain] = entry;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (caught) {
      ignore_error("lib/icon_cache:schedule_flush", caught);
    }
  }, 1000);
}

load_from_storage();

export function clear_icon_cache(): void {
  if (flush_timer) {
    clearTimeout(flush_timer);
    flush_timer = null;
  }

  memory_cache.clear();

  for (const key of [STORAGE_KEY, ...RETIRED_STORAGE_KEYS]) {
    try {
      localStorage.removeItem(key);
    } catch (caught) {
      ignore_error("lib/icon_cache:clear_icon_cache", caught);
    }
  }
}

export function is_icon_failed(domain: string): boolean {
  const entry = memory_cache.get(domain);

  if (entry?.status !== "fail") return false;

  if (Date.now() - entry.ts > entry_ttl(entry)) {
    memory_cache.delete(domain);
    schedule_flush();

    return false;
  }

  return true;
}

export function mark_icon_ok(domain: string): void {
  if (memory_cache.get(domain)?.status === "ok") return;
  memory_cache.set(domain, { status: "ok", ts: Date.now() });
  schedule_flush();
}

export function mark_icon_failed(domain: string, ttl_ms?: number): void {
  if (is_icon_failed(domain)) return;
  const ttl = Math.min(
    Math.max(ttl_ms ?? DEFAULT_FAIL_TTL_MS, MIN_FAIL_TTL_MS),
    FAIL_TTL_MS,
  );

  memory_cache.set(domain, { status: "fail", ts: Date.now(), ttl });
  schedule_flush();
}
