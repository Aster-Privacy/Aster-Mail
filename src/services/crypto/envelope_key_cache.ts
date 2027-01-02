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
const ENVELOPE_KEY_CACHE_MAX_ENTRIES = 512;

const ENVELOPE_KEY_CACHE = new Map<string, Promise<unknown>>();

function held_copy<T>(value: T): T {
  return value instanceof Uint8Array ? (value.slice() as T) : value;
}

function wipe_entry(entry: Promise<unknown>): void {
  entry
    .then((value) => {
      if (value instanceof Uint8Array) value.fill(0);
    })
    .catch(() => undefined);
}

export async function with_cached_envelope_key<T = CryptoKey>(
  cache_id: string,
  derive: () => Promise<T>,
): Promise<T> {
  const cached = ENVELOPE_KEY_CACHE.get(cache_id) as Promise<T> | undefined;

  if (cached) return held_copy(await cached);

  const pending = derive();

  ENVELOPE_KEY_CACHE.set(cache_id, pending);

  if (ENVELOPE_KEY_CACHE.size > ENVELOPE_KEY_CACHE_MAX_ENTRIES) {
    const oldest = ENVELOPE_KEY_CACHE.entries().next();

    if (!oldest.done && oldest.value[0] !== cache_id) {
      ENVELOPE_KEY_CACHE.delete(oldest.value[0]);
      wipe_entry(oldest.value[1]);
    }
  }

  try {
    return held_copy(await pending);
  } catch (error) {
    ENVELOPE_KEY_CACHE.delete(cache_id);

    throw error;
  }
}

export function clear_envelope_key_cache(): void {
  ENVELOPE_KEY_CACHE.forEach(wipe_entry);
  ENVELOPE_KEY_CACHE.clear();
}
