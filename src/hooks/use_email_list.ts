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
import { set_active_mail_view } from "@/services/sent_moves";
import type { InboxEmail, EmailListState } from "@/types/email";
import type { FormatOptions } from "@/utils/date_format";
import type {
  UseEmailListReturn,
  FetchPageOptions,
  ListFilter,
} from "./email_list_types";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { Capacitor } from "@capacitor/core";

import {
  drop_removed_after,
  forget_removed_ids,
  note_removed_ids,
} from "@/services/removed_items";
import { apply_flag_intents } from "@/services/read_intent";
import {
  merge_silent_refresh_emails,
  retain_left_filter_rows,
} from "./email_list_helpers/silent_refresh";

import {
  fetch_mail_from_api,
  grow_list_total,
  insert_emails_at,
  resolve_list_total,
  DEFAULT_PAGE_SIZE,
  type RestoredEmailEntry,
} from "./email_list_helpers";
import {
  get_view_cache,
  set_view_cache,
  invalidate_mail_cache,
  clear_mail_cache,
  remove_email_from_view_cache,
  mark_view_stale,
} from "./email_list_cache";
import { MIN_SKELETON_MS, is_settled_empty_list } from "./email_list_types";
import { use_email_list_actions } from "./use_email_list_actions";
import { use_email_list_bulk } from "./use_email_list_bulk";
import { use_email_list_events } from "./use_email_list_events";
import { get_open_reader_ids } from "./open_reader_registry";
import {
  PREFETCH_VIEWS,
  prefetch_views_when_idle,
  set_view_prefetch_context,
} from "./view_prefetch";

import { resolve_effective_page_size } from "@/lib/inbox_page_size";
import { within_deadline } from "@/lib/deadline";
import {
  has_passphrase_in_memory,
  on_keys_ready,
} from "@/services/crypto/memory_key_store";
import {
  fill_pending_rows,
  has_decrypting_rows,
} from "./email_list_helpers/row_store";

import {
  is_decrypt_pending,
  keep_decrypt_pending,
  on_pending_decrypt_retry,
} from "@/services/crypto/decrypt_readiness";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { clear_preload_cache } from "@/components/email/hooks/preload_cache_store";
import {
  cache_email_list,
  get_cached_email_list,
} from "@/services/offline_email_cache";
import {
  read_list_snapshot,
  schedule_list_snapshot,
} from "@/services/list_snapshot_store";
import { use_online_status } from "@/hooks/use_online_status";
import { request_cache } from "@/services/api/request_cache";
import { ignore_error } from "@/lib/ignore_error";
import {
  QUIET_RETRY_WINDOW_MS,
  use_failed_list_retry,
} from "@/hooks/use_load_recovery";
import { subscribe_index_refresh } from "@/hooks/use_search/progress";
import { cached_index } from "@/hooks/use_search/index_cache";
import {
  start_sorted_index_sync,
  track_sort_changes_for,
} from "@/services/mail_sort/index_sync";
import { is_index_sortable_view } from "@/services/mail_sort/view_membership";

export type { UseEmailListReturn } from "./email_list_types";

const SNAPSHOT_VIEWS = new Set<string>([
  "inbox",
  "all",
  "starred",
  "sent",
  "archive",
]);

function settle_fetched_rows(
  rows: InboxEmail[],
  fetched_at: number,
): InboxEmail[] {
  return apply_flag_intents(drop_removed_after(rows, fetched_at), fetched_at);
}

const PAGE_CACHE_TTL_MS = 20_000;
const PREFETCHED_PAGE_TTL_MS = 90_000;
const PAGE_PREFETCH_DELAY_MS = 150;

export function page_cache_fresh(
  entry: { time: number; prefetched?: boolean },
  now: number,
): boolean {
  const ttl = entry.prefetched ? PREFETCHED_PAGE_TTL_MS : PAGE_CACHE_TTL_MS;

  return now - entry.time < ttl;
}

export async function prefetch_list_page(args: {
  signal: AbortSignal;
  offset: number;
  carried_total: number;
  load: () => Promise<{
    emails: InboxEmail[];
    total?: number;
    has_more: boolean;
    raw_consumed: number;
  } | null>;
}): Promise<{
  state: EmailListState;
  raw_consumed: number;
  fetched_at: number;
} | null> {
  await new Promise((resolve) => setTimeout(resolve, PAGE_PREFETCH_DELAY_MS));

  if (args.signal.aborted) return null;

  const started_at = Date.now();
  const result = await args.load().catch(() => null);

  if (!result || args.signal.aborted) return null;

  return {
    raw_consumed: result.raw_consumed,
    fetched_at: started_at,
    state: {
      emails: settle_fetched_rows(result.emails, started_at),
      is_loading: false,
      is_loading_more: false,
      total_messages: resolve_list_total(
        result.total,
        0,
        args.offset,
        args.carried_total,
      ),
      has_more: result.has_more,
      has_initial_load: true,
      has_load_error: false,
    },
  };
}

export function overlay_cached_state(cached: {
  state: EmailListState;
  time: number;
}): EmailListState {
  const { state } = cached;
  const kept = drop_removed_after(state.emails, cached.time);
  const emails = apply_flag_intents(kept);

  if (emails === state.emails) return state;

  const dropped = state.emails.length - kept.length;

  return {
    ...state,
    emails,
    total_messages: Math.max(0, state.total_messages - dropped),
  };
}
export {
  invalidate_mail_cache,
  clear_mail_cache,
  remove_email_from_view_cache,
  mark_view_stale,
};

const LOADING_SAFETY_MS = 10_000;
const LOAD_RETRY_DELAY_MS = 1_500;
export const LIST_LOAD_DEADLINE_MS = 45_000;
const SILENT_FETCH_STALE_MS = 30_000;

interface SilentFetchFlight {
  controller: AbortController;
  key: string;
  page: number;
  started_at: number;
  trailing: boolean;
}

export function derive_page_from_list_length(
  list_length: number,
  page_size: number,
): number {
  if (list_length <= 0 || page_size <= 0) return 0;

  return Math.max(0, Math.ceil(list_length / page_size) - 1);
}

