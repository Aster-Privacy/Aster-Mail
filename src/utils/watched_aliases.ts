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
  add_kept_sender,
  is_sender_kept,
  normalize_kept_sender,
  sanitize_kept_senders,
} from "@/utils/kept_unsubscribe_senders";

export const sanitize_watched_aliases = sanitize_kept_senders;
export const is_alias_watched = is_sender_kept;

export function set_alias_watched(
  watched: readonly string[] | undefined,
  address: string,
  enabled: boolean,
): string[] {
  if (enabled) return add_kept_sender(watched, address);

  const key = normalize_kept_sender(address);

  return sanitize_watched_aliases(watched ?? []).filter((item) => item !== key);
}

export function reconcile_watched_aliases(
  base: unknown,
  current: unknown,
  server: unknown,
): string[] {
  const saved = sanitize_watched_aliases(server);

  const now = new Set(sanitize_watched_aliases(current));

  if (!Array.isArray(base)) return sanitize_watched_aliases([...saved, ...now]);

  const before = new Set(sanitize_watched_aliases(base));

  return sanitize_watched_aliases([
    ...saved.filter((item) => now.has(item) || !before.has(item)),
    ...[...now].filter((item) => !before.has(item)),
  ]);
}
