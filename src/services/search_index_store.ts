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
import type { DecryptedEnvelope, MailItemMetadata } from "@/types/email";
import type { MailItem } from "@/services/api/mail";
import type { SnapshotClearScope } from "@/services/offline_email_cache";

import {
  encrypted_set,
  encrypted_set_plaintext,
  encrypted_get,
  encrypted_list_keys,
  secure_overwrite_and_delete,
} from "@/services/crypto/encrypted_storage";
import {
  get_derived_encryption_key,
  has_vault_in_memory,
} from "@/services/crypto/memory_key_store";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import {
  normalize_envelope_from,
  normalize_envelope_recipients,
} from "@/services/crypto/envelope_normalize";
import {
  get_all_accounts,
  get_current_account_id,
} from "@/services/account_manager";
import { ignore_error } from "@/lib/ignore_error";
import {
  build_id_filter,
  chunk_may_hold_id,
  create_chunk_summarizer,
  normalize_chunk_summary,
  parse_gram_filter,
  SUMMARY_GROUP_SIZE,
  type ChunkSummary,
  type GramFilter,
  type StoredGramFilter,
} from "@/services/search_chunk_filter";
import { yield_to_visible_page } from "@/lib/scheduling";
import {
  build_chunk_postings,
  drop_postings_slots,
  parse_postings,
  postings_prefix_slots,
  term_bucket,
  type ParsedPostings,
  type StoredPostings,
} from "@/services/search_body_terms";
import { FORWARDING_HEADER_NAMES } from "@/utils/forwarding_alias";

export type SearchSnapshotClearScope = SnapshotClearScope | "all" | "keep";

const KEY_PREFIX = "search_index_";
const SNAPSHOT_VERSION = 1;
const MANIFEST_VERSION = 10;

export const SNAPSHOT_CHUNK_SIZE = 2000;
export const MAX_INDEX_BODY_CHARS = 32768;
export const MAX_INDEX_INLINE_BODY_CHARS = 2048;
const MAX_INDEX_ATTACHMENTS = 50;
const MAX_INDEX_ATTACHMENT_FIELD_CHARS = 255;

export const MAX_INDEX_PREVIEW_CHARS = 320;
export const MAX_INDEX_RECIPIENTS = 32;
const STORAGE_RESERVE_BYTES = 64 * 1024 * 1024;
const STORAGE_MAX_USAGE_RATIO = 0.9;
const CHUNK_CACHE_SIZE = 2;
const GRAM_CACHE_SIZE = 48;
const SUMMARY_CACHE_SIZE = 16;
const POSTINGS_CACHE_SIZE = 192;
const SERIALIZE_YIELD_MS = 8;

interface SearchIndexManifest {
  version: number;
  user_email: string;
  saved_at: number;
  chunk_ids: number[];
  next_chunk_id: number;
  next_cursor?: string;
  complete: boolean;
  total: number;
  include_body: boolean;
  verified_at?: number;
}

export interface SearchIndexChunk {
  items: MailItem[];
  entries: PersistedSearchEntry[];
}

export interface SnapshotMeta {
  saved_at: number;
  chunk_ids: number[];
  next_chunk_id: number;
  next_cursor?: string;
  complete: boolean;
  total: number;
  include_body: boolean;
  verified_at?: number;
}

export interface PersistedSearchEntry {
  id: string;
  envelope: DecryptedEnvelope | null;
  metadata: MailItemMetadata | null;
  search_body_text: string;
  meta_fp: string;
  has_body: boolean;
  body_deferred?: boolean;
}

export interface PersistableEntry {
  envelope: DecryptedEnvelope | null;
  metadata: MailItemMetadata | null;
  search_body_text: string;
  meta_fp: string;
  has_body: boolean;
  body_deferred?: boolean;
  index_terms?: string[];
}

export function to_persisted_entry(
  id: string,
  entry: PersistableEntry,
): PersistedSearchEntry {
  return {
    id,
    envelope: entry.envelope
      ? { ...entry.envelope, body_html: "", html_body: "" }
      : null,
    metadata: entry.metadata,
    search_body_text: entry.search_body_text,
    meta_fp: entry.meta_fp,
    has_body: entry.has_body,
    ...(entry.body_deferred ? { body_deferred: true } : {}),
  };
}

export interface SearchIndexSnapshot {
  version: number;
  user_email: string;
  saved_at: number;
  items: MailItem[];
  entries: PersistedSearchEntry[];
}

const INDEXED_HEADER_NAMES = new Set(FORWARDING_HEADER_NAMES);

export function trim_item_for_index(item: MailItem): MailItem {
  return {
    ...item,
    encrypted_envelope: "",
    envelope_nonce: "",
    encrypted_metadata: "",
    metadata_nonce: undefined,
    ephemeral_key: undefined,
    ephemeral_pq_key: undefined,
    sender_sealed: undefined,
  };
}

function bound_recipients(list: unknown): { name: string; email: string }[] {
  return normalize_envelope_recipients(list)
    .slice(0, MAX_INDEX_RECIPIENTS)
    .map((r) => ({ name: r.name || "", email: r.email }));
}

function bound_attachment_metadata(
  envelope: DecryptedEnvelope,
): { filename?: string; content_type?: string }[] {
  return (envelope.attachment_metadata ?? envelope.attachment_keys ?? [])
    .slice(0, MAX_INDEX_ATTACHMENTS)
    .map(({ filename, content_type }) => ({
      filename:
        typeof filename === "string"
          ? filename.slice(0, MAX_INDEX_ATTACHMENT_FIELD_CHARS)
          : undefined,
      content_type:
        typeof content_type === "string"
          ? content_type.slice(0, MAX_INDEX_ATTACHMENT_FIELD_CHARS)
          : undefined,
    }));
}

export function slim_envelope_for_index(
  envelope: DecryptedEnvelope,
): DecryptedEnvelope {
  const headers = envelope.raw_headers?.filter((h) =>
    INDEXED_HEADER_NAMES.has(h.name.toLowerCase()),
  );
  const attachment_metadata = bound_attachment_metadata(envelope);

  return {
    subject: envelope.subject,
    body_text: envelope.body_text,
    body_html: "",
    html_body: "",
    from: normalize_envelope_from(envelope.from) ?? { name: "", email: "" },
    to: normalize_envelope_recipients(envelope.to),
    cc: bound_recipients(envelope.cc),
    bcc: bound_recipients(envelope.bcc),
    sent_at: envelope.sent_at,
    ...(attachment_metadata.length > 0 ? { attachment_metadata } : {}),
    ...(headers && headers.length > 0 ? { raw_headers: headers } : {}),
  };
}

export interface BoundedIndexBody {
  search_text: string;
  preview_text: string;
}

