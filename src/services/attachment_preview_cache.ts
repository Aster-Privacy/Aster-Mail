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
  list_attachments,
  type MailAttachment,
} from "@/services/api/attachments";
import { is_sent_file_row } from "@/services/crypto/sent_file_rows";
import {
  decrypt_attachment_meta,
  decrypt_attachment_data,
} from "@/services/crypto/attachment_crypto";
import {
  attachment_keys_version,
  listed_attachment_rows,
} from "@/services/crypto/inbound_attachment_keys";
import { is_unkeyed_nonce } from "@/services/crypto/imported_attachment";
import {
  is_previewable_image,
  build_previewable_image_blob,
} from "@/lib/attachment_utils";
import { attachment_row_key } from "@/lib/attachment_row_owner";

export interface AttachmentBytes {
  encrypted_data: string;
  data_nonce: string;
}

const MAX_CACHED_PREVIEWS = 80;

const HARD_MAX_CACHED_PREVIEWS = 400;

const PREVIEW_EVICT_GRACE_MS = 5000;

const preview_touched_at = new Map<string, number>();
const MAX_CACHED_BYTE_MAPS = 20;

const preview_urls = new Map<string, string>();
const MAX_PAYLOAD_CHARS = 32 * 1024 * 1024;

interface CachedRecords {
  records: MailAttachment[];
  bytes: Map<string, AttachmentBytes>;
  version: number;
  chars: number;
}
const record_lists = new Map<string, CachedRecords>();
let retained_chars = 0;
let cache_generation = 0;
const record_fetches = new Map<string, Promise<MailAttachment[]>>();

function touch<T>(store: Map<string, T>, key: string, value: T): void {
  store.delete(key);
  store.set(key, value);
}

export function attachment_preview_slot(
  row: Pick<MailAttachment, "id" | "mail_item_id" | "seq_num">,
): string {
  return JSON.stringify([
    row.mail_item_id,
    attachment_keys_version(row.mail_item_id),
    row.seq_num,
    row.id,
  ]);
}

export function get_cached_preview_url(slot: string): string | undefined {
  const url = preview_urls.get(slot);

  if (url) {
    touch(preview_urls, slot, url);
    preview_touched_at.set(slot, Date.now());
  }

  return url;
}

export function set_cached_preview_url(slot: string, url: string): string {
  const existing = preview_urls.get(slot);

  if (existing) {
    if (existing !== url) URL.revokeObjectURL(url);
    touch(preview_urls, slot, existing);

    return existing;
  }

  touch(preview_urls, slot, url);
  preview_touched_at.set(slot, Date.now());
  evict_stale_previews();

  return url;
}

function evict_stale_previews(): void {
  const now = Date.now();

  while (preview_urls.size > MAX_CACHED_PREVIEWS) {
    const over_hard_limit = preview_urls.size > HARD_MAX_CACHED_PREVIEWS;
    let victim: string | undefined;

    for (const key of preview_urls.keys()) {
      const touched = preview_touched_at.get(key) ?? 0;

      if (over_hard_limit || now - touched > PREVIEW_EVICT_GRACE_MS) {
        victim = key;
        break;
      }
    }

    if (victim === undefined) break;

    const evicted = preview_urls.get(victim);

    preview_urls.delete(victim);
    preview_touched_at.delete(victim);
    if (evicted) URL.revokeObjectURL(evicted);
  }
}

function drop_records(id: string): void {
  const cached = record_lists.get(id);

  if (!cached) return;
  retained_chars -= cached.chars;
  record_lists.delete(id);
}

function cached_records(id: string): CachedRecords | undefined {
  const cached = record_lists.get(id);

  if (!cached) return;
  if (cached.version !== attachment_keys_version(id)) {
    drop_records(id);

    return;
  }
  touch(record_lists, id, cached);

  return cached;
}

function bytes_by_row(records: MailAttachment[]): Map<string, AttachmentBytes> {
  return new Map(
    records.map(({ id, seq_num, encrypted_data, data_nonce }) => [
      attachment_row_key({ id, seq_num }),
      { encrypted_data, data_nonce },
    ]),
  );
}

export function get_cached_attachment_bytes(
  mail_item_id: string,
): Map<string, AttachmentBytes> | undefined {
  return cached_records(mail_item_id)?.bytes;
}

const record_fetch_failures = new Set<string>();

