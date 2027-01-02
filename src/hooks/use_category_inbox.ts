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
import type { InboxEmail, EmailListState, EmailCategory } from "@/types/email";
import type { FormatOptions } from "@/utils/date_format";
import type {
  BulkDeleteOptions,
  UseEmailListReturn,
  FetchPageOptions,
  ListFilter,
} from "./email_list_types";
import type { BulkActionResult } from "./bulk_action_result";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
  useSyncExternalStore,
} from "react";

import {
  fetch_mail_by_ids_reconciled,
  group_emails_by_thread,
  insert_emails_at,
  trashes_whole_thread,
  DEFAULT_PAGE_SIZE,
  type RestoredEmailEntry,
} from "./email_list_helpers";
import { use_email_list_actions } from "./use_email_list_actions";
import { use_email_list_bulk } from "./use_email_list_bulk";
import { MAIL_EVENTS } from "./mail_events";

import { resolve_effective_page_size } from "@/lib/inbox_page_size";
import { mark_preload_stale } from "@/components/email/hooks/preload_cache";
import {
  has_passphrase_in_memory,
  on_keys_ready,
} from "@/services/crypto/memory_key_store";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import {
  batch_index_updates,
  init_category_index,
  build_index,
  get_page_ids,
  get_category_total,
  is_index_settled,
  is_serving_previous_build,
  is_fully_built,
  get_index_entry_count,
  get_active_tabs,
  fold_to_active_tab,
  is_build_in_progress,
  is_build_stalled,
  is_index_capped,
  subscribe as subscribe_index,
  get_version as get_index_version,
  remove_ids,
  remove_ids_absent_from_server,
  clear_absent_strikes,
  suppress_ids,
  clear_suppressed_ids,
  remove_thread_entries,
  reindex_ids,
  request_full_rebuild,
  is_representative_unread,
  index_arrival,
  sync_recent,
  set_sort_order,
  reconcile_server_read,
  reconcile_unread_thread_siblings,
  get_thread_rep_id,
  set_thread_grouping,
  set_ids_read,
} from "@/services/category_index";
import { use_failed_list_retry } from "@/hooks/use_load_recovery";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { report_refresh } from "@/services/inbox_refresh";
import { request_cache } from "@/services/api/request_cache";
import {
  drop_removed_after,
  removed_within,
  was_removed_after,
} from "@/services/removed_items";
import { REMOVAL_SETTLE_MS } from "@/hooks/list_removal";
import {
  read_list_snapshot,
  schedule_list_snapshot,
} from "@/services/list_snapshot_store";
import {
  apply_flag_intents,
  resolve_read_intent,
} from "@/services/read_intent";
import { register_visible_rows } from "@/services/user_opened_mail";
import { get_thread_messages } from "@/services/api/mail";
import { set_thread_trashed } from "@/services/trash_state";
import { with_rate_limit_retry } from "@/services/api/rate_limit_retry";
import { batch_archive as api_batch_archive } from "@/services/api/archive";
import { bulk_update_metadata_by_ids } from "@/services/crypto/mail_metadata";
import {
  is_decrypt_pending,
  on_pending_decrypt_retry,
} from "@/services/crypto/decrypt_readiness";
import { emit_mail_soft_refresh } from "@/hooks/email_action_types";
import { ignore_error } from "@/lib/ignore_error";
import { within_deadline } from "@/lib/deadline";
import { is_spam_reportable } from "@/lib/utils";
import {
  assemble_cached_page,
  assemble_known_rows,
  category_cache_generation,
  category_row_cache,
  claim_category_row_cache,
  fill_pending_rows,
  forget_rows,
  has_pending_rows,
  is_pending_row,
  patch_row,
  remember_rows,
  settle_pending_rows,
  type RowStore,
} from "./email_list_helpers/row_store";

interface ThreadAction {
  cancel: () => void;
  finish: (server_op: (sibling_ids: string[]) => Promise<boolean>) => void;
}

const EMPTY_STATE: EmailListState = {
  emails: [],
  is_loading: true,
  is_loading_more: false,
  total_messages: 0,
  has_more: false,
  has_initial_load: false,
};

const VISIBLE_REFETCH_MIN_MS = 10_000;
const ARRIVAL_REFETCH_DEBOUNCE_MS = 800;
const SENT_REFETCH_DEBOUNCE_MS = 250;
const PREFETCH_DELAY_MS = 250;
const PREFETCH_MAX_TABS = 6;
const PREFETCH_BUSY_WAIT_MS = 200;
const PREFETCH_BUSY_MAX_WAITS = 25;
const LOADING_BACKSTOP_MS = 6_000;
const GATE_RECHECK_MS = 15_000;
const MAX_FETCH_RETRIES = 4;
const FETCH_RETRY_DELAY_MS = 1500;
const LIST_LOAD_DEADLINE_MS = 45_000;
const MAX_PAGE_FILL_ROUNDS = 10;
const MAX_PENDING_ROW_RETRIES = 5;
const VISIBLE_PENDING_ROW_RETRIES = 3;
const PENDING_ROW_RETRY_BASE_MS = 2_000;
const MAX_EARLY_ARRIVAL_ROWS = 10;

function build_page_cache_key(
  category: EmailCategory,
  target_page: number,
  variant: string,
  ids: string[],
): string {
  const unread_bits = ids
    .map((id) => (is_representative_unread(id) ? "u" : "r"))
    .join("");

  return `${category}:${target_page}:${variant}:${unread_bits}:${ids.join(",")}`;
}

function cache_key_scope(key: string): string {
  return key.split(":").slice(0, 3).join(":");
}

const PAGE_CACHE_LIMIT = 24;

function cache_key_ids(key: string): string[] {
  return key.split(":").slice(4).join(":").split(",");
}

function evict_cache_entries_touching(
  cache: Map<string, InboxEmail[]>,
  ids: Set<string>,
): void {
  for (const key of cache.keys()) {
    if (cache_key_ids(key).some((id) => ids.has(id))) cache.delete(key);
  }
}

function touch_cache_entry(
  cache: Map<string, InboxEmail[]>,
  key: string,
  value: InboxEmail[],
): void {
  cache.delete(key);
  cache.set(key, value);

  if (cache.size > PAGE_CACHE_LIMIT) {
    const oldest = cache.keys().next().value;

    if (oldest) cache.delete(oldest);
  }
}

function is_awake(email: InboxEmail): boolean {
  if (!email.snoozed_until) return true;

  const wake_ms = new Date(email.snoozed_until).getTime();

  return Number.isNaN(wake_ms) || wake_ms <= Date.now();
}

function correct_received_rows(rows: InboxEmail[]): InboxEmail[] {
  return apply_flag_intents(rows).map((email) => {
    const intended = resolve_read_intent(email);

    if (intended !== undefined) {
      return email.is_read === intended
        ? email
        : { ...email, is_read: intended };
    }

    return email.is_read && is_representative_unread(email.id)
      ? { ...email, is_read: false }
      : email;
  });
}

function belongs_in_inbox(email: InboxEmail): boolean {
  return (
    email.item_type === "received" &&
    !email.is_trashed &&
    !email.is_archived &&
    !email.is_spam &&
    (email.labels?.length ?? 0) === 0 &&
    (email.folders?.length ?? 0) === 0 &&
    is_awake(email)
  );
}

function is_index_readable(): boolean {
  if (is_index_settled()) return true;
  if (is_serving_previous_build()) return true;

  return is_fully_built() && get_index_entry_count() > 0;
}

function is_empty_page_confirmed(): boolean {
  if (!is_index_readable()) return false;

  return (
    get_index_entry_count() > 0 ||
    is_index_settled() ||
    removed_within(REMOVAL_SETTLE_MS)
  );
}