export function bound_index_body(stripped_body: string): BoundedIndexBody {
  const bounded =
    stripped_body.length > MAX_INDEX_INLINE_BODY_CHARS
      ? stripped_body.slice(0, MAX_INDEX_INLINE_BODY_CHARS)
      : stripped_body;

  return {
    search_text: bounded.toLowerCase(),
    preview_text:
      bounded.length > MAX_INDEX_PREVIEW_CHARS
        ? bounded.slice(0, MAX_INDEX_PREVIEW_CHARS)
        : bounded,
  };
}

export function metadata_fingerprint(item: MailItem): string {
  const meta = item.encrypted_metadata ?? "";
  const flags = [
    item.is_read,
    item.is_starred,
    item.is_pinned,
    item.is_trashed,
    item.is_archived,
    item.is_spam,
    item.has_attachments,
  ]
    .map((flag) => (flag ? "1" : "0"))
    .join("");

  return `${item.metadata_nonce ?? ""}:${meta.length}:${meta.slice(0, 24)}:${flags}:${item.attachment_count ?? 0}:${item.size_bytes ?? 0}`;
}

export function index_storage_ceiling(usage: number, quota: number): number {
  if (!Number.isFinite(usage) || !Number.isFinite(quota) || quota <= 0) {
    return 0;
  }

  const ceiling = Math.min(
    quota * STORAGE_MAX_USAGE_RATIO,
    quota - STORAGE_RESERVE_BYTES,
  );

  return Math.max(0, ceiling - usage);
}

export async function index_storage_headroom(): Promise<number | null> {
  const manager = typeof navigator === "undefined" ? null : navigator.storage;

  if (!manager?.estimate) return null;

  try {
    const { usage, quota } = await manager.estimate();

    if (typeof usage !== "number" || typeof quota !== "number") return null;

    return index_storage_ceiling(usage, quota);
  } catch {
    return null;
  }
}

export async function has_index_storage_headroom(): Promise<boolean> {
  const headroom = await index_storage_headroom();

  return headroom === null || headroom > 0;
}

async function get_snapshot_encryption_key(): Promise<CryptoKey | null> {
  if (!has_vault_in_memory()) return null;

  const raw = get_derived_encryption_key();

  if (!raw) return null;

  const key = await crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  zero_uint8_array(raw);

  return key;
}

async function snapshot_key(): Promise<string> {
  const account_id = await get_current_account_id();

  return `${KEY_PREFIX}${account_id ?? "unknown"}`;
}

function chunk_record_key(base_key: string, index: number): string {
  return `${base_key}_chunk_${index}`;
}

function gram_record_key(base_key: string, index: number): string {
  return `${base_key}_grams_${index}`;
}

function term_ids_key(base_key: string, index: number): string {
  return `${base_key}_tid_${index}`;
}

function term_bucket_key(
  base_key: string,
  index: number,
  bucket: number,
): string {
  return `${base_key}_tp_${index}_${bucket}`;
}

interface TermIdsRecord {
  ids: string[];
  buckets: number[];
  complete?: boolean;
}

function chunk_scoped_id(record_key: string, base_key: string): number | null {
  for (const marker of ["_chunk_", "_grams_", "_tid_", "_tp_"]) {
    const prefix = `${base_key}${marker}`;

    if (!record_key.startsWith(prefix)) continue;

    const id = Number(record_key.slice(prefix.length).split("_")[0]);

    return Number.isInteger(id) ? id : -1;
  }

  return null;
}

async function write_chunk_terms(
  base_key: string,
  chunk_id: number,
  ids: string[],
  terms: readonly (readonly string[] | undefined)[],
  complete: boolean,
  _encryption_key: CryptoKey,
): Promise<void> {
  const postings = build_chunk_postings(terms);
  const buckets = [...postings.keys()].sort((a, b) => a - b);

  for (const bucket of buckets) {
    await encrypted_set(
      term_bucket_key(base_key, chunk_id, bucket),
      postings.get(bucket)!,
    );
  }

  await encrypted_set(
    term_ids_key(base_key, chunk_id),
    { ids, buckets, complete } satisfies TermIdsRecord,
  );
}

async function recover_entry_terms(
  base_key: string,
  chunk_ids: readonly number[],
  wanted: ReadonlySet<string>,
  _encryption_key: CryptoKey,
): Promise<Map<string, string[]>> {
  const recovered = new Map<string, string[]>();
  let remaining = wanted.size;

  for (const chunk_id of chunk_ids) {
    if (remaining === 0) break;

    const record = await encrypted_get<TermIdsRecord>(
      term_ids_key(base_key, chunk_id),
    ).catch(() => null);

    if (!record || !Array.isArray(record.ids) || record.complete !== true) {
      continue;
    }

    const slot_ids = new Map<number, string>();

    record.ids.forEach((id, slot) => {
      if (id && wanted.has(id) && !recovered.has(id)) {
        slot_ids.set(slot, id);
        recovered.set(id, []);
        remaining--;
      }
    });

    if (slot_ids.size === 0) continue;

    for (const bucket of record.buckets ?? []) {
      const postings = parse_postings(
        await encrypted_get<StoredPostings>(
          term_bucket_key(base_key, chunk_id, bucket),
        ).catch(() => null),
      );

      if (!postings) continue;

      postings.terms.forEach((term, i) => {
        let slot = 0;

        for (const step of postings.slots[i]) {
          slot += step;

          const id = slot_ids.get(slot);

          if (id) recovered.get(id)!.push(term);
        }
      });
    }
  }

  for (const terms of recovered.values()) terms.sort();

  return recovered;
}

async function delete_chunk_terms(
  base_key: string,
  chunk_id: number,
  _encryption_key: CryptoKey,
): Promise<void> {
  const record = await encrypted_get<TermIdsRecord>(
    term_ids_key(base_key, chunk_id),
  ).catch(() => null);

  for (const bucket of record?.buckets ?? []) {
    await secure_overwrite_and_delete(
      term_bucket_key(base_key, chunk_id, bucket),
    );
  }

  await secure_overwrite_and_delete(term_ids_key(base_key, chunk_id));
}

async function drop_chunk_term_slots(
  base_key: string,
  chunk_id: number,
  dropped_ids: ReadonlySet<string>,
  _encryption_key: CryptoKey,
): Promise<void> {
  const record = await encrypted_get<TermIdsRecord>(
    term_ids_key(base_key, chunk_id),
  );

  if (!record || !Array.isArray(record.ids)) return;

  const dropped = new Set<number>();
  const ids = record.ids.map((id, slot) => {
    if (!dropped_ids.has(id)) return id;
    dropped.add(slot);

    return "";
  });

  if (dropped.size === 0) return;

  const buckets: number[] = [];

  for (const bucket of record.buckets ?? []) {
    const bucket_key = term_bucket_key(base_key, chunk_id, bucket);
    const stored = await encrypted_get<StoredPostings>(
      bucket_key,
    );
    const next = stored ? drop_postings_slots(stored, dropped) : null;

    if (!next || next.t.length === 0) {
      await secure_overwrite_and_delete(bucket_key);
      continue;
    }

    await encrypted_set(bucket_key, next);
    buckets.push(bucket);
  }

  await encrypted_set(
    term_ids_key(base_key, chunk_id),
    {
      ids,
      buckets,
      complete: record.complete === true,
    } satisfies TermIdsRecord,
  );
}

