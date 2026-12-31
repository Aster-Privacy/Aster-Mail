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
import type { DecryptedEnvelope, EmailCategory } from "@/types/email";
import type { TranslationKey } from "@/lib/i18n/types";
import type { PreviousCategoryState } from "@/services/crypto/mail_metadata_core";

import {
  secure_encrypt,
  secure_decrypt,
} from "@/services/crypto/secure_storage";
import {
  has_vault_in_memory,
  on_vault_cleared,
} from "@/services/crypto/memory_key_store";
import { get_current_account_id } from "@/services/account_manager";
import { clear_strikes, record_absences } from "@/services/absent_strikes";
import {
  get_mail_stats,
  list_mail_items,
  sync_mail_items,
  type MailItem,
} from "@/services/api/mail";
import { background_page_size } from "@/services/api/client/request_priority";
import {
  decrypt_mail_metadata,
  update_item_metadata,
  write_items_metadata,
} from "@/services/crypto/mail_metadata";
import {
  classify,
  CATEGORY_TABS,
  CLASSIFIER_VERSION,
  set_active_custom_categories,
  set_active_learned_senders,
} from "@/services/mail_categorizer";
import {
  is_learning_blocked,
  is_primary_locked_sender,
  type LearnGateSource,
} from "@/services/learned_sender_gate";
import { subscribe_learned_senders } from "@/services/learned_category_senders";
import {
  BUILTIN_CATEGORY_IDS,
  builtin_category_def,
  fold_builtin,
  is_custom_category_id,
  type CategoryIconKey,
  type CustomCategoryRule,
} from "@/data/category_catalog";
import { decrypt_envelope } from "@/hooks/email_list_helpers";
import { is_ratchet_body_text } from "@/services/crypto/ratchet_types";
import {
  emit_mail_item_updated,
  on_mail_event,
  MAIL_EVENTS,
} from "@/hooks/mail_events";
import {
  build_category_preview,
  MAX_PREVIEW_SENDER_CHARS,
  MAX_PREVIEW_SUBJECT_CHARS,
  type CategoryPreview,
} from "@/lib/category_preview_text";
import { envelope_display_sender } from "@/utils/forwarding_alias";
import { create_time_slicer, yield_to_browser } from "@/lib/scheduling";
import { create_background_slicer } from "@/lib/background_yield";
import { subscribe_page_resume } from "@/lib/page_resume";
import { release_on_version_change } from "@/lib/idb_release";
import { device_traces_erased } from "@/lib/device_erase_latch";
import {
  clear_all_read_intents,
  get_read_intent,
  scope_read_applies,
  settle_flag_intents,
} from "@/services/read_intent";
import {
  clear_removed_items,
  forget_removed_ids,
  is_recently_removed,
  note_removed_ids,
} from "@/services/removed_items";
import { is_spam_reportable } from "@/lib/utils";

const DB_NAME = "astermail_category_index";
const STORE_NAME = "indexes";
const BUILD_FETCH_SIZE = 150;
const BUILD_DECRYPT_CHUNK = 25;
export const BUILD_DECRYPT_BATCH = 8;
const BUILD_CAP = 50000;
const MAX_ENTRIES = 60000;
const CAP_TARGET = 50000;
const PERSIST_DEBOUNCE_MS = 1500;
const BUILD_PERSIST_INTERVAL_MS = 10_000;

export const FULL_BUILD_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const NOTIFY_THROTTLE_MS = 350;
const BUILD_NOTIFY_THROTTLE_MS = 2500;
export const ASYNC_DERIVE_MIN_ENTRIES = 1_500;
const DERIVE_STEP_MASK = 511;
const SORT_RUN = 4_096;
const MAX_DERIVE_RESTARTS = 3;
const RESYNC_DEBOUNCE_MS = 4000;
const RESYNC_MIN_INTERVAL_MS = 20000;
const LEGACY_DELETE_SYNC_TOKEN_PREFIX = "aster_delete_sync_token_";
const CHANGE_SYNC_TOKEN_PREFIX = "aster_change_sync_token_";
const CHANGE_SYNC_PAGE_SIZE = 100;
const CHANGE_SYNC_MAX_PAGES = 10;
const CHANGE_SYNC_OVERLAP_MS = 10_000;
const ENVELOPE_FETCH_BATCH = 25;
const NEW_ITEM_WAIT_MS = 700;
const SYNC_JOIN_MAX_AGE_MS = 2_000;
const ENVELOPE_JOIN_MAX_AGE_MS = 2_000;
const ENVELOPE_FETCH_DEADLINE_MS = 10_000;
const MAX_ENVELOPE_FETCH_RUNS = 3;
const MAX_ENVELOPE_RETRIES = 5;
const ENVELOPE_RETRY_BASE_MS = 2_000;
const INDEX_READY_TIMEOUT_MS = 300000;
const INDEX_READY_POLL_MS = 500;
const FUTURE_NEW_SKEW_MS = 15 * 60 * 1000;
// A build that makes no forward progress for this long is considered wedged
// (e.g. an in-flight request whose abort timer was frozen while the tab was
// backgrounded and never settled). Recovery paths may then supersede it
// instead of deferring forever to a dead `build_in_progress` latch.
const BUILD_STALE_MS = 90000;
const BUILD_FETCH_DEADLINE_MS = 75000;
const BUILD_RESUME_BASE_DELAY_MS = 5000;
const BUILD_RESUME_MAX_DELAY_MS = 120000;
const OPEN_DB_DEADLINE_MS = 10000;
const MAX_NEW_HEADS = 3;

export interface CategoryIndexEntry {
  id: string;
  thread_token?: string;
  message_ts: string;
  is_read: boolean;
  has_files?: boolean;
  category: EmailCategory;
  category_pinned?: boolean;
  is_pinned?: boolean;
  snoozed_until?: string;
  needs_reclassify?: boolean;
  source?: string;
  light_source?: string;
  sender_key?: string;
  learned?: string;
  system_locked?: boolean;
  spam_exempt?: boolean;
}

export interface CategoryCount {
  total: number;
  unread: number;
  new_count: number;
}

export type CategoryCounts = Partial<Record<EmailCategory, CategoryCount>>;

export type CategoryReadFilter = "all" | "unread" | "read" | "attachments";

interface PersistedIndex {
  entries: CategoryIndexEntry[];
  built_at_ms: number;
  fully_built: boolean;
  seen_ts?: Record<string, number>;
}

interface PersistedMeta {
  chunked: true;
  chunk_count: number;
  built_at_ms: number;
  fully_built: boolean;
  build_capped?: boolean;
  classifier_version?: number;
  entry_schema?: number;
  seen_ts?: Record<string, number>;
  build_checkpoint?: BuildCheckpoint;
  head_cursors?: string[];
  built_stamp?: string;
  full_build_ms?: number;
}

interface BuildCheckpoint {
  cursor: string;
  processed: number;
}

function parse_head_cursors(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((cursor): cursor is string => typeof cursor === "string")
    .slice(-MAX_HEAD_CURSORS);
}

function parse_build_checkpoint(value: unknown): BuildCheckpoint | null {
  if (!value || typeof value !== "object") return null;
  const { cursor, processed } = value as Record<string, unknown>;

  if (typeof cursor !== "string" || cursor.length === 0) return null;
  if (typeof processed !== "number" || !Number.isFinite(processed)) {
    return null;
  }

  return { cursor, processed: Math.max(0, Math.floor(processed)) };
}

const PERSIST_CHUNK_COUNT = 32;
const ENTRY_SCHEMA_VERSION = 4;
const COMPATIBLE_ENTRY_SCHEMAS = new Set([2, 3, ENTRY_SCHEMA_VERSION]);

const dirty_chunks = new Set<number>();
let previews_dirty = false;
let persist_running = false;
let persist_rerun = false;
let persist_failures = 0;

function chunk_of(id: string): number {
  let hash = 0;

  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }

  return hash % PERSIST_CHUNK_COUNT;
}

function chunk_record_key(account_key: string, index: number): string {
  return `${account_key}:c${index}`;
}

function preview_record_key(account_key: string): string {
  return `${account_key}:previews_v2`;
}

function legacy_preview_record_key(account_key: string): string {
  return `${account_key}:previews`;
}

function mark_dirty(id: string): void {
  dirty_chunks.add(chunk_of(id));
}

function mark_all_dirty(): void {
  for (let i = 0; i < PERSIST_CHUNK_COUNT; i++) {
    dirty_chunks.add(i);
  }
}

let active_account_id: string | null = null;
let index_generation = 0;
let entries_map: Map<string, CategoryIndexEntry> = new Map();
let fully_built = false;
let serving_previous_build = false;
let session_reconciled = false;
let files_pass_done = false;
let last_build_ms = 0;
let seen_ts: Record<string, number> = {};
let loaded_for_account: string | null = null;
let build_in_progress = false;
let build_capped = false;
let build_progress_ms = 0;
let build_processed = 0;
let build_token = 0;
let build_owner_token = 0;
let build_resumed = false;
let build_resume: BuildResumePoint | null = null;
let build_resume_timer: ReturnType<typeof setTimeout> | null = null;
let build_resume_failures = 0;
let build_checkpoint: BuildCheckpoint | null = null;
let resync_skip_throttle = false;
let arrival_baseline_token = -1;
let version = 0;
let sort_order: "asc" | "desc" = "desc";
let ensure_loaded_promise: Promise<boolean> | null = null;
let ensure_loaded_account: string | null = null;
let persist_timer: ReturnType<typeof setTimeout> | null = null;
let notify_timer: ReturnType<typeof setTimeout> | null = null;
let notify_due_ms = 0;
let resync_timer: ReturnType<typeof setTimeout> | null = null;
let resync_failures = 0;
let listeners_started = false;

const MAX_RESYNC_FAILURES = 5;
const GAP_REBUILD_MIN_INTERVAL_MS = 5 * 60 * 1000;
const MAX_HEAD_CURSORS = 8;
const MAX_HEAD_CATCH_UP_PAGES = 40;
const DRIFT_REBUILD_MIN_INTERVAL_MS = 30 * 60 * 1000;
const DRIFT_REBUILD_SESSION_LIMIT = 2;
const DRIFT_MIN_MISSING_THREADS = 25;
const DRIFT_MIN_MISSING_FRACTION = 0.1;

let last_gap_rebuild_ms = 0;
let head_cursors: string[] = [];
let head_catch_up: Promise<void> | null = null;
let drift_rebuilds = 0;

const BUILTIN_CATEGORY_ID_SET = new Set(BUILTIN_CATEGORY_IDS);

// The set of tabs actually rendered right now (built-ins the user enabled,
// plus their custom categories). Defaults to the classic 4-tab layout until
// use_inbox_categories pushes the real preference-derived list.
let active_tabs: string[] = [...(CATEGORY_TABS as readonly string[])];
let custom_categories: CustomCategoryRule[] = [];
let custom_categories_hash = hash_text("[]");
let built_custom_categories_key: string | null = null;
let built_stamp: string | null = null;
let full_build_ms = 0;
let full_builds_completed = 0;

interface BuildResumePoint {
  cursor: string;
  processed: number;
  seen: Set<string>;
  prebuild_ids: Set<string>;
  generation: number;
}

function cancel_build_resume(): void {
  if (build_resume_timer) {
    clearTimeout(build_resume_timer);
    build_resume_timer = null;
  }
  build_resume = null;
}

function reset_build_resume(): void {
  cancel_build_resume();
  build_resume_failures = 0;
}

function schedule_build_resume(point: BuildResumePoint): void {
  build_resume = point;
  if (build_resume_timer) clearTimeout(build_resume_timer);

  const delay = Math.min(
    BUILD_RESUME_BASE_DELAY_MS * 2 ** build_resume_failures,
    BUILD_RESUME_MAX_DELAY_MS,
  );

  build_resume_failures += 1;
  build_resume_timer = setTimeout(() => {
    build_resume_timer = null;
    if (fully_built || !build_resume) return;
    void build_index();
  }, delay);
}

export function set_active_tabs(tabs: string[]): void {
  const next = tabs.includes("primary") ? tabs : ["primary", ...tabs];

  if (
    next.length === active_tabs.length &&
    next.every((t, i) => t === active_tabs[i])
  ) {
    return;
  }

  active_tabs = next;
  derived = null;
  version += 1;
  notify();
}

export function get_active_tabs(): readonly string[] {
  return active_tabs;
}

export function set_custom_categories(rules: CustomCategoryRule[]): void {
  const rules_key = JSON.stringify(rules);

  custom_categories = rules;
  custom_categories_hash = hash_text(rules_key);
  set_active_custom_categories(rules);

  if (rules_key === built_custom_categories_key) return;

  void reconcile_custom_categories(rules_key).catch(() => undefined);
}

function current_build_stamp(): string {
  return hash_text(
    JSON.stringify([
      ENTRY_SCHEMA_VERSION,
      CLASSIFIER_VERSION,
      custom_categories_hash,
    ]),
  );
}

function is_stored_build_current(): boolean {
  return (
    fully_built &&
    entries_map.size > 0 &&
    built_stamp === current_build_stamp() &&
    now_ms() - full_build_ms < FULL_BUILD_MAX_AGE_MS
  );
}

async function reconcile_custom_categories(rules_key: string): Promise<void> {
  if (!has_vault_in_memory()) return;
  if (!(await ensure_loaded())) return;
  if (JSON.stringify(custom_categories) !== rules_key) return;

  if (is_stored_build_current()) {
    built_custom_categories_key = rules_key;

    return;
  }

  const build_was_running = build_in_progress;
  const builds_before = full_builds_completed;

  // Existing entries were classified with the previous rule set, so a full
  // reconcile is needed to pick up new/changed custom-category matches.
  await build_index({ force: true });

  if (
    !build_was_running &&
    full_builds_completed !== builds_before &&
    JSON.stringify(custom_categories) === rules_key
  ) {
    built_custom_categories_key = rules_key;
  }
}

// Maps a raw classify() result onto one of the currently active tabs, walking
// the built-in fold_target chain (e.g. Forums -> Updates -> Primary) until it
// lands on a tab the user actually has enabled. Disabled custom categories
// fold to Primary rather than disappearing silently.
function fold_category(raw: EmailCategory): EmailCategory {
  if (active_tabs.includes(raw)) return raw;

  if (is_custom_category_id(raw)) return "primary";

  if (!BUILTIN_CATEGORY_ID_SET.has(raw)) return "primary";

  let target = fold_builtin(raw);
  let guard = 0;

  while (!active_tabs.includes(target) && target !== "primary" && guard < 8) {
    target = fold_builtin(target);
    guard += 1;
  }

  return active_tabs.includes(target) ? target : "primary";
}

export function fold_to_active_tab(raw?: EmailCategory): EmailCategory {
  return raw ? fold_category(raw) : "primary";
}

export interface ActiveTabOption {
  id: string;
  icon: CategoryIconKey;
  label_key?: TranslationKey;
  name?: string;
}

export function get_active_tab_options(): ActiveTabOption[] {
  const options: ActiveTabOption[] = [];

  for (const id of active_tabs) {
    const builtin = builtin_category_def(id);

    if (builtin) {
      options.push({ id, icon: builtin.icon, label_key: builtin.label_key });
      continue;
    }

    const rule = custom_categories.find((candidate) => candidate.id === id);

    if (rule) options.push({ id, icon: rule.icon, name: rule.name });
  }

  return options;
}

const listeners = new Set<() => void>();
const in_flight_reclassify = new Map<string, boolean>();
const reclassify_promises = new Map<string, Promise<void>>();
const recent_reclassify_meta = new Map<string, string>();
const recent_pins = new Map<string, { category: EmailCategory; at: number }>();

const RECENT_PIN_GUARD_MS = 30000;

export function note_recent_pin(id: string, category: EmailCategory): void {
  recent_pins.set(id, { category, at: now_ms() });
  if (recent_pins.size > 500) {
    const oldest = recent_pins.keys().next().value;

    if (oldest) recent_pins.delete(oldest);
  }
}

export function clear_recent_pin(id: string): void {
  recent_pins.delete(id);
}

function pinned_category_for(id: string): EmailCategory | null {
  const pin = recent_pins.get(id);

  if (!pin) return null;
  if (now_ms() - pin.at >= RECENT_PIN_GUARD_MS) {
    recent_pins.delete(id);

    return null;
  }

  return pin.category;
}

function now_ms(): number {
  return new Date().getTime();
}

const ts_cache = new Map<string, number>();

function safe_ts(value: string | undefined): number {
  if (!value) return 0;
  const cached = ts_cache.get(value);

  if (cached !== undefined) return cached;
  if (ts_cache.size >= MAX_ENTRIES * 2) ts_cache.clear();
  const parsed = new Date(value).getTime();
  const ms = Number.isNaN(parsed) ? 0 : parsed;

  ts_cache.set(value, ms);

  return ms;
}

function open_db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    let settled = false;

    const fail = (reason: unknown): void => {
      if (settled) return;
      settled = true;
      reject(reason);
    };
    const succeed = (db: IDBDatabase): void => {
      if (settled) return;
      settled = true;
      resolve(db);
    };
    const timer = setTimeout(() => {
      fail(new Error("category_index_open_timeout"));
    }, OPEN_DB_DEADLINE_MS);

    let request: IDBOpenDBRequest;

    try {
      request = indexedDB.open(DB_NAME, 1);
    } catch (error) {
      clearTimeout(timer);
      fail(error);

      return;
    }

    request.onupgradeneeded = () => {
      try {
        const db = request.result;

        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      } catch (error) {
        clearTimeout(timer);
        fail(error);
      }
    };
    request.onblocked = () => {
      clearTimeout(timer);
      fail(new Error("category_index_open_blocked"));
    };
    request.onsuccess = () => {
      clearTimeout(timer);
      succeed(release_on_version_change(request.result));
    };
    request.onerror = () => {
      clearTimeout(timer);
      fail(request.error);
    };
  });
}

