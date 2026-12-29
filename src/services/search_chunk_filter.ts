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

import {
  expand_date_shortcut,
  parse_size_range,
  parse_size_value,
  type ParsedOperator,
} from "@/utils/search_operators";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import { fold_search_text } from "@/utils/search_fold";
import { date_from_zoned_parts, get_zoned_parts } from "@/utils/date_format";
import {
  normalize_envelope_from,
  normalize_envelope_recipients,
} from "@/services/crypto/envelope_normalize";
import { saved_name_addresses } from "@/lib/saved_contact_search";

export const GRAM_SIZE = 4;
export const SUMMARY_GROUP_SIZE = 64;

const GRAM_HASH_COUNT = 4;
const GRAM_BITS_PER_ENTRY = 10;
const MIN_GRAM_BITS = 1 << 13;
const MAX_GRAM_BITS = 1 << 18;
const MAX_SUMMARY_LIST = 96;

export const FLAG_READ = 1 << 0;
export const FLAG_UNREAD = 1 << 1;
export const FLAG_STARRED = 1 << 2;
export const FLAG_UNSTARRED = 1 << 3;
export const FLAG_ATTACHMENT = 1 << 4;
export const FLAG_NO_ATTACHMENT = 1 << 5;
export const FLAG_TRASHED = 1 << 6;
export const FLAG_NOT_TRASHED = 1 << 7;
export const FLAG_SPAM = 1 << 8;
export const FLAG_NOT_SPAM = 1 << 9;

export interface ChunkSummary {
  min_ts: number;
  max_ts: number;
  has_dated: boolean;
  has_undated: boolean;
  min_size: number;
  max_size: number;
  flags: number;
  item_types: string[];
  tokens: string[];
  names: string[];
  tokens_complete: boolean;
  names_complete: boolean;
  ids?: StoredGramFilter;
}

export interface StoredGramFilter {
  bits: string;
  m: number;
}

export interface GramFilter {
  bytes: Uint8Array;
  mask: number;
}

export interface SummarizableEntry {
  envelope: DecryptedEnvelope | null;
  metadata: MailItemMetadata | null;
}

export interface ChunkSkipFilters {
  has_attachments?: boolean;
  is_starred?: boolean;
  date_from?: string;
  date_to?: string;
}

export interface ChunkSkipInput {
  terms: string[];
  operators: ParsedOperator[];
  filters?: ChunkSkipFilters;
  label_name_to_tokens?: Map<string, string[]>;
  probe_terms: boolean;
}

export interface ChunkSkipPlan {
  uses_summary: boolean;
  uses_grams: boolean;
  skip_by_summary(summary: ChunkSummary): boolean;
  skip_by_grams(filter: GramFilter): boolean;
}

type SummaryTest = (summary: ChunkSummary) => boolean;

export function date_boundary_local(
  value: string,
  end_of_day: boolean,
): number {
  const relative = /^(\d{1,4})d$/i.exec(value.trim());

  if (relative) {
    const now = get_zoned_parts(new Date());
    const start = date_from_zoned_parts({
      year: now.year,
      month: now.month,
      day: now.day - +relative[1] + (end_of_day ? 1 : 0),
      hours: 0,
      minutes: 0,
    }).getTime();

    return end_of_day ? start - 1 : start;
  }

  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());

  if (m && +m[2] >= 1 && +m[2] <= 12) {
    const start = date_from_zoned_parts({
      year: +m[1],
      month: +m[2],
      day: +m[3] + (end_of_day ? 1 : 0),
      hours: 0,
      minutes: 0,
    }).getTime();

    return end_of_day ? start - 1 : start;
  }

  return new Date(value).getTime();
}

const CALENDAR_DAY = /^\d{4}-\d{2}-\d{2}$/;

export function date_operator_range(
  value: string,
): { from: number; to: number } | null {
  const trimmed = value.trim();
  const shortcut = expand_date_shortcut(trimmed);
  const first = shortcut ? shortcut.date_from : trimmed;
  const last = shortcut ? shortcut.date_to : trimmed;

  if (!CALENDAR_DAY.test(first) || !CALENDAR_DAY.test(last)) return null;

  const from = date_boundary_local(first, false);
  const to = date_boundary_local(last, true);

  if (!Number.isFinite(from) || !Number.isFinite(to)) return null;

  return { from, to };
}

function is_gram_char(code: number): boolean {
  return (code >= 97 && code <= 122) || (code >= 48 && code <= 57);
}