function summary_group_key(base_key: string, group: number): string {
  return `${base_key}_sumg_${group}`;
}

function summary_group_of(chunk_id: number): number {
  return Math.floor(chunk_id / SUMMARY_GROUP_SIZE);
}

interface SummaryGroupRecord {
  summaries: Record<string, ChunkSummary>;
}

const chunk_cache = new Map<string, SearchIndexChunk>();
const gram_cache = new Map<string, GramFilter | null>();
const postings_cache = new Map<string, ParsedPostings | null>();
const term_ids_cache = new Map<string, TermIdsRecord | null>();
const summary_cache = new Map<string, Record<string, ChunkSummary>>();
let snapshot_clear_count = 0;

function cache_read<T>(cache: Map<string, T>, key: string): T | undefined {
  if (!cache.has(key)) return undefined;

  const value = cache.get(key) as T;

  cache.delete(key);
  cache.set(key, value);

  return value;
}

function cache_write<T>(
  cache: Map<string, T>,
  key: string,
  value: T,
  limit: number,
): void {
  cache.delete(key);
  cache.set(key, value);

  while (cache.size > limit) {
    const oldest = cache.keys().next();

    if (oldest.done) break;
    cache.delete(oldest.value);
  }
}

export function invalidate_snapshot_caches(): void {
  chunk_cache.clear();
  gram_cache.clear();
  postings_cache.clear();
  term_ids_cache.clear();
  summary_cache.clear();
}

export interface ReusableChunk {
  id: number;
  items: MailItem[];
  entries: PersistableEntry[];
}

export interface WrittenChunk {
  id: number;
  count: number;
}

function same_value(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (
    typeof a !== "object" ||
    typeof b !== "object" ||
    a === null ||
    b === null
  ) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  if (Array.isArray(a)) {
    const other = b as unknown[];

    return (
      a.length === other.length && a.every((v, i) => same_value(v, other[i]))
    );
  }

  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;

  for (const k in left) {
    if (left[k] !== undefined && !same_value(left[k], right[k])) return false;
  }
  for (const k in right) {
    if (right[k] !== undefined && left[k] === undefined) return false;
  }

  return true;
}

const TRIMMED_ITEM_FIELDS = new Set([
  "encrypted_envelope",
  "envelope_nonce",
  "encrypted_metadata",
  "metadata_nonce",
  "ephemeral_key",
  "ephemeral_pq_key",
  "sender_sealed",
]);

function same_indexed_item(stored: MailItem, item: MailItem): boolean {
  const left = stored as unknown as Record<string, unknown>;
  const right = item as unknown as Record<string, unknown>;

  for (const k in left) {
    if (TRIMMED_ITEM_FIELDS.has(k) || left[k] === undefined) continue;
    if (!same_value(left[k], right[k])) return false;
  }
  for (const k in right) {
    if (TRIMMED_ITEM_FIELDS.has(k) || right[k] === undefined) continue;
    if (left[k] === undefined) return false;
  }

  return true;
}

function same_envelope(
  a: DecryptedEnvelope | null,
  b: DecryptedEnvelope | null,
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;

  return same_value(
    { ...a, body_html: "", html_body: "" },
    { ...b, body_html: "", html_body: "" },
  );
}

function same_entry(a: PersistableEntry, b: PersistableEntry): boolean {
  return (
    a === b ||
    (a.meta_fp === b.meta_fp &&
      a.has_body === b.has_body &&
      a.search_body_text === b.search_body_text &&
      same_value(a.metadata, b.metadata) &&
      same_envelope(a.envelope, b.envelope))
  );
}

function chunk_unchanged(
  stored: ReusableChunk,
  items: MailItem[],
  entries: PersistableEntry[],
): boolean {
  if (stored.items.length !== items.length) return false;

  for (let i = 0; i < items.length; i++) {
    if (stored.items[i].id !== items[i].id) return false;
  }

  for (let i = 0; i < items.length; i++) {
    if (!same_entry(stored.entries[i], entries[i])) return false;
    if (!same_indexed_item(stored.items[i], items[i])) return false;
  }

  return true;
}

export async function serialize_chunk(
  items: MailItem[],
  entries: PersistedSearchEntry[],
): Promise<{
  plaintext: Uint8Array;
  digest: { summary: ChunkSummary; grams: StoredGramFilter };
}> {
  const encoder = new TextEncoder();
  const summarizer = create_chunk_summarizer();
  const parts: Uint8Array[] = [];
  let length = 0;
  let slice_started_at = performance.now();

  const append = (text: string): void => {
    const bytes = encoder.encode(text);

    parts.push(bytes);
    length += bytes.length;
  };

  const pace = async (): Promise<void> => {
    if (performance.now() - slice_started_at < SERIALIZE_YIELD_MS) return;

    await yield_to_visible_page();
    slice_started_at = performance.now();
  };

  try {
    append('{"items":[');

    for (let i = 0; i < items.length; i++) {
      append((i > 0 ? "," : "") + JSON.stringify(items[i]));
      summarizer.add(items[i], entries[i] ?? null);
      await pace();
    }

    append('],"entries":[');

    for (let i = 0; i < entries.length; i++) {
      append((i > 0 ? "," : "") + JSON.stringify(entries[i]));
      await pace();
    }

    append("]}");

    const plaintext = new Uint8Array(length);
    let offset = 0;

    for (const part of parts) {
      plaintext.set(part, offset);
      offset += part.length;
    }

    return { plaintext, digest: summarizer.finish() };
  } finally {
    for (const part of parts) zero_uint8_array(part);
  }
}

export interface SnapshotReader {
  meta: SnapshotMeta;
  read(chunk_id: number): Promise<SearchIndexChunk | null>;
  read_summaries(chunk_ids: number[]): Promise<Map<number, ChunkSummary>>;
  read_grams(chunk_id: number): Promise<GramFilter | null>;
  read_body_hits(
    chunk_id: number,
    words: readonly string[],
  ): Promise<Map<string, Set<string>> | null>;
}