let batch_depth = 0;
let batch_pending = false;

export function batch_index_updates(run: () => void): void {
  batch_depth += 1;
  try {
    run();
  } finally {
    batch_depth -= 1;
    if (batch_depth === 0 && batch_pending) {
      batch_pending = false;
      notify();
    }
  }
}

function notify(): void {
  version += 1;
  if (batch_depth > 0) {
    batch_pending = true;

    return;
  }
  if (should_derive_async()) {
    schedule_async_derive();

    return;
  }
  emit_index_change();
}

function notify_soon(immediate = false): void {
  const delay = immediate
    ? 0
    : build_in_progress
      ? BUILD_NOTIFY_THROTTLE_MS
      : NOTIFY_THROTTLE_MS;

  const due_ms = now_ms() + delay;

  if (notify_timer) {
    if (notify_due_ms <= due_ms) return;
    clearTimeout(notify_timer);
  }

  notify_due_ms = due_ms;
  notify_timer = setTimeout(() => {
    notify_timer = null;
    notify();
  }, delay);
}

export function flush_pending_notify(): void {
  if (!notify_timer) return;
  clearTimeout(notify_timer);
  notify_timer = null;
  notify();
}

const MAX_PERSIST_RETRIES = 3;

function schedule_persist(): void {
  if (build_in_progress) {
    if (persist_timer) return;

    persist_timer = setTimeout(() => {
      persist_timer = null;
      void persist_now();
    }, BUILD_PERSIST_INTERVAL_MS);

    return;
  }

  if (persist_timer) {
    clearTimeout(persist_timer);
  }

  persist_timer = setTimeout(() => {
    persist_timer = null;
    void persist_now();
  }, PERSIST_DEBOUNCE_MS);
}

let persist_done: Promise<void> = Promise.resolve();

async function persist_now(): Promise<void> {
  if (device_traces_erased()) return;
  if (!active_account_id) return;
  if (loaded_for_account !== active_account_id) return;

  if (persist_running) {
    persist_rerun = true;

    return;
  }

  persist_running = true;

  let finish_persist = (): void => undefined;

  persist_done = new Promise<void>((resolve) => {
    finish_persist = resolve;
  });

  const account_key = active_account_id;
  const writing = Array.from(dirty_chunks);

  dirty_chunks.clear();

  try {
    const chunk_entries: CategoryIndexEntry[][] = writing.map(() => []);

    if (writing.length > 0) {
      const slot_by_chunk = new Map<number, number>();

      writing.forEach((chunk_index, slot) =>
        slot_by_chunk.set(chunk_index, slot),
      );

      const slicer = create_time_slicer();
      let step = 0;

      for (const entry of entries_map.values()) {
        if ((++step & DERIVE_STEP_MASK) === 0 && slicer.should_yield()) {
          await slicer.yield();
        }
        const slot = slot_by_chunk.get(chunk_of(entry.id));

        if (slot !== undefined) chunk_entries[slot].push(entry);
      }

      if (loaded_for_account !== account_key) return;
    }

    const meta: PersistedMeta = {
      chunked: true,
      chunk_count: PERSIST_CHUNK_COUNT,
      built_at_ms: last_build_ms,
      fully_built,
      build_capped,
      classifier_version: CLASSIFIER_VERSION,
      entry_schema: ENTRY_SCHEMA_VERSION,
      seen_ts,
      ...(build_checkpoint && !fully_built ? { build_checkpoint } : {}),
      ...(head_cursors.length > 0 ? { head_cursors } : {}),
      ...(built_stamp ? { built_stamp, full_build_ms } : {}),
    };
    const encrypted_meta = await secure_encrypt(JSON.stringify(meta));
    const writing_previews = previews_dirty;

    previews_dirty = false;

    const encrypted_previews = writing_previews
      ? await secure_encrypt(JSON.stringify(serialize_entry_previews()))
      : null;
    const encrypted_chunks: [number, string][] = [];

    for (let slot = 0; slot < writing.length; slot++) {
      encrypted_chunks.push([
        writing[slot],
        await secure_encrypt(JSON.stringify(chunk_entries[slot])),
      ]);
    }

    const db = await open_db();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);

      store.put(encrypted_meta, account_key);
      if (encrypted_previews) {
        store.put(encrypted_previews, preview_record_key(account_key));
      }
      for (const [chunk_index, blob] of encrypted_chunks) {
        store.put(blob, chunk_record_key(account_key, chunk_index));
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
    persist_failures = 0;
  } catch (e) {
    for (const chunk_index of writing) {
      dirty_chunks.add(chunk_index);
    }
    previews_dirty = true;
    persist_failures += 1;

    if (persist_failures <= MAX_PERSIST_RETRIES) {
      schedule_persist();
    }

    const is_quota =
      e instanceof DOMException && e.name === "QuotaExceededError";

    console.warn(
      `category_index: failed to persist index${is_quota ? " (quota exceeded)" : ""}`,
      e,
    );
  } finally {
    persist_running = false;

    if (persist_rerun) {
      persist_rerun = false;
      void persist_now();
    }
    finish_persist();
  }
}

async function flush_persist(): Promise<boolean> {
  await persist_now();
  while (persist_running) await persist_done;

  return !device_traces_erased() && persist_failures === 0;
}

function read_store_record(
  db: IDBDatabase,
  key: string,
): Promise<string | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).get(key);

    request.onsuccess = () => resolve(request.result as string | undefined);
    request.onerror = () => reject(request.error);
  });
}

function clean_seen_map(raw_seen: unknown): Record<string, number> {
  const clean_seen: Record<string, number> = Object.create(null);

  if (raw_seen && typeof raw_seen === "object") {
    for (const [tab, value] of Object.entries(
      raw_seen as Record<string, unknown>,
    )) {
      if (
        (BUILTIN_CATEGORY_ID_SET.has(tab) || is_custom_category_id(tab)) &&
        typeof value === "number" &&
        Number.isFinite(value)
      ) {
        clean_seen[tab] = value;
      }
    }
  }

  return clean_seen;
}

function collect_valid_entries(
  raw_entries: unknown,
  into: [string, CategoryIndexEntry][],
): void {
  if (!Array.isArray(raw_entries)) return;

  for (const e of raw_entries as CategoryIndexEntry[]) {
    if (e && typeof e.id === "string" && typeof e.message_ts === "string") {
      into.push([e.id, e]);
    }
  }
}

async function load_from_disk(
  account_id: string,
  connection: { released: boolean },
): Promise<void> {
  let db: IDBDatabase | null = null;
  const generation = index_generation;
  const superseded = (): boolean =>
    connection.released ||
    generation !== index_generation ||
    active_account_id !== account_id;

  try {
    db = release_on_version_change(await open_db(), () => {
      connection.released = true;
    });

    const encrypted = await read_store_record(db, account_id);

    if (!encrypted) return;
    if (superseded()) return;

    const decrypted = await secure_decrypt(encrypted);

    if (superseded()) return;

    // Defense in depth: the blob is HMAC-authenticated, but still validate the
    // decoded shape before trusting it. Build a null-prototype seen map keyed
    // only by known tabs, and accept only well-formed entries.
    const payload = JSON.parse(decrypted) as Partial<PersistedIndex> &
      Partial<PersistedMeta>;
    const valid_entries: [string, CategoryIndexEntry][] = [];

    let chunks_incomplete = false;
    let legacy_layout = false;

    if (payload.classifier_version !== CLASSIFIER_VERSION) return;

    if (payload.chunked === true) {
      const chunk_count =
        Number.isInteger(payload.chunk_count) &&
        (payload.chunk_count as number) > 0 &&
        (payload.chunk_count as number) <= 256
          ? (payload.chunk_count as number)
          : 0;

      if (chunk_count === 0) return;

      for (let i = 0; i < chunk_count; i++) {
        const encrypted_chunk = await read_store_record(
          db,
          chunk_record_key(account_id, i),
        );

        if (superseded()) return;

        if (!encrypted_chunk) {
          chunks_incomplete = true;
          continue;
        }

        let decrypted_chunk: string;

        try {
          decrypted_chunk = await secure_decrypt(encrypted_chunk);
        } catch {
          chunks_incomplete = true;
          continue;
        }

        if (superseded()) return;

        try {
          collect_valid_entries(JSON.parse(decrypted_chunk), valid_entries);
        } catch {
          chunks_incomplete = true;
        }
      }
    } else {
      if (!Array.isArray(payload.entries)) return;

      collect_valid_entries(payload.entries, valid_entries);
      legacy_layout = true;
    }

    const encrypted_previews = await read_store_record(
      db,
      preview_record_key(account_id),
    );

    let previews: unknown = null;

    if (superseded()) return;

    if (encrypted_previews) {
      const decrypted_previews = await secure_decrypt(encrypted_previews);

      if (superseded()) return;

      previews = JSON.parse(decrypted_previews);
    }

    if (previews !== null) hydrate_entry_previews(previews);
    if (legacy_layout) mark_all_dirty();
    entries_map = new Map(valid_entries);
    fully_built =
      payload.fully_built === true &&
      !chunks_incomplete &&
      typeof payload.entry_schema === "number" &&
      COMPATIBLE_ENTRY_SCHEMAS.has(payload.entry_schema);
    build_capped = payload.build_capped === true && !chunks_incomplete;
    built_stamp =
      fully_built && typeof payload.built_stamp === "string"
        ? payload.built_stamp
        : null;
    full_build_ms =
      typeof payload.full_build_ms === "number" ? payload.full_build_ms : 0;

    if (chunks_incomplete) {
      mark_all_dirty();
    }

    last_build_ms =
      typeof payload.built_at_ms === "number" ? payload.built_at_ms : 0;
    build_checkpoint = fully_built
      ? null
      : parse_build_checkpoint(payload.build_checkpoint);
    head_cursors = parse_head_cursors(payload.head_cursors);
    seen_ts = clean_seen_map(payload.seen_ts);
  } catch {
    return;
  } finally {
    db?.close();
  }
}

async function ensure_loaded(): Promise<boolean> {
  const started = index_generation;
  const account_id = await get_current_account_id();

  if (!account_id) return false;
  if (started !== index_generation && account_id !== active_account_id)
    return false;

  if (loaded_for_account === account_id) {
    active_account_id = account_id;

    return true;
  }

  // Deduplicate concurrent calls for the same account. Without this, two
  // simultaneous callers (e.g. React StrictMode or rapid auth state changes)
  // each increment build_token, which aborts the other caller's in-progress
  // build and leaves the index stuck in an unbuilt state.
  if (ensure_loaded_promise && ensure_loaded_account === account_id) {
    return ensure_loaded_promise;
  }

  const generation = ++index_generation;

  ensure_loaded_account = account_id;
  ensure_loaded_promise = (async (): Promise<boolean> => {
    try {
      build_token += 1;
      loaded_for_account = null;
      derived = null;
      build_capped = false;
      clear_entry_previews();
      active_account_id = account_id;
      entries_map = new Map();
      dirty_chunks.clear();
      fully_built = false;
      serving_previous_build = false;
      files_pass_done = false;
      session_reconciled = false;
      last_build_ms = 0;
      build_checkpoint = null;
      head_cursors = [];
      built_stamp = null;
      full_build_ms = 0;

      // Stamps recorded before hydration (the boot-time mark_category_seen)
      // must survive the disk load, or already-viewed tabs flash "new" again.
      const pre_load_seen = seen_ts;

      const connection = { released: false };

      seen_ts = {};
      await load_from_disk(account_id, connection);

      if (generation !== index_generation || active_account_id !== account_id)
        return false;
      if (connection.released) {
        seen_ts = pre_load_seen;

        return false;
      }

      for (const [tab, pending] of Object.entries(pre_load_seen)) {
        if (typeof pending === "number" && pending > (seen_ts[tab] ?? 0)) {
          seen_ts[tab] = pending;
        }
      }

      loaded_for_account = account_id;
      schedule_persist();
      notify();
      refresh_learned_entries();

      return true;
    } finally {
      if (
        generation === index_generation &&
        ensure_loaded_account === account_id
      ) {
        ensure_loaded_promise = null;
        ensure_loaded_account = null;
      }
    }
  })();

  return ensure_loaded_promise;
}

function apply_upsert(
  incoming: CategoryIndexEntry[],
  fetched_at?: number,
): boolean {
  let changed = false;

  for (const raw of incoming) {
    if (!raw.id) continue;
    const existing = entries_map.get(raw.id);

    if (!existing && is_recently_removed(raw.id)) continue;

    let entry = raw;

    if (existing?.sender_key && entry.sender_key === undefined) {
      entry = {
        ...entry,
        sender_key: existing.sender_key,
        learned: existing.learned,
      };
    }

    const intended =
      get_read_intent(raw.id, fetched_at, raw.is_read) ??
      (scope_read_applies(raw.message_ts, fetched_at) ? true : undefined);

    if (intended !== undefined && entry.is_read !== intended) {
      entry = { ...entry, is_read: intended };
    }

    if (!entry.system_locked && existing?.system_locked) {
      entry = { ...entry, system_locked: true };
    }

    const pinned_category = entry.system_locked
      ? null
      : pinned_category_for(raw.id);

    if (pinned_category && entry.category !== pinned_category) {
      entry = {
        ...entry,
        category: pinned_category,
        category_pinned: true,
        source: undefined,
        light_source: undefined,
      };
    }

    if (
      entry.system_locked &&
      (entry.category !== "primary" || entry.category_pinned)
    ) {
      entry = { ...entry, category: "primary", category_pinned: false };
    }

    if (
      !existing ||
      existing.category !== entry.category ||
      existing.is_read !== entry.is_read ||
      existing.message_ts !== entry.message_ts ||
      (existing.category_pinned ?? false) !==
        (entry.category_pinned ?? false) ||
      (existing.is_pinned ?? false) !== (entry.is_pinned ?? false) ||
      existing.has_files !== entry.has_files ||
      (existing.snoozed_until ?? "") !== (entry.snoozed_until ?? "") ||
      (existing.needs_reclassify ?? false) !==
        (entry.needs_reclassify ?? false) ||
      existing.source !== entry.source ||
      existing.light_source !== entry.light_source ||
      existing.sender_key !== entry.sender_key ||
      existing.learned !== entry.learned ||
      (existing.system_locked ?? false) !== (entry.system_locked ?? false)
    ) {
      entries_map.set(entry.id, entry);
      mark_dirty(entry.id);
      changed = true;
    }
  }

  return changed;
}

// Bounds memory over a long session: keep only the most recent CAP_TARGET
// entries once the map grows past MAX_ENTRIES (tabs care about recent mail).
function nth_largest(values: Float64Array, rank: number): number {
  const scratch = values.slice();
  const target = scratch.length - rank;
  let low = 0;
  let high = scratch.length - 1;

  while (low < high) {
    const pivot = scratch[(low + high) >>> 1];
    let left = low;
    let right = high;

    while (left <= right) {
      while (scratch[left] < pivot) left += 1;
      while (scratch[right] > pivot) right -= 1;
      if (left <= right) {
        const swap = scratch[left];

        scratch[left] = scratch[right];
        scratch[right] = swap;
        left += 1;
        right -= 1;
      }
    }
    if (target <= right) {
      high = right;
    } else if (target >= left) {
      low = left;
    } else {
      break;
    }
  }

  return scratch[target];
}

let cap_task: Promise<void> | null = null;

function enforce_cap(): void {
  if (build_in_progress) return;
  if (entries_map.size <= MAX_ENTRIES) return;
  if (cap_task) return;

  cap_task = run_enforce_cap()
    .catch(() => undefined)
    .finally(() => {
      cap_task = null;
    });
}

async function run_enforce_cap(): Promise<void> {
  const source = entries_map;
  const generation = index_generation;
  const slicer = create_time_slicer();
  const is_stale = () =>
    entries_map !== source ||
    index_generation !== generation ||
    build_in_progress;

  await yield_to_browser();
  if (is_stale() || source.size <= MAX_ENTRIES) return;

  const stamps = new Float64Array(source.size);
  let fill = 0;

  for (const entry of source.values()) {
    if (fill >= stamps.length) break;
    stamps[fill++] = safe_ts(entry.message_ts);
    if ((fill & DERIVE_STEP_MASK) === 0 && slicer.should_yield()) {
      await slicer.yield();
      if (is_stale()) return;
    }
  }

  if (fill <= CAP_TARGET) return;

  const filled = fill === stamps.length ? stamps : stamps.slice(0, fill);
  const cutoff = nth_largest(filled, CAP_TARGET);
  let above = 0;

  for (let i = 0; i < filled.length; i += 1) {
    if (filled[i] > cutoff) above += 1;
  }

  if (slicer.should_yield()) {
    await slicer.yield();
    if (is_stale()) return;
  }

  let ties_left = CAP_TARGET - above;
  let step = 0;
  let removed = 0;

  for (const [id, entry] of source) {
    const ts = safe_ts(entry.message_ts);

    if (ts < cutoff) {
      source.delete(id);
      removed += 1;
    } else if (ts === cutoff) {
      if (ties_left > 0) {
        ties_left -= 1;
      } else {
        source.delete(id);
        removed += 1;
      }
    }
    step += 1;
    if ((step & DERIVE_STEP_MASK) === 0 && slicer.should_yield()) {
      await slicer.yield();
      if (is_stale()) {
        if (entries_map === source && removed > 0) notify_soon();

        return;
      }
    }
  }

  if (removed === 0 || entries_map !== source) return;

  build_capped = true;
  fully_built = false;
  mark_all_dirty();
  schedule_persist();
  notify_soon();
}