function assemble_switch_rows(
  pages: Map<string, InboxEmail[]>,
  store: RowStore,
  category: EmailCategory,
  page: number,
  variant: string,
  ids: string[],
): InboxEmail[] | null {
  if (ids.length === 0) return null;

  return (
    pages.get(build_page_cache_key(category, page, variant, ids)) ??
    assemble_known_rows(store, ids, is_representative_unread)
  );
}

function fill_missing_rows(store: RowStore, rows: InboxEmail[]): void {
  remember_rows(
    store,
    rows.filter((row) => !is_pending_row(row) && !store.has(row.id)),
  );
}

type FetchedRows = Awaited<ReturnType<typeof fetch_mail_by_ids_reconciled>>;

async function fetch_arrivals_first(
  ids: string[],
  arrival_ids: string[],
  fetch_rows: (ids: string[]) => Promise<FetchedRows>,
  on_arrivals: (rows: InboxEmail[]) => void,
): Promise<FetchedRows> {
  if (arrival_ids.length === 0) return fetch_rows(ids);

  const arriving = new Set(arrival_ids);
  const [first, rest] = await Promise.all([
    fetch_rows(arrival_ids).then((result) => {
      if (result.request_ok) on_arrivals(result.emails);

      return result;
    }),
    fetch_rows(ids.filter((id) => !arriving.has(id))),
  ]);
  const position = new Map(ids.map((id, index) => [id, index]));

  return {
    emails: [...first.emails, ...rest.emails].sort(
      (a, b) => (position.get(a.id) ?? 0) - (position.get(b.id) ?? 0),
    ),
    missing_ids: [...first.missing_ids, ...rest.missing_ids],
    unrenderable_ids: [...first.unrenderable_ids, ...rest.unrenderable_ids],
    request_ok: first.request_ok && rest.request_ok,
  };
}

async function fill_page_rows(
  first: FetchedRows,
  page_ids: string[],
  next_page_ids: (absent: ReadonlySet<string>) => string[],
  fetch_rows: (ids: string[]) => Promise<FetchedRows>,
): Promise<{ result: FetchedRows; page_ids: string[] }> {
  if (!first.request_ok) return { result: first, page_ids };

  const emails = new Map(first.emails.map((email) => [email.id, email]));
  const missing = new Set(first.missing_ids);
  const unrenderable = new Set(first.unrenderable_ids);
  const requested = new Set(page_ids);
  let unconfirmed = first.missing_ids;
  let wanted = page_ids;

  for (let round = 0; round < MAX_PAGE_FILL_ROUNDS; round += 1) {
    const absent = new Set([...missing, ...unrenderable]);

    for (const email of emails.values()) {
      if (!belongs_in_inbox(email)) absent.add(email.id);
    }
    if (absent.size === 0) break;

    const next = next_page_ids(absent);
    const extra = next.filter((id) => !requested.has(id));
    const request = [...extra, ...unconfirmed];

    if (request.length === 0) {
      wanted = next;
      break;
    }

    const more = await fetch_rows(request);

    if (!more.request_ok) break;

    wanted = next;
    unconfirmed = [];
    for (const id of extra) requested.add(id);
    for (const email of more.emails) {
      emails.set(email.id, email);
      missing.delete(email.id);
    }
    for (const id of more.missing_ids) missing.add(id);
    for (const id of more.unrenderable_ids) unrenderable.add(id);
    if (more.missing_ids.length > 0) {
      remove_ids_absent_from_server(more.missing_ids);
    }
  }

  const position = new Map(wanted.map((id, index) => [id, index]));
  const rank = (email: InboxEmail): number =>
    position.get(email.id) ?? wanted.length;

  return {
    result: {
      emails: [...emails.values()].sort((a, b) => rank(a) - rank(b)),
      missing_ids: [...missing],
      unrenderable_ids: [...unrenderable],
      request_ok: true,
    },
    page_ids: wanted,
  };
}

function wait_ms(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function build_load_failed_state(prev: EmailListState): EmailListState {
  return {
    ...prev,
    emails: settle_pending_rows(prev.emails, is_decrypt_pending),
    is_loading: false,
    has_initial_load: true,
    has_load_error: prev.emails.length === 0,
  };
}

function same_row_value(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((value, i) => value === b[i]);
  }

  return false;
}

function same_row(a: InboxEmail, b: InboxEmail): boolean {
  const left = a as unknown as Record<string, unknown>;
  const right = b as unknown as Record<string, unknown>;
  const a_keys = Object.keys(left);

  if (a_keys.length !== Object.keys(right).length) return false;

  return a_keys.every((key) => same_row_value(left[key], right[key]));
}

function reuse_stable_rows(
  prev: InboxEmail[],
  next: InboxEmail[],
): InboxEmail[] {
  if (prev.length === 0) return next;

  const previous = new Map(prev.map((email) => [email.id, email]));
  let reused = false;

  const merged = next.map((email) => {
    const existing = previous.get(email.id);

    if (existing && existing !== email && same_row(existing, email)) {
      reused = true;

      return existing;
    }

    return email;
  });

  return reused ? merged : next;
}

function build_list_state(
  prev: EmailListState,
  emails: InboxEmail[],
  total: number,
  has_more: boolean,
): EmailListState {
  const selected = new Set(
    prev.emails.filter((e) => e.is_selected).map((e) => e.id),
  );
  const next =
    selected.size > 0
      ? emails.map((e) =>
          selected.has(e.id) ? { ...e, is_selected: true } : e,
        )
      : emails;

  return {
    emails: reuse_stable_rows(prev.emails, next),
    is_loading: false,
    is_loading_more: false,
    total_messages: total,
    has_more,
    has_initial_load: true,
  };
}

function keep_index_in_step(result: BulkActionResult): BulkActionResult {
  if (result.failed_ids.length > 0) reindex_ids(result.failed_ids);

  const removal = result.removal;

  if (!removal) return result;

  const failed = new Set(result.failed_ids);
  const removed_ids = removal.ids.filter((id) => !failed.has(id));

  return {
    ...result,
    removal: {
      ...removal,
      undo: () => {
        reindex_ids(removed_ids);
        removal.undo();
      },
      redo: () => {
        remove_ids(removed_ids);
        removal.redo();
      },
    },
  };
}