export interface SnapshotWriter {
  add_page(
    items: MailItem[],
    entries: Map<string, PersistableEntry>,
  ): Promise<void>;
  checkpoint(options: {
    items: MailItem[];
    entries: Map<string, PersistableEntry>;
    include_body: boolean;
    is_current?: () => boolean;
  }): Promise<void>;
  written_count(): number;
  written_chunk_ids(): number[];
  read_body_hits(
    chunk_id: number,
    words: readonly string[],
  ): Promise<Map<string, Set<string>> | null>;
  storage_exhausted(): boolean;
  layout(): WrittenChunk[];
  finish(options: {
    next_cursor?: string;
    complete: boolean;
    include_body: boolean;
    keep_chunk_ids?: number[];
    kept_total?: number;
    keep_first?: boolean;
    restamp_after_ms?: number;
    is_current?: () => boolean;
  }): Promise<SnapshotMeta | null>;
  discard(): Promise<void>;
  lost_kept_chunks(): boolean;
  conflicted(): boolean;
}

function verified_at_of(record: { verified_at?: unknown } | null): number {
  const at = record?.verified_at;

  return typeof at === "number" && Number.isFinite(at) && at > 0 ? at : 0;
}

async function read_manifest(
  key: string,
  _encryption_key: CryptoKey,
  user_email: string,
): Promise<SnapshotMeta | null> {
  const record = await encrypted_get<SearchIndexManifest>(key);

  if (!record || record.user_email !== user_email) return null;
  if (record.version !== MANIFEST_VERSION) return null;
  if (!Array.isArray(record.chunk_ids)) return null;

  const chunk_ids = record.chunk_ids.filter((id) => Number.isInteger(id));

  return {
    saved_at: record.saved_at,
    chunk_ids,
    next_chunk_id: Number.isInteger(record.next_chunk_id)
      ? record.next_chunk_id
      : chunk_ids.length,
    next_cursor: record.next_cursor,
    complete: !!record.complete,
    total: Number.isInteger(record.total) ? record.total : 0,
    include_body: !!record.include_body,
    verified_at: verified_at_of(record),
  };
}

function same_chunk_ids(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((id, i) => id === b[i]);
}

export function same_snapshot(a: SnapshotMeta, b: SnapshotMeta): boolean {
  return a.saved_at === b.saved_at && same_chunk_ids(a.chunk_ids, b.chunk_ids);
}

function highest_chunk_id(keys: string[], chunk_prefix: string): number {
  let highest = -1;

  for (const k of keys) {
    if (!k.startsWith(chunk_prefix)) continue;

    const id = Number(k.slice(chunk_prefix.length));

    if (Number.isInteger(id) && id > highest) highest = id;
  }

  return highest;
}

async function read_chunk_body_hits(
  key: string,
  _encryption_key: CryptoKey,
  chunk_id: number,
  words: readonly string[],
  still_current: () => boolean,
): Promise<Map<string, Set<string>> | null> {
  const ids_key = term_ids_key(key, chunk_id);
  let record: TermIdsRecord | null = null;

  if (term_ids_cache.has(ids_key)) {
    record = cache_read(term_ids_cache, ids_key) ?? null;
  } else {
    record = await encrypted_get<TermIdsRecord>(ids_key).catch(
      () => null,
    );
    if (record && !Array.isArray(record.ids)) record = null;
    if (still_current()) {
      cache_write(term_ids_cache, ids_key, record, GRAM_CACHE_SIZE);
    }
  }

  if (!record || record.complete !== true) return null;

  const present = new Set(record.buckets ?? []);
  const hits = new Map<string, Set<string>>();

  for (const word of words) {
    if (hits.has(word)) continue;

    const ids = new Set<string>();
    const bucket = term_bucket(word);

    hits.set(word, ids);
    if (!present.has(bucket)) continue;

    const bucket_key = term_bucket_key(key, chunk_id, bucket);
    let postings: ParsedPostings | null;

    if (postings_cache.has(bucket_key)) {
      postings = cache_read(postings_cache, bucket_key) ?? null;
    } else {
      postings = parse_postings(
        await encrypted_get<StoredPostings>(bucket_key).catch(
          () => null,
        ),
      );
      if (still_current()) {
        cache_write(postings_cache, bucket_key, postings, POSTINGS_CACHE_SIZE);
      }
    }

    for (const slot of postings_prefix_slots(postings, word)) {
      const id = record.ids[slot];

      if (id) ids.add(id);
    }
  }

  return hits;
}

export async function open_snapshot_reader(
  user_email: string,
): Promise<SnapshotReader | null> {
  const opened_at_clear = snapshot_clear_count;

  try {
    const encryption_key = await get_snapshot_encryption_key();

    if (!encryption_key) return null;

    const key = await snapshot_key();
    const meta = await read_manifest(key, encryption_key, user_email);

    if (!meta) return null;

    const still_current = () => opened_at_clear === snapshot_clear_count;

    return {
      meta,
      read: async (chunk_id: number) => {
        const record_key = chunk_record_key(key, chunk_id);
        const cached = cache_read(chunk_cache, record_key);

        if (cached) return cached;

        try {
          const chunk = await encrypted_get<SearchIndexChunk>(
            record_key,
          );

          if (
            !chunk ||
            !Array.isArray(chunk.items) ||
            !Array.isArray(chunk.entries)
          ) {
            return null;
          }

          if (still_current()) {
            cache_write(chunk_cache, record_key, chunk, CHUNK_CACHE_SIZE);
          }

          return chunk;
        } catch {
          return null;
        }
      },
      read_summaries: async (chunk_ids: number[]) => {
        const found = new Map<number, ChunkSummary>();
        const groups = new Set(chunk_ids.map(summary_group_of));

        for (const group of groups) {
          const record_key = summary_group_key(key, group);
          let summaries = cache_read(summary_cache, record_key);

          if (!summaries) {
            try {
              const record = await encrypted_get<SummaryGroupRecord>(
                record_key,
              );
              const raw = record?.summaries;

              summaries = {};

              if (raw && typeof raw === "object") {
                for (const [id, value] of Object.entries(raw)) {
                  const summary = normalize_chunk_summary(value);

                  if (summary) summaries[id] = summary;
                }
              }
            } catch {
              summaries = {};
            }

            if (still_current()) {
              cache_write(
                summary_cache,
                record_key,
                summaries,
                SUMMARY_CACHE_SIZE,
              );
            }
          }

          for (const chunk_id of chunk_ids) {
            if (summary_group_of(chunk_id) !== group) continue;

            const summary = summaries[String(chunk_id)];

            if (summary) found.set(chunk_id, summary);
          }
        }

        return found;
      },
      read_grams: async (chunk_id: number) => {
        const record_key = gram_record_key(key, chunk_id);

        if (gram_cache.has(record_key)) {
          return cache_read(gram_cache, record_key) ?? null;
        }

        let filter: GramFilter | null = null;

        try {
          const stored = await encrypted_get<StoredGramFilter>(
            record_key,
          );

          filter = parse_gram_filter(stored);
        } catch {
          filter = null;
        }

        if (still_current()) {
          cache_write(gram_cache, record_key, filter, GRAM_CACHE_SIZE);
        }

        return filter;
      },
      read_body_hits: (chunk_id: number, words: readonly string[]) =>
        read_chunk_body_hits(
          key,
          encryption_key,
          chunk_id,
          words,
          still_current,
        ),
    };
  } catch (error) {
    if (import.meta.env.DEV) console.error("search_snapshot_open", error);

    return null;
  }
}