export function get_index_generation(): number {
  return index_generation;
}

const MAX_ENTRY_PREVIEWS = 300;

const entry_previews = new Map<string, CategoryPreview>();
let preview_version = 0;

function serialize_entry_previews(): [string, string, string][] {
  const rows: [string, string, string][] = [];

  for (const [id, preview] of entry_previews) {
    rows.push([id, preview.sender, preview.subject]);
  }

  return rows;
}

function hydrate_entry_previews(payload: unknown): void {
  if (!Array.isArray(payload)) return;

  for (const row of payload) {
    if (!Array.isArray(row) || row.length !== 3) continue;

    const [id, sender, subject] = row;

    if (
      typeof id !== "string" ||
      typeof sender !== "string" ||
      typeof subject !== "string"
    ) {
      continue;
    }

    entry_previews.set(id, {
      sender: sender.slice(0, MAX_PREVIEW_SENDER_CHARS),
      subject: subject.slice(0, MAX_PREVIEW_SUBJECT_CHARS),
    });
  }

  while (entry_previews.size > MAX_ENTRY_PREVIEWS) {
    const oldest = entry_previews.keys().next().value;

    if (!oldest) break;
    entry_previews.delete(oldest);
  }

  preview_version += 1;
}

function remember_entry_preview(id: string, preview: CategoryPreview): void {
  const existing = entry_previews.get(id);

  entry_previews.delete(id);
  entry_previews.set(id, preview);

  while (entry_previews.size > MAX_ENTRY_PREVIEWS) {
    const oldest = entry_previews.keys().next().value;

    if (!oldest) break;
    entry_previews.delete(oldest);
  }

  if (
    existing?.sender === preview.sender &&
    existing?.subject === preview.subject
  ) {
    return;
  }

  preview_version += 1;
  previews_dirty = true;
  schedule_persist();
  notify_soon(!build_in_progress);
}

function forget_entry_preview(id: string): void {
  if (!entry_previews.delete(id)) return;

  preview_version += 1;
  previews_dirty = true;
  schedule_persist();
  notify_soon(!build_in_progress);
}

export function get_entry_preview(id: string): CategoryPreview | undefined {
  return entry_previews.get(id);
}

export function get_preview_version(): number {
  return preview_version;
}

export function clear_entry_previews(): void {
  entry_previews.clear();
  decoded_items.clear();
  previews_dirty = false;
  preview_version += 1;
}

export function upsert_entries(
  incoming: CategoryIndexEntry[],
  generation?: number,
  fetched_at?: number,
  immediate_notify = false,
): void {
  if (incoming.length === 0) return;
  if (generation !== undefined && generation !== index_generation) return;

  if (apply_upsert(incoming, fetched_at)) {
    enforce_cap();
    schedule_persist();
    notify_soon(immediate_notify);
  }
}

export function get_index_entries(ids: string[]): CategoryIndexEntry[] {
  const found: CategoryIndexEntry[] = [];

  for (const id of ids) {
    const entry = entries_map.get(id);

    if (entry) found.push({ ...entry });
  }

  return found;
}

export function set_ids_read(ids: string[], is_read: boolean): void {
  settle_flag_intents(ids, { is_read });

  let changed = false;

  for (const id of ids) {
    const entry = entries_map.get(id);

    if (entry && entry.is_read !== is_read) {
      entries_map.set(id, { ...entry, is_read });
      mark_dirty(id);
      changed = true;
    }
  }

  if (changed) {
    schedule_persist();
    notify();
  }
}

export function set_ids_pinned(ids: string[], is_pinned: boolean): void {
  let changed = false;

  for (const id of ids) {
    const entry = entries_map.get(id);

    if (entry && (entry.is_pinned ?? false) !== is_pinned) {
      entries_map.set(id, { ...entry, is_pinned });
      mark_dirty(id);
      changed = true;
    }
  }

  if (changed) {
    schedule_persist();
    notify();
  }
}

export function set_all_indexed_read(is_read: boolean): string[] {
  const changed: string[] = [];

  for (const [id, entry] of entries_map) {
    if (entry.is_read !== is_read) changed.push(id);
  }

  if (changed.length > 0) set_ids_read(changed, is_read);

  return changed;
}

export function mark_thread_read_entries(
  thread_token: string,
  skip_ids?: ReadonlySet<string>,
): void {
  if (!thread_token) return;

  let changed = false;

  const read_ids: string[] = [];

  for (const [id, entry] of entries_map) {
    if (skip_ids?.has(id)) continue;
    if (entry.thread_token === thread_token && !entry.is_read) {
      entries_map.set(id, { ...entry, is_read: true });
      mark_dirty(id);
      read_ids.push(id);
      changed = true;
    }
  }

  if (read_ids.length > 0) settle_flag_intents(read_ids, { is_read: true });

  if (changed) {
    schedule_persist();
    notify();
  }
}

export function get_thread_entry_ids(thread_token: string): string[] {
  if (!thread_token) return [];

  const ids: string[] = [];

  for (const [id, entry] of entries_map) {
    if (entry.thread_token === thread_token) ids.push(id);
  }

  return ids;
}

export function remove_thread_entries(thread_token: string): string[] {
  if (!thread_token) return [];

  const removed: string[] = [];

  for (const [id, entry] of entries_map) {
    if (entry.thread_token === thread_token) {
      entries_map.delete(id);
      mark_dirty(id);
      removed.push(id);
    }
  }

  if (removed.length > 0) {
    note_removed_ids(removed);
    if (should_derive_async()) drop_ids_from_derived(new Set(removed));
    schedule_persist();
    notify();
  }

  return removed;
}

const SUPPRESSION_TTL_MS = 60_000;

const suppressed_ids = new Map<string, number>();

export function suppress_ids(ids: string[]): void {
  let changed = false;

  for (const id of ids) {
    if (!entries_map.has(id)) continue;
    if (suppressed_ids.has(id)) continue;
    suppressed_ids.set(id, now_ms());
    changed = true;
  }

  if (changed) notify();
}

export function clear_suppressed_ids(): void {
  if (suppressed_ids.size === 0) return;
  suppressed_ids.clear();
  notify();
}

export function prune_expired_suppressions(): void {
  if (suppressed_ids.size === 0) return;

  const cutoff = now_ms() - SUPPRESSION_TTL_MS;
  let changed = false;

  for (const [id, suppressed_at] of suppressed_ids) {
    if (suppressed_at <= cutoff) {
      suppressed_ids.delete(id);
      changed = true;
    }
  }

  if (changed) notify();
}

const absent_strikes = new Map<string, number>();

export function clear_absent_strikes(ids: string[]): void {
  clear_strikes(absent_strikes, ids);
}

export function remove_ids_absent_from_server(ids: string[]): void {
  const confirmed = record_absences(absent_strikes, ids, (id) =>
    entries_map.has(id),
  );

  if (confirmed.length > 0) {
    remove_ids(confirmed);
  }
}

function drop_ids_from_derived(removed: ReadonlySet<string>): void {
  if (!derived || removed.size === 0) return;

  const current = derived;
  const counts: CategoryCounts = {};
  const pages = new Map<EmailCategory, string[]>();
  const unread_reps = new Set(current.unread_reps);

  for (const [tab, bucket] of Object.entries(current.counts)) {
    counts[tab as EmailCategory] = bucket ? { ...bucket } : bucket;
  }

  for (const [tab, list] of current.pages) {
    const kept = list.filter((id) => !removed.has(id));
    const bucket = counts[tab];

    if (bucket && kept.length !== list.length) {
      let unread_removed = 0;

      for (const id of list) {
        if (removed.has(id) && unread_reps.has(id)) unread_removed += 1;
      }
      bucket.total = Math.max(0, bucket.total - (list.length - kept.length));
      bucket.unread = Math.max(0, bucket.unread - unread_removed);
    }
    pages.set(tab, kept);
  }

  const file_reps = new Set(current.file_reps);

  for (const id of removed) {
    unread_reps.delete(id);
    file_reps.delete(id);
  }

  derived = { ...current, counts, pages, unread_reps, file_reps };
}

export function remove_ids(ids: string[]): void {
  let changed = false;
  const removed = new Set<string>();

  if (ids.length > 0) note_removed_ids(ids);

  for (const id of ids) {
    if (entries_map.delete(id)) {
      mark_dirty(id);
      removed.add(id);
      changed = true;
    }
  }

  const listed_only = listed_in_derived(ids.filter((id) => !removed.has(id)));

  if (!changed && listed_only.length === 0) return;

  for (const id of listed_only) removed.add(id);
  if (should_derive_async() || listed_only.length > 0) {
    drop_ids_from_derived(removed);
  }
  if (changed) schedule_persist();
  notify();
}

function listed_in_derived(ids: string[]): string[] {
  if (!derived || ids.length === 0) return [];

  const wanted = new Set(ids);
  const found: string[] = [];

  for (const list of derived.pages.values()) {
    for (const id of list) {
      if (wanted.delete(id)) found.push(id);
    }
    if (wanted.size === 0) break;
  }

  return found;
}

interface DerivedData {
  version: number;
  counts: CategoryCounts;
  pages: Map<EmailCategory, string[]>;
  unread_reps: Set<string>;
  file_reps: Set<string>;
  thread_reps: Map<string, string>;
  new_heads: Map<EmailCategory, string>;
  new_head_ids: Map<EmailCategory, string[]>;
}

let derived: DerivedData | null = null;

function empty_counts(): CategoryCounts {
  const counts: CategoryCounts = {};

  for (const tab of active_tabs) {
    counts[tab] = { total: 0, unread: 0, new_count: 0 };
  }

  return counts;
}

// Derived view (thread dedup, per-tab counts, pre-sorted page lists) is built
// in a single pass and cached per `version`, so repeated get_counts /
// get_page_ids calls during rendering are O(1) lookups, not O(n log n) rebuilds.
let thread_grouping = true;
let wake_timer: ReturnType<typeof setTimeout> | null = null;

export function set_thread_grouping(enabled: boolean): void {
  if (enabled === thread_grouping) return;
  thread_grouping = enabled;
  version += 1;
  notify();
}

function arm_wake_timer(deadline_ms: number): void {
  if (wake_timer) clearTimeout(wake_timer);
  const delay = Math.min(
    Math.max(deadline_ms - now_ms(), 0) + 1000,
    6 * 60 * 60 * 1000,
  );

  wake_timer = setTimeout(() => {
    wake_timer = null;
    version += 1;
    notify();
    refresh_woken_file_flags();
  }, delay);
}

function* sliced_sort<T>(
  list: T[],
  compare: (a: T, b: T) => number,
): Generator<void, T[], void> {
  if (list.length <= SORT_RUN) return list.sort(compare);

  let runs: T[][] = [];

  for (let start = 0; start < list.length; start += SORT_RUN) {
    runs.push(list.slice(start, start + SORT_RUN).sort(compare));
    yield;
  }

  while (runs.length > 1) {
    const merged: T[][] = [];

    for (let pair = 0; pair < runs.length; pair += 2) {
      const left = runs[pair];
      const right = runs[pair + 1];

      if (!right) {
        merged.push(left);
        continue;
      }

      const out: T[] = new Array(left.length + right.length);
      let x = 0;
      let y = 0;
      let k = 0;

      while (x < left.length && y < right.length) {
        out[k++] = compare(right[y], left[x]) < 0 ? right[y++] : left[x++];
        if ((k & DERIVE_STEP_MASK) === 0) yield;
      }
      while (x < left.length) out[k++] = left[x++];
      while (y < right.length) out[k++] = right[y++];
      merged.push(out);
    }
    runs = merged;
  }

  return runs[0];
}

function* derive_steps(): Generator<void, DerivedData, void> {
  const derive_version = version;
  let step = 0;
  const best = new Map<
    string,
    {
      entry: CategoryIndexEntry;
      ts: number;
      any_unread: boolean;
      any_files: boolean;
      pinned_category?: EmailCategory;
      pinned_ts: number;
      system_locked: boolean;
    }
  >();
  const derive_wall = now_ms();
  let earliest_wake = 0;

  for (const entry of entries_map.values()) {
    if ((++step & DERIVE_STEP_MASK) === 0) yield;
    if (suppressed_ids.has(entry.id)) continue;
    if (entry.snoozed_until) {
      const wake = safe_ts(entry.snoozed_until);

      if (wake > derive_wall) {
        if (earliest_wake === 0 || wake < earliest_wake) earliest_wake = wake;

        continue;
      }
    }
    const key =
      entry.thread_token && thread_grouping
        ? `t:${entry.thread_token}`
        : `i:${entry.id}`;
    const ts = safe_ts(entry.message_ts);
    const current = best.get(key);

    if (!current) {
      best.set(key, {
        entry,
        ts,
        any_unread: !entry.is_read,
        any_files: entry.has_files === true,
        pinned_category: entry.category_pinned ? entry.category : undefined,
        pinned_ts: entry.category_pinned ? ts : 0,
        system_locked: entry.system_locked === true,
      });

      continue;
    }

    current.any_unread = current.any_unread || !entry.is_read;
    current.any_files = current.any_files || entry.has_files === true;
    current.system_locked =
      current.system_locked || entry.system_locked === true;
    if (entry.category_pinned && ts >= current.pinned_ts) {
      current.pinned_category = entry.category;
      current.pinned_ts = ts;
    }
    if (ts > current.ts) {
      current.entry = entry;
      current.ts = ts;
    }
  }

  const counts = empty_counts();
  const grouped = new Map<
    EmailCategory,
    { id: string; ts: number; pinned: boolean }[]
  >();
  const unread_reps = new Set<string>();
  const file_reps = new Set<string>();
  const thread_reps = new Map<string, string>();
  const new_heads = new Map<EmailCategory, string>();
  const new_head_ts = new Map<EmailCategory, number>();
  const new_items = new Map<EmailCategory, { id: string; ts: number }[]>();
  const wall = derive_wall;

  for (const tab of active_tabs) {
    grouped.set(tab, []);
  }

  for (const [key, rep] of best) {
    if ((++step & DERIVE_STEP_MASK) === 0) yield;
    const tab = rep.system_locked
      ? "primary"
      : fold_category(rep.pinned_category ?? rep.entry.category);
    const bucket = counts[tab];
    const list = grouped.get(tab);

    if (!bucket || !list) continue;
    thread_reps.set(key, rep.entry.id);
    bucket.total += 1;
    if (rep.any_files) file_reps.add(rep.entry.id);
    if (rep.any_unread) {
      bucket.unread += 1;
      unread_reps.add(rep.entry.id);
      if (rep.ts > (seen_ts[tab] ?? 0) && rep.ts <= wall + FUTURE_NEW_SKEW_MS) {
        bucket.new_count += 1;
        if (rep.ts > (new_head_ts.get(tab) ?? 0)) {
          new_head_ts.set(tab, rep.ts);
          new_heads.set(tab, rep.entry.id);
        }
        const collected = new_items.get(tab);

        if (collected) {
          collected.push({ id: rep.entry.id, ts: rep.ts });
        } else {
          new_items.set(tab, [{ id: rep.entry.id, ts: rep.ts }]);
        }
      }
    }
    list.push({
      id: rep.entry.id,
      ts: rep.ts,
      pinned: rep.entry.is_pinned === true,
    });
  }

  const pages = new Map<EmailCategory, string[]>();

  const page_order = (
    a: { ts: number; pinned: boolean },
    b: { ts: number; pinned: boolean },
  ) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;

    return sort_order === "asc" ? a.ts - b.ts : b.ts - a.ts;
  };

  for (const [tab, list] of grouped) {
    const sorted = yield* sliced_sort(list, page_order);

    yield;
    pages.set(
      tab,
      sorted.map((item) => item.id),
    );
  }

  if (earliest_wake > 0) {
    arm_wake_timer(earliest_wake);
  } else if (wake_timer) {
    clearTimeout(wake_timer);
    wake_timer = null;
  }

  const new_head_ids = new Map<EmailCategory, string[]>();

  for (const [tab, list] of new_items) {
    const sorted = yield* sliced_sort(list, (a, b) => b.ts - a.ts);

    new_head_ids.set(
      tab,
      sorted.slice(0, MAX_NEW_HEADS).map((item) => item.id),
    );
  }

  return {
    version: derive_version,
    counts,
    pages,
    unread_reps,
    file_reps,
    thread_reps,
    new_heads,
    new_head_ids,
  };
}

function compute_derived(): DerivedData {
  const steps = derive_steps();

  for (;;) {
    const next = steps.next();

    if (next.done) return next.value;
  }
}

async function compute_derived_sliced(): Promise<DerivedData> {
  const slicer = create_time_slicer();
  const steps = derive_steps();

  for (;;) {
    const next = steps.next();

    if (next.done) return next.value;
    if (slicer.should_yield()) await slicer.yield();
  }
}

let derive_task: Promise<void> | null = null;
let derive_rerun = false;

