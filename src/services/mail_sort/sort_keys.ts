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
import type { DecryptedEnvelope } from "@/types/email";
import type { InboxSortField } from "@/services/api/preferences";

import { normalize_subject } from "@/services/threading/threading_rules";

export type SortOrder = "newest_first" | "oldest_first";

export interface SortRecord {
  id: string;
  thread_token: string | null;
  chunk: number | "hot";
  text: string;
  time: number;
  size: number;
  pinned: boolean;
  unread: boolean;
}

export interface SortGroup {
  record: SortRecord;
  count: number;
  size: number;
  unread: number;
}

export function sort_text_for(
  field: InboxSortField,
  envelope: DecryptedEnvelope | null,
): string {
  if (!envelope) return "";

  if (field === "sender") {
    const name = (envelope.from?.name ?? "").trim();

    return name || (envelope.from?.email ?? "").trim();
  }

  if (field === "subject") return normalize_subject(envelope.subject ?? "");

  return "";
}

const collators = new Map<string, Intl.Collator>();

function collator_for(locale: string | undefined): Intl.Collator {
  const key = locale ?? "";
  let collator = collators.get(key);

  if (!collator) {
    collator = new Intl.Collator(locale, { sensitivity: "base" });
    collators.set(key, collator);
  }

  return collator;
}

export function same_sort_text(
  a: string,
  b: string,
  locale: string | undefined,
): boolean {
  if (!a || !b) return a === b;

  return collator_for(locale).compare(a, b) === 0;
}

function compare_field(
  a: SortRecord,
  b: SortRecord,
  field: InboxSortField,
  order: SortOrder,
  locale: string | undefined,
): number {
  const sign = order === "newest_first" ? 1 : -1;

  if (field === "size") return sign * (b.size - a.size);

  if (field === "date") return sign * (b.time - a.time);

  return compare_sort_text(a.text, b.text, order, locale);
}

function compare_sort_text(
  a: string,
  b: string,
  order: SortOrder,
  locale: string | undefined,
): number {
  if (!a || !b) {
    if (a === b) return 0;

    return a ? -1 : 1;
  }

  return (
    (order === "newest_first" ? 1 : -1) * collator_for(locale).compare(a, b)
  );
}

export function texts_in_sort_order(
  texts: string[],
  order: SortOrder,
  locale: string | undefined,
): boolean {
  for (let i = 1; i < texts.length; i++) {
    if (compare_sort_text(texts[i - 1], texts[i], order, locale) > 0) {
      return false;
    }
  }

  return true;
}

export function compare_sort_records(
  a: SortRecord,
  b: SortRecord,
  field: InboxSortField,
  order: SortOrder,
  locale: string | undefined,
): number {
  if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;

  const by_field = compare_field(a, b, field, order, locale);

  if (by_field !== 0) return by_field;

  if (a.time !== b.time) return b.time - a.time;

  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

export function collapse_threads(records: SortRecord[]): SortGroup[] {
  const groups: SortGroup[] = [];
  const by_thread = new Map<string, SortGroup>();

  for (const record of records) {
    if (!record.thread_token) {
      groups.push({
        record,
        count: 1,
        size: record.size,
        unread: record.unread ? 1 : 0,
      });
      continue;
    }

    const existing = by_thread.get(record.thread_token);

    if (!existing) {
      const group = {
        record,
        count: 1,
        size: record.size,
        unread: record.unread ? 1 : 0,
      };

      by_thread.set(record.thread_token, group);
      groups.push(group);
      continue;
    }

    existing.count += 1;
    existing.size += record.size;
    existing.unread += record.unread ? 1 : 0;

    const pinned = existing.record.pinned || record.pinned;

    if (record.time > existing.record.time) existing.record = record;

    if (pinned && !existing.record.pinned) {
      existing.record = { ...existing.record, pinned };
    }
  }

  return groups;
}