export async function open_snapshot_writer(
  user_email: string,
  base?: SnapshotMeta | null,
  reusable?: ReusableChunk[],
  is_current?: () => boolean,
): Promise<SnapshotWriter | null> {
  const encryption_key = await get_snapshot_encryption_key();

  if (!encryption_key) return null;

  const key = await snapshot_key();
  const saved_at = Date.now();
  const chunk_prefix = `${key}_chunk_`;
  const grams_prefix = `${key}_grams_`;
  const on_disk = await read_manifest(key, encryption_key, user_email).catch(
    () => null,
  );
  const existing_keys = await encrypted_list_keys().catch((): string[] => []);
  const base_on_disk = !!base && !!on_disk && same_snapshot(base, on_disk);
  const stored_chunks = base_on_disk ? reusable : undefined;
  const written_ids: number[] = [];
  const fresh_ids: number[] = [];
  const layout: WrittenChunk[] = [];
  const written_summaries = new Map<number, ChunkSummary>();
  let next_chunk_id = Math.max(
    base?.next_chunk_id ?? 0,
    on_disk?.next_chunk_id ?? 0,
    highest_chunk_id(existing_keys, chunk_prefix) + 1,
  );
  let buffer_items: MailItem[] = [];
  let buffer_sources: PersistableEntry[] = [];
  let written = 0;
  let storage_exhausted = false;
  let superseded = false;
  let lost_kept = false;
  let conflicted = false;
  let purged_after_write = false;
  const watch = open_purge_watch();
  const opened_at_clear = snapshot_clear_count;
  let baseline = on_disk;
  let committed_ids = new Set<number>();
  let tail_id: number | null = null;

  const drop_buffer = (): void => {
    for (const source of buffer_sources) delete source.index_terms;
    buffer_items = [];
    buffer_sources = [];
  };

  const flush = async (): Promise<void> => {
    if (buffer_items.length === 0) return;

    if (watch.purged.size > 0) {
      const kept_items: MailItem[] = [];
      const kept_sources: PersistableEntry[] = [];

      buffer_items.forEach((item, i) => {
        if (watch.purged.delete(item.id)) return;

        kept_items.push(item);
        kept_sources.push(buffer_sources[i]);
      });

      buffer_items = kept_items;
      buffer_sources = kept_sources;

      if (buffer_items.length === 0) return;
    }

    if (storage_exhausted || superseded) {
      drop_buffer();

      return;
    }

    const stored = stored_chunks?.[layout.length];

    if (stored && chunk_unchanged(stored, buffer_items, buffer_sources)) {
      written_ids.push(stored.id);
      layout.push({ id: stored.id, count: buffer_items.length });
      written += buffer_items.length;
      drop_buffer();

      return;
    }

    if (!(await has_index_storage_headroom())) {
      storage_exhausted = true;
      drop_buffer();

      return;
    }

    try {
      const chunk_id = await write_chunk(buffer_items, buffer_sources);

      if (chunk_id === null) return;

      written_ids.push(chunk_id);
      layout.push({ id: chunk_id, count: buffer_items.length });
      written += buffer_items.length;
    } finally {
      drop_buffer();
    }
  };

  const write_chunk = async (
    chunk_items: MailItem[],
    sources: PersistableEntry[],
  ): Promise<number | null> => {
    let chunk_id = -1;
    const chunk_entries = chunk_items.map((item, i) =>
      to_persisted_entry(item.id, sources[i]),
    );
    const missing_terms = new Set<string>();

    sources.forEach((source, i) => {
      if (source.has_body && source.index_terms === undefined) {
        missing_terms.add(chunk_items[i].id);
      }
    });

    const recovered_terms =
      missing_terms.size > 0
        ? await recover_entry_terms(
            key,
            [...new Set([...written_ids, ...(on_disk?.chunk_ids ?? [])])],
            missing_terms,
            encryption_key,
          ).catch(() => new Map<string, string[]>())
        : new Map<string, string[]>();
    const chunk_terms = sources.map(
      (source, i) =>
        source.index_terms ?? recovered_terms.get(chunk_items[i].id),
    );

    try {
      const { plaintext, digest } = await serialize_chunk(
        chunk_items,
        chunk_entries,
      );

      if (is_current && !is_current()) {
        zero_uint8_array(plaintext);
        superseded = true;

        return null;
      }

      await enqueue_snapshot_write(async () => {
        const live_keys = await encrypted_list_keys();

        chunk_id = Math.max(
          next_chunk_id,
          highest_chunk_id(live_keys, chunk_prefix) + 1,
          highest_chunk_id(live_keys, grams_prefix) + 1,
          highest_chunk_id(live_keys, `${key}_tid_`) + 1,
        );
        next_chunk_id = chunk_id + 1;

        await encrypted_set_plaintext(
          chunk_record_key(key, chunk_id),
          plaintext,
        );

        await encrypted_set(
          gram_record_key(key, chunk_id),
          digest.grams,
        );

        await write_chunk_terms(
          key,
          chunk_id,
          chunk_items.map((item) => item.id),
          chunk_terms,
          sources.every(
            (source, i) => !source.has_body || chunk_terms[i] !== undefined,
          ),
          encryption_key,
        );
      });
      written_summaries.set(chunk_id, digest.summary);

      fresh_ids.push(chunk_id);

      return chunk_id;
    } catch (error) {
      if (import.meta.env.DEV) console.error("search_snapshot_flush", error);

      storage_exhausted = true;

      if (chunk_id >= 0) {
        written_summaries.delete(chunk_id);

        await secure_overwrite_and_delete(
          chunk_record_key(key, chunk_id),
        ).catch((caught) =>
          ignore_error("services/search_index_store:flush", caught),
        );
        await secure_overwrite_and_delete(gram_record_key(key, chunk_id)).catch(
          (caught) => ignore_error("services/search_index_store:flush", caught),
        );
        await delete_chunk_terms(key, chunk_id, encryption_key).catch(
          (caught) => ignore_error("services/search_index_store:flush", caught),
        );
      }

      return null;
    }
  };

  const delete_own_chunks = async (ids: number[]): Promise<void> => {
    await Promise.all(
      ids
        .filter((id) => !committed_ids.has(id))
        .flatMap((id) => [
          secure_overwrite_and_delete(chunk_record_key(key, id)),
          secure_overwrite_and_delete(gram_record_key(key, id)),
          delete_chunk_terms(key, id, encryption_key),
        ]),
    );
  };

  const write_checkpoint = async (
    options: Parameters<SnapshotWriter["checkpoint"]>[0],
  ): Promise<void> => {
    const { items, entries, include_body, is_current } = options;
    const stale = (): boolean =>
      opened_at_clear !== snapshot_clear_count ||
      (!!is_current && !is_current());

    if (storage_exhausted || superseded || stale()) return;

    const tail_items = [...buffer_items];
    const tail_sources = [...buffer_sources];

    for (const item of items) {
      const entry = entries.get(item.id);

      if (!entry || purged_ids.has(item.id)) continue;

      watch_item(watch, item);
      tail_items.push(trim_item_for_index(item));
      tail_sources.push(entry);
    }

    tail_items.splice(SNAPSHOT_CHUNK_SIZE);
    tail_sources.splice(SNAPSHOT_CHUNK_SIZE);

    const total = written + tail_items.length;

    if (tail_items.length === 0) return;
    if (
      committed_ids.size === 0 &&
      on_disk &&
      (on_disk.complete || on_disk.total >= total)
    ) {
      return;
    }

    const chunk_id = await write_chunk(tail_items, tail_sources);

    if (chunk_id === null) return;

    const replaced = await enqueue_snapshot_write(async () => {
      const current = await read_manifest(key, encryption_key, user_email);

      if (stale()) return false;
      if (
        baseline
          ? !current || !same_snapshot(current, baseline)
          : !!current
      ) {
        return false;
      }

      const meta: SnapshotMeta = {
        saved_at,
        chunk_ids: [...written_ids, chunk_id],
        next_chunk_id,
        next_cursor: undefined,
        complete: false,
        total,
        include_body,
        verified_at: saved_at,
      };

      await encrypted_set(key, {
        version: MANIFEST_VERSION,
        user_email,
        ...meta,
      } satisfies SearchIndexManifest);

      baseline = meta;
      committed_ids = new Set(meta.chunk_ids);

      return true;
    });
    const unused = replaced ? tail_id : chunk_id;

    if (replaced) tail_id = chunk_id;
    if (unused !== null) await delete_own_chunks([unused]);
  };

  const prune_summary_groups = async (
    existing_keys: string[],
    live: Set<number>,
  ): Promise<void> => {
    const groups = new Map<number, Record<string, ChunkSummary>>();
    const prefix = `${key}_sumg_`;

    for (const record_key of existing_keys) {
      if (!record_key.startsWith(prefix)) continue;

      const group = Number(record_key.slice(prefix.length));

      if (!Number.isInteger(group)) {
        await secure_overwrite_and_delete(record_key);
        continue;
      }

      const record = await encrypted_get<SummaryGroupRecord>(
        record_key,
      );
      const raw = record?.summaries;
      const summaries: Record<string, ChunkSummary> = {};

      if (raw && typeof raw === "object") {
        for (const [id, value] of Object.entries(raw)) {
          const summary = normalize_chunk_summary(value);

          if (summary) summaries[id] = summary;
        }
      }

      groups.set(group, summaries);
    }

    for (const [chunk_id, summary] of written_summaries) {
      const group = summary_group_of(chunk_id);
      const summaries = groups.get(group) ?? {};

      summaries[String(chunk_id)] = summary;
      groups.set(group, summaries);
    }

    for (const [group, summaries] of groups) {
      const kept: Record<string, ChunkSummary> = {};

      for (const [id, summary] of Object.entries(summaries)) {
        if (live.has(Number(id))) kept[id] = summary;
      }

      const record_key = summary_group_key(key, group);

      if (Object.keys(kept).length === 0) {
        await secure_overwrite_and_delete(record_key);
        continue;
      }

      await encrypted_set(
        record_key,
        { summaries: kept } satisfies SummaryGroupRecord,
      );
    }
  };

  const writer: SnapshotWriter = {
    written_count: () => written + buffer_items.length,
    written_chunk_ids: () =>
      superseded || purged_after_write ? [] : [...written_ids],
    read_body_hits: (chunk_id, words) =>
      read_chunk_body_hits(key, encryption_key, chunk_id, words, () => false),
    storage_exhausted: () => storage_exhausted,
    layout: () => (purged_after_write ? [] : [...layout]),
    lost_kept_chunks: () => lost_kept,
    conflicted: () => conflicted,
    add_page: async (items, entries) => {
      if (storage_exhausted || superseded) return;

      for (const item of items) {
        const entry = entries.get(item.id);

        if (!entry) continue;
        if (purged_ids.has(item.id)) continue;

        note_indexed_arrivals([item.id]);
        watch_item(watch, item);
        buffer_items.push(trim_item_for_index(item));
        buffer_sources.push(entry);

        if (buffer_items.length >= SNAPSHOT_CHUNK_SIZE) {
          await flush();
        }
      }
    },
    checkpoint: async (options) => {
      await write_checkpoint(options).catch((caught) =>
        ignore_error("services/search_index_store:checkpoint", caught),
      );
    },
    discard: async () => {
      close_purge_watch(watch);
      drop_buffer();
      written_summaries.clear();
      invalidate_snapshot_caches();

      await delete_own_chunks(fresh_ids);
    },
    finish: async ({
      next_cursor,
      complete,
      include_body,
      keep_chunk_ids,
      kept_total,
      keep_first,
      restamp_after_ms,
      is_current,
    }) => {
      const abandon = async (): Promise<null> => {
        await delete_own_chunks(fresh_ids);
        invalidate_snapshot_caches();

        return null;
      };

      const commit = async (): Promise<SnapshotMeta | null> => {
        const kept = keep_chunk_ids ?? [];
        const chunk_ids = keep_first
          ? [...kept, ...written_ids]
          : [...written_ids, ...kept];
        const meta: SnapshotMeta = {
          saved_at,
          chunk_ids,
          next_chunk_id,
          next_cursor,
          complete,
          total: written + (kept_total ?? 0),
          include_body,
          verified_at:
            kept.length === 0
              ? saved_at
              : verified_at_of(base ?? null) || verified_at_of(on_disk),
        };

        if (is_current && !is_current()) return await abandon();

        const keys = await encrypted_list_keys();
        const present = new Set(keys);

        const current = await read_manifest(key, encryption_key, user_email);
        const replaced_meanwhile = baseline
          ? !current || !same_snapshot(current, baseline)
          : !!current;

        if (replaced_meanwhile) {
          conflicted = true;

          return await abandon();
        }

        if (
          !written_ids.every((id) => present.has(chunk_record_key(key, id)))
        ) {
          return await abandon();
        }

        if (!kept.every((id) => present.has(chunk_record_key(key, id)))) {
          lost_kept = true;

          return await abandon();
        }

        const unchanged =
          fresh_ids.length === 0 &&
          !!current &&
          same_chunk_ids(chunk_ids, current.chunk_ids) &&
          next_cursor === current.next_cursor &&
          complete === current.complete &&
          meta.total === current.total &&
          include_body === current.include_body;

        if (
          unchanged &&
          current &&
          (restamp_after_ms === undefined ||
            saved_at - current.saved_at < restamp_after_ms)
        ) {
          return current;
        }

        if (is_current && !is_current()) return await abandon();

        await encrypted_set(
          key,
          {
            version: MANIFEST_VERSION,
            user_email,
            ...meta,
          } satisfies SearchIndexManifest,
        );

        if (unchanged) return meta;

        const live = new Set(chunk_ids);

        invalidate_snapshot_caches();

        await Promise.all(
          keys
            .filter((k) => {
              const id = chunk_scoped_id(k, key);

              if (id === null) return false;

              return id < 0 || !live.has(id);
            })
            .map((k) => secure_overwrite_and_delete(k)),
        );

        await prune_summary_groups(keys, live);

        return meta;
      };

      try {
        await flush();

        if (superseded) return await abandon();

        return await enqueue_snapshot_write(commit);
      } catch (error) {
        if (import.meta.env.DEV) console.error("search_snapshot_save", error);

        return null;
      }
    },
  };

  return {
    ...writer,
    finish: async (options: Parameters<SnapshotWriter["finish"]>[0]) => {
      try {
        const meta = await writer.finish(options);

        if (!meta || watch.purged.size === 0) return meta;

        purged_after_write = true;

        const purged = new Set(watch.purged);
        const removed = await purge_snapshot_entries(
          (item) => purged.has(item.id),
          { expected: purged.size, ids: purged },
        );

        if (removed.length === 0) return meta;

        return { ...meta, total: Math.max(0, meta.total - removed.length) };
      } finally {
        close_purge_watch(watch);
      }
    },
  };
}