function should_derive_async(): boolean {
  return entries_map.size >= ASYNC_DERIVE_MIN_ENTRIES;
}

function emit_index_change(): void {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      return;
    }
  });
  publish_inbox_unread();
}

async function run_async_derive(): Promise<void> {
  await yield_to_browser();

  for (let attempt = 0; ; attempt += 1) {
    if (derived && derived.version === version) break;

    const target = version;
    const source = entries_map;
    const result = await compute_derived_sliced();

    if (entries_map !== source) continue;
    if (version !== target) {
      if (attempt < MAX_DERIVE_RESTARTS) continue;
      derived = { ...result, version: target };
      derive_rerun = true;
      break;
    }

    version += 1;
    derived = { ...result, version };
    break;
  }

  emit_index_change();
}

function schedule_async_derive(): void {
  if (derive_task) {
    derive_rerun = true;

    return;
  }

  derive_task = run_async_derive()
    .catch(() => undefined)
    .finally(() => {
      derive_task = null;
      if (!derive_rerun) return;
      derive_rerun = false;
      if (derived && derived.version !== version) schedule_async_derive();
    });
}

function ensure_derived(): DerivedData {
  if (!derived || derived.version !== version) {
    if (derived && should_derive_async()) {
      schedule_async_derive();

      return derived;
    }
    derived = compute_derived();
  }

  return derived;
}

function ensure_fresh_derived(): DerivedData {
  if (!derived || derived.version !== version) {
    derived = compute_derived();
  }

  return derived;
}

export async function wait_for_derived(): Promise<void> {
  while (derive_task || cap_task) await (derive_task ?? cap_task);
}

export function get_counts(): CategoryCounts {
  return ensure_derived().counts;
}

export function has_unknown_file_flags(): boolean {
  if (files_pass_done || is_stored_build_current()) return false;

  for (const entry of entries_map.values()) {
    if (entry.has_files === undefined) return true;
  }

  return false;
}

export function is_index_reconciled(): boolean {
  return loaded_for_account !== null && session_reconciled;
}

function inbox_unread_total(current: () => DerivedData): number | null {
  if (!is_index_reconciled()) return null;
  if (!fully_built || build_in_progress || build_capped) return null;

  let total = 0;

  for (const bucket of Object.values(current().counts)) {
    total += bucket?.unread ?? 0;
  }

  return total;
}

export function get_inbox_unread_total(): number | null {
  return inbox_unread_total(ensure_derived);
}

async function settled_inbox_unread_total(): Promise<number | null> {
  await wait_for_derived();

  return inbox_unread_total(ensure_fresh_derived);
}

let published_unread_total: number | null = null;
let unread_server_offset = 0;
let published_unread_account: string | null = null;
let unread_hold_started_at = 0;
let unread_hold_timer: ReturnType<typeof setTimeout> | null = null;

const UNREAD_HOLD_MAX_MS = 60_000;

function should_hold_published_unread(total: number | null): boolean {
  if (total !== null || published_unread_total === null) return false;
  if (loaded_for_account === null || build_capped) return false;
  if (loaded_for_account !== published_unread_account) return false;
  if (!build_in_progress && fully_built && session_reconciled) return false;

  const now = Date.now();

  if (unread_hold_started_at === 0) unread_hold_started_at = now;
  if (now - unread_hold_started_at >= UNREAD_HOLD_MAX_MS) return false;

  if (unread_hold_timer === null) {
    unread_hold_timer = setTimeout(
      () => {
        unread_hold_timer = null;
        publish_inbox_unread();
      },
      UNREAD_HOLD_MAX_MS - (now - unread_hold_started_at),
    );
  }

  return true;
}

function publish_inbox_unread(): void {
  if (derived && derived.version !== version && should_derive_async()) {
    schedule_async_derive();

    return;
  }
  const indexed_total = get_inbox_unread_total();
  const total =
    indexed_total === null
      ? null
      : Math.max(0, indexed_total + unread_server_offset);

  if (should_hold_published_unread(total)) return;

  unread_hold_started_at = 0;

  if (unread_hold_timer !== null) {
    clearTimeout(unread_hold_timer);
    unread_hold_timer = null;
  }

  if (total === published_unread_total) return;

  published_unread_total = total;
  published_unread_account = total === null ? null : loaded_for_account;

  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(MAIL_EVENTS.INBOX_UNREAD_INDEXED, { detail: { total } }),
  );
}

export function get_new_heads(): ReadonlyMap<EmailCategory, string> {
  return ensure_derived().new_heads;
}

export function get_new_head_ids(): ReadonlyMap<EmailCategory, string[]> {
  return ensure_derived().new_head_ids;
}

export function is_index_loaded(): boolean {
  return loaded_for_account !== null;
}

export function mark_category_seen(category: EmailCategory): void {
  // Stamp "seen" at the client clock, and absorb only entries whose timestamp
  // is at or before now. message_ts is derived from the sender-controlled Date
  // header, so a single future-dated message must NOT push the stamp forward -
  // that would blind the "new" badge to genuinely new mail arriving later.
  const wall = now_ms();
  let newest_seen_ts = 0;

  for (const entry of entries_map.values()) {
    if (fold_category(entry.category) !== category) continue;
    const ts = safe_ts(entry.message_ts);

    if (ts <= wall && ts > newest_seen_ts) newest_seen_ts = ts;
  }

  const stamp = Math.max(wall, newest_seen_ts);

  if ((seen_ts[category] ?? 0) >= stamp) return;
  seen_ts[category] = stamp;
  version += 1;
  schedule_persist();
  notify_soon();
}

// Multi-category form of mark_category_seen, folding one pass over the index
// instead of one per category. The ts <= wall guard below carries the same
// weight as it does there: message_ts comes from the sender-controlled Date
// header, so a future-dated message must never push the stamp forward.
//
// at_ms stamps with the wall clock captured when the user acted rather than
// when this runs, so a caller may defer the scan off an interaction frame
// without absorbing mail that arrived during the delay. It is clamped to now
// for the same reason the ts <= wall guard exists: a stamp in the future would
// blind the "new" badge to genuinely new mail.
export function mark_categories_seen(
  categories: readonly EmailCategory[],
  at_ms?: number,
): void {
  const unique = Array.from(new Set(categories));

  if (unique.length === 0) return;

  const current = now_ms();
  const wall = at_ms === undefined ? current : Math.min(at_ms, current);
  const newest_seen_ts = new Map<EmailCategory, number>(
    unique.map((cat) => [cat, 0]),
  );

  for (const entry of entries_map.values()) {
    const cat = fold_category(entry.category);
    const current = newest_seen_ts.get(cat);

    if (current === undefined) continue;

    const ts = safe_ts(entry.message_ts);

    if (ts <= wall && ts > current) newest_seen_ts.set(cat, ts);
  }

  let changed = false;

  for (const cat of unique) {
    const stamp = Math.max(wall, newest_seen_ts.get(cat) ?? 0);

    if ((seen_ts[cat] ?? 0) >= stamp) continue;

    seen_ts[cat] = stamp;
    changed = true;
  }

  if (!changed) return;
  version += 1;
  schedule_persist();
  notify_soon();
}

export function get_page_ids(
  category: EmailCategory,
  page: number,
  page_size: number,
  read_filter: CategoryReadFilter = "all",
  kept_ids?: ReadonlySet<string>,
  skip?: (id: string) => boolean,
): string[] {
  const listed = filter_category_ids(category, read_filter, kept_ids);
  const ids = skip ? listed.filter((id) => !skip(id)) : listed;
  const start = page * page_size;

  return ids.slice(start, start + page_size);
}

export function get_category_total(
  category: EmailCategory,
  read_filter: CategoryReadFilter = "all",
  kept_ids?: ReadonlySet<string>,
  skip?: (id: string) => boolean,
): number {
  const total = listed_category_total(category, read_filter, kept_ids);

  if (!skip) return total;

  const skipped = filter_category_ids(category, read_filter, kept_ids).filter(
    skip,
  ).length;

  return Math.max(0, total - skipped);
}

function listed_category_total(
  category: EmailCategory,
  read_filter: CategoryReadFilter,
  kept_ids?: ReadonlySet<string>,
): number {
  if (read_filter === "attachments") {
    return filter_category_ids(category, read_filter).length;
  }
  if (read_filter !== "all" && kept_ids && kept_ids.size > 0) {
    return filter_category_ids(category, read_filter, kept_ids).length;
  }

  const counts = ensure_derived().counts[category];

  if (!counts) return 0;
  if (read_filter === "unread") return counts.unread;
  if (read_filter === "read") return Math.max(0, counts.total - counts.unread);

  return counts.total;
}

function filter_category_ids(
  category: EmailCategory,
  read_filter: CategoryReadFilter,
  kept_ids?: ReadonlySet<string>,
): string[] {
  const current = ensure_derived();
  const all_ids = current.pages.get(category) ?? [];

  if (read_filter === "all") return all_ids;
  if (read_filter === "attachments") {
    return all_ids.filter((id) => current.file_reps.has(id));
  }
  const wants_unread = read_filter === "unread";

  return all_ids.filter(
    (id) =>
      current.unread_reps.has(id) === wants_unread ||
      kept_ids?.has(id) === true,
  );
}

export function is_representative_unread(id: string): boolean {
  return ensure_derived().unread_reps.has(id);
}

export function get_category_action_ids(
  category: EmailCategory,
  excluded_ids: readonly string[] = [],
): {
  rep_ids: string[];
  all_ids: string[];
} {
  const page_ids = ensure_fresh_derived().pages.get(category) ?? [];
  const excluded = new Set(excluded_ids);
  const rep_ids =
    excluded.size === 0 ? page_ids : page_ids.filter((id) => !excluded.has(id));
  const rep_set = new Set(rep_ids);
  const thread_tokens = new Set<string>();

  if (thread_grouping) {
    for (const id of rep_ids) {
      const entry = entries_map.get(id);

      if (entry?.thread_token) thread_tokens.add(entry.thread_token);
    }
  }

  const all_ids: string[] = [];

  for (const [id, entry] of entries_map) {
    if (rep_set.has(id)) {
      all_ids.push(id);
    } else if (entry.thread_token && thread_tokens.has(entry.thread_token)) {
      all_ids.push(id);
    }
  }

  return { rep_ids: [...rep_ids], all_ids };
}

export function is_index_capped(): boolean {
  return build_capped;
}

export function get_thread_rep_id(id: string): string | null {
  const entry = entries_map.get(id);

  if (!entry) return null;
  const key = entry.thread_token ? `t:${entry.thread_token}` : `i:${entry.id}`;

  return ensure_derived().thread_reps.get(key) ?? null;
}

export function get_arrival_reply_state(id: string): boolean | null {
  if (!id) return null;

  const entry = entries_map.get(id);

  if (!entry) return null;
  if (!entry.thread_token) return false;

  for (const [other_id, other] of entries_map) {
    if (other_id === id) continue;
    if (other.thread_token === entry.thread_token) return true;
  }

  return false;
}

export function get_arrival_category(id: string): EmailCategory | null {
  if (!id) return null;

  return entries_map.get(id)?.category ?? null;
}

export interface ArrivalCategoryState {
  category: EmailCategory;
  provisional: boolean;
}

export function get_arrival_category_state(
  id: string,
): ArrivalCategoryState | null {
  if (!id) return null;

  const entry = entries_map.get(id);

  if (!entry || !entry.category) return null;

  return {
    category: entry.category,
    provisional: entry.needs_reclassify === true,
  };
}

export function thread_has_unread_entries(
  thread_token: string,
  exclude?: string | ReadonlySet<string>,
): boolean {
  if (!thread_token) return false;

  for (const [id, entry] of entries_map) {
    if (entry.thread_token !== thread_token) continue;
    if (entry.is_read) continue;
    if (typeof exclude === "string" ? id === exclude : exclude?.has(id))
      continue;

    return true;
  }

  return false;
}

export function reconcile_server_read(
  rows: { id: string; is_read?: boolean }[],
): void {
  let changed = false;

  for (const row of rows) {
    if (row.is_read !== true) continue;
    if (get_read_intent(row.id) === false) continue;
    const entry = entries_map.get(row.id);

    if (entry && !entry.is_read) {
      entries_map.set(row.id, { ...entry, is_read: true });
      mark_dirty(row.id);
      changed = true;
    }
  }

  if (changed) {
    schedule_persist();
    notify();
  }
}

const sibling_verify_at = new Map<string, number>();
const SIBLING_VERIFY_COOLDOWN_MS = 60000;
const SIBLING_VERIFY_MAP_CAP = 5000;

export function reconcile_unread_thread_siblings(
  rows: { id: string; is_read?: boolean }[],
): void {
  const read_tokens = new Set<string>();
  const row_ids = new Set<string>();

  for (const row of rows) {
    row_ids.add(row.id);
    if (row.is_read !== true) continue;
    const token = entries_map.get(row.id)?.thread_token;

    if (token) read_tokens.add(token);
  }

  if (read_tokens.size === 0) return;

  const wall = now_ms();
  const stale_ids: string[] = [];

  for (const [id, entry] of entries_map) {
    if (entry.is_read) continue;
    if (row_ids.has(id)) continue;
    if (!entry.thread_token || !read_tokens.has(entry.thread_token)) continue;
    const verified = sibling_verify_at.get(id);

    if (verified && wall - verified < SIBLING_VERIFY_COOLDOWN_MS) continue;
    sibling_verify_at.set(id, wall);
    stale_ids.push(id);
  }

  if (sibling_verify_at.size > SIBLING_VERIFY_MAP_CAP) {
    for (const [id, ts] of sibling_verify_at) {
      if (wall - ts >= SIBLING_VERIFY_COOLDOWN_MS) {
        sibling_verify_at.delete(id);
      }
    }
  }

  if (stale_ids.length > 0) {
    reindex_ids(stale_ids);
  }
}

export function is_fully_built(): boolean {
  return fully_built;
}

export function is_build_in_progress(): boolean {
  return build_in_progress;
}

export function get_index_entry_count(): number {
  return entries_map.size;
}

export function are_counts_partial(): boolean {
  return build_in_progress && last_build_ms === 0;
}

export function is_serving_previous_build(): boolean {
  return serving_previous_build && entries_map.size > 0;
}

export function is_index_settled(): boolean {
  if (!fully_built || build_in_progress) return false;
  if (entries_map.size > 0) return true;

  return last_build_ms > 0 && session_reconciled;
}

// True when a build claims to be running but has made no progress for longer
// than BUILD_STALE_MS. Used to distinguish a healthy (slow) build from one that
// has wedged behind a dead request, so callers can recover instead of waiting
// on a latch that will never clear without a page reload.
export function is_build_stalled(): boolean {
  return build_in_progress && now_ms() - build_progress_ms > BUILD_STALE_MS;
}

export function get_build_processed(): number {
  return build_processed;
}

export type IndexReadyOutcome = "ready" | "capped" | "stalled" | "timeout";

export async function wait_for_index_ready(options?: {
  timeout_ms?: number;
  on_progress?: (processed: number) => void;
}): Promise<IndexReadyOutcome> {
  if (is_index_capped()) return "capped";
  if (is_index_settled()) return "ready";

  const timeout_ms = options?.timeout_ms ?? INDEX_READY_TIMEOUT_MS;
  const started_at = now_ms();

  if (!build_in_progress) void build_index();

  return await new Promise<IndexReadyOutcome>((resolve) => {
    let settled = false;
    let unsubscribe: () => void = () => {};
    let poll: ReturnType<typeof setInterval> | null = null;

    const finish = (outcome: IndexReadyOutcome): void => {
      if (settled) return;
      settled = true;
      unsubscribe();
      if (poll) clearInterval(poll);
      resolve(outcome);
    };

    const check = (): void => {
      options?.on_progress?.(build_processed);

      if (is_index_capped()) {
        finish("capped");

        return;
      }
      if (is_index_settled()) {
        finish("ready");

        return;
      }
      if (is_build_stalled()) {
        finish("stalled");

        return;
      }
      if (now_ms() - started_at > timeout_ms) finish("timeout");
    };

    unsubscribe = subscribe(check);
    poll = setInterval(check, INDEX_READY_POLL_MS);
    check();
  });
}

export function get_version(): number {
  return version;
}

export function set_sort_order(order: "asc" | "desc"): void {
  if (order === sort_order) return;
  sort_order = order;
  notify();
}