export function collect_grams(text: string, into: Set<string>): void {
  if (!text) return;

  const lower = text.toLowerCase();
  let start = -1;

  for (let i = 0; i <= lower.length; i++) {
    if (i < lower.length && is_gram_char(lower.charCodeAt(i))) {
      if (start < 0) start = i;
      continue;
    }

    if (start >= 0) {
      for (let j = start; j + GRAM_SIZE <= i; j++) {
        into.add(lower.slice(j, j + GRAM_SIZE));
      }
      start = -1;
    }
  }
}

function collect_index_grams(text: string, into: Set<string>): void {
  collect_grams(text, into);

  const folded = fold_search_text(text);

  if (folded !== text.toLowerCase()) collect_grams(folded, into);
}

function hash_a(value: string): number {
  let h = 0x811c9dc5;

  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }

  return h >>> 0;
}

function hash_b(value: string): number {
  let h = 5381;

  for (let i = 0; i < value.length; i++) {
    h = (Math.imul(h, 33) + value.charCodeAt(i)) | 0;
  }

  return h >>> 0;
}

function bytes_to_base64(bytes: Uint8Array): string {
  const step = 8192;
  let raw = "";

  for (let i = 0; i < bytes.length; i += step) {
    raw += String.fromCharCode(...bytes.subarray(i, i + step));
  }

  return btoa(raw);
}

function base64_to_bytes(value: string): Uint8Array | null {
  try {
    const raw = atob(value);
    const bytes = new Uint8Array(raw.length);

    for (let i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i);
    }

    return bytes;
  } catch {
    return null;
  }
}

function filter_bits(gram_count: number): number {
  const target = Math.max(gram_count, 1) * GRAM_BITS_PER_ENTRY;
  let bits = MIN_GRAM_BITS;

  while (bits < target && bits < MAX_GRAM_BITS) {
    bits *= 2;
  }

  return bits;
}

export function build_gram_filter(grams: Set<string>): StoredGramFilter {
  const m = filter_bits(grams.size);
  const mask = m - 1;
  const bytes = new Uint8Array(m / 8);

  for (const gram of grams) {
    const base = hash_a(gram);
    const step = (hash_b(gram) | 1) >>> 0;

    for (let i = 0; i < GRAM_HASH_COUNT; i++) {
      const pos = (base + i * step) & mask;

      bytes[pos >>> 3] |= 1 << (pos & 7);
    }
  }

  return { bits: bytes_to_base64(bytes), m };
}

export function parse_gram_filter(
  stored: StoredGramFilter | null | undefined,
): GramFilter | null {
  if (!stored || typeof stored.bits !== "string") return null;
  if (!Number.isInteger(stored.m) || stored.m < 8) return null;
  if ((stored.m & (stored.m - 1)) !== 0) return null;

  const bytes = base64_to_bytes(stored.bits);

  if (!bytes || bytes.length !== stored.m / 8) return null;

  return { bytes, mask: stored.m - 1 };
}

export function gram_present(filter: GramFilter, gram: string): boolean {
  const base = hash_a(gram);
  const step = (hash_b(gram) | 1) >>> 0;

  for (let i = 0; i < GRAM_HASH_COUNT; i++) {
    const pos = (base + i * step) & filter.mask;

    if ((filter.bytes[pos >>> 3] & (1 << (pos & 7))) === 0) return false;
  }

  return true;
}

function has_flag(flags: number, flag: number): boolean {
  return (flags & flag) !== 0;
}

function capped_list(values: Set<string>): {
  list: string[];
  complete: boolean;
} {
  if (values.size > MAX_SUMMARY_LIST) return { list: [], complete: false };

  return { list: [...values], complete: true };
}

export interface ChunkSummarizer {
  add(item: MailItem, entry: SummarizableEntry | null): void;
  finish(): { summary: ChunkSummary; grams: StoredGramFilter };
}