export function attachment_records_fetch_failed(mail_item_id: string): boolean {
  return record_fetch_failures.has(mail_item_id);
}

function fetch_records(mail_item_id: string): Promise<MailAttachment[]> {
  const cached = cached_records(mail_item_id);

  if (cached) {
    return Promise.resolve(
      listed_attachment_rows(cached.records, mail_item_id),
    );
  }

  const in_flight = record_fetches.get(mail_item_id);

  if (in_flight) return in_flight;

  const generation = cache_generation;
  const keys_version = attachment_keys_version(mail_item_id);
  const task = (async () => {
    try {
      const response = await list_attachments(mail_item_id);

      if (generation !== cache_generation) return [];
      if (response.error || !response.data) {
        record_fetch_failures.add(mail_item_id);

        return [];
      }

      const records = listed_attachment_rows(
        response.data.attachments ?? [],
        mail_item_id,
      );

      record_fetch_failures.delete(mail_item_id);
      const chars = records.reduce(
        (total, row) =>
          total +
          (row.encrypted_data?.length ?? 0) +
          (row.encrypted_meta?.length ?? 0),
        0,
      );

      if (
        records.length &&
        chars <= MAX_PAYLOAD_CHARS &&
        keys_version === attachment_keys_version(mail_item_id)
      ) {
        drop_records(mail_item_id);
        while (
          record_lists.size >= MAX_CACHED_BYTE_MAPS ||
          retained_chars + chars > MAX_PAYLOAD_CHARS
        ) {
          const oldest = record_lists.keys().next().value;

          if (oldest === undefined) break;
          drop_records(oldest);
        }
        record_lists.set(mail_item_id, {
          records,
          bytes: bytes_by_row(records),
          version: keys_version,
          chars,
        });
        retained_chars += chars;
      }

      return records;
    } catch {
      if (generation !== cache_generation) return [];
      record_fetch_failures.add(mail_item_id);

      return [];
    }
  })().finally(() => {
    if (record_fetches.get(mail_item_id) === task)
      record_fetches.delete(mail_item_id);
  });

  record_fetches.set(mail_item_id, task);

  return task;
}

export function fetch_attachment_records(
  mail_item_id: string,
): Promise<MailAttachment[]> {
  return fetch_records(mail_item_id);
}

export async function fetch_attachment_bytes(
  mail_item_id: string,
): Promise<Map<string, AttachmentBytes>> {
  const cached = get_cached_attachment_bytes(mail_item_id);

  if (cached) return cached;

  const generation = cache_generation;
  const records = await fetch_records(mail_item_id);

  if (generation !== cache_generation) return new Map();

  return (
    get_cached_attachment_bytes(mail_item_id) ??
    bytes_by_row(listed_attachment_rows(records, mail_item_id))
  );
}

export async function prefetch_attachment_previews(
  mail_item_id: string,
): Promise<void> {
  const generation = cache_generation;
  const version = attachment_keys_version(mail_item_id);
  const current = () =>
    generation === cache_generation &&
    version === attachment_keys_version(mail_item_id);
  const records = await fetch_records(mail_item_id);

  if (!current()) return;

  await Promise.all(
    records.map(async (att) => {
      const slot = attachment_preview_slot(att);

      if (get_cached_preview_url(slot)) return;
      if (is_unkeyed_nonce(att.data_nonce)) return;

      try {
        const meta = await decrypt_attachment_meta(
          att.encrypted_meta,
          att.meta_nonce,
          att.mail_item_id,
          att.seq_num,
        );

        if (!current() || !is_previewable_image(meta.content_type)) return;
        if (!(await is_sent_file_row(mail_item_id, att, meta))) return;

        const data = await decrypt_attachment_data(
          att.encrypted_data,
          att.data_nonce,
          meta.session_key,
          att.mail_item_id,
          att.seq_num,
          meta.data_version,
        );

        if (!current()) return;
        set_cached_preview_url(
          slot,
          URL.createObjectURL(
            build_previewable_image_blob(data, meta.content_type),
          ),
        );
      } catch {
        return;
      }
    }),
  );
}

export function clear_attachment_preview_cache(): void {
  cache_generation += 1;
  for (const url of preview_urls.values()) URL.revokeObjectURL(url);
  preview_touched_at.clear();
  preview_urls.clear();
  retained_chars = 0;
  record_lists.clear();
  record_fetches.clear();
  record_fetch_failures.clear();
}