export function get_sort_order(): "asc" | "desc" {
  return sort_order;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

// Inbox membership is decided by the SERVER columns the API returns, never by
// the encrypted metadata blob. The blob can lag a server-side move (archive,
// trash, spam, snooze) and a stale blob would otherwise resurrect mail that
// has already left the inbox. Labels/folders mirror the server inbox filter.
function is_item_moved_out(item: MailItem): boolean {
  if (
    item.is_archived === true ||
    item.is_trashed === true ||
    item.is_spam === true
  ) {
    return true;
  }
  if ((item.labels?.length ?? 0) > 0 || (item.folders?.length ?? 0) > 0) {
    return true;
  }

  return false;
}

export function is_item_outside_inbox(item: MailItem): boolean {
  if (is_item_moved_out(item)) return true;
  if (item.snoozed_until) {
    const wake_ms = safe_ts(item.snoozed_until);

    if (wake_ms > now_ms()) return true;
  }

  return false;
}

type ItemIndexResult =
  | { kind: "upsert"; entry: CategoryIndexEntry }
  | { kind: "remove" }
  | { kind: "keep" };

const MAX_DECODED_ITEMS = 300;

interface DecodedItem {
  envelope: string;
  key: string;
  custom_categories: CustomCategoryRule[];
  entry: CategoryIndexEntry;
  sealed_body: boolean;
}

const decoded_items = new Map<string, DecodedItem>();

function decoded_item_key(item: MailItem): string {
  return JSON.stringify([
    item.envelope_nonce,
    item.encrypted_metadata ?? null,
    item.metadata_nonce ?? null,
    item.metadata_version ?? null,
    item.rule_category ?? null,
    item.system_origin ?? null,
    item.is_external,
    item.is_read === undefined,
    item.is_pinned === undefined,
  ]);
}

function remember_decoded_item(
  item: MailItem,
  entry: CategoryIndexEntry,
  rules: CustomCategoryRule[],
  sealed_body: boolean,
): void {
  decoded_items.delete(item.id);
  decoded_items.set(item.id, {
    envelope: item.encrypted_envelope,
    key: decoded_item_key(item),
    custom_categories: rules,
    entry,
    sealed_body,
  });

  while (decoded_items.size > MAX_DECODED_ITEMS) {
    const oldest = decoded_items.keys().next().value;

    if (!oldest) break;
    decoded_items.delete(oldest);
  }
}

function refresh_item_fields(
  base: CategoryIndexEntry,
  item: MailItem,
): CategoryIndexEntry {
  const snoozed_until =
    item.snoozed_until && safe_ts(item.snoozed_until) > now_ms()
      ? item.snoozed_until
      : undefined;
  const entry: CategoryIndexEntry = {
    ...base,
    thread_token: item.thread_token,
    message_ts: item.message_ts || item.created_at,
    is_read: item.is_read ?? base.is_read,
    is_pinned: item.is_pinned ?? base.is_pinned,
    has_files: item.has_attachments ?? base.has_files,
  };

  if (snoozed_until) entry.snoozed_until = snoozed_until;
  else delete entry.snoozed_until;

  return entry;
}

function reuse_decoded_item(item: MailItem): CategoryIndexEntry | null {
  const decoded = decoded_items.get(item.id);
  const existing = entries_map.get(item.id);
  const preview = entry_previews.get(item.id);

  if (!decoded || !existing) return null;
  if (!preview && !decoded.sealed_body) return null;
  if (existing.needs_reclassify) return null;
  if (decoded.custom_categories !== custom_categories) return null;
  if (decoded.envelope !== item.encrypted_envelope) return null;
  if (decoded.key !== decoded_item_key(item)) return null;
  if (learned_is_stale(existing)) return null;

  if (decoded.sealed_body) forget_entry_preview(item.id);
  else if (preview) remember_entry_preview(item.id, preview);

  return refresh_item_fields(decoded.entry, item);
}

const SOURCE_ENVELOPE_TAIL = 64;

function hash_text(input: string): string {
  let h1 = 0x6a09e667;
  let h2 = 0xbb67ae85;
  let h3 = 0x3c6ef372;
  let h4 = 0xa54ff53a;

  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);

    h1 = h2 ^ Math.imul(h1 ^ c, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ c, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ c, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ c, 2716044179);
  }

  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  h1 ^= h2 ^ h3 ^ h4;
  h2 ^= h1;
  h3 ^= h1;
  h4 ^= h1;

  return [h1, h2, h3, h4].map((h) => (h >>> 0).toString(36)).join(".");
}

function item_source(item: MailItem, rules_hash: string): string {
  return hash_text(
    JSON.stringify([
      CLASSIFIER_VERSION,
      rules_hash,
      decoded_item_key(item),
      item.encrypted_envelope.length,
      item.encrypted_envelope.slice(-SOURCE_ENVELOPE_TAIL),
    ]),
  );
}

function light_source(item: MailItem, rules_hash: string): string {
  return hash_text(
    JSON.stringify([CLASSIFIER_VERSION, rules_hash, decoded_item_key(item)]),
  );
}

type LightResult =
  | { kind: "remove" }
  | { kind: "upsert"; entry: CategoryIndexEntry }
  | { kind: "fetch" };

export function carries_envelope(item: MailItem): boolean {
  return (
    item.payload_unavailable === true ||
    (typeof item.encrypted_envelope === "string" &&
      item.encrypted_envelope.length > 0)
  );
}

function light_refresh(item: MailItem): LightResult {
  if (is_item_moved_out(item)) return { kind: "remove" };

  const existing = entries_map.get(item.id);

  if (!existing || existing.needs_reclassify) return { kind: "fetch" };
  if (learned_is_stale(existing)) return { kind: "fetch" };
  if (existing.light_source !== light_source(item, custom_categories_hash)) {
    return { kind: "fetch" };
  }

  return { kind: "upsert", entry: refresh_item_fields(existing, item) };
}

let learned_by_key = new Map<string, string>();
let learned_by_email = new Map<string, string>();
let learned_known = false;

function learned_sender_key(email: string): string {
  return hash_text(email.trim().toLowerCase());
}

function learned_gate_source(
  envelope: DecryptedEnvelope,
  item: MailItem,
): LearnGateSource {
  return {
    ...item,
    sender_verification: envelope.sender_verification,
  };
}

function learned_senders_for(
  envelope: DecryptedEnvelope,
  item: MailItem,
): ReadonlyMap<string, string> {
  if (learned_known) return learned_by_email;

  const email = (envelope.from?.email || "").trim().toLowerCase();
  const existing = entries_map.get(item.id);

  if (
    !email ||
    !existing?.learned ||
    existing.sender_key !== learned_sender_key(email)
  ) {
    return new Map();
  }

  return new Map([[email, existing.learned]]);
}

function learned_fields_for(
  envelope: DecryptedEnvelope,
  item: MailItem,
  learned_senders: ReadonlyMap<string, string>,
): Pick<CategoryIndexEntry, "sender_key" | "learned"> {
  const email = (envelope.from?.email || "").trim().toLowerCase();

  if (!email) return {};
  if (is_learning_blocked(email, learned_gate_source(envelope, item))) {
    return {};
  }

  const learned = learned_senders.get(email);

  return learned
    ? { sender_key: learned_sender_key(email), learned }
    : { sender_key: learned_sender_key(email) };
}

function learned_is_stale(entry: CategoryIndexEntry): boolean {
  if (!learned_known) return false;
  if (!entry.sender_key || entry.category_pinned) return false;

  return entry.learned !== learned_by_key.get(entry.sender_key);
}

export function reset_learned_index_state(): void {
  forget_learned_senders();
}

export function is_learned_index_known(): boolean {
  return learned_known;
}

function refresh_learned_entries(): void {
  if (!learned_known) return;

  const stale: string[] = [];

  for (const entry of entries_map.values()) {
    if (entry.needs_reclassify) continue;
    if (learned_is_stale(entry)) stale.push(entry.id);
  }

  if (stale.length === 0) return;

  for (const id of stale) decoded_items.delete(id);

  reindex_ids(stale);
}

export function set_learned_senders(
  list: readonly { sender: string; category: string }[],
): void {
  const by_email = new Map<string, string>();
  const by_key = new Map<string, string>();

  for (const entry of list) {
    const email = entry.sender.trim().toLowerCase();

    if (!email || by_email.has(email)) continue;
    by_email.set(email, entry.category);
    by_key.set(learned_sender_key(email), entry.category);
  }

  const unchanged =
    learned_known &&
    by_key.size === learned_by_key.size &&
    Array.from(by_key).every(
      ([key, category]) => learned_by_key.get(key) === category,
    );

  learned_known = true;
  set_active_learned_senders(by_email);
  learned_by_email = by_email;
  learned_by_key = by_key;

  if (unchanged) return;

  refresh_learned_entries();
}

function forget_learned_senders(): void {
  learned_by_key = new Map();
  learned_by_email = new Map();
  learned_known = false;
  set_active_learned_senders(learned_by_email);
}

subscribe_learned_senders((list) => {
  if (list) set_learned_senders(list);
  else if (learned_known) forget_learned_senders();
});

function reuse_indexed_entry(
  item: MailItem,
  source: string,
): CategoryIndexEntry | null {
  const existing = entries_map.get(item.id);

  if (!existing || existing.needs_reclassify) return null;
  if (existing.source !== source) return null;
  if (learned_is_stale(existing)) return null;

  return refresh_item_fields(existing, item);
}

type ReuseMode = "none" | "decoded" | "indexed";

async function item_to_entry(
  item: MailItem,
  reuse: ReuseMode = "none",
): Promise<ItemIndexResult> {
  if (is_item_moved_out(item)) return { kind: "remove" };
  if (reuse === "decoded") {
    const reused = reuse_decoded_item(item);

    if (reused) return { kind: "upsert", entry: reused };
  }
  const rules = custom_categories;
  const source = item_source(item, custom_categories_hash);

  if (reuse === "indexed") {
    const reused = reuse_indexed_entry(item, source);

    if (reused) return { kind: "upsert", entry: reused };
  }
  const has_metadata = !!(item.encrypted_metadata && item.metadata_nonce);

  const [envelope, metadata] = await Promise.all([
    item.payload_unavailable === true
      ? Promise.resolve(null)
      : decrypt_envelope(item.encrypted_envelope, item.envelope_nonce, item.id),
    has_metadata
      ? decrypt_mail_metadata(
          item.encrypted_metadata!,
          item.metadata_nonce!,
          item.metadata_version,
        )
      : Promise.resolve(null),
  ]);

  const snoozed_until =
    item.snoozed_until && safe_ts(item.snoozed_until) > now_ms()
      ? item.snoozed_until
      : undefined;
  const known_entry = envelope ? undefined : entries_map.get(item.id);
  const system_locked = envelope
    ? is_primary_locked_sender(envelope.from?.email || "", {
        ...item,
        sender_verification: envelope.sender_verification,
      })
    : known_entry?.system_locked === true;

  const sealed_body = is_ratchet_body_text(envelope?.body_text);
  const learned_senders = envelope
    ? learned_senders_for(envelope, item)
    : learned_by_email;
  const learned_fields = envelope
    ? learned_fields_for(envelope, item, learned_senders)
    : {};

  if (envelope && sealed_body) {
    forget_entry_preview(item.id);
  } else if (envelope) {
    const sender = envelope_display_sender(envelope, item);

    remember_entry_preview(
      item.id,
      build_category_preview(sender.name, sender.email, envelope.subject),
    );
  }

  const result: ItemIndexResult = {
    kind: "upsert",
    entry: {
      id: item.id,
      thread_token: item.thread_token,
      message_ts: item.message_ts || item.created_at,
      is_read: item.is_read ?? metadata?.is_read ?? false,
      category: system_locked
        ? "primary"
        : envelope
          ? classify(envelope, metadata, {
              custom_categories: rules,
              rule_category: item.rule_category,
              trust: item,
              learned_senders,
            })
          : (known_entry?.category ?? item.rule_category ?? "primary"),
      ...(envelope ? {} : { needs_reclassify: true }),
      category_pinned: system_locked
        ? false
        : envelope
          ? metadata?.category_pinned === true && !!metadata?.category
          : known_entry?.category_pinned === true,
      ...(system_locked ? { system_locked: true } : {}),
      ...(is_spam_reportable(item) ? {} : { spam_exempt: true }),
      is_pinned: item.is_pinned ?? metadata?.is_pinned ?? false,
      has_files: item.has_attachments === true,
      ...(snoozed_until ? { snoozed_until } : {}),
      ...(envelope
        ? { source, light_source: light_source(item, custom_categories_hash) }
        : {}),
      ...learned_fields,
    },
  };

  if (envelope) remember_decoded_item(item, result.entry, rules, sealed_body);

  return result;
}

function with_deadline<T>(
  promise: Promise<T>,
  deadline_ms: number,
): Promise<T | null> {
  return Promise.race([
    promise,
    new Promise<null>((resolve) => {
      setTimeout(() => resolve(null), deadline_ms);
    }),
  ]);
}

async function entries_from_items(
  items: MailItem[],
  reuse: ReuseMode = "none",
): Promise<{ upserts: CategoryIndexEntry[]; removals: string[] }> {
  const results = await Promise.allSettled(
    items.map(async (item) => ({
      id: item.id,
      result: await item_to_entry(item, reuse),
    })),
  );
  const upserts: CategoryIndexEntry[] = [];
  const removals: string[] = [];

  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    const { id, result } = r.value;

    if (result.kind === "upsert") {
      upserts.push(result.entry);
    } else if (result.kind === "remove" && entries_map.has(id)) {
      removals.push(id);
    }
  }

  return { upserts, removals };
}

// Full reconcile pass. Runs once per account (then `fully_built` latches),
// so it never re-scans the whole mailbox on routine changes; ongoing freshness
// is incremental (event-driven removes + sync_recent). Bounded by BUILD_CAP.
export async function build_index(options?: {
  signal?: AbortSignal;
  force?: boolean;
}): Promise<void> {
  if (!has_vault_in_memory()) return;

  const ok = await ensure_loaded();

  if (!ok) return;
  if (build_in_progress) {
    // A healthy build is left alone; a wedged one is abandoned (bump the token
    // so its loop bails on the next checkpoint) so this call can take over.
    if (!is_build_stalled()) return;
    build_token += 1;
    build_in_progress = false;
  }
  if (fully_built && !options?.force) return;

  const resume =
    !options?.force && build_resume?.generation === index_generation
      ? build_resume
      : null;
  const disk_resume =
    !resume && !options?.force && build_checkpoint ? build_checkpoint : null;

  if (options?.force) build_checkpoint = null;

  cancel_build_resume();

  const token = build_token;

  build_owner_token = token;
  build_resumed = Boolean(resume || disk_resume);
  build_in_progress = true;
  build_progress_ms = now_ms();
  build_processed = 0;

  const change_sync_seed = Promise.all([
    change_sync_storage_key(),
    fetch_change_sync_token(),
  ]).catch(() => [null, null] as const);

  const resumed = build_resumed;
  let change_seed_commit: Promise<void> | null = null;
  const commit_change_seed = async (): Promise<void> => {
    const [seed_key, seed_token] = await change_sync_seed;

    if (!seed_key || !seed_token || token !== build_token) return;
    if (resumed && read_change_sync_token(seed_key)) return;
    await commit_change_position(seed_key, seed_token, [], token);
  };

  const build_slicer = create_background_slicer();
  const stamp_at_start = current_build_stamp();

  try {
    let cursor: string | undefined = resume?.cursor ?? disk_resume?.cursor;
    let processed = resume?.processed ?? disk_resume?.processed ?? 0;
    let reached_end = false;
    let fetch_failed = false;
    const seen = resume?.seen ?? new Set<string>();
    const prebuild_ids =
      resume?.prebuild_ids ??
      (disk_resume ? new Set<string>() : new Set(entries_map.keys()));

    for (;;) {
      if (options?.signal?.aborted || token !== build_token) return;

      const fetched_at = now_ms();
      const response = await with_deadline(
        list_mail_items({
          item_type: "received",
          is_trashed: false,
          is_spam: false,
          is_archived: false,
          is_snoozed: false,
          limit: background_page_size(BUILD_FETCH_SIZE),
          skip_total: true,
          ...(cursor ? { cursor } : {}),
        }),
        BUILD_FETCH_DEADLINE_MS,
      );

      if (token !== build_token) return;
      if (!response?.data) {
        fetch_failed = true;
        break;
      }

      const { items, has_more, next_cursor } = response.data;

      for (const it of items) {
        seen.add(it.id);
      }

      for (let start = 0; start < items.length; start += BUILD_DECRYPT_BATCH) {
        if (start > 0 && build_slicer.should_yield()) {
          await build_slicer.yield();
          if (options?.signal?.aborted || token !== build_token) return;
        }

        const chunk = items.slice(start, start + BUILD_DECRYPT_BATCH);
        const { upserts, removals } = await entries_from_items(
          chunk,
          "indexed",
        );

        if (options?.signal?.aborted || token !== build_token) return;

        let chunk_changed = apply_upsert(upserts, fetched_at);

        for (const id of removals) {
          if (entries_map.delete(id)) {
            mark_dirty(id);
            chunk_changed = true;
          }
        }
        if (chunk_changed) {
          notify_soon();
        }

        build_progress_ms = now_ms();
        build_processed =
          processed + Math.min(start + BUILD_DECRYPT_BATCH, items.length);
      }

      processed += items.length;
      cursor = next_cursor;

      if (has_more && next_cursor) {
        build_checkpoint = { cursor: next_cursor, processed };
        schedule_persist();
        if (!resumed) change_seed_commit ??= commit_change_seed();
      }

      if (!has_more) {
        reached_end = true;
        break;
      }

      if (!next_cursor) break;

      if (processed >= BUILD_CAP) break;

      await build_slicer.yield();
    }

    if (token !== build_token) return;

    if (
      fetch_failed &&
      disk_resume &&
      processed === disk_resume.processed &&
      cursor === disk_resume.cursor
    ) {
      build_checkpoint = null;
      cursor = undefined;
      processed = 0;
    }

    if (reached_end) {
      for (const [id, entry] of Array.from(entries_map.entries())) {
        if (!seen.has(id) && prebuild_ids.has(id)) {
          if (entry.snoozed_until && safe_ts(entry.snoozed_until) > now_ms()) {
            continue;
          }
          entries_map.delete(id);
          mark_dirty(id);
        }
      }
    }

    fully_built = reached_end || processed >= BUILD_CAP;
    if (fully_built) serving_previous_build = false;
    build_capped = !reached_end && processed >= BUILD_CAP;
    if (fully_built) {
      build_checkpoint = null;
      if (!resumed) head_cursors = [];
      reset_build_resume();
    } else if (fetch_failed && !options?.signal?.aborted) {
      schedule_build_resume({
        cursor: cursor ?? "",
        processed,
        seen,
        prebuild_ids,
        generation: index_generation,
      });
    }
    if (fully_built) arrival_baseline_token = token;
    last_build_ms = now_ms();
    if (fully_built && !disk_resume) {
      built_stamp = stamp_at_start;
      full_build_ms = last_build_ms;
    }
    if (fully_built) mark_all_dirty();
    if (fully_built) files_pass_done = true;
    session_reconciled = true;
    build_in_progress = false;
    full_builds_completed += 1;
    void persist_now();
    notify();

    await (change_seed_commit ?? commit_change_seed());
  } finally {
    if (build_owner_token === token) build_in_progress = false;
    schedule_persist();
  }
}