export function create_chunk_summarizer(): ChunkSummarizer {
  let min_ts = 0;
  let max_ts = 0;
  let has_dated = false;
  let has_undated = false;
  let min_size = Number.MAX_SAFE_INTEGER;
  let max_size = 0;
  let flags = 0;

  const item_types = new Set<string>();
  const tokens = new Set<string>();
  const names = new Set<string>();
  const grams = new Set<string>();
  const ids = new Set<string>();

  return {
    add(item, entry) {
      ids.add(item.id);

      const metadata = entry?.metadata ?? null;
      const envelope = entry?.envelope ?? null;
      const ts = new Date(item.message_ts || item.created_at).getTime();

      if (Number.isFinite(ts)) {
        if (!has_dated) {
          min_ts = ts;
          max_ts = ts;
          has_dated = true;
        } else {
          if (ts < min_ts) min_ts = ts;
          if (ts > max_ts) max_ts = ts;
        }
      } else {
        has_undated = true;
      }

      const size = metadata?.size_bytes ?? 0;

      if (size < min_size) min_size = size;
      if (size > max_size) max_size = size;

      flags |= metadata?.is_read ? FLAG_READ : FLAG_UNREAD;
      flags |= metadata?.is_starred ? FLAG_STARRED : FLAG_UNSTARRED;
      flags |= metadata?.has_attachments ? FLAG_ATTACHMENT : FLAG_NO_ATTACHMENT;
      flags |= item.is_trashed ? FLAG_TRASHED : FLAG_NOT_TRASHED;
      flags |= item.is_spam ? FLAG_SPAM : FLAG_NOT_SPAM;

      if (item.item_type) item_types.add(item.item_type);

      for (const label of item.labels ?? []) {
        tokens.add(label.token);
        names.add((label.name || "").toLowerCase());
      }
      for (const folder of item.folders ?? []) {
        tokens.add(folder.token);
        names.add((folder.name || "").toLowerCase());
      }
      for (const tag of item.tag_tokens ?? []) {
        tokens.add(tag);
      }

      if (!envelope) return;

      const from = normalize_envelope_from(envelope.from);

      collect_index_grams(envelope.subject || "", grams);
      collect_index_grams(from?.name || "", grams);
      collect_index_grams(from?.email || "", grams);

      const forwarding = resolve_forwarding_display(
        envelope.from,
        envelope.raw_headers,
      );

      if (forwarding) {
        collect_index_grams(forwarding.display_sender_name, grams);
        collect_index_grams(forwarding.display_sender_email, grams);
      }

      for (const recipient of [
        ...normalize_envelope_recipients(envelope.to),
        ...normalize_envelope_recipients(envelope.cc),
        ...normalize_envelope_recipients(envelope.bcc),
      ]) {
        collect_index_grams(recipient.name || "", grams);
        collect_index_grams(recipient.email, grams);
      }
    },
    finish() {
      const token_list = capped_list(tokens);
      const name_list = capped_list(names);

      return {
        summary: {
          min_ts,
          max_ts,
          has_dated,
          has_undated,
          min_size: min_size === Number.MAX_SAFE_INTEGER ? 0 : min_size,
          max_size,
          flags,
          item_types: [...item_types],
          tokens: token_list.list,
          names: name_list.list,
          tokens_complete: token_list.complete,
          names_complete: name_list.complete,
          ids: build_gram_filter(ids),
        },
        grams: build_gram_filter(grams),
      };
    },
  };
}

export function summarize_chunk(
  items: MailItem[],
  entries: SummarizableEntry[],
): { summary: ChunkSummary; grams: StoredGramFilter } {
  const summarizer = create_chunk_summarizer();

  for (let i = 0; i < items.length; i++) {
    summarizer.add(items[i], entries[i] ?? null);
  }

  return summarizer.finish();
}

function stored_id_filter(raw: unknown): StoredGramFilter | null {
  if (!raw || typeof raw !== "object") return null;

  const { bits, m } = raw as Record<string, unknown>;

  if (typeof bits !== "string" || typeof m !== "number") return null;

  return parse_gram_filter({ bits, m }) ? { bits, m } : null;
}

export function chunk_may_hold_id(
  summary: ChunkSummary | null | undefined,
  ids: Iterable<string>,
): boolean | null {
  const filter = parse_gram_filter(summary?.ids);

  if (!filter) return null;

  for (const id of ids) {
    if (gram_present(filter, id)) return true;
  }

  return false;
}

export function build_id_filter(ids: Iterable<string>): StoredGramFilter {
  return build_gram_filter(new Set(ids));
}

