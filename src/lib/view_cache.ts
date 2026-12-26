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
import { useEffect, useState } from "react";

const entries = new Map<string, unknown>();
let cache_owner: string | null = null;
let cache_generation = 0;

export function clear_view_cache(): void {
  cache_generation += 1;
  entries.clear();
}

export function set_view_cache_owner(account_id: string | null): void {
  if (account_id === cache_owner) return;

  cache_owner = account_id;
  clear_view_cache();
}

export function peek_view_cache<T>(name: string): T | undefined {
  if (cache_owner === null) return undefined;

  return entries.get(name) as T | undefined;
}

export function use_cached_view<T>(name: string): T | undefined {
  const [cached] = useState(() => peek_view_cache<T>(name));

  return cached;
}

export function use_remember_view<T>(
  name: string,
  value: T,
  ready: boolean,
): void {
  const [generation] = useState(() => cache_generation);

  useEffect(() => {
    if (!ready || cache_owner === null || generation !== cache_generation) {
      return;
    }

    entries.set(name, value);
  }, [name, value, ready, generation]);
}