const announced_indexed_ids = new Set<string>();

function has_arrival_baseline(): boolean {
  return (
    arrival_baseline_token === build_token &&
    !build_in_progress &&
    (fully_built || build_capped)
  );
}

export interface SyncOutcome {
  ok: boolean;
  arrivals: Promise<boolean>;
}

function failed_sync(): SyncOutcome {
  return { ok: false, arrivals: Promise.resolve(false) };
}

let recent_sync: {
  promise: Promise<SyncOutcome>;
  notify_new: boolean;
  force: boolean;
  token: number;
  started_at: number;
} | null = null;
let sync_run_seq = 0;
let applied_sync_seq = 0;

function revive_stalled_sync(): void {
  resync_failures = 0;
  if (!is_build_stalled()) return;
  build_token += 1;
  build_in_progress = false;
  if (!fully_built) void build_index();
}

// Cheap incremental sync: only the newest page, never the whole mailbox.
// This is what runs on routine mail changes, so it stays O(page) even with
// a million messages. Deletions are handled by the event listeners.
export function sync_recent(
  notify_new = false,
  force = false,
): Promise<SyncOutcome> {
  if (force) revive_stalled_sync();
  if (
    recent_sync &&
    (!force || now_ms() - recent_sync.started_at < SYNC_JOIN_MAX_AGE_MS) &&
    recent_sync.token === build_token &&
    (recent_sync.notify_new || !notify_new) &&
    (recent_sync.force || !force)
  ) {
    return recent_sync.promise;
  }

  const promise = run_sync_recent(notify_new).finally(() => {
    if (recent_sync?.promise === promise) recent_sync = null;
  });

  recent_sync = {
    promise,
    notify_new,
    force,
    token: build_token,
    started_at: now_ms(),
  };

  return promise;
}

function note_sync_failure(): void {
  resync_failures += 1;
  if (resync_failures >= MAX_RESYNC_FAILURES) return;
  resync_skip_throttle = true;
  schedule_resync();
}

async function run_sync_recent(notify_new: boolean): Promise<SyncOutcome> {
  if (!has_vault_in_memory()) return failed_sync();

  prune_expired_suppressions();

  const baseline_token = has_arrival_baseline() ? build_token : -1;
  const ok = await ensure_loaded();

  if (!ok) return failed_sync();

  const token = build_token;
  const run_seq = ++sync_run_seq;
  const announce_new = notify_new && baseline_token === token;

  try {
    const fetched_at = now_ms();
    const indexed_before_fetch = new Set(entries_map.keys());
    const response = await with_deadline(
      list_mail_items({
        item_type: "received",
        is_trashed: false,
        is_spam: false,
        is_archived: false,
        is_snoozed: false,
        limit: BUILD_DECRYPT_CHUNK,
        skip_total: true,
        include_envelope: false,
      }),
      BUILD_FETCH_DEADLINE_MS,
    );

    if (token !== build_token) return failed_sync();
    if (!response?.data) {
      note_sync_failure();

      return failed_sync();
    }
    resync_failures = 0;
    if (run_seq < applied_sync_seq) {
      return { ok: true, arrivals: envelope_fetch_idle() };
    }
    applied_sync_seq = run_seq;

    const items = response.data.items;

    let index_newest_ts = 0;
    const slicer = create_time_slicer();
    let step = 0;

    for (const entry of entries_map.values()) {
      if ((++step & DERIVE_STEP_MASK) === 0 && slicer.should_yield()) {
        await slicer.yield();
      }
      const ts = safe_ts(entry.message_ts);

      if (ts > index_newest_ts) index_newest_ts = ts;
    }

    if (token !== build_token) return failed_sync();

    const index_had_entries = entries_map.size > 0;
    const page_was_full = items.length >= BUILD_DECRYPT_CHUNK;
    const page_overlaps_index = items.some((item) => entries_map.has(item.id));

    let page_oldest_ts = Infinity;

    for (const item of items) {
      const ts = safe_ts(item.message_ts || item.created_at);

      if (ts > 0) page_oldest_ts = Math.min(page_oldest_ts, ts);
    }

    const { upserts, removals, fetch_ids } = await split_light_items(items);

    if (token !== build_token) return failed_sync();

    const unindexed_ids = announce_new
      ? upserts
          .filter(
            (e) => e.id && !entries_map.has(e.id) && !is_recently_removed(e.id),
          )
          .map((e) => e.id)
      : [];

    let changed = apply_upsert(upserts, fetched_at);

    const newly_received_ids = unindexed_ids.filter(
      (id) => entries_map.get(id)?.is_read === false,
    );

    announce_arrivals(newly_received_ids);

    const arrivals = queue_envelope_fetch(fetch_ids, token, announce_new);

    for (const id of removals) {
      if (entries_map.delete(id)) {
        mark_dirty(id);
        changed = true;
      }
    }

    // Prune removals within the freshest window: any indexed entry newer than
    // the oldest item this page returned, but absent from the page, has left the
    // inbox (snoozed / archived / moved / bulk action). Bounded to one page, so
    // it stays O(page) even on huge mailboxes. Skip when the page is empty or
    // when decryption failed for all returned items - mass decrypt failure means
    // we cannot reliably distinguish "removed" from "failed to decrypt".
    const inbox_fits_page = response.data.has_more === false;

    if (
      items.length > 0 &&
      upserts.length + removals.length + fetch_ids.length > 0
    ) {
      const returned = new Set(items.map((i) => i.id));
      let window_start = Infinity;
      let window_end = 0;

      // Only use VALID (>0) timestamps to define the window. A single item with
      // a missing/0 timestamp must not collapse window_start to 0, which would
      // prune everything outside the newest page.
      for (const item of items) {
        const ts = safe_ts(item.message_ts || item.created_at);

        if (ts > 0) {
          window_start = Math.min(window_start, ts);
          window_end = Math.max(window_end, ts);
        }
      }

      if (window_start !== Infinity) {
        const prune_wall = now_ms();

        for (const [id, entry] of entries_map) {
          if ((++step & DERIVE_STEP_MASK) === 0 && slicer.should_yield()) {
            await slicer.yield();
            if (token !== build_token) break;
          }
          const ts = safe_ts(entry.message_ts);
          const in_page_window = ts > window_start && ts <= window_end;
          const left_inbox_before_fetch =
            indexed_before_fetch.has(id) &&
            (ts > window_end || inbox_fits_page);

          if (
            (in_page_window || left_inbox_before_fetch) &&
            !returned.has(id)
          ) {
            if (
              entry.snoozed_until &&
              safe_ts(entry.snoozed_until) > prune_wall
            ) {
              continue;
            }
            entries_map.delete(id);
            mark_dirty(id);
            changed = true;
          }
        }
      }
    }

    if (changed) {
      schedule_persist();
      notify();
      publish_inbox_unread();
    }

    const server_changes = await apply_server_changes(token);

    if (token !== build_token) return failed_sync();

    if (fetch_ids.length > 0) {
      await with_deadline(
        arrivals.then(() => true),
        NEW_ITEM_WAIT_MS,
      );
      if (token !== build_token) return failed_sync();
    }

    if (server_changes.changed) {
      schedule_persist();
      notify();
    }
    last_build_ms = now_ms();
    session_reconciled = true;
    if (fully_built || build_capped) arrival_baseline_token = token;
    unread_server_offset = 0;
    publish_inbox_unread();

    if (
      server_changes.rebuild &&
      now_ms() - last_gap_rebuild_ms > GAP_REBUILD_MIN_INTERVAL_MS
    ) {
      rebuild_from_newest();

      return { ok: true, arrivals };
    }

    if (
      index_had_entries &&
      page_was_full &&
      !page_overlaps_index &&
      upserts.length + fetch_ids.length > 0 &&
      page_oldest_ts !== Infinity &&
      page_oldest_ts > index_newest_ts &&
      now_ms() - last_gap_rebuild_ms > GAP_REBUILD_MIN_INTERVAL_MS
    ) {
      rebuild_from_newest();

      return { ok: true, arrivals };
    }

    const oldest_item = items[items.length - 1];
    const next_cursor = response.data.next_cursor;

    if (
      index_had_entries &&
      oldest_item &&
      !indexed_before_fetch.has(oldest_item.id) &&
      next_cursor &&
      !head_cursors.includes(next_cursor)
    ) {
      head_cursors = [...head_cursors, next_cursor].slice(-MAX_HEAD_CURSORS);
      schedule_persist();
    }
    start_head_catch_up(token);

    void rebuild_if_index_lags_server().catch(() => undefined);

    return { ok: true, arrivals };
  } catch {
    note_sync_failure();

    return failed_sync();
  }
}

function start_head_catch_up(token: number): void {
  if (head_catch_up || head_cursors.length === 0) return;
  if (build_in_progress && !build_resumed) return;

  head_catch_up = run_head_catch_up(token)
    .catch(() => undefined)
    .finally(() => {
      head_catch_up = null;
    });
}

async function run_head_catch_up(token: number): Promise<void> {
  for (let page = 0; head_cursors.length > 0; page += 1) {
    if (page >= MAX_HEAD_CATCH_UP_PAGES) {
      rebuild_from_newest();

      return;
    }

    const cursor = head_cursors[head_cursors.length - 1];
    const fetched_at = now_ms();
    const response = await with_deadline(
      list_mail_items({
        item_type: "received",
        is_trashed: false,
        is_spam: false,
        is_archived: false,
        is_snoozed: false,
        limit: BUILD_FETCH_SIZE,
        cursor,
        skip_total: true,
        include_envelope: false,
      }),
      BUILD_FETCH_DEADLINE_MS,
    );

    if (token !== build_token || !response?.data) return;

    const { items, has_more, next_cursor } = response.data;
    const oldest_item = items[items.length - 1];
    const reached_index = !oldest_item || entries_map.has(oldest_item.id);
    const { upserts, removals, fetch_ids } = await split_light_items(items);

    if (token !== build_token) return;

    let changed = apply_upsert(upserts, fetched_at);

    for (const id of removals) {
      if (entries_map.delete(id)) {
        mark_dirty(id);
        changed = true;
      }
    }
    if (changed) notify_soon();

    const fetched = await queue_envelope_fetch(fetch_ids, token, false);

    if (token !== build_token || !fetched) return;

    const position = head_cursors.indexOf(cursor);

    if (position < 0) return;
    if (reached_index || !has_more || !next_cursor) {
      head_cursors.splice(position, 1);
    } else {
      head_cursors[position] = next_cursor;
    }
    schedule_persist();
  }
}

function rebuild_from_newest(): void {
  last_gap_rebuild_ms = now_ms();
  head_cursors = [];
  serving_previous_build = true;
  fully_built = false;
  if (build_in_progress && build_resumed) {
    build_token += 1;
    build_in_progress = false;
  }
  void build_index({ force: true });
}

async function indexed_thread_count(): Promise<number> {
  const tokens = new Set<string>();
  const slicer = create_time_slicer();
  let step = 0;

  for (const entry of entries_map.values()) {
    if ((++step & DERIVE_STEP_MASK) === 0 && slicer.should_yield()) {
      await slicer.yield();
    }
    tokens.add(entry.thread_token || entry.id);
  }

  return tokens.size;
}

async function rebuild_if_index_lags_server(): Promise<void> {
  if (!fully_built || build_capped || build_in_progress) return;
  if (drift_rebuilds >= DRIFT_REBUILD_SESSION_LIMIT) return;
  if (now_ms() - last_gap_rebuild_ms < DRIFT_REBUILD_MIN_INTERVAL_MS) return;

  let server_inbox = 0;

  try {
    const { get_mail_stats_snapshot } = await import("@/hooks/use_mail_stats");

    server_inbox = get_mail_stats_snapshot().inbox;
  } catch {
    return;
  }

  if (server_inbox <= 0) return;

  const missing = server_inbox - (await indexed_thread_count());

  if (!fully_built || build_capped || build_in_progress) return;

  if (missing < DRIFT_MIN_MISSING_THREADS) return;
  if (missing < server_inbox * DRIFT_MIN_MISSING_FRACTION) return;

  last_gap_rebuild_ms = now_ms();
  drift_rebuilds += 1;
  serving_previous_build = true;
  fully_built = false;
  void build_index({ force: true });
}

async function change_sync_storage_key(): Promise<string | null> {
  const account_id = await get_current_account_id();

  if (!account_id) return null;

  try {
    localStorage.removeItem(`${LEGACY_DELETE_SYNC_TOKEN_PREFIX}${account_id}`);
  } catch {
    return null;
  }

  return `${CHANGE_SYNC_TOKEN_PREFIX}${account_id}`;
}

function rewind_sync_token(
  sync_token: string | undefined,
  rewind_ms: number,
): string | null {
  if (!sync_token) return null;

  const ts = Date.parse(sync_token);

  if (!Number.isFinite(ts)) return null;

  return new Date(ts - Math.max(0, rewind_ms)).toISOString();
}

async function fetch_change_sync_token(): Promise<string | null> {
  try {
    const started_at = now_ms();
    const response = await sync_mail_items({
      limit: 1,
      include_envelope: false,
    });

    return rewind_sync_token(
      response?.data?.sync_token,
      now_ms() - started_at + CHANGE_SYNC_OVERLAP_MS,
    );
  } catch {
    return null;
  }
}

function read_change_sync_token(storage_key: string): string | null {
  try {
    return localStorage.getItem(storage_key);
  } catch {
    return null;
  }
}

async function commit_change_position(
  storage_key: string,
  value: string,
  fetches: Promise<boolean>[],
  token: number,
): Promise<void> {
  const fetched = await Promise.all(fetches);

  if (!fetched.every(Boolean) || token !== build_token) return;
  if (!(await flush_persist()) || token !== build_token) return;
  store_change_sync_token(storage_key, value);
}

function store_change_sync_token(storage_key: string, value: string): void {
  try {
    localStorage.setItem(storage_key, value);
  } catch {
    return;
  }
}

async function apply_changed_items(
  items: MailItem[],
  fetched_at: number,
  token: number,
  fetches: Promise<boolean>[],
): Promise<boolean> {
  const received = items.filter(
    (item) => item.item_type === "received" && !is_recently_removed(item.id),
  );
  let changed = false;

  for (const item of items) {
    if (item.item_type !== "received" && entries_map.delete(item.id)) {
      mark_dirty(item.id);
      changed = true;
    }
  }

  if (received.length === 0) return changed;

  const { upserts, removals, fetch_ids } = await split_light_items(received);

  if (token !== build_token) return changed;

  if (apply_upsert(upserts, fetched_at)) changed = true;

  for (const id of removals) {
    if (entries_map.delete(id)) {
      mark_dirty(id);
      changed = true;
    }
  }

  void queue_envelope_fetch(fetch_ids, token, false);

  if (fetch_ids.length > 0) {
    const runs = envelope_fetch_runs.map((run) => run.promise);

    fetches.push(
      Promise.all(runs).then(
        (results) =>
          results.every(Boolean) &&
          !fetch_ids.some((id) => envelope_fetch_queue.has(id)),
      ),
    );
  }

  return changed;
}

interface LightSplit {
  upserts: CategoryIndexEntry[];
  removals: string[];
  fetch_ids: string[];
}

async function split_light_items(items: MailItem[]): Promise<LightSplit> {
  const split: LightSplit = { upserts: [], removals: [], fetch_ids: [] };
  const full: MailItem[] = [];

  for (const item of items) {
    if (carries_envelope(item)) {
      full.push(item);
      continue;
    }
    const result = light_refresh(item);

    if (result.kind === "upsert") split.upserts.push(result.entry);
    else if (result.kind === "fetch") split.fetch_ids.push(item.id);
    else if (entries_map.has(item.id)) split.removals.push(item.id);
  }

  if (full.length > 0) {
    const decoded = await entries_from_items(full, "decoded");

    split.upserts.push(...decoded.upserts);
    split.removals.push(...decoded.removals);
  }

  return split;
}

interface EnvelopeFetchRequest {
  token: number;
  announce: boolean;
}

const envelope_fetch_queue = new Map<string, EnvelopeFetchRequest>();
interface EnvelopeFetchRun {
  promise: Promise<boolean>;
  started_at: number;
}

const envelope_fetch_runs: EnvelopeFetchRun[] = [];
let envelope_retry_timer: ReturnType<typeof setTimeout> | null = null;
let envelope_retry_attempts = 0;

function clear_envelope_retry(): void {
  if (envelope_retry_timer) clearTimeout(envelope_retry_timer);
  envelope_retry_timer = null;
  envelope_retry_attempts = 0;
}