export function resolve_refresh_offset(
  windowed: boolean,
  active_page: number,
  window_size: number,
  page_offsets: Map<number, number>,
): number {
  if (!windowed) return 0;

  return page_offsets.get(active_page) ?? active_page * window_size;
}

export function shift_page_offsets(
  page_offsets: Map<number, number>,
  removed: number,
): Map<number, number> {
  if (removed <= 0) return page_offsets;
  const shifted = new Map<number, number>();

  for (const [page, offset] of page_offsets) {
    shifted.set(page, Math.max(0, offset - removed));
  }

  return shifted;
}

export function shift_page_offsets_after(
  page_offsets: Map<number, number>,
  after_page: number,
  removed: number,
): Map<number, number> {
  if (removed <= 0) return page_offsets;
  const shifted = new Map<number, number>();

  for (const [page, offset] of page_offsets) {
    shifted.set(
      page,
      page > after_page ? Math.max(0, offset - removed) : offset,
    );
  }

  return shifted;
}

export function count_left_read_filter(
  emails: InboxEmail[],
  list_filter: ListFilter,
): number {
  if (list_filter !== "read" && list_filter !== "unread") return 0;
  const wants_read = list_filter === "read";

  return emails.reduce(
    (count, email) => (email.is_read === wants_read ? count : count + 1),
    0,
  );
}