export function normalize_chunk_summary(raw: unknown): ChunkSummary | null {
  if (!raw || typeof raw !== "object") return null;

  const value = raw as Record<string, unknown>;
  const numbers = ["min_ts", "max_ts", "min_size", "max_size", "flags"];

  for (const field of numbers) {
    if (typeof value[field] !== "number") return null;
  }
  if (
    !Array.isArray(value.item_types) ||
    !Array.isArray(value.tokens) ||
    !Array.isArray(value.names)
  ) {
    return null;
  }

  const ids = stored_id_filter(value.ids);

  return {
    min_ts: value.min_ts as number,
    max_ts: value.max_ts as number,
    has_dated: !!value.has_dated,
    has_undated: !!value.has_undated,
    min_size: value.min_size as number,
    max_size: value.max_size as number,
    flags: value.flags as number,
    item_types: (value.item_types as unknown[]).filter(
      (v): v is string => typeof v === "string",
    ),
    tokens: (value.tokens as unknown[]).filter(
      (v): v is string => typeof v === "string",
    ),
    names: (value.names as unknown[]).filter(
      (v): v is string => typeof v === "string",
    ),
    tokens_complete: !!value.tokens_complete,
    names_complete: !!value.names_complete,
    ...(ids ? { ids } : {}),
  };
}

const IN_UNPRUNABLE_VALUES = new Set([
  "all",
  "anywhere",
  "archive",
  "archived",
  "snoozed",
]);

function in_operator_test(val: string): SummaryTest {
  return (summary) => {
    if (IN_UNPRUNABLE_VALUES.has(val)) return false;
    if (!summary.names_complete) return false;
    if (summary.names.some((name) => name.includes(val))) return false;

    if (val === "sent") return !summary.item_types.includes("sent");
    if (val === "drafts" || val === "draft") {
      return !summary.item_types.includes("draft");
    }
    if (val === "scheduled") return !summary.item_types.includes("scheduled");
    if (val === "trash") return !has_flag(summary.flags, FLAG_TRASHED);
    if (val === "spam") return !has_flag(summary.flags, FLAG_SPAM);
    if (val === "starred") return !has_flag(summary.flags, FLAG_STARRED);
    if (val === "inbox") {
      return !(
        summary.item_types.includes("received") &&
        has_flag(summary.flags, FLAG_NOT_TRASHED) &&
        has_flag(summary.flags, FLAG_NOT_SPAM)
      );
    }

    return true;
  };
}

function label_operator_test(
  val: string,
  label_name_to_tokens?: Map<string, string[]>,
): SummaryTest {
  const wanted_name = fold_search_text(val) || val;
  const exact: string[] = [];
  const prefix: string[] = [];

  if (label_name_to_tokens) {
    for (const [name, tokens] of label_name_to_tokens) {
      const folded = fold_search_text(name) || name.toLowerCase();

      if (folded === wanted_name) exact.push(...tokens);
      else if (folded.startsWith(wanted_name)) prefix.push(...tokens);
    }
  }

  const matching = exact.length > 0 ? exact : prefix;

  if (matching.length > 0) {
    const wanted = new Set(matching);

    return (summary) =>
      summary.tokens_complete &&
      !summary.tokens.some((token) => wanted.has(token));
  }

  return (summary) =>
    summary.names_complete &&
    !summary.names.some(
      (name) =>
        name.length > 0 &&
        (fold_search_text(name) || name).startsWith(wanted_name),
    );
}

function date_range_test(val: string): SummaryTest | null {
  const range = date_operator_range(val);

  if (!range) return null;

  return (summary) =>
    !summary.has_dated ||
    summary.max_ts < range.from ||
    summary.min_ts > range.to;
}

function operator_summary_test(
  op: ParsedOperator,
  label_name_to_tokens?: Map<string, string[]>,
): SummaryTest | null {
  const val = op.value.toLowerCase();

  switch (op.type) {
    case "has":
    case "filename":
    case "attachment":
      return (summary) => !has_flag(summary.flags, FLAG_ATTACHMENT);
    case "is":
      if (val === "unread")
        return (summary) => !has_flag(summary.flags, FLAG_UNREAD);
      if (val === "read")
        return (summary) => !has_flag(summary.flags, FLAG_READ);
      if (val === "starred")
        return (summary) => !has_flag(summary.flags, FLAG_STARRED);
      if (val === "unstarred")
        return (summary) => !has_flag(summary.flags, FLAG_UNSTARRED);

      return null;
    case "in":
      return null;
    case "before": {
      const target = date_boundary_local(op.value, false);

      if (!Number.isFinite(target)) return () => true;

      return (summary) => !summary.has_dated || summary.min_ts >= target;
    }
    case "after": {
      const target = date_boundary_local(op.value, false);

      if (!Number.isFinite(target)) return () => true;

      return (summary) => !summary.has_dated || summary.max_ts < target;
    }
    case "date":
      return date_range_test(val);
    case "larger": {
      const threshold = parse_size_value(op.value);

      if (threshold === null) return null;

      return (summary) => summary.max_size <= threshold;
    }
    case "smaller": {
      const threshold = parse_size_value(op.value);

      if (threshold === null) return null;

      return (summary) => summary.min_size >= threshold;
    }
    case "size": {
      const range = parse_size_range(op.value);

      if (!range) return null;

      return (summary) =>
        summary.max_size < range.min || summary.min_size > range.max;
    }
    case "label":
    case "folder":
      return label_operator_test(val, label_name_to_tokens);
    default:
      return null;
  }
}