export function use_category_inbox(
  active_category: EmailCategory,
  requested_page: number,
  enabled: boolean,
  list_filter: ListFilter = "all",
  window_batches = 0,
): UseEmailListReturn {
  const { has_keys, user } = use_auth();
  const { preferences } = use_preferences();

  const index_version = useSyncExternalStore(
    subscribe_index,
    get_index_version,
    get_index_version,
  );

  useEffect(() => {
    set_sort_order(
      preferences.inbox_sort_order === "oldest_first" ? "asc" : "desc",
    );
  }, [preferences.inbox_sort_order]);

  useEffect(() => {
    set_thread_grouping(preferences.conversation_grouping !== false);
  }, [preferences.conversation_grouping]);

  const batch_size = resolve_effective_page_size(
    preferences.inbox_page_size,
    preferences.low_network_mode,
    DEFAULT_PAGE_SIZE,
  );
  const windowed = window_batches >= 1;
  const windowed_ref = useRef(windowed);

  windowed_ref.current = windowed;
  const page = windowed ? 0 : requested_page;
  const page_size = windowed
    ? batch_size * Math.floor(window_batches)
    : batch_size;

  const format_options: FormatOptions = useMemo(
    () => ({
      date_format: preferences.date_format as FormatOptions["date_format"],
      time_format: preferences.time_format,
      relative_dates: preferences.relative_dates !== false,
    }),
    [
      preferences.date_format,
      preferences.time_format,
      preferences.relative_dates,
    ],
  );

  const page_variant = useMemo(
    () =>
      `${preferences.conversation_grouping !== false ? "g1" : "g0"}~${format_options.date_format}~${format_options.time_format}`,
    [preferences.conversation_grouping, format_options],
  );
  const [state, set_state] = useState<EmailListState>(() => {
    if (!enabled || !user?.email) return EMPTY_STATE;
    if (category_row_cache.owner !== user.email) return EMPTY_STATE;

    const ids = get_page_ids(active_category, page, page_size, list_filter);
    const rows = assemble_switch_rows(
      category_row_cache.pages,
      category_row_cache.rows,
      active_category,
      page,
      page_variant,
      ids,
    );

    if (!rows) return EMPTY_STATE;

    const total = get_category_total(active_category, list_filter);

    return build_list_state(
      EMPTY_STATE,
      correct_received_rows(rows),
      total,
      (page + 1) * page_size < total,
    );
  });
  const [gate_recheck, set_gate_recheck] = useState(0);
  const scope_key = JSON.stringify([
    user?.id,
    user?.email,
    active_category,
    list_filter,
  ]);
  const kept_ids_ref = useRef<Set<string>>(new Set());
  const prev_category_ref = useRef(scope_key);
  const committed_category_ref = useRef(scope_key);

  committed_category_ref.current = scope_key;
  const active_category_ref = useRef(active_category);

  active_category_ref.current = active_category;

  const visible_rows_ref = useRef(state.emails);

  visible_rows_ref.current = state.emails;

  useEffect(
    () =>
      register_visible_rows((id) =>
        visible_rows_ref.current.find((email) => email.id === id),
      ),
    [],
  );

  useEffect(() => {
    const handle_item_update = (event: Event) => {
      const detail = (event as CustomEvent).detail;

      mark_preload_stale(detail.id);

      const rep_id = get_thread_rep_id(detail.id);
      const affected_ids = new Set(
        rep_id && rep_id !== detail.id ? [detail.id, rep_id] : [detail.id],
      );

      evict_cache_entries_touching(page_cache.current, affected_ids);

      const left_inbox =
        detail.is_trashed === true ||
        detail.is_archived === true ||
        detail.is_spam === true ||
        (detail.folders !== undefined && detail.folders.length > 0);

      if (left_inbox) {
        forget_rows(row_store.current, [detail.id]);
        remove_ids([detail.id]);
        set_state((prev) => {
          const had_email = prev.emails.some((e) => e.id === detail.id);

          return {
            ...prev,
            emails: prev.emails.filter((e) => e.id !== detail.id),
            total_messages: had_email
              ? Math.max(0, prev.total_messages - 1)
              : prev.total_messages,
          };
        });

        return;
      }

      if (detail.is_read !== undefined) {
        set_ids_read([detail.id], detail.is_read);
      }

      patch_row(row_store.current, detail.id, detail);
      set_state((prev) => ({
        ...prev,
        emails: prev.emails.map((e) =>
          e.id === detail.id ? { ...e, ...detail } : e,
        ),
      }));
    };
    const handle_items_removed = (event: Event) => {
      const detail = (event as CustomEvent).detail as { ids: string[] };

      if (!detail?.ids?.length) return;

      const id_set = new Set(detail.ids);

      for (const id of detail.ids) mark_preload_stale(id);
      forget_rows(row_store.current, detail.ids);
      remove_ids(detail.ids);

      evict_cache_entries_touching(page_cache.current, id_set);

      set_state((prev) => {
        const emails = prev.emails.filter((e) => !id_set.has(e.id));
        const removed = prev.emails.length - emails.length;

        return {
          ...prev,
          emails,
          total_messages: Math.max(0, prev.total_messages - removed),
        };
      });
    };

    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_item_update);
    window.addEventListener(
      MAIL_EVENTS.MAIL_ITEMS_REMOVED,
      handle_items_removed,
    );

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        handle_item_update,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEMS_REMOVED,
        handle_items_removed,
      );
    };
  }, [set_state]);

  const last_signature_ref = useRef<string>("");
  const early_paint_scope_ref = useRef<string>("");
  const early_paint_count_ref = useRef(0);
  const keys_ready_account_ref = useRef<string | null>(null);
  const abort_ref = useRef<AbortController | null>(null);
  const in_flight_key_ref = useRef("");
  const page_cache = useRef<Map<string, InboxEmail[]>>(
    category_row_cache.pages,
  );
  const row_store = useRef<RowStore>(category_row_cache.rows);
  const last_arrival_fetch_ref = useRef(0);
  const fetch_retry_ref = useRef<{ sig: string; attempts: number }>({
    sig: "",
    attempts: 0,
  });
  const fetch_retry_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const pending_retry_ref = useRef<{ sig: string; attempts: number }>({
    sig: "",
    attempts: 0,
  });
  const ready_during_fetch = useRef(new Set<string>());
  const refill_sig_ref = useRef("");
  const fetch_seq_ref = useRef(0);
  const pending_retry_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const fetch_in_flight_ref = useRef(false);
  const fetch_run_ref = useRef<Promise<boolean> | null>(null);
  const rendered_rows_ref = useRef(0);
  const fetch_page_ref = useRef<
    | ((
        page: number,
        limit: number,
        options?: FetchPageOptions,
      ) => Promise<boolean>)
    | null
  >(null);

  if (prev_category_ref.current !== scope_key) {
    prev_category_ref.current = scope_key;
    kept_ids_ref.current = new Set();
    abort_ref.current?.abort();
    abort_ref.current = null;
    in_flight_key_ref.current = "";

    const switch_ids = get_page_ids(
      active_category,
      page,
      page_size,
      list_filter,
    );
    const switch_rows =
      category_row_cache.owner === (user?.email ?? null) &&
      assemble_switch_rows(
        page_cache.current,
        row_store.current,
        active_category,
        page,
        page_variant,
        switch_ids,
      );

    if (switch_rows) {
      const switch_total = get_category_total(active_category, list_filter);

      set_state((prev) =>
        build_list_state(
          prev,
          correct_received_rows(switch_rows),
          switch_total,
          (page + 1) * page_size < switch_total,
        ),
      );
    } else if (
      switch_ids.length === 0 &&
      category_row_cache.owner === (user?.email ?? null) &&
      is_empty_page_confirmed()
    ) {
      set_state((prev) => ({
        ...prev,
        emails: [],
        is_loading: false,
        is_loading_more: false,
        total_messages: 0,
        has_more: false,
        has_initial_load: true,
        has_load_error: false,
      }));
    } else {
      set_state((prev) => ({ ...prev, emails: [], is_loading: true }));
    }
  }

  useLayoutEffect(() => {
    return () => {
      abort_ref.current?.abort();
      abort_ref.current = null;
      last_signature_ref.current = "";
      in_flight_key_ref.current = "";
      if (fetch_retry_timer_ref.current) {
        clearTimeout(fetch_retry_timer_ref.current);
        fetch_retry_timer_ref.current = null;
      }
      if (pending_retry_timer_ref.current) {
        clearTimeout(pending_retry_timer_ref.current);
        pending_retry_timer_ref.current = null;
      }
    };
  }, [enabled, user?.id, user?.email]);

  useEffect(() => {
    if (!enabled) return;
    if (!has_keys) return;
    if (!user?.email) return;

    const account = user.email;

    const run = () => {
      if (keys_ready_account_ref.current !== account) {
        const owned = category_row_cache.owner === account;

        keys_ready_account_ref.current = account;
        claim_category_row_cache(account);
        if (!owned) last_signature_ref.current = "";
        early_paint_scope_ref.current = "";
      }

      clear_suppressed_ids();
      void init_category_index();
    };

    return on_keys_ready(run);
  }, [enabled, has_keys, user?.email]);

  useEffect(() => {
    if (!enabled) return;
    if (!state.is_loading) return;

    let timer: ReturnType<typeof setTimeout>;

    const settle_or_wait = () => {
      const fetch_pending =
        fetch_in_flight_ref.current || fetch_retry_timer_ref.current !== null;
      const build_healthy = is_build_in_progress() && !is_build_stalled();

      if (fetch_pending || build_healthy) {
        timer = setTimeout(settle_or_wait, LOADING_BACKSTOP_MS);

        return;
      }

      if (is_build_stalled()) {
        void init_category_index();
      }

      set_state((prev) =>
        prev.is_loading
          ? { ...prev, is_loading: false, has_initial_load: true }
          : prev,
      );
    };

    timer = setTimeout(settle_or_wait, LOADING_BACKSTOP_MS);

    return () => clearTimeout(timer);
  }, [enabled, state.is_loading, active_category]);

  const prefetching_ref = useRef(new Set<string>());

  const page_cache_key = useCallback(
    (target_page: number, ids: string[]): string =>
      build_page_cache_key(active_category, target_page, page_variant, ids),
    [active_category, page_variant],
  );

  const is_page_cached = useCallback(
    (target_page: number, limit: number): boolean => {
      const ids = get_page_ids(
        active_category,
        target_page,
        limit,
        list_filter,
        kept_ids_ref.current,
      );

      if (ids.length === 0) return true;

      return (
        page_cache.current.has(page_cache_key(target_page, ids)) ||
        (category_row_cache.owner === (user?.email ?? null) &&
          assemble_cached_page(
            row_store.current,
            ids,
            is_representative_unread,
          ) !== null)
      );
    },
    [active_category, page_cache_key, list_filter, user?.email],
  );

  const load_page = useCallback(
    async (
      target_page: number,
      limit: number,
      options?: FetchPageOptions,
    ): Promise<boolean> => {
      const silent = options?.silent === true;
      const force = options?.force === true;

      if (!enabled) return false;
      if (!has_passphrase_in_memory()) {
        last_signature_ref.current = "";

        return false;
      }
      if (user?.email) claim_category_row_cache(user.email);

      let snapshot_painted = false;
      let fetch_settled = false;

      const schedule_retry = (): boolean => {
        const retry_sig = `${active_category}|${target_page}`;
        const prev = fetch_retry_ref.current;
        const attempts = prev.sig === retry_sig ? prev.attempts : 0;

        if (attempts >= MAX_FETCH_RETRIES) return false;

        fetch_retry_ref.current = { sig: retry_sig, attempts: attempts + 1 };
        if (fetch_retry_timer_ref.current) {
          clearTimeout(fetch_retry_timer_ref.current);
        }
        fetch_retry_timer_ref.current = setTimeout(() => {
          fetch_retry_timer_ref.current = null;
          void fetch_page_ref.current?.(
            target_page,
            limit,
            snapshot_painted ? { ...options, silent: true } : options,
          );
        }, FETCH_RETRY_DELAY_MS);

        return true;
      };

      const schedule_pending_retry = (page_ids: string[]): number => {
        const pending_sig = `${active_category}|${target_page}|${page_ids.join(",")}`;
        const prev = pending_retry_ref.current;
        const attempts = prev.sig === pending_sig ? prev.attempts : 0;

        if (attempts >= MAX_PENDING_ROW_RETRIES) return attempts;

        pending_retry_ref.current = {
          sig: pending_sig,
          attempts: attempts + 1,
        };
        if (pending_retry_timer_ref.current) {
          clearTimeout(pending_retry_timer_ref.current);
        }
        pending_retry_timer_ref.current = setTimeout(
          () => {
            pending_retry_timer_ref.current = null;
            void fetch_page_ref.current?.(target_page, limit, {
              ...options,
              silent: true,
              force: true,
            });
          },
          page_ids.some((id) => ready_during_fetch.current.has(id))
            ? 0
            : PENDING_ROW_RETRY_BASE_MS * 2 ** attempts,
        );

        return attempts;
      };

      const clear_pending_retry = (): void => {
        pending_retry_ref.current = { sig: "", attempts: 0 };
        if (pending_retry_timer_ref.current) {
          clearTimeout(pending_retry_timer_ref.current);
          pending_retry_timer_ref.current = null;
        }
      };

      const fetch_category = scope_key;
      const removal_window_start = Date.now() - REMOVAL_SETTLE_MS;
      const is_leaving = (id: string): boolean =>
        was_removed_after(id, removal_window_start);
      const ids = get_page_ids(
        active_category,
        target_page,
        limit,
        list_filter,
        kept_ids_ref.current,
        is_leaving,
      );

      if (list_filter !== "all") {
        for (const id of ids) kept_ids_ref.current.add(id);
      }

      const total = get_category_total(
        active_category,
        list_filter,
        kept_ids_ref.current,
        is_leaving,
      );
      const has_more = (target_page + 1) * limit < total;
      const cache_key = page_cache_key(target_page, ids);

      if (
        !force &&
        abort_ref.current !== null &&
        in_flight_key_ref.current === cache_key &&
        committed_category_ref.current === fetch_category
      ) {
        return fetch_run_ref.current ?? true;
      }

      abort_ref.current?.abort();

      const generation = category_cache_generation();
      const request_seq = ++fetch_seq_ref.current;
      const is_superseded = (): boolean =>
        generation !== category_cache_generation() ||
        request_seq !== fetch_seq_ref.current ||
        committed_category_ref.current !== fetch_category;

      if (ids.length === 0) {
        const past_capped_index =
          is_index_capped() && target_page * limit >= total;
        const built = is_empty_page_confirmed() || past_capped_index;

        abort_ref.current = null;
        set_state({
          emails: [],
          is_loading: !built,
          is_loading_more: false,
          total_messages: total,
          has_more: false,
          has_initial_load: built,
        });

        return built;
      }

      const controller = new AbortController();

      abort_ref.current = controller;
      in_flight_key_ref.current = cache_key;

      const cached = page_cache.current.get(cache_key);

      if (cached && !force) {
        abort_ref.current = null;
        in_flight_key_ref.current = "";
        touch_cache_entry(page_cache.current, cache_key, cached);
        set_state((prev) =>
          build_list_state(
            prev,
            correct_received_rows(cached),
            total,
            has_more,
          ),
        );

        return true;
      }

      const assembled =
        force || category_row_cache.owner !== (user?.email ?? null)
          ? null
          : (assemble_cached_page(
              row_store.current,
              ids,
              is_representative_unread,
            ) ??
            (silent
              ? null
              : assemble_known_rows(
                  row_store.current,
                  ids,
                  is_representative_unread,
                )));

      if (assembled) {
        snapshot_painted = true;
        set_state((prev) =>
          build_list_state(
            prev,
            correct_received_rows(assembled),
            total,
            has_more,
          ),
        );
      }

      const quiet = silent || assembled !== null;

      if (!quiet) {
        set_state((prev) => ({ ...prev, is_loading: true }));
      }
      fetch_in_flight_ref.current = true;
      ready_during_fetch.current.clear();

      const owner = user?.email || "";

      if (
        !quiet &&
        !force &&
        target_page === 0 &&
        owner &&
        list_filter === "all"
      ) {
        void read_list_snapshot(
          `category:${active_category}`,
          owner,
          (saved_key) =>
            cache_key_scope(saved_key) === cache_key_scope(cache_key),
          format_options,
        ).then((snapshot) => {
          if (!snapshot || fetch_settled) return;
          if (controller.signal.aborted || is_superseded()) return;

          const saved_rows: RowStore = new Map();

          remember_rows(saved_rows, snapshot.emails);

          const rows = drop_removed_after(
            correct_received_rows(
              assemble_known_rows(saved_rows, ids, is_representative_unread) ??
                [],
            ),
            snapshot.saved_at,
          );

          if (rows.length === 0) return;

          set_state((prev) => {
            if (prev.emails.length > 0) return prev;

            snapshot_painted = true;

            return build_list_state(prev, rows, total, has_more);
          });
        });
      }

      const fetch_started_at = Date.now();
      const to_rows = (emails: InboxEmail[]): InboxEmail[] => {
        const received_only = correct_received_rows(
          emails.filter(belongs_in_inbox),
        );

        return drop_removed_after(
          preferences.conversation_grouping !== false
            ? group_emails_by_thread(received_only)
            : received_only,
          fetch_started_at,
        );
      };
      const unknown_ids =
        silent &&
        category_row_cache.owner === owner &&
        pending_retry_ref.current.attempts === 0
          ? ids.filter((id) => !row_store.current.has(id))
          : [];
      const reuse_known =
        windowed_ref.current &&
        silent &&
        !force &&
        category_row_cache.owner === owner &&
        pending_retry_ref.current.attempts === 0;
      const fetch_ids = reuse_known ? unknown_ids : ids;

      if (reuse_known && fetch_ids.length === 0) {
        const known = assemble_known_rows(
          row_store.current,
          ids,
          is_representative_unread,
        );

        if (known) {
          fetch_settled = true;
          set_state((prev) =>
            build_list_state(
              prev,
              correct_received_rows(known),
              total,
              has_more,
            ),
          );

          return true;
        }
      }

      const arrival_ids =
        !reuse_known &&
        unknown_ids.length <= MAX_EARLY_ARRIVAL_ROWS &&
        unknown_ids.length < ids.length
          ? unknown_ids
          : [];
      const show_arrivals = (emails: InboxEmail[]): void => {
        if (
          fetch_settled ||
          category_row_cache.owner !== owner ||
          generation !== category_cache_generation()
        )
          return;
        fill_missing_rows(row_store.current, to_rows(emails));
        if (controller.signal.aborted || is_superseded()) return;

        const rows = assemble_known_rows(
          row_store.current,
          ids,
          is_representative_unread,
        );

        if (!rows) return;
        set_state((prev) => ({
          ...build_list_state(
            prev,
            correct_received_rows(rows),
            total,
            has_more,
          ),
          is_loading: prev.is_loading,
        }));
      };

      try {
        const first = await within_deadline(
          fetch_arrivals_first(
            fetch_ids,
            arrival_ids,
            (wanted) =>
              fetch_mail_by_ids_reconciled(wanted, format_options, owner),
            show_arrivals,
          ),
          LIST_LOAD_DEADLINE_MS,
        );

        if (first.missing_ids.length > 0) {
          remove_ids_absent_from_server(first.missing_ids);
        }

        const {
          result: {
            emails: fetched,
            missing_ids,
            unrenderable_ids,
            request_ok,
          },
          page_ids,
        } = await within_deadline(
          fill_page_rows(
            first,
            ids,
            (absent) =>
              get_page_ids(
                active_category,
                target_page,
                limit,
                list_filter,
                kept_ids_ref.current,
                (id) => absent.has(id) || is_leaving(id),
              ),
            (wanted) =>
              fetch_mail_by_ids_reconciled(wanted, format_options, owner),
          ),
          LIST_LOAD_DEADLINE_MS,
        );

        if (list_filter !== "all") {
          for (const id of page_ids) kept_ids_ref.current.add(id);
        }

        fetch_settled = true;

        if (controller.signal.aborted || is_superseded()) {
          if (
            request_ok &&
            generation === category_cache_generation() &&
            category_row_cache.owner === owner
          ) {
            fill_missing_rows(row_store.current, to_rows(fetched));
          }

          return request_ok;
        }

        if (!request_ok) {
          if (schedule_retry()) return false;

          if (snapshot_painted) last_signature_ref.current = "";
          set_state(build_load_failed_state);

          return false;
        }

        fetch_retry_ref.current = {
          sig: `${active_category}|${target_page}`,
          attempts: 0,
        };
        if (fetch_retry_timer_ref.current) {
          clearTimeout(fetch_retry_timer_ref.current);
          fetch_retry_timer_ref.current = null;
        }

        clear_absent_strikes(fetched.map((email) => email.id));

        const stale_fetched = fetched
          .filter((email) => !belongs_in_inbox(email))
          .map((email) => email.id);

        batch_index_updates(() => {
          if (unrenderable_ids.length > 0) {
            suppress_ids(unrenderable_ids);
          }

          reconcile_server_read(fetched);
          reconcile_unread_thread_siblings(fetched);

          if (stale_fetched.length > 0) {
            remove_ids(stale_fetched);
          }
        });

        const listed = new Set(page_ids);
        const fresh_rows = to_rows(fetched).filter((row) => listed.has(row.id));
        const fresh_by_id = new Map(fresh_rows.map((row) => [row.id, row]));
        const grouped = reuse_known
          ? correct_received_rows(
              page_ids.flatMap((id) => {
                const row = fresh_by_id.get(id) ?? row_store.current.get(id);

                return row ? [row] : [];
              }),
            )
          : fresh_rows;
        const pending = has_pending_rows(grouped);
        const pruned =
          missing_ids.length > 0 ||
          stale_fetched.length > 0 ||
          unrenderable_ids.length > 0 ||
          grouped.length < page_ids.length;
        const effective_total = pruned
          ? get_category_total(
              active_category,
              list_filter,
              kept_ids_ref.current,
              (id) =>
                missing_ids.includes(id) ||
                was_removed_after(id, Date.now() - REMOVAL_SETTLE_MS),
            )
          : total;
        const effective_has_more = (target_page + 1) * limit < effective_total;
        const short_page =
          grouped.length <
          Math.min(limit, Math.max(0, effective_total - target_page * limit));

        const refill_ids = short_page
          ? get_page_ids(
              active_category,
              target_page,
              limit,
              list_filter,
              kept_ids_ref.current,
              (id) => was_removed_after(id, Date.now() - REMOVAL_SETTLE_MS),
            )
          : [];
        const refill_sig = `${fetch_category}|${target_page}|${refill_ids.join(",")}`;
        const refill_needed =
          short_page &&
          refill_sig_ref.current !== refill_sig &&
          (missing_ids.length > 0 ||
            refill_ids.join(",") !== page_ids.join(","));

        if (!short_page) refill_sig_ref.current = "";

        let shown = grouped;

        if (pending) {
          remember_rows(
            row_store.current,
            grouped.filter((email) => !is_pending_row(email)),
          );
          if (schedule_pending_retry(page_ids) >= VISIBLE_PENDING_ROW_RETRIES) {
            shown = settle_pending_rows(grouped, is_decrypt_pending);
          }
        } else {
          clear_pending_retry();
          if (!short_page) {
            touch_cache_entry(page_cache.current, cache_key, grouped);
          }
          remember_rows(row_store.current, grouped);
        }

        if (
          !pending &&
          !short_page &&
          target_page === 0 &&
          owner &&
          list_filter === "all"
        ) {
          schedule_list_snapshot(
            `category:${active_category}`,
            owner,
            cache_key,
            grouped,
          );
        }

        set_state((prev) =>
          build_list_state(
            prev,
            pending
              ? fill_pending_rows(shown, [
                  new Map(prev.emails.map((email) => [email.id, email])),
                  row_store.current,
                ])
              : grouped,
            effective_total,
            effective_has_more,
          ),
        );

        if (refill_needed) {
          refill_sig_ref.current = refill_sig;
          void fetch_page_ref.current?.(target_page, limit, {
            ...options,
            silent: true,
            force: true,
          });
        }

        return true;
      } catch {
        fetch_settled = true;
        if (controller.signal.aborted || is_superseded()) return false;
        if (schedule_retry()) return false;

        if (snapshot_painted) last_signature_ref.current = "";
        set_state(build_load_failed_state);

        return false;
      } finally {
        if (abort_ref.current === controller || abort_ref.current === null) {
          fetch_in_flight_ref.current = false;
        }
        if (abort_ref.current === controller) {
          abort_ref.current = null;
          in_flight_key_ref.current = "";
        }
      }
    },
    [
      enabled,
      active_category,
      scope_key,
      list_filter,
      format_options,
      user?.email,
      preferences.conversation_grouping,
      page_variant,
    ],
  );

  const fetch_page = useCallback(
    (
      target_page: number,
      limit: number,
      options?: FetchPageOptions,
    ): Promise<boolean> => {
      const run = load_page(target_page, limit, options);

      fetch_run_ref.current = run;

      return run;
    },
    [load_page],
  );

  useEffect(() => {
    if (fetch_retry_timer_ref.current) {
      clearTimeout(fetch_retry_timer_ref.current);
      fetch_retry_timer_ref.current = null;
    }
    fetch_retry_ref.current = { sig: "", attempts: 0 };
    if (pending_retry_timer_ref.current) {
      clearTimeout(pending_retry_timer_ref.current);
      pending_retry_timer_ref.current = null;
    }
    pending_retry_ref.current = { sig: "", attempts: 0 };
    refill_sig_ref.current = "";
  }, [active_category, page]);

  // Warms the first page of the other category tabs once the visible tab has
  // settled, so switching tabs renders from cache instead of a skeleton.
  useEffect(() => {
    if (!enabled) return;
    if (list_filter !== "all") return;
    if (!state.has_initial_load || state.is_loading) return;
    if (!is_index_readable()) return;
    if (!has_passphrase_in_memory()) return;
    if (!user?.email) return;

    let cancelled = false;
    const account = user.email;
    const generation = category_cache_generation();
    const stale = () =>
      category_row_cache.owner !== account ||
      generation !== category_cache_generation();
    const timer = setTimeout(() => {
      if (stale()) return;
      void (async () => {
        const other_tabs =
          page === 0
            ? get_active_tabs()
                .filter((tab) => tab !== active_category)
                .slice(0, PREFETCH_MAX_TABS)
            : [];
        const targets = [
          ...(windowed_ref.current
            ? []
            : [{ tab: active_category, at: page + 1, limit: page_size }]),
          ...other_tabs.map((tab) => ({ tab, at: 0, limit: batch_size })),
        ];

        for (const { tab, at, limit } of targets) {
          for (
            let waits = 0;
            fetch_in_flight_ref.current && waits < PREFETCH_BUSY_MAX_WAITS;
            waits++
          ) {
            if (cancelled) return;
            await wait_ms(PREFETCH_BUSY_WAIT_MS);
          }
          if (cancelled || stale()) return;

          const ids = get_page_ids(tab, at, limit);

          if (ids.length === 0) continue;

          const key = build_page_cache_key(tab, at, page_variant, ids);

          if (page_cache.current.has(key)) continue;
          if (prefetching_ref.current.has(key)) continue;
          if (
            assemble_cached_page(
              row_store.current,
              ids,
              is_representative_unread,
            )
          ) {
            continue;
          }

          prefetching_ref.current.add(key);
          try {
            const { emails: fetched, request_ok } =
              await fetch_mail_by_ids_reconciled(ids, format_options, account);

            if (!request_ok || stale()) return;

            const received_only = correct_received_rows(
              fetched.filter(belongs_in_inbox),
            );
            const grouped =
              preferences.conversation_grouping !== false
                ? group_emails_by_thread(received_only)
                : received_only;

            if (has_pending_rows(grouped)) {
              remember_rows(
                row_store.current,
                grouped.filter((email) => !is_pending_row(email)),
              );
              continue;
            }

            touch_cache_entry(page_cache.current, key, grouped);
            remember_rows(row_store.current, grouped);
            if (at === 0) {
              schedule_list_snapshot(`category:${tab}`, account, key, grouped);
            }
          } catch {
            return;
          } finally {
            prefetching_ref.current.delete(key);
          }
        }
      })();
    }, PREFETCH_DELAY_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    enabled,
    active_category,
    list_filter,
    page,
    page_size,
    batch_size,
    page_variant,
    state.has_initial_load,
    state.is_loading,
    format_options,
    user?.email,
    preferences.conversation_grouping,
    index_version,
  ]);

  useEffect(() => {
    rendered_rows_ref.current = state.has_initial_load
      ? state.emails.length
      : 0;
  }, [state.emails, state.has_initial_load]);

  useEffect(() => {
    if (!enabled) return;

    const ids = get_page_ids(
      active_category,
      page,
      page_size,
      list_filter,
      kept_ids_ref.current,
    );
    const built = is_index_settled() ? "b1" : "b0";
    const unread_bits = ids
      .map((id) => (is_representative_unread(id) ? "u" : "r"))
      .join("");
    const scope = `${scope_key}|${page}|${page_variant}|`;
    const signature = `${scope}${built}|${unread_bits}|${ids.join(",")}`;

    if (signature === last_signature_ref.current) return;

    if (
      !is_index_readable() &&
      !is_index_capped() &&
      is_build_in_progress() &&
      !is_build_stalled()
    ) {
      const can_paint_early =
        (page === 0 || ids.length >= page_size) &&
        preferences.inbox_sort_order !== "oldest_first" &&
        ids.length > 0 &&
        (ids.length >= page_size ||
          early_paint_scope_ref.current !== scope ||
          ids.length > early_paint_count_ref.current);

      if (!can_paint_early) {
        const recheck = setTimeout(() => {
          if (is_build_stalled()) void build_index();
          set_gate_recheck((n) => n + 1);
        }, GATE_RECHECK_MS);

        return () => clearTimeout(recheck);
      }

      early_paint_scope_ref.current = scope;
      early_paint_count_ref.current = ids.length;
    }

    const same_scope =
      last_signature_ref.current.startsWith(scope) &&
      (rendered_rows_ref.current > 0 || removed_within(REMOVAL_SETTLE_MS));

    last_signature_ref.current = signature;
    void fetch_page(page, page_size, same_scope ? { silent: true } : undefined);
  }, [
    enabled,
    active_category,
    scope_key,
    list_filter,
    page,
    page_size,
    index_version,
    fetch_page,
    page_variant,
    preferences.inbox_sort_order,
    gate_recheck,
  ]);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    const handle_refresh_requested = () => {
      if (!has_passphrase_in_memory()) return;
      request_cache.invalidate("GET:/mail/v1/messages");
      page_cache.current.clear();
      last_signature_ref.current = "";
      set_state((prev) => {
        if (prev.emails.length > 0) {
          return prev.is_loading ? prev : { ...prev, is_loading: true };
        }

        return prev.is_loading && !prev.has_initial_load
          ? prev
          : { ...prev, is_loading: true, has_initial_load: false };
      });
      const page_key = () =>
        page_cache_key(
          page,
          get_page_ids(
            active_category,
            page,
            page_size,
            list_filter,
            kept_ids_ref.current,
          ),
        );
      let fetched_key = page_key();
      let rows_fetched = fetch_page(page, page_size, { force: true });
      const synced = sync_recent(false, true).catch(() => null);

      const follow_page_change = () => {
        const key = page_key();

        if (cancelled || key === fetched_key) return;
        fetched_key = key;
        rows_fetched = fetch_page(page, page_size, { silent: true });
      };

      const run = async (): Promise<boolean | undefined> => {
        const sync = await synced;

        follow_page_change();

        const arrived = sync ? await sync.arrivals : false;

        follow_page_change();

        const loaded = await rows_fetched;

        if (cancelled) return undefined;
        invalidate_mail_stats();

        return loaded && arrived && sync?.ok === true;
      };

      report_refresh(run());
    };

    let sent_refetch_timer: ReturnType<typeof setTimeout> | null = null;

    const handle_email_sent = () => {
      if (!has_passphrase_in_memory()) return;
      if (sent_refetch_timer !== null) clearTimeout(sent_refetch_timer);
      sent_refetch_timer = setTimeout(() => {
        sent_refetch_timer = null;
        if (cancelled) return;
        void fetch_page(page, page_size, { silent: true, force: true });
      }, SENT_REFETCH_DEBOUNCE_MS);
    };

    let remote_refetch_timer: ReturnType<typeof setTimeout> | null = null;

    const handle_remote_mutation = () => {
      if (!has_passphrase_in_memory()) return;
      if (remote_refetch_timer !== null) clearTimeout(remote_refetch_timer);
      remote_refetch_timer = setTimeout(() => {
        remote_refetch_timer = null;
        if (cancelled) return;
        page_cache.current.clear();
        void fetch_page(page, page_size, { silent: true, force: true });
      }, SENT_REFETCH_DEBOUNCE_MS);
    };

    let arrival_refetch_timer: ReturnType<typeof setTimeout> | null = null;

    const schedule_arrival_refetch = () => {
      if (arrival_refetch_timer !== null) {
        clearTimeout(arrival_refetch_timer);
      }
      arrival_refetch_timer = setTimeout(() => {
        arrival_refetch_timer = null;
        if (cancelled) return;
        page_cache.current.clear();
        void fetch_page(page, page_size, { silent: true });
      }, ARRIVAL_REFETCH_DEBOUNCE_MS);
    };

    const handle_email_received = (event: Event) => {
      if (!has_passphrase_in_memory()) return;
      const email_id = (event as CustomEvent<{ email_id?: string }>).detail
        ?.email_id;

      last_arrival_fetch_ref.current = Date.now();
      void (async () => {
        try {
          if (email_id) {
            await index_arrival(email_id);
          } else {
            await sync_recent(false, true);
          }
        } catch {
          void 0;
        }

        if (cancelled) return;

        schedule_arrival_refetch();
      })();
    };

    let count_follow_pending = false;

    const follow_count_growth = () => {
      count_follow_pending = false;
      last_arrival_fetch_ref.current = Date.now();
      request_cache.invalidate("GET:/mail/v1/messages");
      void (async () => {
        try {
          await sync_recent(false, true);
        } catch {
          void 0;
        }

        if (cancelled) return;

        schedule_arrival_refetch();
      })();
    };

    const handle_count_grew = () => {
      if (!has_passphrase_in_memory()) return;
      if (document.visibilityState !== "visible") {
        count_follow_pending = true;

        return;
      }
      follow_count_growth();
    };

    const handle_visible = () => {
      if (document.visibilityState !== "visible") return;
      if (!has_passphrase_in_memory()) return;
      if (count_follow_pending) {
        follow_count_growth();

        return;
      }
      if (
        Date.now() - last_arrival_fetch_ref.current <
        VISIBLE_REFETCH_MIN_MS
      ) {
        return;
      }
      follow_count_growth();
    };

    window.addEventListener(
      MAIL_EVENTS.REFRESH_REQUESTED,
      handle_refresh_requested,
    );
    window.addEventListener(MAIL_EVENTS.EMAIL_SENT, handle_email_sent);
    window.addEventListener(
      MAIL_EVENTS.MAIL_REMOTE_MUTATION,
      handle_remote_mutation,
    );
    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handle_email_received);
    window.addEventListener(MAIL_EVENTS.INBOX_COUNT_GREW, handle_count_grew);
    document.addEventListener("visibilitychange", handle_visible);
    window.addEventListener("focus", handle_visible);
    window.addEventListener("online", handle_visible);

    return () => {
      cancelled = true;
      if (sent_refetch_timer !== null) {
        clearTimeout(sent_refetch_timer);
        sent_refetch_timer = null;
      }
      if (arrival_refetch_timer !== null) {
        clearTimeout(arrival_refetch_timer);
        arrival_refetch_timer = null;
      }
      if (remote_refetch_timer !== null) {
        clearTimeout(remote_refetch_timer);
        remote_refetch_timer = null;
      }
      document.removeEventListener("visibilitychange", handle_visible);
      window.removeEventListener("focus", handle_visible);
      window.removeEventListener("online", handle_visible);
      window.removeEventListener(
        MAIL_EVENTS.INBOX_COUNT_GREW,
        handle_count_grew,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_REMOTE_MUTATION,
        handle_remote_mutation,
      );
      window.removeEventListener(
        MAIL_EVENTS.EMAIL_RECEIVED,
        handle_email_received,
      );
      window.removeEventListener(MAIL_EVENTS.EMAIL_SENT, handle_email_sent);
      window.removeEventListener(
        MAIL_EVENTS.REFRESH_REQUESTED,
        handle_refresh_requested,
      );
    };
  }, [
    enabled,
    active_category,
    page,
    page_size,
    page_cache_key,
    list_filter,
    fetch_page,
  ]);

  const update_email = useCallback(
    (id: string, updates: Partial<InboxEmail>): void => {
      for (const key of page_cache.current.keys()) {
        const ids_part = key.split(":").slice(4).join(":");

        if (ids_part.split(",").includes(id)) {
          page_cache.current.delete(key);
        }
      }
      patch_row(row_store.current, id, updates);

      const moved_out =
        updates.mail_category !== undefined &&
        fold_to_active_tab(updates.mail_category) !==
          active_category_ref.current;

      set_state((prev) => {
        if (moved_out) {
          if (!prev.emails.some((e) => e.id === id)) return prev;

          return {
            ...prev,
            emails: prev.emails.filter((e) => e.id !== id),
            total_messages: Math.max(0, prev.total_messages - 1),
          };
        }

        return {
          ...prev,
          emails: prev.emails.map((e) =>
            e.id === id ? { ...e, ...updates } : e,
          ),
        };
      });
    },
    [],
  );

  const remove_email = useCallback((id: string): void => {
    remove_ids([id]);
    set_state((prev) => ({
      ...prev,
      emails: prev.emails.filter((e) => e.id !== id),
      total_messages: Math.max(0, prev.total_messages - 1),
    }));
  }, []);

  const remove_emails = useCallback((ids: string[]): void => {
    remove_ids(ids);
    const id_set = new Set(ids);

    set_state((prev) => ({
      ...prev,
      emails: prev.emails.filter((e) => !id_set.has(e.id)),
      total_messages: Math.max(0, prev.total_messages - ids.length),
    }));
  }, []);

  const restore_emails = useCallback((entries: RestoredEmailEntry[]): void => {
    if (entries.length === 0) return;
    page_cache.current.clear();
    reindex_ids(entries.map((entry) => entry.email.id));
    set_state((prev) => {
      const emails = insert_emails_at(prev.emails, entries);

      if (emails === prev.emails) return prev;

      return {
        ...prev,
        emails,
        total_messages:
          prev.total_messages + (emails.length - prev.emails.length),
      };
    });
  }, []);

  const refresh = useCallback(() => {
    page_cache.current.clear();
    last_signature_ref.current = "";
    clear_suppressed_ids();
    void fetch_page(page, page_size);
  }, [fetch_page, page, page_size]);

  fetch_page_ref.current = fetch_page;

  const retry_target_ref = useRef({ page, limit: page_size });

  retry_target_ref.current = { page, limit: page_size };

  use_failed_list_retry(enabled && state.has_load_error === true, () => {
    if (fetch_in_flight_ref.current || fetch_retry_timer_ref.current) return;

    const { page: target_page, limit } = retry_target_ref.current;

    void fetch_page_ref.current?.(target_page, limit, {
      silent: true,
      force: true,
    });
  });

  const loaded_rows_ref = useRef(state.emails);

  loaded_rows_ref.current = state.emails;

  useEffect(
    () =>
      on_pending_decrypt_retry((ids) => {
        if (abort_ref.current) {
          for (const id of ids) ready_during_fetch.current.add(id);
          return;
        }
        const has_waiting_row = loaded_rows_ref.current.some(
          (row) =>
            ids.has(row.id) || row.grouped_email_ids?.some((id) => ids.has(id)),
        );

        if (!has_waiting_row) return;
        const { page: target_page, limit } = retry_target_ref.current;

        void fetch_page_ref.current?.(target_page, limit, {
          silent: true,
          force: true,
        });
      }),
    [],
  );

  const load_more = useCallback(async (): Promise<boolean | null> => null, []);

  const {
    toggle_star,
    toggle_pin,
    mark_read,
    delete_email,
    archive_email,
    unarchive_email,
    mark_spam,
  } = use_email_list_actions({
    state,
    set_state,
    update_email,
    remove_email,
    refresh,
  });

  const visible_page_ref = useRef(page);
  const paged_list_ref = useRef(true);

  visible_page_ref.current = page;

  const raw_bulk = use_email_list_bulk({
    state,
    set_state,
    fetch_page_ref,
    page_ref: visible_page_ref,
    windowed_page_ref: paged_list_ref,
    page_size,
  });

  const begin_thread_action = useCallback(
    (email: InboxEmail | undefined): ThreadAction | null => {
      if (!email?.thread_token) return null;
      if ((email.thread_message_count ?? 1) <= 1) return null;
      if (!trashes_whole_thread(email, preferences.conversation_grouping)) {
        return null;
      }

      const token = email.thread_token;
      const removed = remove_thread_entries(token);

      const cancel = (): void => {
        reindex_ids(removed);
      };

      const finish = (
        server_op: (sibling_ids: string[]) => Promise<boolean>,
      ): void => {
        void (async () => {
          try {
            const response = await get_thread_messages(token);

            if (!response.data) {
              reindex_ids(removed);

              return;
            }

            const messages = response.data.messages ?? [];
            const total =
              response.data.thread?.message_count ?? messages.length;
            const sibling_ids = messages
              .filter(
                (message) =>
                  message.item_type === "received" && message.id !== email.id,
              )
              .map((message) => message.id);

            if (sibling_ids.length > 0) {
              const ok = await server_op(sibling_ids);

              if (!ok) {
                reindex_ids(removed);

                return;
              }
            }

            if (total > messages.length) {
              request_full_rebuild();

              return;
            }

            emit_mail_soft_refresh();
          } catch {
            reindex_ids(removed);
          }
        })();
      };

      return { cancel, finish };
    },
    [preferences.conversation_grouping],
  );

  const delete_email_thread_aware = useCallback(
    async (id: string): Promise<void> => {
      const email = state.emails.find((e) => e.id === id);
      const thread_action = begin_thread_action(email);

      try {
        await delete_email(id);
      } catch (caught) {
        thread_action?.cancel();
        throw caught;
      }
      thread_action?.finish(async (sibling_ids) => {
        const result = await set_thread_trashed(
          email!.thread_token!,
          [id, ...sibling_ids],
          true,
        );

        return !!result.data;
      });
    },
    [state.emails, delete_email, begin_thread_action],
  );

  const archive_email_thread_aware = useCallback(
    async (id: string): Promise<void> => {
      const email = state.emails.find((e) => e.id === id);
      const thread_action = begin_thread_action(email);

      try {
        await archive_email(id);
      } catch (caught) {
        thread_action?.cancel();
        throw caught;
      }
      thread_action?.finish(async (sibling_ids) => {
        const result = await api_batch_archive({
          ids: sibling_ids,
          tier: "hot",
        });

        if (result.data?.success) {
          void bulk_update_metadata_by_ids(sibling_ids, {
            is_archived: true,
          }).catch((caught) =>
            ignore_error(
              "hooks/use_category_inbox:handle_refresh_requested",
              caught,
            ),
          );
        }

        return !!result.data?.success;
      });
    },
    [state.emails, archive_email, begin_thread_action],
  );

  const mark_spam_thread_aware = useCallback(
    async (id: string): Promise<void> => {
      const email = state.emails.find((e) => e.id === id);

      if (email && !is_spam_reportable(email)) return;

      const thread_action = begin_thread_action(email);

      try {
        await mark_spam(id);
      } catch (caught) {
        thread_action?.cancel();
        throw caught;
      }
      thread_action?.finish(async (sibling_ids) => {
        const result = await bulk_update_metadata_by_ids(sibling_ids, {
          is_spam: true,
          is_trashed: false,
        });

        return result.success;
      });
    },
    [state.emails, mark_spam, begin_thread_action],
  );

  const bulk_delete = useCallback(
    async (
      ids: string[],
      options?: BulkDeleteOptions,
    ): Promise<BulkActionResult> => {
      remove_ids(ids);

      return keep_index_in_step(await raw_bulk.bulk_delete(ids, options));
    },
    [raw_bulk],
  );

  const bulk_archive = useCallback(
    async (ids: string[]): Promise<BulkActionResult> => {
      const id_set = new Set(ids);
      const selected = state.emails.filter((e) => id_set.has(e.id));
      const thread_actions = selected.map(
        (email) => [email, begin_thread_action(email)] as const,
      );

      remove_ids(ids);

      let result: BulkActionResult;

      try {
        result = await raw_bulk.bulk_archive(ids);
      } catch (caught) {
        for (const [, thread_action] of thread_actions) thread_action?.cancel();
        throw caught;
      }

      const failed = new Set(result.failed_ids);

      for (const [email, thread_action] of thread_actions) {
        if (!thread_action) continue;
        if (failed.has(email.id)) {
          thread_action.cancel();
          continue;
        }
        thread_action.finish(async (sibling_ids) => {
          const sibling_result = await with_rate_limit_retry(() =>
            api_batch_archive({
              ids: sibling_ids,
              tier: "hot",
            }),
          );

          if (sibling_result.data?.success) {
            void bulk_update_metadata_by_ids(sibling_ids, {
              is_archived: true,
            }).catch((caught) =>
              ignore_error(
                "hooks/use_category_inbox:handle_refresh_requested",
                caught,
              ),
            );
          }

          return !!sibling_result.data?.success;
        });
      }

      return keep_index_in_step(result);
    },
    [raw_bulk, state.emails, begin_thread_action],
  );

  const shown_state = useMemo(
    () =>
      list_filter === "attachments"
        ? {
            ...state,
            emails: state.emails.map((email) =>
              email.has_attachment ? email : { ...email, has_attachment: true },
            ),
          }
        : state,
    [state, list_filter],
  );

  return {
    state: shown_state,
    fetch_page,
    is_page_cached,
    load_more,
    update_email,
    remove_email,
    remove_emails,
    restore_emails,
    toggle_star,
    toggle_pin,
    mark_read,
    delete_email: delete_email_thread_aware,
    archive_email: archive_email_thread_aware,
    unarchive_email,
    mark_spam: mark_spam_thread_aware,
    bulk_delete,
    bulk_archive,
    bulk_unarchive: raw_bulk.bulk_unarchive,
    refresh,
  };
}