export type PurgedScope = "trash" | "spam";

export interface ScopePurgeMark {
  trash: number;
  spam: number;
}

interface PurgeWatch {
  seen: Set<string>;
  purged: Set<string>;
  trashed: Set<string>;
  spam: Set<string>;
}

const PURGED_ID_LIMIT = 50_000;
const PURGE_WATCH_LIMIT = 8;
const purged_ids = new Set<string>();
const purge_watches = new Set<PurgeWatch>();
const scope_purge_counts: ScopePurgeMark = { trash: 0, spam: 0 };
let purge_queue: Promise<unknown> = Promise.resolve();

const SNAPSHOT_WRITE_LOCK = "astermail_search_snapshot_write";

function snapshot_lock_manager(): LockManager | null {
  try {
    if (typeof navigator === "undefined") return null;

    const manager = navigator.locks;

    return typeof manager?.request === "function" ? manager : null;
  } catch {
    return null;
  }
}

function enqueue_snapshot_write<T>(task: () => Promise<T>): Promise<T> {
  const manager = snapshot_lock_manager();
  const locked = manager
    ? () => manager.request(SNAPSHOT_WRITE_LOCK, task) as Promise<T>
    : task;
  const run = purge_queue.then(locked);

  purge_queue = run.catch(() => undefined);

  return run;
}