function schedule_envelope_retry(): void {
  if (envelope_retry_timer) return;
  if (envelope_retry_attempts >= MAX_ENVELOPE_RETRIES) return;

  const delay = ENVELOPE_RETRY_BASE_MS * 2 ** envelope_retry_attempts;

  envelope_retry_attempts += 1;
  envelope_retry_timer = setTimeout(() => {
    envelope_retry_timer = null;
    void start_envelope_fetch();
  }, delay);
}

function queue_envelope_fetch(
  ids: string[],
  token: number,
  announce: boolean,
): Promise<boolean> {
  for (const id of ids) {
    if (is_recently_removed(id)) continue;
    const prior = envelope_fetch_queue.get(id);

    envelope_fetch_queue.set(id, {
      token,
      announce: announce || (prior?.token === token && prior.announce),
    });
  }

  return start_envelope_fetch();
}

function start_envelope_fetch(): Promise<boolean> {
  const newest = envelope_fetch_runs.at(-1);

  if (
    newest &&
    (envelope_fetch_queue.size === 0 ||
      envelope_fetch_runs.length >= MAX_ENVELOPE_FETCH_RUNS ||
      now_ms() - newest.started_at < ENVELOPE_JOIN_MAX_AGE_MS)
  ) {
    return newest.promise;
  }
  if (envelope_fetch_queue.size === 0) return Promise.resolve(true);

  const run: EnvelopeFetchRun = {
    promise: drain_envelope_fetch().finally(() => {
      const position = envelope_fetch_runs.indexOf(run);

      if (position >= 0) envelope_fetch_runs.splice(position, 1);
    }),
    started_at: now_ms(),
  };

  envelope_fetch_runs.push(run);

  return run.promise;
}

export function envelope_fetch_idle(): Promise<boolean> {
  return envelope_fetch_runs.at(-1)?.promise ?? Promise.resolve(true);
}

function next_envelope_batch(): [string, boolean][] {
  const batch: [string, boolean][] = [];

  for (const [id, request] of envelope_fetch_queue) {
    if (request.token !== build_token) {
      envelope_fetch_queue.delete(id);
      continue;
    }
    batch.push([id, request.announce]);
    if (batch.length >= ENVELOPE_FETCH_BATCH) break;
  }
  for (const [id] of batch) envelope_fetch_queue.delete(id);

  return batch;
}

async function drain_envelope_fetch(): Promise<boolean> {
  for (;;) {
    const batch = next_envelope_batch();

    if (batch.length === 0) return true;

    const token = build_token;
    const fetched_at = now_ms();
    const request = list_mail_items({
      ids: batch.map(([id]) => id),
    }).catch(() => null);
    const response = await with_deadline(request, ENVELOPE_FETCH_DEADLINE_MS);

    if (token !== build_token) continue;
    if (!response?.data) {
      for (const [id, announce] of batch) {
        if (!envelope_fetch_queue.has(id)) {
          envelope_fetch_queue.set(id, { token, announce });
        }
      }
      schedule_envelope_retry();
      void request.then((late) =>
        late?.data
          ? apply_envelope_batch(batch, late.data.items, token, fetched_at)
          : undefined,
      );

      return false;
    }

    clear_envelope_retry();
    await apply_envelope_batch(batch, response.data.items, token, fetched_at);
  }
}

async function apply_envelope_batch(
  batch: [string, boolean][],
  response_items: MailItem[] | undefined,
  token: number,
  fetched_at: number,
): Promise<void> {
  if (token !== build_token) return;

  const wanted = new Map(batch);
  const items = (response_items ?? []).filter(
    (item) =>
      wanted.has(item.id) &&
      item.item_type === "received" &&
      carries_envelope(item) &&
      !is_recently_removed(item.id),
  );

  if (items.length === 0) return;

  const { upserts, removals } = await entries_from_items(items, "decoded");

  if (token !== build_token) return;

  for (const item of items) envelope_fetch_queue.delete(item.id);

  const announce_ids = upserts
    .filter((e) => wanted.get(e.id) === true && !entries_map.has(e.id))
    .map((e) => e.id);
  let changed = apply_upsert(upserts, fetched_at);

  for (const id of removals) {
    if (entries_map.delete(id)) {
      mark_dirty(id);
      changed = true;
    }
  }

  announce_arrivals(
    announce_ids.filter((id) => entries_map.get(id)?.is_read === false),
  );

  if (changed) {
    schedule_persist();
    notify();
    publish_inbox_unread();
  }
}

function announce_arrivals(ids: string[]): void {
  if (ids.length === 0) return;

  for (const id of ids) announced_indexed_ids.add(id);
  try {
    for (const id of ids) {
      window.dispatchEvent(
        new CustomEvent(MAIL_EVENTS.EMAIL_RECEIVED, {
          detail: { email_id: id },
        }),
      );
    }
  } finally {
    announced_indexed_ids.clear();
  }
}

interface ServerChangeResult {
  changed: boolean;
  rebuild: boolean;
}

async function apply_server_changes(
  token: number,
): Promise<ServerChangeResult> {
  const result: ServerChangeResult = { changed: false, rebuild: false };
  const storage_key = await change_sync_storage_key();

  if (!storage_key) return result;

  let since: string | null = null;

  try {
    since = localStorage.getItem(storage_key);
  } catch {
    return result;
  }

  if (!since) {
    const seeded = await fetch_change_sync_token();

    if (!seeded || token !== build_token) return result;
    store_change_sync_token(storage_key, seeded);
    result.rebuild =
      fully_built && entries_map.size > 0 && full_builds_completed === 0;

    return result;
  }

  try {
    const started_at = now_ms();
    const query_since =
      rewind_sync_token(since, CHANGE_SYNC_OVERLAP_MS) ?? since;
    let cursor: string | undefined;
    const fetches: Promise<boolean>[] = [];

    for (let page = 0; page < CHANGE_SYNC_MAX_PAGES; page += 1) {
      const fetched_at = now_ms();
      const response = await sync_mail_items({
        since: query_since,
        limit: CHANGE_SYNC_PAGE_SIZE,
        include_envelope: false,
        ...(cursor ? { cursor } : {}),
      });

      if (token !== build_token) return result;

      const data = response?.data;

      if (!data) return result;

      for (const id of data.deleted_ids ?? []) {
        if (entries_map.delete(id)) {
          mark_dirty(id);
          result.changed = true;
        }
      }

      const applied = await apply_changed_items(
        data.items ?? [],
        fetched_at,
        token,
        fetches,
      );

      if (applied) result.changed = true;

      if (token !== build_token) return result;

      if (!data.has_more || !data.next_cursor) {
        const next = rewind_sync_token(data.sync_token, now_ms() - started_at);

        if (!next) return result;

        const commit = commit_change_position(
          storage_key,
          next,
          fetches,
          token,
        );

        if (fetches.length === 0) await commit;

        return result;
      }

      cursor = data.next_cursor;
    }

    result.rebuild = true;

    return result;
  } catch {
    return result;
  }
}

function schedule_resync(): void {
  if (resync_timer) clearTimeout(resync_timer);

  resync_timer = setTimeout(() => {
    resync_timer = null;
    const since_last = resync_skip_throttle
      ? Number.POSITIVE_INFINITY
      : now_ms() - last_build_ms;

    resync_skip_throttle = false;

    if (since_last < RESYNC_MIN_INTERVAL_MS) {
      resync_timer = setTimeout(() => {
        resync_timer = null;
        void sync_recent();
      }, RESYNC_MIN_INTERVAL_MS - since_last);

      return;
    }
    void sync_recent();
  }, RESYNC_DEBOUNCE_MS);
}

export function index_arrival(id: string): Promise<void> {
  if (is_recently_removed(id)) return Promise.resolve();

  const pending = reclassify_promises.get(id);

  if (pending) return pending;

  const run = reclassify_id(id).finally(() => {
    if (reclassify_promises.get(id) === run) reclassify_promises.delete(id);
  });

  reclassify_promises.set(id, run);

  return run;
}

async function reclassify_id(id: string): Promise<void> {
  if (!has_vault_in_memory()) return;

  const was_indexed = entries_map.has(id);

  if (in_flight_reclassify.has(id)) {
    in_flight_reclassify.set(id, true);

    return reclassify_promises.get(id);
  }
  in_flight_reclassify.set(id, false);

  const generation = index_generation;

  try {
    const fetched_at = now_ms();
    const response = await list_mail_items({ ids: [id] });

    if (generation !== index_generation) return;

    if (response.error || !response.data) return;

    const item = response.data.items?.[0];

    if (!item) {
      remove_ids_absent_from_server([id]);

      return;
    }

    clear_absent_strikes([id]);

    if (item.item_type !== "received") {
      if (entries_map.has(id)) remove_ids([id]);

      return;
    }

    const result = await item_to_entry(item);

    if (generation !== index_generation) return;

    if (result.kind === "remove") {
      if (entries_map.has(id)) remove_ids([id]);

      return;
    }
    if (result.kind === "keep") return;

    upsert_entries([result.entry], generation, fetched_at, !was_indexed);
  } catch {
    return;
  } finally {
    const rerun_requested = in_flight_reclassify.get(id) === true;

    in_flight_reclassify.delete(id);
    if (rerun_requested) void reclassify_id(id);
  }
}

const REINDEX_DIRECT_CAP = 20;

// Forces a full reconcile against the server inbox. Used when a thread-level
// action touched more messages than a single thread page could enumerate, so
// the index cannot be kept correct by per-id reclassify alone.
export function request_full_rebuild(): void {
  void build_index({ force: true });
}

const REINDEX_CHUNK_SIZE = 50;
const REINDEX_FULL_REBUILD_CAP = 500;

async function reclassify_many(ids: string[]): Promise<void> {
  if (!has_vault_in_memory()) return;

  const generation = index_generation;
  const pending: string[] = [];

  for (const id of ids) {
    if (in_flight_reclassify.has(id)) {
      in_flight_reclassify.set(id, true);
    } else {
      pending.push(id);
    }
  }

  for (let i = 0; i < pending.length; i += REINDEX_CHUNK_SIZE) {
    const chunk = pending.slice(i, i + REINDEX_CHUNK_SIZE);

    try {
      const fetched_at = now_ms();
      const response = await list_mail_items({ ids: chunk });

      if (generation !== index_generation) return;
      if (!response.data) continue;

      const items = response.data.items ?? [];
      const returned = new Set(items.map((it) => it.id));
      const gone = chunk.filter(
        (id) => !returned.has(id) && entries_map.has(id),
      );
      const received_items = items.filter((it) => it.item_type === "received");
      const non_received = items
        .filter((it) => it.item_type !== "received")
        .map((it) => it.id)
        .filter((id) => entries_map.has(id));
      const { upserts, removals } = await entries_from_items(received_items);

      if (generation !== index_generation) return;

      upsert_entries(upserts, generation, fetched_at);
      clear_absent_strikes([...returned]);
      remove_ids_absent_from_server(gone);
      remove_ids([...non_received, ...removals]);
    } catch {
      continue;
    }
  }
}

function refresh_woken_file_flags(): void {
  const wall = now_ms();
  const woken: string[] = [];

  for (const entry of entries_map.values()) {
    if (woken.length >= REINDEX_FULL_REBUILD_CAP) break;
    if (entry.has_files !== undefined || !entry.snoozed_until) continue;
    if (safe_ts(entry.snoozed_until) <= wall) woken.push(entry.id);
  }

  reindex_ids(woken);
}

export function reindex_ids(ids: string[]): void {
  if (ids.length === 0) return;

  forget_removed_ids(ids);

  if (ids.length > REINDEX_FULL_REBUILD_CAP) {
    request_full_rebuild();

    return;
  }

  if (ids.length <= REINDEX_DIRECT_CAP) {
    for (const id of ids) {
      void reclassify_id(id);
    }

    return;
  }

  void reclassify_many(ids);
}

const UNREAD_VERIFY_DELAY_MS = 2500;
const UNREAD_VERIFY_MIN_INTERVAL_MS = 15000;
const UNREAD_VERIFY_SETTLED_MS = 10 * 60 * 1000;
const UNREAD_VERIFY_ID_CAP = 1000;
const UNREAD_VERIFY_PAGE_SIZE = 50;
const UNREAD_VERIFY_MAX_PAGES = 20;

let unread_verify_timer: ReturnType<typeof setTimeout> | null = null;
let unread_verify_running = false;
let last_unread_verify_ms = 0;
let settled_unread_drift: { drift: number; at: number } | null = null;

function set_unread_server_offset(offset: number): void {
  if (offset === unread_server_offset) return;
  unread_server_offset = offset;
  publish_inbox_unread();
}

function reset_unread_verify(): void {
  if (unread_verify_timer) {
    clearTimeout(unread_verify_timer);
    unread_verify_timer = null;
  }
  last_unread_verify_ms = 0;
  settled_unread_drift = null;
  unread_server_offset = 0;
}

async function fetch_server_unread(): Promise<number | null> {
  try {
    const response = await get_mail_stats(true);

    if (response.error || !response.data) return null;

    return response.data.unread;
  } catch {
    return null;
  }
}

async function recheck_unread_entries(
  ids: string[],
  generation: number,
): Promise<void> {
  for (let i = 0; i < ids.length; i += REINDEX_CHUNK_SIZE) {
    const chunk = ids.slice(i, i + REINDEX_CHUNK_SIZE);
    const fetched_at = now_ms();
    const response = await list_mail_items({ ids: chunk });

    if (generation !== index_generation) return;
    if (response.error || !response.data) continue;

    const items = response.data.items ?? [];
    const returned = new Set(items.map((item) => item.id));
    const upserts: CategoryIndexEntry[] = [];
    const removals: string[] = [];

    for (const item of items) {
      const existing = entries_map.get(item.id);

      if (!existing) continue;
      if (item.item_type !== "received" || is_item_moved_out(item)) {
        removals.push(item.id);
        continue;
      }
      upserts.push(refresh_item_fields(existing, item));
    }

    upsert_entries(upserts, generation, fetched_at);
    clear_absent_strikes([...returned]);
    remove_ids_absent_from_server(
      chunk.filter((id) => !returned.has(id) && entries_map.has(id)),
    );
    remove_ids(removals);
  }
}

async function pull_server_unread_items(generation: number): Promise<void> {
  let cursor: string | undefined;

  for (let page = 0; page < UNREAD_VERIFY_MAX_PAGES; page += 1) {
    const fetched_at = now_ms();
    const response = await list_mail_items({
      item_type: "received",
      is_trashed: false,
      is_spam: false,
      is_archived: false,
      is_snoozed: false,
      is_read: false,
      limit: UNREAD_VERIFY_PAGE_SIZE,
      skip_total: true,
      cursor,
    });

    if (generation !== index_generation) return;
    if (response.error || !response.data) return;

    const unread_items = (response.data.items ?? []).filter(
      (item) => item.is_read === false,
    );
    const { upserts } = await entries_from_items(unread_items, "indexed");

    if (generation !== index_generation) return;

    upsert_entries(upserts, generation, fetched_at);
    cursor = response.data.next_cursor;
    if (!response.data.has_more || !cursor) return;
  }
}

export async function verify_unread_against_server(): Promise<void> {
  if (unread_verify_running) return;
  if (!has_vault_in_memory()) return;
  if (get_inbox_unread_total() === null) return;

  unread_verify_running = true;
  last_unread_verify_ms = now_ms();

  const generation = index_generation;

  try {
    const server_unread = await fetch_server_unread();

    if (generation !== index_generation || server_unread === null) return;

    const indexed = await settled_inbox_unread_total();

    if (generation !== index_generation) return;

    if (indexed === null) return;
    if (indexed === server_unread) {
      settled_unread_drift = null;
      set_unread_server_offset(0);

      return;
    }

    const unread_ids: string[] = [];

    for (const entry of entries_map.values()) {
      if (!entry.is_read) unread_ids.push(entry.id);
    }

    if (unread_ids.length > UNREAD_VERIFY_ID_CAP) {
      settled_unread_drift = {
        drift: server_unread - indexed,
        at: now_ms(),
      };
      set_unread_server_offset(server_unread - indexed);
      if (now_ms() - last_gap_rebuild_ms > GAP_REBUILD_MIN_INTERVAL_MS) {
        last_gap_rebuild_ms = now_ms();
        request_full_rebuild();
      }

      return;
    }

    await recheck_unread_entries(unread_ids, generation);
    if (generation !== index_generation) return;
    flush_pending_notify();

    const rechecked = await settled_inbox_unread_total();

    if (rechecked !== null && rechecked < server_unread) {
      await pull_server_unread_items(generation);
      if (generation !== index_generation) return;
      flush_pending_notify();
    }

    const settled = await settled_inbox_unread_total();

    if (generation !== index_generation) return;

    if (settled === null || settled === server_unread) {
      settled_unread_drift = null;
      set_unread_server_offset(0);

      return;
    }

    settled_unread_drift = { drift: server_unread - settled, at: now_ms() };

    const confirmed_unread = await fetch_server_unread();

    if (generation !== index_generation) return;
    if (confirmed_unread === server_unread) {
      set_unread_server_offset(server_unread - settled);
    }
  } catch {
    return;
  } finally {
    unread_verify_running = false;
  }
}

