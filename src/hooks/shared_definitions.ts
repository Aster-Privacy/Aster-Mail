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
interface SharedEntry<R> {
  key_id: string;
  result: Promise<R>;
}

export interface SharedDecrypt<D extends object, R> {
  run: (definition: D, key_id: string, decrypt: () => Promise<R>) => Promise<R>;
  clear: () => void;
}

export function create_shared_decrypt<D extends object, R>(
  is_complete: (definition: D, result: R) => boolean,
): SharedDecrypt<D, R> {
  let entries = new WeakMap<D, SharedEntry<R>>();

  return {
    run: (definition, key_id, decrypt) => {
      const known = entries.get(definition);

      if (known && known.key_id === key_id) return known.result;

      const store = entries;
      const entry: SharedEntry<R> = { key_id, result: decrypt() };
      const forget = () => {
        if (store.get(definition) === entry) store.delete(definition);
      };

      store.set(definition, entry);
      entry.result.then((result) => {
        if (!is_complete(definition, result)) forget();
      }, forget);

      return entry.result;
    },
    clear: () => {
      entries = new WeakMap();
    },
  };
}

function same_fields<T extends object>(left: T, right: T): boolean {
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);

  for (const key of keys) {
    if (left[key as keyof T] !== right[key as keyof T]) return false;
  }

  return true;
}

export function keep_same_items<T extends { id: string }>(
  previous: T[],
  next: T[],
): T[] {
  const previous_by_id = new Map(previous.map((item) => [item.id, item]));
  const merged = next.map((item) => {
    const existing = previous_by_id.get(item.id);

    return existing && same_fields(existing, item) ? existing : item;
  });
  const unchanged =
    merged.length === previous.length &&
    merged.every((item, index) => item === previous[index]);

  return unchanged ? previous : merged;
}
