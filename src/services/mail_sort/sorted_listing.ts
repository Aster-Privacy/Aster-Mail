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
import type { MailItem } from "@/services/api/mail";
import type { InboxSortField } from "@/services/api/preferences";
import type { CachedIndex, DecryptedIndexEntry } from "@/hooks/use_search";
import type { MailItemUpdatedEventDetail } from "@/hooks/mail_events";

import {
  collapse_threads,
  compare_sort_records,
  sort_text_for,
  type SortGroup,
  type SortOrder,
  type SortRecord,
} from "./sort_keys";
import { record_flag_patch, with_session_flags } from "./session_flags";
import { item_in_sortable_view } from "./view_membership";

import { MAIL_EVENTS } from "@/hooks/mail_events";
import { subscribe_index_refresh } from "@/hooks/use_search/progress";
import { is_reaction_payload_body } from "@/lib/reaction_payload";
import { filter_locked_mail_items } from "@/services/locked_folders";
import { open_snapshot_reader } from "@/services/search_index_store";
import { is_expired_mail } from "@/services/search/index_removals";
import { app_locale } from "@/utils/date_format";

export interface SortedListing {
  user_email: string;
  built_at: number;
  view: string;
  field: InboxSortField;
  order: SortOrder;
  grouped: boolean;
  groups: SortGroup[];
}

export interface ListingRow {
  item: MailItem;
  entry: DecryptedIndexEntry;
  count: number;
  size: number;
  unread: number;
}

export interface ListingBuildOptions {
  yield_to_main?: () => Promise<void>;
  yield_every_ms?: number;
  with_attachments?: boolean;
}

const YIELD_EVERY_MS = 8;

function default_yield(): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, 0));
}

function item_time(item: MailItem): number {
  const parsed = Date.parse(item.message_ts || item.created_at);

  return Number.isFinite(parsed) ? parsed : 0;
}

export const MAX_CACHED_LISTINGS = 6;

const cached_listings = new Map<
  string,
  { index: CachedIndex; listing: SortedListing }
>();
let listing_generation = 0;
let tracking = false;

export function forget_sorted_listing(): void {
  listing_generation += 1;
  cached_listings.clear();
}

export function track_mail_changes(): void {
  if (tracking || typeof window === "undefined") return;
  tracking = true;

  window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, (event) => {
    const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

    if (detail?.id) record_flag_patch(detail.id, detail);
    forget_sorted_listing();
  });
  window.addEventListener(MAIL_EVENTS.MAIL_ITEMS_REMOVED, () => {
    forget_sorted_listing();
  });
  subscribe_index_refresh(() => {
    forget_sorted_listing();
  });
}

function request_key(
  view: string,
  field: InboxSortField,
  order: SortOrder,
  grouped: boolean,
): string {
  return `${view}|${field}|${order}|${grouped ? "g" : "f"}`;
}

function is_reaction_entry(entry: DecryptedIndexEntry): boolean {
  return (
    is_reaction_payload_body(entry.envelope?.body_text) ||
    is_reaction_payload_body(entry.envelope?.text_body)
  );
}

const SENT_TYPES = new Set(["sent", "draft", "scheduled"]);

function with_stored_flags(
  item: MailItem,
  entry: DecryptedIndexEntry | undefined,
): MailItem {
  const stored = entry?.metadata;

  return {
    ...item,
    is_read: SENT_TYPES.has(item.item_type)
      ? true
      : (item.is_read ?? stored?.is_read),
    is_starred: item.is_starred ?? stored?.is_starred,
    is_pinned: item.is_pinned ?? stored?.is_pinned,
    is_trashed: item.is_trashed ?? stored?.is_trashed,
    is_archived: item.is_archived ?? stored?.is_archived,
    is_spam: item.is_spam ?? stored?.is_spam,
  };
}

function has_stored_attachment(
  item: MailItem,
  entry: DecryptedIndexEntry,
): boolean {
  return (
    item.has_attachments === true || entry.metadata?.has_attachments === true
  );
}

function shown_size(item: MailItem, entry: DecryptedIndexEntry): number {
  return Math.max(entry.metadata?.size_bytes ?? 0, item.size_bytes ?? 0);
}

export function listing_matches(
  listing: SortedListing,
  index: CachedIndex,
): boolean {
  return (
    listing.user_email === index.user_email &&
    listing.built_at === index.built_at
  );
}