export function use_email_list(
  current_view: string,
  enabled = true,
  list_filter: ListFilter = "all",
): UseEmailListReturn {
  const {
    has_keys,
    is_loading: auth_loading,
    is_authenticated,
    user,
    is_completing_registration,
  } = use_auth();
  const { preferences } = use_preferences();
  const { is_online } = use_online_status();

  useEffect(() => {
    if (enabled) set_active_mail_view(current_view);
  }, [current_view, enabled]);
  const list_key =
    list_filter === "all" ? current_view : `${current_view}#${list_filter}`;
  const is_read_param =
    list_filter === "read" || list_filter === "unread"
      ? list_filter === "read"
      : undefined;
  const has_attachments_param =
    list_filter === "attachments" ? true : undefined;
  const sort_field = preferences.inbox_sort_field ?? "date";
  const categories_enabled = preferences.inbox_categories_enabled !== false;
  const read_filter_ref = useRef(list_filter);

  read_filter_ref.current = list_filter;
  const page_size = resolve_effective_page_size(
    preferences.inbox_page_size,
    preferences.low_network_mode,
    DEFAULT_PAGE_SIZE,
  );
  const [state, set_state] = useState<EmailListState>(() => {
    const cached = get_view_cache(list_key);

    if (cached && cached.state.has_initial_load) {
      const grouping_matches =
        cached.conversation_grouping ===
        (preferences.conversation_grouping ?? true);

      const restored = overlay_cached_state(cached);

      return grouping_matches ? restored : { ...restored, is_loading: true };
    }

    return {
      emails: [],
      is_loading: true,
      is_loading_more: false,
      total_messages: 0,
      has_more: false,
      has_initial_load: false,
    };
  });
  const [render_view, set_render_view] = useState(list_key);
  const [render_plain_view, set_render_plain_view] = useState(current_view);
  const page_ref = useRef(-1);
  const windowed_page_ref = useRef(false);
  const page_limit_ref = useRef(page_size);
  const page_cache_ref = useRef<
    Map<number, { state: EmailListState; time: number; prefetched?: boolean }>
  >(new Map());
  const prefetch_abort_ref = useRef<AbortController | null>(null);
  const clear_page_cache = useCallback((): void => {
    prefetch_abort_ref.current?.abort();
    prefetch_abort_ref.current = null;
    page_cache_ref.current.clear();
  }, []);

  useEffect(() => {
    return () => prefetch_abort_ref.current?.abort();
  }, []);
  const page_offset_ref = useRef<Map<number, number>>(new Map());
  const drift_accounted_ref = useRef(0);
  const failed_page_ref = useRef<{ view: string; page: number } | null>(null);

  if (page_ref.current === -1) {
    page_ref.current = derive_page_from_list_length(
      state.emails.length,
      page_size,
    );
  }

  if (render_view !== list_key) {
    set_render_view(list_key);
    const filter_only_change = render_plain_view === current_view;

    if (!filter_only_change) set_render_plain_view(current_view);
    drift_accounted_ref.current = 0;
    clear_page_cache();
    page_offset_ref.current.clear();
    const cached = filter_only_change ? undefined : get_view_cache(list_key);

    if (cached && cached.state.has_initial_load) {
      const grouping_matches =
        cached.conversation_grouping ===
        (preferences.conversation_grouping ?? true);

      const restored = overlay_cached_state(cached);

      set_state(
        grouping_matches ? restored : { ...restored, is_loading: true },
      );
      page_ref.current =
        cached.page ??
        derive_page_from_list_length(cached.state.emails.length, page_size);
      if (cached.page_offsets) {
        page_offset_ref.current = new Map(cached.page_offsets);
      }
    } else {
      set_state({
        emails: [],
        is_loading: true,
        is_loading_more: false,
        total_messages: 0,
        has_more: false,
        has_initial_load: false,
      });
      page_ref.current = 0;
    }
    windowed_page_ref.current = false;
  }

  const abort_ref = useRef<AbortController | null>(null);
  const load_more_abort_ref = useRef<AbortController | null>(null);
  const fetch_in_flight_ref = useRef(false);
  const mounted_ref = useRef(false);
  const prev_auth_ref = useRef<{
    has_keys: boolean;
    is_authenticated: boolean;
  } | null>(null);
  const prev_view_ref = useRef<string | null>(null);
  const prev_plain_view_ref = useRef(current_view);
  const prev_user_id_ref = useRef<string | null>(null);
  const fetch_page_ref = useRef<
    | ((
        page: number,
        limit: number,
        options?: FetchPageOptions,
      ) => Promise<boolean | undefined>)
    | null
  >(null);
  const silent_fetch_ref = useRef<(() => Promise<void>) | null>(null);
  const last_fetch_ref = useRef<{
    view: string;
    page: number;
    time: number;
  } | null>(null);
  const committed_view_ref = useRef(list_key);

  committed_view_ref.current = list_key;
  const has_data_ref = useRef(false);

  has_data_ref.current = state.has_initial_load && !state.is_loading;
  const main_effect_fetched_ref = useRef(false);

  const is_mail_view = useMemo(
    () => enabled && current_view !== "drafts",
    [current_view, enabled],
  );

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

  const snapshot_token_ref = useRef(0);
  const unverified_snapshot_view_ref = useRef<string | null>(null);
  const snapshot_context_ref = useRef({
    owner: "",
    signature: "",
    format_options,
  });

  snapshot_context_ref.current = {
    owner: user?.email || "",
    signature: `${(preferences.conversation_grouping ?? true) ? "g1" : "g0"}|${
      preferences.inbox_sort_order ?? "newest_first"
    }${
      sort_field === "date"
        ? ""
        : `|${sort_field}|${categories_enabled ? "c1" : "c0"}`
    }`,
    format_options,
  };

  const fetch_page = useCallback(
    async (
      page: number,
      limit: number,
      options?: FetchPageOptions,
    ): Promise<boolean | undefined> => {
      const force = options?.force;
      const silent = options?.silent;

      if (!is_mail_view) return undefined;
      if (!has_passphrase_in_memory()) {
        main_effect_fetched_ref.current = false;

        return undefined;
      }

      const fetch_view = list_key;
      const now = Date.now();
      const last = last_fetch_ref.current;

      if (
        !force &&
        last &&
        last.view === list_key &&
        last.page === page &&
        now - last.time < 2000
      ) {
        return true;
      }

      const cached_page = page_cache_ref.current.get(page);

      if (!force && cached_page && page_cache_fresh(cached_page, now)) {
        last_fetch_ref.current = { view: list_key, page, time: now };
        failed_page_ref.current = null;
        page_ref.current = page;
        windowed_page_ref.current = true;
        page_limit_ref.current = limit;
        state_view_ref.current = list_key;
        unverified_snapshot_view_ref.current = null;
        set_state((prev) => {
          unverified_snapshot_view_ref.current = null;

          const selected_ids = new Set(
            prev.emails.filter((e) => e.is_selected).map((e) => e.id),
          );
          const surviving = settle_fetched_rows(
            cached_page.state.emails,
            cached_page.time,
          );
          const emails =
            selected_ids.size > 0
              ? surviving.map((e) =>
                  selected_ids.has(e.id) ? { ...e, is_selected: true } : e,
                )
              : surviving;

          return {
            ...cached_page.state,
            emails,
            total_messages: Math.max(
              0,
              cached_page.state.total_messages -
                count_left_read_filter(prev.emails, list_filter),
            ),
          };
        });

        return true;
      }

      abort_ref.current?.abort();
      prefetch_abort_ref.current?.abort();
      abort_ref.current = new AbortController();
      const { signal } = abort_ref.current;
      const start = Date.now();
      const settle_failed_load = () => {
        if (committed_view_ref.current !== fetch_view) return;

        const shows_other_page = !silent && page_ref.current !== page;

        if (shows_other_page) {
          page_ref.current = page;
          windowed_page_ref.current = true;
          page_limit_ref.current = limit;
          state_view_ref.current = list_key;
          failed_page_ref.current = { view: list_key, page };
        }
        set_state((prev) => ({
          ...prev,
          ...(shows_other_page ? { emails: [] } : {}),
          is_loading: false,
          has_initial_load: true,
          has_load_error: shows_other_page || prev.emails.length === 0,
        }));
      };

      if (!silent) set_state((prev) => ({ ...prev, is_loading: true }));
      fetch_in_flight_ref.current = true;

      try {
        const left_filter = count_left_read_filter(
          loaded_emails_ref.current,
          list_filter,
        );
        const drift =
          left_filter - Math.min(drift_accounted_ref.current, left_filter);

        if (drift > 0) {
          page_offset_ref.current = shift_page_offsets_after(
            page_offset_ref.current,
            page_ref.current,
            drift,
          );
        }
        drift_accounted_ref.current = left_filter;

        const offset = page_offset_ref.current.get(page) ?? page * limit;
        const load_page = () =>
          fetch_mail_from_api(
            current_view,
            signal,
            format_options,
            user?.email || "",
            limit,
            undefined,
            offset,
            preferences.conversation_grouping ?? true,
            preferences.inbox_sort_order ?? "newest_first",
            {
              is_read: is_read_param,
              has_attachments: has_attachments_param,
              sort_field,
              categories_enabled,
            },
          );

        const load_page_in_time = () =>
          within_deadline(load_page(), LIST_LOAD_DEADLINE_MS).catch(() => null);

        let result = await load_page_in_time();

        for (
          let attempt = 1;
          !result &&
          !signal.aborted &&
          committed_view_ref.current === fetch_view &&
          (attempt === 1 ||
            (!silent &&
              !has_emails_ref.current &&
              Date.now() - start < QUIET_RETRY_WINDOW_MS));
          attempt += 1
        ) {
          await new Promise((r) =>
            setTimeout(r, LOAD_RETRY_DELAY_MS * attempt),
          );

          if (!signal.aborted && committed_view_ref.current === fetch_view) {
            result = await load_page_in_time();
          }
        }

        if (signal.aborted) {
          if (
            abort_ref.current?.signal === signal &&
            committed_view_ref.current === fetch_view
          ) {
            set_state((prev) => ({
              ...prev,
              is_loading: false,
              has_initial_load: true,
            }));
          }

          return undefined;
        }

        if (!result) {
          settle_failed_load();

          return false;
        }

        const elapsed = Date.now() - start;

        if (elapsed < MIN_SKELETON_MS) {
          await new Promise((r) => setTimeout(r, MIN_SKELETON_MS - elapsed));
        }

        if (signal.aborted || committed_view_ref.current !== fetch_view) {
          return undefined;
        }

        const keeps_left_rows =
          silent === true &&
          page_ref.current === page &&
          state_view_ref.current === list_key;
        const kept_only_ids =
          keeps_left_rows ||
          page_ref.current !== page ||
          state_view_ref.current !== list_key
            ? undefined
            : get_open_reader_ids();
        const kept_filter: ListFilter =
          keeps_left_rows || kept_only_ids ? list_filter : "all";

        last_fetch_ref.current = { view: list_key, page, time: now };
        failed_page_ref.current = null;
        page_ref.current = page;
        windowed_page_ref.current = true;
        page_limit_ref.current = limit;
        state_view_ref.current = list_key;
        unverified_snapshot_view_ref.current = null;
        page_offset_ref.current.set(page + 1, offset + result.raw_consumed);
        drift_accounted_ref.current = retain_left_filter_rows(
          loaded_emails_ref.current,
          result.emails,
          kept_filter,
          kept_only_ids,
        ).retained;

        set_state((prev) => {
          unverified_snapshot_view_ref.current = null;

          const selected_ids = new Set(
            prev.emails.filter((e) => e.is_selected).map((e) => e.id),
          );
          const surviving = fill_pending_rows(
            settle_fetched_rows(result.emails, start),
            [new Map(prev.emails.map((e) => [e.id, e]))],
          );
          const { emails: kept, retained } = retain_left_filter_rows(
            prev.emails,
            surviving,
            kept_filter,
            kept_only_ids,
          );
          const emails =
            selected_ids.size > 0
              ? kept.map((e) =>
                  selected_ids.has(e.id) ? { ...e, is_selected: true } : e,
                )
              : kept;

          const next_state: EmailListState = {
            emails,
            is_loading: false,
            is_loading_more: false,
            total_messages: resolve_list_total(
              result.total,
              retained,
              offset,
              prev.total_messages -
                count_left_read_filter(prev.emails, list_filter),
            ),
            has_more: result.has_more,
            has_initial_load: true,
            has_load_error: false,
          };

          if (has_decrypting_rows(emails)) {
            page_cache_ref.current.delete(page);

            return next_state;
          }
          page_cache_ref.current.set(page, { state: next_state, time: now });
          if (page_cache_ref.current.size > 10) {
            const oldest_key = page_cache_ref.current.keys().next().value;

            if (oldest_key !== undefined) {
              page_cache_ref.current.delete(oldest_key);
            }
          }

          return next_state;
        });

        if (
          Capacitor.isNativePlatform() &&
          result.emails.length > 0 &&
          !has_decrypting_rows(result.emails) &&
          list_filter === "all"
        ) {
          cache_email_list(current_view, result.emails).catch((caught) =>
            ignore_error("hooks/use_email_list:use_email_list", caught),
          );
        }

        if (
          !Capacitor.isNativePlatform() &&
          result.has_more &&
          result.emails.length > 0
        ) {
          const next_page = page + 1;
          const next_offset = offset + result.raw_consumed;
          const known = page_cache_ref.current.get(next_page);

          if (!known || !page_cache_fresh(known, Date.now())) {
            const controller = new AbortController();

            prefetch_abort_ref.current?.abort();
            prefetch_abort_ref.current = controller;
            const carried_total =
              page_cache_ref.current.get(page)?.state.total_messages ?? 0;

            void prefetch_list_page({
              signal: controller.signal,
              offset: next_offset,
              carried_total,
              load: () =>
                fetch_mail_from_api(
                  current_view,
                  controller.signal,
                  format_options,
                  user?.email || "",
                  limit,
                  undefined,
                  next_offset,
                  preferences.conversation_grouping ?? true,
                  preferences.inbox_sort_order ?? "newest_first",
                  {
                    is_read: is_read_param,
                    has_attachments: has_attachments_param,
                    sort_field,
                    categories_enabled,
                  },
                ),
            }).then((prefetched) => {
              if (
                !prefetched ||
                controller.signal.aborted ||
                committed_view_ref.current !== fetch_view
              ) {
                return;
              }

              page_offset_ref.current.set(
                next_page + 1,
                next_offset + prefetched.raw_consumed,
              );
              if (has_decrypting_rows(prefetched.state.emails)) return;
              page_cache_ref.current.set(next_page, {
                state: prefetched.state,
                time: prefetched.fetched_at,
                prefetched: true,
              });
            });
          }
        }

        return true;
      } catch {
        if (signal.aborted) return undefined;
        settle_failed_load();

        return false;
      } finally {
        if (abort_ref.current?.signal === signal) {
          fetch_in_flight_ref.current = false;
        }
      }
    },
    [
      current_view,
      list_key,
      list_filter,
      is_read_param,
      has_attachments_param,
      is_mail_view,
      format_options,
      user?.email,
      preferences.conversation_grouping,
      preferences.inbox_sort_order,
      sort_field,
      categories_enabled,
    ],
  );

  const is_page_cached = useCallback((page: number): boolean => {
    const cached = page_cache_ref.current.get(page);

    return !!cached && page_cache_fresh(cached, Date.now());
  }, []);

  fetch_page_ref.current = fetch_page;

  const silent_seq_ref = useRef(0);
  const silent_inflight_ref = useRef<SilentFetchFlight | null>(null);

  const silent_fetch = useCallback(async (): Promise<void> => {
    if (!mounted_ref.current || !is_mail_view) return;
    if (!has_passphrase_in_memory()) return;

    const inflight = silent_inflight_ref.current;

    if (
      inflight &&
      inflight.key === list_key &&
      inflight.page === page_ref.current &&
      Date.now() - inflight.started_at < SILENT_FETCH_STALE_MS
    ) {
      inflight.trailing = true;

      return;
    }

    inflight?.controller.abort();
    const controller = new AbortController();
    const flight: SilentFetchFlight = {
      controller,
      key: list_key,
      page: page_ref.current,
      started_at: Date.now(),
      trailing: false,
    };

    silent_inflight_ref.current = flight;

    const my_silent_seq = ++silent_seq_ref.current;

    clear_page_cache();

    const start = Date.now();
    const { signal } = controller;
    const active_page = page_ref.current;
    const windowed = windowed_page_ref.current;
    const window_size = windowed ? page_limit_ref.current : page_size;
    const refresh_limit = windowed
      ? window_size
      : (active_page + 1) * page_size;
    const refresh_offset = resolve_refresh_offset(
      windowed,
      active_page,
      window_size,
      page_offset_ref.current,
    );

    try {
      const result = await fetch_mail_from_api(
        current_view,
        signal,
        format_options,
        user?.email || "",
        refresh_limit,
        undefined,
        refresh_offset,
        preferences.conversation_grouping ?? true,
        preferences.inbox_sort_order ?? "newest_first",
        {
          reuse_known_envelopes: true,
          is_read: is_read_param,
          has_attachments: has_attachments_param,
          sort_field,
          categories_enabled,
        },
      );

      if (signal.aborted || !result || committed_view_ref.current !== list_key)
        return;
      if (page_ref.current !== active_page) return;
      if (silent_seq_ref.current !== my_silent_seq) return;

      last_fetch_ref.current = {
        view: list_key,
        page: active_page,
        time: Date.now(),
      };
      failed_page_ref.current = null;
      page_ref.current = active_page;
      state_view_ref.current = list_key;
      unverified_snapshot_view_ref.current = null;
      if (list_filter !== "all") {
        page_offset_ref.current.set(
          active_page + 1,
          refresh_offset + result.raw_consumed,
        );
        drift_accounted_ref.current = retain_left_filter_rows(
          loaded_emails_ref.current,
          result.emails,
          list_filter,
        ).retained;
      }

      set_state((prev) => {
        unverified_snapshot_view_ref.current = null;

        const merged = merge_silent_refresh_emails(
          prev.emails,
          result.emails,
          start,
        );
        const { emails, retained } = retain_left_filter_rows(
          prev.emails,
          merged,
          list_filter,
        );

        const dropped_left = Math.max(
          0,
          count_left_read_filter(prev.emails, list_filter) -
            count_left_read_filter(emails, list_filter),
        );

        return {
          emails,
          is_loading: false,
          is_loading_more: false,
          total_messages: resolve_list_total(
            result.total,
            retained,
            refresh_offset,
            prev.total_messages - dropped_left,
          ),
          has_more: result.has_more,
          has_initial_load: true,
        };
      });
    } catch (caught) {
      ignore_error("hooks/use_email_list:use_email_list", caught);
    } finally {
      if (silent_inflight_ref.current === flight) {
        silent_inflight_ref.current = null;
        if (flight.trailing) void silent_fetch_ref.current?.();
      }
    }
  }, [
    current_view,
    list_key,
    list_filter,
    is_read_param,
    has_attachments_param,
    is_mail_view,
    format_options,
    user?.email,
    page_size,
    preferences.conversation_grouping,
    preferences.inbox_sort_order,
    sort_field,
    categories_enabled,
  ]);

  silent_fetch_ref.current = silent_fetch;

  const sorts_from_index =
    sort_field !== "date" &&
    is_mail_view &&
    is_read_param === undefined &&
    is_index_sortable_view(current_view, { categories_enabled });

  useEffect(() => {
    if (user?.email) track_sort_changes_for(user.email);
  }, [user?.email]);

  useEffect(() => {
    if (!sorts_from_index || !user?.email) return;

    const user_email = user.email;
    const finished_index_key = () => {
      const index = cached_index;

      return index && index.user_email === user_email && index.complete
        ? index.built_at
        : null;
    };
    let last_key = finished_index_key();
    const stop_sync = start_sorted_index_sync(user_email);
    const stop_refresh = subscribe_index_refresh(() => {
      const key = finished_index_key();

      if (key === null || key === last_key) return;
      last_key = key;
      void silent_fetch_ref.current?.();
    });

    return () => {
      stop_refresh();
      stop_sync();
    };
  }, [sorts_from_index, user?.email]);

  const load_more = useCallback(async (): Promise<boolean | null> => {
    if (!is_mail_view || !has_passphrase_in_memory()) return null;
    if (!state.has_more || state.is_loading_more) return null;

    const fetch_view = list_key;
    const next_page = page_ref.current + 1;
    const left_filter = count_left_read_filter(
      loaded_emails_ref.current,
      list_filter,
    );
    const drift =
      left_filter - Math.min(drift_accounted_ref.current, left_filter);
    const offset = Math.max(
      0,
      (page_offset_ref.current.get(next_page) ?? next_page * page_size) - drift,
    );

    set_state((prev) => ({ ...prev, is_loading_more: true }));

    const load_more_start = Date.now();

    load_more_abort_ref.current?.abort();
    const controller = new AbortController();

    load_more_abort_ref.current = controller;

    try {
      const result = await fetch_mail_from_api(
        current_view,
        controller.signal,
        format_options,
        user?.email || "",
        page_size,
        undefined,
        offset,
        preferences.conversation_grouping ?? true,
        preferences.inbox_sort_order ?? "newest_first",
        {
          is_read: is_read_param,
          has_attachments: has_attachments_param,
          sort_field,
          categories_enabled,
        },
      );

      if (
        controller.signal.aborted ||
        committed_view_ref.current !== fetch_view
      )
        return null;

      if (!result) {
        return false;
      }

      page_ref.current = next_page;
      drift_accounted_ref.current = left_filter;
      windowed_page_ref.current = false;
      page_offset_ref.current.set(next_page + 1, offset + result.raw_consumed);

      set_state((prev) => {
        const existing_ids = new Set(prev.emails.map((e) => e.id));
        const appended = settle_fetched_rows(
          result.emails,
          load_more_start,
        ).filter((e) => !existing_ids.has(e.id));

        return {
          emails: [...prev.emails, ...appended],
          is_loading: false,
          is_loading_more: false,
          total_messages:
            typeof result.total === "number" && result.total >= 0
              ? result.total
              : prev.total_messages,
          has_more: result.has_more,
          has_initial_load: true,
        };
      });

      return true;
    } catch {
      return false;
    } finally {
      if (load_more_abort_ref.current === controller) {
        load_more_abort_ref.current = null;
        set_state((prev) =>
          prev.is_loading_more ? { ...prev, is_loading_more: false } : prev,
        );
      }
    }
  }, [
    current_view,
    list_key,
    list_filter,
    is_read_param,
    has_attachments_param,
    is_mail_view,
    format_options,
    user?.email,
    page_size,
    preferences.conversation_grouping,
    preferences.inbox_sort_order,
    sort_field,
    categories_enabled,
    state.has_more,
    state.is_loading_more,
  ]);

  const has_emails_ref = useRef(false);

  has_emails_ref.current = state.emails.length > 0;
  const settled_empty_ref = useRef(false);

  settled_empty_ref.current = is_settled_empty_list(state);
  const loaded_emails_ref = useRef<InboxEmail[]>([]);

  loaded_emails_ref.current = state.emails;

  const refresh = useCallback(() => {
    const keep_visible = has_emails_ref.current;
    const keep_settled_empty = !keep_visible && settled_empty_ref.current;
    const failed = failed_page_ref.current;
    const retry_page =
      failed && failed.view === committed_view_ref.current ? failed.page : 0;

    last_fetch_ref.current = null;
    windowed_page_ref.current = false;
    clear_page_cache();
    page_offset_ref.current.clear();
    request_cache.invalidate("GET:/mail/v1/messages");
    set_state((prev) => {
      if (keep_visible && prev.emails.length > 0)
        return { ...prev, is_loading_more: false };
      if (keep_settled_empty && is_settled_empty_list(prev))
        return { ...prev, is_loading_more: false };

      return {
        emails: [],
        is_loading: true,
        is_loading_more: false,
        total_messages: prev.total_messages,
        has_more: false,
        has_initial_load: false,
      };
    });
    fetch_page_ref.current?.(retry_page, page_size, {
      force: true,
      silent: keep_visible || keep_settled_empty,
    });
  }, [page_size]);

  use_failed_list_retry(is_mail_view && state.has_load_error === true, () => {
    if (fetch_in_flight_ref.current) return;

    const failed = failed_page_ref.current;

    void fetch_page_ref.current?.(
      failed?.view === committed_view_ref.current
        ? failed.page
        : page_ref.current,
      page_size,
      { force: true, silent: true },
    );
  });

  const prev_grouping_ref = useRef(preferences.conversation_grouping);

  useEffect(() => {
    if (prev_grouping_ref.current !== preferences.conversation_grouping) {
      prev_grouping_ref.current = preferences.conversation_grouping;
      invalidate_mail_cache();
      clear_preload_cache();
      refresh();
    }
  }, [preferences.conversation_grouping, refresh]);

  const sort_signature = `${preferences.inbox_sort_order}|${sort_field}${
    sort_field === "date" ? "" : categories_enabled ? "|c1" : "|c0"
  }`;
  const prev_sort_order_ref = useRef<string>(sort_signature);

  useEffect(() => {
    const signature = sort_signature;

    if (prev_sort_order_ref.current !== signature) {
      prev_sort_order_ref.current = signature;
      invalidate_mail_cache();
      clear_preload_cache();
      refresh();
    }
  }, [sort_signature, refresh]);

  useEffect(() => {
    mounted_ref.current = true;
    snapshot_token_ref.current++;

    return () => {
      mounted_ref.current = false;
      silent_inflight_ref.current?.controller.abort();
      silent_inflight_ref.current = null;
    };
  }, [user?.id, user?.email]);

  const state_view_ref = useRef<string>(list_key);

  useEffect(() => {
    if (
      list_filter === "all" &&
      state.has_initial_load &&
      !state.is_loading &&
      !state.has_load_error &&
      state_view_ref.current === list_key &&
      unverified_snapshot_view_ref.current !== list_key
    ) {
      set_view_cache(current_view, {
        state,
        time: Date.now(),
        is_stale: has_decrypting_rows(state.emails),
        conversation_grouping: preferences.conversation_grouping ?? true,
        page: page_ref.current,
        page_offsets: [...page_offset_ref.current.entries()],
      });

      if (
        page_ref.current === 0 &&
        SNAPSHOT_VIEWS.has(current_view) &&
        !has_decrypting_rows(state.emails)
      ) {
        const { owner, signature } = snapshot_context_ref.current;

        schedule_list_snapshot(
          `view:${current_view}`,
          owner,
          signature,
          state.emails,
        );
      }
    }
  }, [
    state,
    current_view,
    list_key,
    list_filter,
    preferences.conversation_grouping,
  ]);

  const prefetch_owner = is_authenticated && has_keys ? (user?.id ?? "") : "";
  const prefetch_enabled =
    prefetch_owner !== "" && !preferences.low_network_mode;

  useEffect(() => {
    if (!prefetch_enabled) {
      set_view_prefetch_context(null);

      return;
    }

    set_view_prefetch_context({
      owner: prefetch_owner,
      user_email: user?.email || "",
      format_options,
      conversation_grouping: preferences.conversation_grouping ?? true,
      sort_order: preferences.inbox_sort_order ?? "newest_first",
      sort_field,
      categories_enabled,
      page_size,
    });
  }, [
    prefetch_enabled,
    prefetch_owner,
    user?.email,
    format_options,
    preferences.conversation_grouping,
    preferences.inbox_sort_order,
    sort_field,
    categories_enabled,
    page_size,
  ]);

  useEffect(() => () => set_view_prefetch_context(null), []);

  const list_settled =
    !is_mail_view ||
    (state.has_initial_load && !state.is_loading && !state.has_load_error);

  useEffect(() => {
    if (!prefetch_enabled || !list_settled) return;

    return prefetch_views_when_idle(PREFETCH_VIEWS, current_view);
  }, [prefetch_enabled, list_settled, current_view, prefetch_owner]);

  useEffect(() => {
    if (auth_loading || !is_mail_view) return;

    const prev_auth = prev_auth_ref.current;
    const prev_view = prev_view_ref.current;
    const prev_user_id = prev_user_id_ref.current;
    const current_user_id = user?.id || null;
    const snapshot_token = ++snapshot_token_ref.current;

    const auth_changed =
      prev_auth !== null &&
      (prev_auth.has_keys !== has_keys ||
        prev_auth.is_authenticated !== is_authenticated);
    const view_changed = prev_view !== null && prev_view !== list_key;
    const filter_only_change =
      view_changed && prev_plain_view_ref.current === current_view;

    prev_plain_view_ref.current = current_view;
    const user_changed =
      prev_user_id !== null &&
      current_user_id !== null &&
      prev_user_id !== current_user_id;

    prev_auth_ref.current = { has_keys, is_authenticated };
    prev_view_ref.current = list_key;
    if (current_user_id !== null) {
      prev_user_id_ref.current = current_user_id;
    }

    abort_ref.current?.abort();
    load_more_abort_ref.current?.abort();

    if (auth_changed || user_changed || view_changed) {
      last_fetch_ref.current = null;
      const cached = filter_only_change ? undefined : get_view_cache(list_key);

      if (
        view_changed &&
        !auth_changed &&
        !user_changed &&
        cached &&
        cached.state.has_initial_load
      ) {
        const grouping_matches =
          cached.conversation_grouping ===
          (preferences.conversation_grouping ?? true);

        const restored = overlay_cached_state(cached);

        state_view_ref.current = list_key;
        set_state(
          grouping_matches ? restored : { ...restored, is_loading: true },
        );
        page_ref.current =
          cached.page ??
          derive_page_from_list_length(cached.state.emails.length, page_size);
        if (cached.page_offsets) {
          page_offset_ref.current = new Map(cached.page_offsets);
        }
        windowed_page_ref.current = false;
        if (
          !grouping_matches ||
          cached.is_stale ||
          Date.now() - cached.time > 30_000
        ) {
          silent_fetch_ref.current?.();
        }

        return () => {
          abort_ref.current?.abort();
          load_more_abort_ref.current?.abort();
        };
      }

      set_state({
        emails: [],
        is_loading: true,
        is_loading_more: false,
        total_messages: 0,
        has_more: false,
        has_initial_load: false,
      });
      page_ref.current = 0;
    }

    if (is_completing_registration) {
      return () => {
        abort_ref.current?.abort();
        load_more_abort_ref.current?.abort();
      };
    }

    const nothing_changed = !auth_changed && !view_changed && !user_changed;
    const already_has_data =
      has_data_ref.current && unverified_snapshot_view_ref.current !== list_key;

    if (has_keys && has_passphrase_in_memory()) {
      if (!is_online && Capacitor.isNativePlatform()) {
        if (nothing_changed && already_has_data) {
          return () => {
            abort_ref.current?.abort();
            load_more_abort_ref.current?.abort();
          };
        }
        get_cached_email_list(current_view)
          .then((cached) => {
            if (committed_view_ref.current !== list_key) return;
            if (cached && cached.length > 0) {
              set_state({
                emails: cached,
                is_loading: false,
                is_loading_more: false,
                total_messages: cached.length,
                has_more: false,
                has_initial_load: true,
              });
            } else {
              set_state({
                emails: [],
                is_loading: false,
                is_loading_more: false,
                total_messages: 0,
                has_more: false,
                has_initial_load: true,
              });
            }
          })
          .catch(() => {
            if (committed_view_ref.current !== list_key) return;
            set_state({
              emails: [],
              is_loading: false,
              is_loading_more: false,
              total_messages: 0,
              has_more: false,
              has_initial_load: true,
              has_load_error: true,
            });
          });
      } else {
        if (nothing_changed && already_has_data) {
          const cached = get_view_cache(list_key);

          if (cached?.is_stale) {
            silent_fetch_ref.current?.();
          }

          return () => {
            abort_ref.current?.abort();
            load_more_abort_ref.current?.abort();
          };
        }
        main_effect_fetched_ref.current = true;

        const snapshot_context = snapshot_context_ref.current;

        if (
          list_filter === "all" &&
          snapshot_context.owner &&
          SNAPSHOT_VIEWS.has(current_view)
        ) {
          void read_list_snapshot(
            `view:${current_view}`,
            snapshot_context.owner,
            snapshot_context.signature,
            snapshot_context.format_options,
          ).then((snapshot) => {
            if (!snapshot || !mounted_ref.current) return;
            if (snapshot_token_ref.current !== snapshot_token) return;
            if (committed_view_ref.current !== list_key) return;

            const rows = settle_fetched_rows(
              snapshot.emails,
              snapshot.saved_at,
            );

            if (rows.length === 0) return;

            set_state((prev) => {
              if (
                prev.emails.length > 0 ||
                prev.has_initial_load ||
                !prev.is_loading
              ) {
                return prev;
              }

              unverified_snapshot_view_ref.current = list_key;

              return {
                ...prev,
                emails: rows,
              };
            });
          });
        }

        fetch_page_ref.current?.(0, page_size, { force: true });
      }
    } else if (!is_online && Capacitor.isNativePlatform() && has_keys) {
      get_cached_email_list(current_view)
        .then((cached) => {
          if (committed_view_ref.current !== list_key) return;
          if (cached && cached.length > 0) {
            set_state({
              emails: cached,
              is_loading: false,
              is_loading_more: false,
              total_messages: cached.length,
              has_more: false,
              has_initial_load: true,
            });
          } else {
            set_state({
              emails: [],
              is_loading: false,
              is_loading_more: false,
              total_messages: 0,
              has_more: false,
              has_initial_load: true,
            });
          }
        })
        .catch(() => {
          if (committed_view_ref.current !== list_key) return;
          set_state({
            emails: [],
            is_loading: false,
            is_loading_more: false,
            total_messages: 0,
            has_more: false,
            has_initial_load: true,
            has_load_error: true,
          });
        });
    } else if (has_keys && !has_passphrase_in_memory()) {
      set_state((prev) =>
        prev.is_loading ? prev : { ...prev, is_loading: true },
      );
    } else if (is_authenticated && !has_keys) {
      set_state((prev) =>
        prev.is_loading ? prev : { ...prev, is_loading: true },
      );
    } else {
      set_state((prev) =>
        !prev.is_loading && prev.emails.length === 0
          ? prev
          : {
              emails: [],
              is_loading: false,
              is_loading_more: false,
              total_messages: 0,
              has_more: false,
              has_initial_load: false,
            },
      );
    }

    return () => {
      abort_ref.current?.abort();
      load_more_abort_ref.current?.abort();
    };
  }, [
    auth_loading,
    has_keys,
    is_authenticated,
    current_view,
    list_key,
    list_filter,
    is_mail_view,
    user?.id,
    is_completing_registration,
    is_online,
  ]);

  useEffect(() => {
    if (!is_mail_view || !state.is_loading) return;

    let safety_timeout: ReturnType<typeof setTimeout>;

    const settle_or_wait = () => {
      if (fetch_in_flight_ref.current) {
        safety_timeout = setTimeout(settle_or_wait, LOADING_SAFETY_MS);

        return;
      }

      set_state((prev) => {
        if (!prev.is_loading) return prev;

        const keys_pending =
          (is_authenticated && !has_keys) ||
          (has_keys && !has_passphrase_in_memory());

        if (keys_pending) return prev;

        return {
          ...prev,
          is_loading: false,
          has_initial_load: true,
          has_load_error: prev.emails.length === 0,
        };
      });
    };

    safety_timeout = setTimeout(settle_or_wait, LOADING_SAFETY_MS);

    return () => clearTimeout(safety_timeout);
  }, [is_mail_view, state.is_loading, has_keys, is_authenticated]);

  useEffect(() => {
    if (!is_mail_view || !has_keys) return;

    let triggered = false;

    return on_keys_ready(() => {
      if (main_effect_fetched_ref.current) {
        main_effect_fetched_ref.current = false;
        triggered = true;

        return;
      }
      if (triggered) return;
      triggered = true;
      if (has_emails_ref.current) {
        void silent_fetch_ref.current?.();

        return;
      }
      fetch_page_ref.current?.(0, page_size, { force: true });
    });
  }, [has_keys, is_mail_view, page_size]);

  useEffect(() => {
    if (!is_mail_view) return;

    return on_pending_decrypt_retry((ids) => {
      const has_pending_row = loaded_emails_ref.current.some(
        (email) =>
          ids.has(email.id) ||
          email.grouped_email_ids?.some((id) => ids.has(id)),
      );

      if (!has_pending_row) return;
      void silent_fetch_ref.current?.();
    });
  }, [is_mail_view]);

  useEffect(() => {
    if (!is_mail_view) return;

    keep_decrypt_pending(
      state.emails
        .filter((e) => e.is_decrypt_pending && !is_decrypt_pending(e.id))
        .map((e) => e.id),
    );
  }, [is_mail_view, state.emails]);

  const update_email = useCallback(
    (id: string, updates: Partial<InboxEmail>): void => {
      clear_page_cache();
      set_state((prev) => ({
        ...prev,
        emails: prev.emails.map((e) =>
          e.id === id ? { ...e, ...updates } : e,
        ),
      }));
    },
    [],
  );

  const remove_email = useCallback((id: string): void => {
    note_removed_ids([id]);
    clear_page_cache();
    const removed_rows = loaded_emails_ref.current.filter((e) => e.id === id);
    const absorbed = Math.min(
      count_left_read_filter(removed_rows, read_filter_ref.current),
      drift_accounted_ref.current,
    );

    drift_accounted_ref.current -= absorbed;
    page_offset_ref.current = shift_page_offsets(
      page_offset_ref.current,
      removed_rows.length - absorbed,
    );
    set_state((prev) => ({
      ...prev,
      emails: prev.emails.filter((e) => e.id !== id),
      total_messages: Math.max(0, prev.total_messages - 1),
    }));
  }, []);

  const remove_emails = useCallback((ids: string[]): void => {
    const id_set = new Set(ids);

    note_removed_ids(ids);
    clear_page_cache();
    const removed_rows = loaded_emails_ref.current.filter((e) =>
      id_set.has(e.id),
    );
    const absorbed = Math.min(
      count_left_read_filter(removed_rows, read_filter_ref.current),
      drift_accounted_ref.current,
    );

    drift_accounted_ref.current -= absorbed;
    page_offset_ref.current = shift_page_offsets(
      page_offset_ref.current,
      removed_rows.length - absorbed,
    );

    set_state((prev) => {
      const emails = prev.emails.filter((e) => !id_set.has(e.id));

      return {
        ...prev,
        emails,
        total_messages: Math.max(
          0,
          prev.total_messages - (prev.emails.length - emails.length),
        ),
      };
    });
  }, []);

  const restore_emails = useCallback((entries: RestoredEmailEntry[]): void => {
    if (entries.length === 0) return;
    forget_removed_ids(entries.map((entry) => entry.email.id));
    clear_page_cache();
    set_state((prev) => {
      const emails = insert_emails_at(prev.emails, entries);

      if (emails === prev.emails) return prev;

      return {
        ...prev,
        emails,
        total_messages: grow_list_total(
          prev.total_messages,
          emails.length - prev.emails.length,
        ),
      };
    });
  }, []);

  use_email_list_events({
    current_view,
    is_mail_view,
    has_keys,
    auth_loading,
    is_completing_registration,
    page_size,
    set_state,
    fetch_page_ref,
    silent_fetch_ref,
    read_filter_ref,
    last_fetch_ref,
  });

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
    conversation_grouping: preferences.conversation_grouping,
    current_view,
  });

  const { bulk_delete, bulk_archive, bulk_unarchive } = use_email_list_bulk({
    state,
    set_state,
    fetch_page_ref,
    page_ref,
    windowed_page_ref,
    page_size,
    current_view,
  });

  return {
    state,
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
    delete_email,
    archive_email,
    unarchive_email,
    mark_spam,
    bulk_delete,
    bulk_archive,
    bulk_unarchive,
    refresh,
  };
}