function open_purge_watch(): PurgeWatch {
  const watch: PurgeWatch = {
    seen: new Set<string>(),
    purged: new Set<string>(),
    trashed: new Set<string>(),
    spam: new Set<string>(),
  };

  purge_watches.add(watch);

  while (purge_watches.size > PURGE_WATCH_LIMIT) {
    const oldest = purge_watches.values().next();

    if (oldest.done) break;
    purge_watches.delete(oldest.value);
  }

  return watch;
}

function close_purge_watch(watch: PurgeWatch): void {
  purge_watches.delete(watch);
}

function watch_item(watch: PurgeWatch, item: MailItem): void {
  watch.seen.add(item.id);
  if (item.is_trashed) watch.trashed.add(item.id);
  if (item.is_spam) watch.spam.add(item.id);
}

const ARRIVAL_WATCH_LIMIT = 4;
const arrival_watches = new Set<Set<string>>();

export function open_arrival_watch(): Set<string> {
  const watch = new Set<string>();

  arrival_watches.add(watch);

  while (arrival_watches.size > ARRIVAL_WATCH_LIMIT) {
    const oldest = arrival_watches.values().next();

    if (oldest.done) break;
    arrival_watches.delete(oldest.value);
  }

  return watch;
}

export function close_arrival_watch(watch: Set<string>): void {
  arrival_watches.delete(watch);
}

export function note_indexed_arrivals(ids: Iterable<string>): void {
  if (arrival_watches.size === 0) return;

  for (const id of ids) {
    for (const watch of arrival_watches) watch.add(id);
  }
}

export function scope_purge_mark(): ScopePurgeMark {
  return { ...scope_purge_counts };
}

export function purged_since(item: MailItem, mark: ScopePurgeMark): boolean {
  return (
    (!!item.is_trashed && scope_purge_counts.trash !== mark.trash) ||
    (!!item.is_spam && scope_purge_counts.spam !== mark.spam)
  );
}

export function note_purged_scope(scope: PurgedScope): void {
  scope_purge_counts[scope] += 1;

  for (const watch of [...purge_watches]) {
    const matching = scope === "trash" ? watch.trashed : watch.spam;
    const ids = [...matching];

    matching.clear();
    note_purged_ids(ids);
  }
}

export function note_purged_ids(ids: string[]): void {
  for (const id of ids) {
    if (!id) continue;

    purged_ids.delete(id);
    purged_ids.add(id);

    for (const watch of purge_watches) {
      if (watch.seen.has(id)) watch.purged.add(id);
    }
  }

  while (purged_ids.size > PURGED_ID_LIMIT) {
    const oldest = purged_ids.values().next();

    if (oldest.done) break;
    purged_ids.delete(oldest.value);
  }
}

export function is_purged_id(id: string): boolean {
  return purged_ids.has(id);
}

export function forget_purged_ids(): void {
  purged_ids.clear();
}

function is_current_manifest(
  record: SearchIndexManifest | null,
): record is SearchIndexManifest {
  return (
    !!record &&
    record.version === MANIFEST_VERSION &&
    Array.isArray(record.chunk_ids)
  );
}

export interface SnapshotPurgeOptions {
  expected?: number;
  ids?: ReadonlySet<string>;
}

