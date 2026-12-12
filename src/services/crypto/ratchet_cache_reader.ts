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
import {
  get_authenticated_ratchet_plaintext,
  get_cached_ratchet_plaintext,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";

export function plaintext_cache_reader<T>(
  dedupe_key: string | undefined,
  binding: PlaintextBinding,
  settle: (cached: string, dedupe_key: string) => Promise<T>,
): (authenticated_only?: boolean) => Promise<T | null> {
  return async (authenticated_only = false) => {
    if (!dedupe_key) return null;

    const read = authenticated_only
      ? get_authenticated_ratchet_plaintext
      : get_cached_ratchet_plaintext;
    const cached = await read(dedupe_key, binding);

    return cached === null ? null : settle(cached, dedupe_key);
  };
}