async function note_server_unread(server_unread: number): Promise<void> {
  const indexed = await settled_inbox_unread_total();

  if (indexed === null) return;
  if (indexed === server_unread) {
    settled_unread_drift = null;
    set_unread_server_offset(0);

    return;
  }
  if (
    settled_unread_drift &&
    settled_unread_drift.drift === server_unread - indexed &&
    now_ms() - settled_unread_drift.at < UNREAD_VERIFY_SETTLED_MS
  ) {
    set_unread_server_offset(server_unread - indexed);

    return;
  }
  if (unread_verify_timer) return;

  const since_last = now_ms() - last_unread_verify_ms;

  unread_verify_timer = setTimeout(
    () => {
      unread_verify_timer = null;
      void verify_unread_against_server();
    },
    Math.max(
      UNREAD_VERIFY_DELAY_MS,
      UNREAD_VERIFY_MIN_INTERVAL_MS - since_last,
    ),
  );
}

const TERMINAL_ACTIONS = new Set([
  "delete",
  "trash",
  "archive",
  "spam",
  "permanent_delete",
  "move",
]);

// Wipes the DECRYPTED index from RAM but leaves the encrypted IndexedDB blob
// intact, so a screen lock / session timeout removes plaintext category data
// from memory immediately, and it reloads instantly once the vault is unlocked.
export function clear_category_index_memory(): void {
  if (persist_timer) {
    clearTimeout(persist_timer);
    persist_timer = null;
  }
  if (notify_timer) {
    clearTimeout(notify_timer);
    notify_timer = null;
  }
  if (resync_timer) {
    clearTimeout(resync_timer);
    resync_timer = null;
  }
  if (wake_timer) {
    clearTimeout(wake_timer);
    wake_timer = null;
  }

  build_token += 1;
  index_generation += 1;
  reset_build_resume();
  clear_entry_previews();
  build_in_progress = false;
  build_capped = false;
  resync_failures = 0;
  clear_envelope_retry();
  envelope_fetch_queue.clear();
  envelope_fetch_runs.length = 0;
  entries_map = new Map();
  clear_all_read_intents();
  clear_removed_items();
  absent_strikes.clear();
  recent_pins.clear();
  sibling_verify_at.clear();
  dirty_chunks.clear();
  derived = null;
  seen_ts = {};
  fully_built = false;
  serving_previous_build = false;
  files_pass_done = false;
  session_reconciled = false;
  built_custom_categories_key = null;
  built_stamp = null;
  full_build_ms = 0;
  last_build_ms = 0;
  build_checkpoint = null;
  head_cursors = [];
  last_gap_rebuild_ms = 0;
  reset_unread_verify();
  drift_rebuilds = 0;
  suppressed_ids.clear();
  loaded_for_account = null;
  active_account_id = null;
  ensure_loaded_promise = null;
  ensure_loaded_account = null;
  notify();
  publish_inbox_unread();
}

export function start_event_listeners(): void {
  if (listeners_started) return;
  listeners_started = true;

  on_vault_cleared(() => {
    clear_category_index_memory();
  });

  on_mail_event(MAIL_EVENTS.EMAIL_RECEIVED, (detail) => {
    if (!detail.email_id) {
      void sync_recent();

      return;
    }
    if (announced_indexed_ids.has(detail.email_id)) return;
    void index_arrival(detail.email_id);
  });

  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") flush_pending_notify();
    });
  }

  on_mail_event(MAIL_EVENTS.MAIL_ITEMS_REMOVED, (detail) => {
    remove_ids(detail.ids);
  });

  on_mail_event(MAIL_EVENTS.MAIL_ACTION, (detail) => {
    if (!detail?.action) return;

    if (TERMINAL_ACTIONS.has(detail.action)) {
      remove_ids(detail.ids ?? []);

      return;
    }

    if ((detail.action as string) === "label") {
      reindex_ids(detail.ids ?? []);
    }
  });

  on_mail_event(MAIL_EVENTS.SNOOZED_CHANGED, () => {
    resync_failures = 0;
    schedule_resync();
  });

  on_mail_event(MAIL_EVENTS.MAIL_STATS_STALE, () => {
    resync_failures = 0;
    schedule_resync();
  });

  on_mail_event(MAIL_EVENTS.MAIL_CHANGED, () => {
    resync_failures = 0;
    schedule_resync();
  });

  on_mail_event(MAIL_EVENTS.MAIL_SOFT_REFRESH, () => {
    resync_failures = 0;
    schedule_resync();
  });

  on_mail_event(MAIL_EVENTS.INBOX_UNREAD_DRIFT, (detail) => {
    void note_server_unread(detail.server_unread);
  });

  subscribe_page_resume(() => {
    resync_failures = 0;
    resync_skip_throttle = true;

    // Returning to a backgrounded tab: a build that stalled while the tab was
    // frozen may never settle on some platforms, so supersede it rather than
    // letting the inbox sit on skeletons until a manual reload.
    if (is_build_stalled()) {
      build_token += 1;
      build_in_progress = false;
    }

    if (!fully_built) void build_index();
    schedule_resync();
  });

  on_mail_event(MAIL_EVENTS.MAIL_ITEM_UPDATED, (detail) => {
    const existing = entries_map.get(detail.id);

    if (!existing) {
      // Not indexed yet (e.g. updated during the initial build). If it's a
      // substantive change to a message that should be in the inbox, pull it in
      // so read-state / category stay accurate; ignore plain flag toggles.
      const explicit_restore =
        detail.is_trashed === false ||
        detail.is_archived === false ||
        detail.is_spam === false;

      if (
        fully_built &&
        !detail.is_trashed &&
        !detail.is_archived &&
        !detail.is_spam &&
        (!!detail.encrypted_metadata || explicit_restore)
      ) {
        if (explicit_restore) forget_removed_ids([detail.id]);
        void reclassify_id(detail.id);
      }

      return;
    }

    if (detail.is_trashed || detail.is_archived || detail.is_spam) {
      remove_ids([detail.id]);

      return;
    }

    if (typeof detail.is_pinned === "boolean") {
      set_ids_pinned([detail.id], detail.is_pinned);
    }

    if (detail.encrypted_metadata && detail.metadata_nonce) {
      if (
        typeof detail.is_read === "boolean" &&
        existing.is_read !== detail.is_read
      ) {
        if (
          apply_upsert([{ ...existing, is_read: detail.is_read }], now_ms())
        ) {
          schedule_persist();
          notify();
        }
      }

      if (recent_reclassify_meta.get(detail.id) !== detail.encrypted_metadata) {
        recent_reclassify_meta.set(detail.id, detail.encrypted_metadata);
        if (recent_reclassify_meta.size > 200) {
          const oldest = recent_reclassify_meta.keys().next().value;

          if (oldest) recent_reclassify_meta.delete(oldest);
        }
        void reclassify_id(detail.id);
      }

      return;
    }

    if (
      typeof detail.is_read === "boolean" &&
      existing.is_read !== detail.is_read
    ) {
      if (apply_upsert([{ ...existing, is_read: detail.is_read }], now_ms())) {
        schedule_persist();
        notify();
      }
    }
  });
}

const MAX_RECLASSIFY_RETRY = 100;

function retry_unclassified_entries(): void {
  const pending = Array.from(entries_map.values())
    .filter((entry) => entry.needs_reclassify === true)
    .sort((a, b) => safe_ts(b.message_ts) - safe_ts(a.message_ts))
    .slice(0, MAX_RECLASSIFY_RETRY)
    .map((entry) => entry.id);

  if (pending.length === 0) return;

  reindex_ids(pending);
}

export async function init_category_index(): Promise<void> {
  const ok = await ensure_loaded();

  if (!ok) return;
  start_event_listeners();

  if (fully_built && entries_map.size > 0) {
    void sync_recent().then(() => {
      retry_unclassified_entries();
      refresh_woken_file_flags();
    });

    return;
  }

  const resumes_older_pages = build_checkpoint !== null;

  void build_index({ force: fully_built && entries_map.size === 0 });
  if (resumes_older_pages) void sync_recent();
}

export interface CategoryMoveTarget {
  id: string;
  thread_token?: string;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  metadata_version?: number;
  is_read?: boolean;
  raw_timestamp?: string;
  timestamp?: string;
}

export interface CategoryWriteResult {
  applied: boolean;
  undecryptable: boolean;
  previous?: PreviousCategoryState;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  metadata_version?: number;
}

const MAX_RECENT_RECLASSIFY_META = 5000;

function remember_own_metadata_write(id: string, encrypted_metadata: string) {
  recent_reclassify_meta.delete(id);
  recent_reclassify_meta.set(id, encrypted_metadata);
  while (recent_reclassify_meta.size > MAX_RECENT_RECLASSIFY_META) {
    const oldest = recent_reclassify_meta.keys().next().value;

    if (oldest === undefined) break;
    recent_reclassify_meta.delete(oldest);
  }
}

async function write_category_state(
  target: CategoryMoveTarget,
  state: PreviousCategoryState,
): Promise<CategoryWriteResult> {
  const result = await update_item_metadata(
    target.id,
    {
      encrypted_metadata: target.encrypted_metadata,
      metadata_nonce: target.metadata_nonce,
      metadata_version: target.metadata_version,
    },
    {
      category: state.category,
      category_pinned: state.category_pinned ? true : undefined,
    },
  );

  if (!result.success) {
    return { applied: false, undecryptable: result.undecryptable === true };
  }

  if (result.encrypted) {
    remember_own_metadata_write(target.id, result.encrypted.encrypted_metadata);
    emit_mail_item_updated({
      id: target.id,
      encrypted_metadata: result.encrypted.encrypted_metadata,
      metadata_nonce: result.encrypted.metadata_nonce,
    });
  }

  return {
    applied: true,
    undecryptable: false,
    previous: result.previous,
    encrypted_metadata: result.encrypted?.encrypted_metadata,
    metadata_nonce: result.encrypted?.metadata_nonce,
    metadata_version: result.written_version,
  };
}

export async function write_category_states(
  writes: ReadonlyArray<{
    target: CategoryMoveTarget;
    state: PreviousCategoryState;
  }>,
): Promise<Map<string, CategoryWriteResult>> {
  const results = await write_items_metadata(
    writes.map(({ target, state }) => ({
      id: target.id,
      current: {
        encrypted_metadata: target.encrypted_metadata,
        metadata_nonce: target.metadata_nonce,
        metadata_version: target.metadata_version,
      },
      updates: {
        category: state.category,
        category_pinned: state.category_pinned ? true : undefined,
      },
    })),
  );
  const outcomes = new Map<string, CategoryWriteResult>();

  batch_index_updates(() => {
    for (const { target } of writes) {
      const result = results.get(target.id);

      if (!result?.success) {
        outcomes.set(target.id, {
          applied: false,
          undecryptable: result?.undecryptable === true,
        });
        continue;
      }

      if (result.encrypted) {
        remember_own_metadata_write(
          target.id,
          result.encrypted.encrypted_metadata,
        );
        emit_mail_item_updated({
          id: target.id,
          encrypted_metadata: result.encrypted.encrypted_metadata,
          metadata_nonce: result.encrypted.metadata_nonce,
        });
      }

      outcomes.set(target.id, {
        applied: true,
        undecryptable: false,
        previous: result.previous,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
        metadata_version: result.written_version,
      });
    }
  });

  return outcomes;
}

export function group_thread_entries(
  thread_tokens: ReadonlySet<string>,
): Map<string, CategoryIndexEntry[]> {
  const groups = new Map<string, CategoryIndexEntry[]>();

  if (thread_tokens.size === 0) return groups;
  for (const entry of entries_map.values()) {
    const token = entry.thread_token;

    if (!token || !thread_tokens.has(token)) continue;
    const group = groups.get(token);

    if (group) group.push(entry);
    else groups.set(token, [entry]);
  }

  return groups;
}

export function thread_category_of(
  entries: Iterable<CategoryIndexEntry>,
): EmailCategory | null {
  const wall = now_ms();
  let newest: CategoryIndexEntry | null = null;
  let newest_ts = -1;
  let pinned: EmailCategory | undefined;
  let pinned_ts = -1;
  let system_locked = false;

  for (const entry of entries) {
    if (entry.snoozed_until && safe_ts(entry.snoozed_until) > wall) continue;
    const ts = safe_ts(entry.message_ts);

    if (entry.system_locked) system_locked = true;

    if (ts > newest_ts) {
      newest = entry;
      newest_ts = ts;
    }
    if (entry.category_pinned && ts >= pinned_ts) {
      pinned = entry.category;
      pinned_ts = ts;
    }
  }

  if (!newest) return null;
  if (system_locked) return "primary";

  return fold_category(pinned ?? newest.category);
}

export function apply_category_pins_locally(
  targets: readonly CategoryMoveTarget[],
  category: EmailCategory,
): void {
  for (const target of targets) note_recent_pin(target.id, category);
  upsert_entries(
    targets.map((target) => pinned_category_entry(target, category)),
    undefined,
    undefined,
    true,
  );
}

export function pinned_category_entry(
  target: CategoryMoveTarget,
  category: EmailCategory,
): CategoryIndexEntry {
  const existing = entries_map.get(target.id);
  const system_locked = existing?.system_locked === true;

  return {
    ...(existing ?? {}),
    id: target.id,
    thread_token: existing?.thread_token ?? target.thread_token,
    message_ts:
      existing?.message_ts || target.raw_timestamp || target.timestamp || "",
    is_read: existing?.is_read ?? target.is_read ?? true,
    category: system_locked ? "primary" : category,
    category_pinned: !system_locked,
    needs_reclassify: undefined,
    source: undefined,
    light_source: undefined,
  };
}

export function apply_category_pin_locally(
  target: CategoryMoveTarget,
  category: EmailCategory,
): void {
  note_recent_pin(target.id, category);
  upsert_entries(
    [pinned_category_entry(target, category)],
    undefined,
    undefined,
    true,
  );
}

export function restore_category_entry_locally(
  id: string,
  snapshot?: CategoryIndexEntry,
): void {
  clear_recent_pin(id);
  if (snapshot) {
    if (snapshot.category_pinned) note_recent_pin(id, snapshot.category);
    const current = entries_map.get(id);

    upsert_entries(
      [
        {
          ...snapshot,
          is_read: current?.is_read ?? snapshot.is_read,
          is_pinned: current?.is_pinned ?? snapshot.is_pinned,
          snoozed_until: current
            ? current.snoozed_until
            : snapshot.snoozed_until,
        },
      ],
      undefined,
      undefined,
      true,
    );

    return;
  }
  if (entries_map.has(id)) {
    entries_map.delete(id);
    mark_dirty(id);
    schedule_persist();
    notify();
  }
  if (fully_built) void reclassify_id(id);
}

export async function set_message_category(
  target: CategoryMoveTarget,
  category: EmailCategory,
): Promise<CategoryWriteResult> {
  const outcome = await write_category_state(target, {
    category,
    category_pinned: true,
  });

  if (outcome.applied) apply_category_pin_locally(target, category);

  return outcome;
}

export async function restore_message_category(
  target: CategoryMoveTarget,
  previous: PreviousCategoryState,
): Promise<CategoryWriteResult> {
  return write_category_state(target, {
    category: previous.category,
    category_pinned: previous.category_pinned,
  });
}

export function is_thread_grouping(): boolean {
  return thread_grouping;
}

export function get_thread_category(
  thread_token: string | undefined,
): EmailCategory | null {
  if (!thread_token || !thread_grouping) return null;

  const members: CategoryIndexEntry[] = [];

  for (const entry of entries_map.values()) {
    if (entry.thread_token === thread_token) members.push(entry);
  }

  return thread_category_of(members);
}

export async function clear_category_index(): Promise<void> {
  if (persist_timer) {
    clearTimeout(persist_timer);
    persist_timer = null;
  }
  if (notify_timer) {
    clearTimeout(notify_timer);
    notify_timer = null;
  }
  if (resync_timer) {
    clearTimeout(resync_timer);
    resync_timer = null;
  }
  if (wake_timer) {
    clearTimeout(wake_timer);
    wake_timer = null;
  }

  build_token += 1;
  index_generation += 1;
  reset_build_resume();
  clear_entry_previews();
  entries_map = new Map();
  clear_all_read_intents();
  clear_removed_items();
  absent_strikes.clear();
  recent_pins.clear();
  sibling_verify_at.clear();
  dirty_chunks.clear();
  fully_built = false;
  serving_previous_build = false;
  files_pass_done = false;
  session_reconciled = false;
  built_custom_categories_key = null;
  built_stamp = null;
  full_build_ms = 0;
  build_capped = false;
  resync_failures = 0;
  last_build_ms = 0;
  build_checkpoint = null;
  head_cursors = [];
  last_gap_rebuild_ms = 0;
  reset_unread_verify();
  drift_rebuilds = 0;
  seen_ts = {};
  suppressed_ids.clear();
  loaded_for_account = null;
  active_account_id = null;
  ensure_loaded_promise = null;
  ensure_loaded_account = null;
  notify();

  try {
    const db = await open_db();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");

      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
  } catch {
    return;
  }
}

export async function delete_category_index_for_account(
  account_id: string,
): Promise<void> {
  clear_category_index_memory();

  if (!account_id) return;

  try {
    const db = await open_db();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);

      store.delete(account_id);
      store.delete(preview_record_key(account_id));
      store.delete(legacy_preview_record_key(account_id));
      for (let i = 0; i < PERSIST_CHUNK_COUNT; i++) {
        store.delete(chunk_record_key(account_id, i));
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
  } catch {
    return;
  }
}