export async function build_sorted_listing(
  index: CachedIndex,
  view: string,
  field: InboxSortField,
  order: SortOrder,
  grouped: boolean,
  is_aborted: () => boolean,
  options: ListingBuildOptions = {},
): Promise<SortedListing | null> {
  track_mail_changes();

  const with_attachments = options.with_attachments === true;
  const key = `${request_key(view, field, order, grouped)}${
    with_attachments ? "|a" : ""
  }`;
  const cached = cached_listings.get(key);

  if (cached && cached.index === index) {
    cached_listings.delete(key);
    cached_listings.set(key, cached);

    return cached.listing;
  }

  const generation = listing_generation;

  const pause = options.yield_to_main ?? default_yield;
  const every_ms = options.yield_every_ms ?? YIELD_EVERY_MS;
  const now = Date.now();
  const seen = new Set<string>();
  const records: SortRecord[] = [];
  let yielded_at = Date.now();

  const collect = async (
    items: MailItem[],
    entries: ReadonlyMap<string, DecryptedIndexEntry>,
    chunk: number | "hot",
  ): Promise<boolean> => {
    for (const stored of filter_locked_mail_items(items)) {
      const entry = entries.get(stored.id);
      const item = with_session_flags(
        with_stored_flags(stored, entry),
        chunk === "hot" ? index.built_at : null,
      );

      if (
        entry &&
        !seen.has(item.id) &&
        !is_reaction_entry(entry) &&
        !is_expired_mail(item, now) &&
        item_in_sortable_view(item, view) &&
        (!with_attachments || has_stored_attachment(item, entry))
      ) {
        seen.add(item.id);
        records.push({
          id: item.id,
          thread_token: item.thread_token ?? null,
          chunk,
          text: sort_text_for(field, entry.envelope),
          time: item_time(item),
          size: shown_size(item, entry),
          pinned: item.is_pinned === true,
          unread: item.is_read !== true,
        });
      }

      if (Date.now() - yielded_at >= every_ms) {
        await pause();

        if (is_aborted()) return false;

        yielded_at = Date.now();
      }
    }

    return !is_aborted();
  };

  if (!(await collect(index.items, index.decrypted, "hot"))) return null;

  if (index.disk_chunk_ids.length > 0) {
    const reader = await open_snapshot_reader(index.user_email);

    if (!reader) return null;

    for (const chunk_id of index.disk_chunk_ids) {
      if (is_aborted()) return null;

      const chunk = await reader.read(chunk_id);

      if (!chunk) return null;

      const entries = new Map<string, DecryptedIndexEntry>();

      for (const stored of chunk.entries) entries.set(stored.id, stored);

      if (!(await collect(chunk.items, entries, chunk_id))) return null;
    }
  }

  if (is_aborted()) return null;

  const locale = app_locale();
  const groups = grouped
    ? collapse_threads(records).map((group) => ({
        ...group,
        record: { ...group.record, size: group.size },
      }))
    : records.map((record) => ({
        record,
        count: 1,
        size: record.size,
        unread: record.unread ? 1 : 0,
      }));

  groups.sort((a, b) =>
    compare_sort_records(a.record, b.record, field, order, locale),
  );

  const listing: SortedListing = {
    user_email: index.user_email,
    built_at: index.built_at,
    view,
    field,
    order,
    grouped,
    groups,
  };

  if (generation === listing_generation) {
    cached_listings.delete(key);
    cached_listings.set(key, { index, listing });

    while (cached_listings.size > MAX_CACHED_LISTINGS) {
      const oldest = cached_listings.keys().next().value;

      if (oldest === undefined) break;
      cached_listings.delete(oldest);
    }
  }

  return listing;
}

export async function read_listing_rows(
  index: CachedIndex,
  listing: SortedListing,
  offset: number,
  limit: number,
): Promise<ListingRow[]> {
  const slice = listing.groups.slice(offset, offset + limit);

  if (slice.length === 0) return [];

  const wanted_chunks = new Set<number>();

  for (const group of slice) {
    if (group.record.chunk !== "hot") wanted_chunks.add(group.record.chunk);
  }

  const items = new Map<string, MailItem>();
  const entries = new Map<string, DecryptedIndexEntry>();

  for (const item of index.items) items.set(item.id, item);
  for (const [id, entry] of index.decrypted) entries.set(id, entry);

  if (wanted_chunks.size > 0) {
    const reader = await open_snapshot_reader(index.user_email);

    if (reader) {
      for (const chunk_id of wanted_chunks) {
        const chunk = await reader.read(chunk_id);

        if (!chunk) continue;
        for (const item of chunk.items) items.set(item.id, item);
        for (const stored of chunk.entries) entries.set(stored.id, stored);
      }
    }
  }

  const rows: ListingRow[] = [];

  for (const group of slice) {
    const item = items.get(group.record.id);
    const entry = entries.get(group.record.id);

    if (item && entry) {
      rows.push({
        item: with_session_flags(
          item,
          group.record.chunk === "hot" ? index.built_at : null,
        ),
        entry,
        count: group.count,
        size: group.size,
        unread: group.unread,
      });
    }
  }

  return rows;
}