function filter_summary_tests(filters: ChunkSkipFilters): SummaryTest[] {
  const tests: SummaryTest[] = [];

  if (filters.has_attachments === true) {
    tests.push((summary) => !has_flag(summary.flags, FLAG_ATTACHMENT));
  }
  if (filters.has_attachments === false) {
    tests.push((summary) => !has_flag(summary.flags, FLAG_NO_ATTACHMENT));
  }
  if (filters.is_starred === true) {
    tests.push((summary) => !has_flag(summary.flags, FLAG_STARRED));
  }
  if (filters.is_starred === false) {
    tests.push((summary) => !has_flag(summary.flags, FLAG_UNSTARRED));
  }
  if (filters.date_from) {
    const boundary = date_boundary_local(filters.date_from, false);

    if (Number.isFinite(boundary)) {
      tests.push(
        (summary) =>
          !summary.has_undated &&
          summary.has_dated &&
          summary.max_ts < boundary,
      );
    }
  }
  if (filters.date_to) {
    const boundary = date_boundary_local(filters.date_to, true);

    if (Number.isFinite(boundary)) {
      tests.push(
        (summary) =>
          !summary.has_undated &&
          summary.has_dated &&
          summary.min_ts > boundary,
      );
    }
  }

  return tests;
}

const ANY_OF_GRAM_OPERATOR_TYPES = new Set(["from", "to", "contact"]);

function name_or_address_grams(value: string): string[][] {
  return [value, ...saved_name_addresses(value)].map((text) => {
    const grams = new Set<string>();

    collect_grams(text, grams);

    return [...grams];
  });
}

export function build_chunk_skip_plan(input: ChunkSkipInput): ChunkSkipPlan {
  const tests: SummaryTest[] = [];
  const in_tests: SummaryTest[] = [];
  const required = new Set<string>();
  const alternatives = new Map<string, string[][]>();

  if (input.probe_terms) {
    for (const term of input.terms) {
      if (saved_name_addresses(term).length > 0) {
        alternatives.set(`term:${term}`, name_or_address_grams(term));
      } else {
        collect_grams(term, required);
      }
    }
  }

  for (const op of input.operators) {
    if (op.negated) continue;

    if (op.type === "subject") {
      collect_grams(op.value, required);
      continue;
    }

    if (ANY_OF_GRAM_OPERATOR_TYPES.has(op.type)) {
      const grams = name_or_address_grams(op.value);
      const group = alternatives.get(op.type);

      if (group) group.push(...grams);
      else alternatives.set(op.type, grams);
      continue;
    }

    if (op.type === "in") {
      in_tests.push(in_operator_test(op.value.toLowerCase()));
      continue;
    }

    const test = operator_summary_test(op, input.label_name_to_tokens);

    if (test) tests.push(test);
  }

  if (in_tests.length > 0) {
    tests.push((summary) => in_tests.every((test) => test(summary)));
  }

  if (input.filters) {
    tests.push(...filter_summary_tests(input.filters));
  }

  const required_grams = [...required];
  const any_of_groups = [...alternatives.values()].filter((group) =>
    group.every((grams) => grams.length > 0),
  );

  return {
    uses_summary: tests.length > 0,
    uses_grams: required_grams.length > 0 || any_of_groups.length > 0,
    skip_by_summary: (summary) => tests.some((test) => test(summary)),
    skip_by_grams: (filter) =>
      required_grams.some((gram) => !gram_present(filter, gram)) ||
      any_of_groups.some((group) =>
        group.every((grams) =>
          grams.some((gram) => !gram_present(filter, gram)),
        ),
      ),
  };
}