async function run_snapshot_purge(
  should_drop: (item: MailItem) => boolean,
  options: SnapshotPurgeOptions = {},
): Promise<string[]> {
  const { expected, ids } = options;
  const cleared_at_start = snapshot_clear_count;
  const encryption_key = await get_snapshot_encryption_key();

  if (!encryption_key) return [];

  const key = await snapshot_key();
  const manifest = await encrypted_get<SearchIndexManifest>(
    key,
  );

  if (!is_current_manifest(manifest)) return [];

  const removed: string[] = [];
  const groups = new Map<number, Record<string, ChunkSummary>>();
  const backfilled_groups = new Set<number>();

  const read_group = async (
    group: number,
  ): Promise<Record<string, ChunkSummary>> => {
    const loaded = groups.get(group);

    if (loaded) return loaded;

    const record = await encrypted_get<SummaryGroupRecord>(
      summary_group_key(key, group),
    );
    const raw = record?.summaries;
    const summaries: Record<string, ChunkSummary> =
      raw && typeof raw === "object" ? { ...raw } : {};

    groups.set(group, summaries);

    return summaries;
  };

  const write_group = async (group: number): Promise<void> => {
    await encrypted_set(
      summary_group_key(key, group),
      {
        summaries: groups.get(group) ?? {},
      } satisfies SummaryGroupRecord,
    );
  };

  for (const chunk_id of manifest.chunk_ids) {
    if (expected !== undefined && removed.length >= expected) break;
    if (cleared_at_start !== snapshot_clear_count) break;

    const group = summary_group_of(chunk_id);
    const summaries = await read_group(group);
    const held = chunk_may_hold_id(summaries[String(chunk_id)], ids ?? []);

    if (ids && held === false) continue;
    if (cleared_at_start !== snapshot_clear_count) break;

    const record_key = chunk_record_key(key, chunk_id);
    const chunk = await encrypted_get<SearchIndexChunk>(
      record_key,
    );

    if (!chunk || !Array.isArray(chunk.items) || !Array.isArray(chunk.entries))
      continue;

    const dropped = new Set<string>();

    for (const item of chunk.items) {
      if (should_drop(item)) dropped.add(item.id);
    }

    await yield_to_visible_page();

    if (dropped.size === 0) {
      const summary = summaries[String(chunk_id)];

      if (held === null && summary) {
        summaries[String(chunk_id)] = {
          ...summary,
          ids: build_id_filter(chunk.items.map((item) => item.id)),
        };
        backfilled_groups.add(group);
      }

      continue;
    }
    if (cleared_at_start !== snapshot_clear_count) break;

    const items = chunk.items.filter((item) => !dropped.has(item.id));
    const kept_ids = new Set(items.map((item) => item.id));
    const entry_by_id = new Map(chunk.entries.map((e) => [e.id, e]));
    const entries: PersistedSearchEntry[] = [];
    const aligned_items: MailItem[] = [];

    for (const item of items) {
      const entry = entry_by_id.get(item.id);

      if (!entry || !kept_ids.has(entry.id)) continue;

      aligned_items.push(item);
      entries.push(entry);
    }

    const { plaintext, digest } = await serialize_chunk(aligned_items, entries);

    await encrypted_set_plaintext(record_key, plaintext);
    await encrypted_set(
      gram_record_key(key, chunk_id),
      digest.grams,
    );
    await drop_chunk_term_slots(key, chunk_id, dropped, encryption_key);

    summaries[String(chunk_id)] = digest.summary;
    await write_group(group);
    backfilled_groups.delete(group);

    for (const id of dropped) removed.push(id);
  }

  for (const group of backfilled_groups) {
    if (cleared_at_start !== snapshot_clear_count) break;

    await write_group(group);
  }

  if (removed.length === 0) return removed;

  invalidate_snapshot_caches();

  const latest = await encrypted_get<SearchIndexManifest>(key);

  if (
    is_current_manifest(latest) &&
    cleared_at_start === snapshot_clear_count
  ) {
    await encrypted_set(
      key,
      {
        ...latest,
        total: Math.max(0, (latest.total ?? 0) - removed.length),
      } satisfies SearchIndexManifest,
    );
  }

  return removed;
}

export function purge_snapshot_entries(
  should_drop: (item: MailItem) => boolean,
  options: SnapshotPurgeOptions = {},
): Promise<string[]> {
  return enqueue_snapshot_write(() =>
    run_snapshot_purge(should_drop, options).catch((caught): string[] => {
      ignore_error("services/search_index_store:purge", caught);

      return [];
    }),
  );
}

export function stamp_snapshot_verified(at: number): Promise<boolean> {
  return enqueue_snapshot_write(() => write_snapshot_verified(at));
}

async function write_snapshot_verified(at: number): Promise<boolean> {
  try {
    const encryption_key = await get_snapshot_encryption_key();

    if (!encryption_key) return false;

    const key = await snapshot_key();
    const manifest = await encrypted_get<SearchIndexManifest>(
      key,
    );

    if (!is_current_manifest(manifest)) return false;

    await encrypted_set(
      key,
      { ...manifest, verified_at: at } satisfies SearchIndexManifest,
    );

    return true;
  } catch (caught) {
    ignore_error("services/search_index_store:stamp_verified", caught);

    return false;
  }
}

export function snapshot_belongs_to(key: string, account_id: string): boolean {
  const base = `${KEY_PREFIX}${account_id}`;

  return key === base || key.startsWith(`${base}_`);
}

async function delete_snapshot_keys(
  should_delete: (key: string) => boolean,
): Promise<void> {
  try {
    const keys = await encrypted_list_keys();

    await Promise.all(
      keys
        .filter((k) => k.startsWith(KEY_PREFIX) && should_delete(k))
        .map((k) => secure_overwrite_and_delete(k)),
    );
  } catch {
    return;
  }
}

export async function clear_search_snapshots(
  scope: SearchSnapshotClearScope = "all",
): Promise<void> {
  snapshot_clear_count++;
  invalidate_snapshot_caches();

  if (scope === "keep") return;
  if (scope === "all") return delete_snapshot_keys(() => true);

  if (scope === "none") {
    const kept = await get_all_accounts()
      .then((accounts) => accounts.map((account) => account.id))
      .catch((): string[] => []);

    return delete_snapshot_keys(
      (k) => !kept.some((id) => snapshot_belongs_to(k, id)),
    );
  }

  const account_id =
    scope === "current_account"
      ? await get_current_account_id().catch(() => null)
      : scope.account_id;

  return delete_snapshot_keys(
    (k) => !account_id || snapshot_belongs_to(k, account_id),
  );
}

export function build_snapshot(
  user_email: string,
  items: MailItem[],
  entries: Map<string, PersistableEntry>,
): SearchIndexSnapshot {
  const trimmed_items = items.map(trim_item_for_index);
  const trimmed_entries: PersistedSearchEntry[] = [];

  for (const [id, entry] of entries) {
    trimmed_entries.push(to_persisted_entry(id, entry));
  }

  return {
    version: SNAPSHOT_VERSION,
    user_email,
    saved_at: Date.now(),
    items: trimmed_items,
    entries: trimmed_entries,
  };
}
