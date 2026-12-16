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
import { array_to_base64, canonical_base64_to_array } from "./base64";

export const EVICTED_FILTER_BYTES = 4096;
export const EVICTED_FILTER_HASHES = 7;
export const EVICTED_FILTER_ROTATE_FILL = 0.3;
export const EVICTED_FILTER_MAX_FILL = 0.5;

export interface EvictedFilters {
  current: Uint8Array;
  previous: Uint8Array;
}

const FILTER_BITS = EVICTED_FILTER_BYTES * 8;
const FNV_PRIME = 0x01000193;
const FIRST_SEED = 0x811c9dc5;
const SECOND_SEED = 0x050c5d1f;

function fnv1a(value: string, seed: number): number {
  let hash = seed;

  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, FNV_PRIME);
  }

  return hash >>> 0;
}

function filter_positions(value: string): number[] {
  const first = fnv1a(value, FIRST_SEED);
  const step = (fnv1a(value, SECOND_SEED) | 1) >>> 0;
  const positions: number[] = [];

  for (let i = 0; i < EVICTED_FILTER_HASHES; i++) {
    positions.push((first + i * step) % FILTER_BITS);
  }

  return positions;
}

export function evicted_pair(key: string, message: string): string {
  return `${key}\n${message}`;
}

export function empty_evicted_filter(): Uint8Array {
  return new Uint8Array(EVICTED_FILTER_BYTES);
}

export function decode_evicted_filter(value: unknown): Uint8Array {
  if (typeof value !== "string" || value.length === 0) {
    return empty_evicted_filter();
  }

  const bytes = canonical_base64_to_array(value);

  return bytes && bytes.length === EVICTED_FILTER_BYTES
    ? bytes
    : empty_evicted_filter();
}

export function evicted_filter_is_empty(filter: Uint8Array): boolean {
  return filter.every((byte) => byte === 0);
}

export function encode_evicted_filter(filter: Uint8Array): string | undefined {
  return evicted_filter_is_empty(filter) ? undefined : array_to_base64(filter);
}

export function evicted_filter_add(filter: Uint8Array, value: string): number {
  let added = 0;

  for (const position of filter_positions(value)) {
    const bit = 1 << (position & 7);

    if ((filter[position >>> 3] & bit) === 0) added += 1;
    filter[position >>> 3] |= bit;
  }

  return added;
}

function set_bits(filter: Uint8Array): number {
  let count = 0;

  for (const byte of filter) {
    let rest = byte;

    while (rest !== 0) {
      rest &= rest - 1;
      count += 1;
    }
  }

  return count;
}

export function evicted_filter_fill(filter: Uint8Array): number {
  return set_bits(filter) / FILTER_BITS;
}

export function evicted_filter_has(filter: Uint8Array, value: string): boolean {
  return filter_positions(value).every(
    (position) => (filter[position >>> 3] & (1 << (position & 7))) !== 0,
  );
}

export function evicted_filter_union(
  left: Uint8Array,
  right: Uint8Array,
): Uint8Array {
  const merged = empty_evicted_filter();

  for (let i = 0; i < EVICTED_FILTER_BYTES; i++) {
    merged[i] = left[i] | right[i];
  }

  return merged;
}

function usable_filter(filter: Uint8Array): Uint8Array {
  return evicted_filter_fill(filter) > EVICTED_FILTER_MAX_FILL
    ? empty_evicted_filter()
    : filter;
}

function settle_evicted_filters(filters: EvictedFilters): EvictedFilters {
  if (evicted_filter_fill(filters.current) < EVICTED_FILTER_ROTATE_FILL) {
    return {
      current: filters.current,
      previous: usable_filter(filters.previous),
    };
  }

  return {
    current: empty_evicted_filter(),
    previous: usable_filter(filters.current),
  };
}

export function read_evicted_filters(stored: unknown): EvictedFilters {
  const record =
    stored && typeof stored === "object" && !Array.isArray(stored)
      ? (stored as Record<string, unknown>)
      : {};

  return settle_evicted_filters({
    current: decode_evicted_filter(record.x),
    previous: decode_evicted_filter(record.y),
  });
}

export function write_evicted_filters(filters: EvictedFilters): {
  x?: string;
  y?: string;
} {
  const x = encode_evicted_filter(filters.current);
  const y = encode_evicted_filter(filters.previous);

  return { ...(x ? { x } : {}), ...(y ? { y } : {}) };
}

export function union_evicted_filters(
  left: EvictedFilters,
  right: EvictedFilters,
): EvictedFilters {
  return settle_evicted_filters({
    current: evicted_filter_union(left.current, right.current),
    previous: evicted_filter_union(left.previous, right.previous),
  });
}

export function remember_evicted_entries(
  filters: EvictedFilters,
  entries: { k: string; m: string }[],
): EvictedFilters {
  let { current, previous } = settle_evicted_filters(filters);
  let filled = set_bits(current);
  const rotate_at = EVICTED_FILTER_ROTATE_FILL * FILTER_BITS;

  for (const entry of entries) {
    if (filled >= rotate_at) {
      previous = current;
      current = empty_evicted_filter();
      filled = 0;
    }

    filled += evicted_filter_add(current, entry.k);
    filled += evicted_filter_add(current, evicted_pair(entry.k, entry.m));
  }

  return { current, previous };
}

export function evicted_filters_have(
  filters: EvictedFilters,
  value: string,
): boolean {
  return (
    evicted_filter_has(filters.current, value) ||
    evicted_filter_has(filters.previous, value)
  );
}
