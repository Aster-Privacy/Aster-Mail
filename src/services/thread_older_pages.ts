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
export const THREAD_PAGE_SIZE = 50;

export interface ThreadPageResponse {
  messages: readonly { id: string }[];
  has_more?: boolean;
  next_cursor?: string | null;
}

export function cursor_message_id(cursor: string): string | null {
  const split_at = cursor.lastIndexOf("|");

  if (split_at <= 0 || split_at === cursor.length - 1) return null;

  return cursor.slice(split_at + 1);
}

export function older_cursor_from_response(
  page: ThreadPageResponse,
): string | null {
  if (page.has_more !== true || !page.next_cursor) return null;

  const oldest = page.messages[0];

  if (!oldest) return null;

  return cursor_message_id(page.next_cursor) === oldest.id
    ? page.next_cursor
    : null;
}

export function prepend_older_messages<T extends { id: string }>(
  current: readonly T[],
  older: readonly T[],
): T[] {
  const known = new Set(current.map((msg) => msg.id));
  const fresh: T[] = [];

  for (const msg of older) {
    if (known.has(msg.id)) continue;
    known.add(msg.id);
    fresh.push(msg);
  }

  if (fresh.length === 0) return current as T[];

  return [...fresh, ...current];
}

export interface OlderPageGate {
  claim: (cursor: string | null | undefined) => boolean;
  release: (cursor: string) => void;
  reset: () => void;
}

export function create_older_page_gate(): OlderPageGate {
  const requested = new Set<string>();

  return {
    claim(cursor) {
      if (!cursor || requested.has(cursor)) return false;
      requested.add(cursor);

      return true;
    },
    release(cursor) {
      requested.delete(cursor);
    },
    reset() {
      requested.clear();
    },
  };
}

function time_of(value: string): number {
  const parsed = Date.parse(value);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function sort_by_timestamp<T extends { timestamp: string }>(
  messages: readonly T[],
): T[] {
  return messages
    .map((msg, index) => ({ msg, index, at: time_of(msg.timestamp) }))
    .sort((a, b) => a.at - b.at || a.index - b.index)
    .map((entry) => entry.msg);
}

export function merge_older_page<T extends { id: string; timestamp: string }>(
  current: readonly T[],
  older: readonly T[],
): T[] {
  const merged = prepend_older_messages(current, older);

  return merged === current ? (current as T[]) : sort_by_timestamp(merged);
}

export function retain_older_messages<
  T extends { id: string; timestamp: string; is_sending?: boolean },
>(previous: readonly T[], newest_page: T[]): T[] {
  if (newest_page.length === 0) return newest_page;

  const page_ids = new Set(newest_page.map((msg) => msg.id));
  const page_oldest = Math.min(
    ...newest_page.map((msg) => time_of(msg.timestamp)),
  );
  const kept = previous.filter(
    (msg) =>
      !page_ids.has(msg.id) &&
      msg.is_sending !== true &&
      time_of(msg.timestamp) <= page_oldest,
  );

  if (kept.length === 0) return newest_page;

  return [...sort_by_timestamp(kept), ...newest_page];
}

export function has_new_server_message(
  previous: readonly { id: string; is_sending?: boolean }[],
  fetched: readonly { id: string }[],
): boolean {
  const known = new Set(
    previous.filter((msg) => msg.is_sending !== true).map((msg) => msg.id),
  );

  return fetched.some((msg) => !known.has(msg.id));
}
