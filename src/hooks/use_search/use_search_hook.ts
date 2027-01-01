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

import { useState, useCallback, useEffect, useRef } from "react";

import {
  ARRIVALS_WAIT_MS,
  INDEX_TTL_MS,
  INDEX_TTL_MS_LOW_NETWORK,
  MAX_SEARCH_RESULTS,
} from "./constants";
import {
  acquire_search_index,
  build_search_index,
  mark_search_index_stale,
  patch_indexed_flags,
  patch_indexed_membership,
  pending_arrivals_check,
  reset_index_cache,
  schedule_arrivals_check,
  type IndexedFlagPatch,
} from "./index_cache";
import {
  patch_results_membership,
  type MembershipPatch,
} from "./membership_patch";
import {
  matches_query,
  query_requires_body,
  to_search_result,
} from "./matching";
import { reset_indexing_progress, subscribe_index_refresh } from "./progress";
import { entry_haystack } from "./haystack";
import { load_attachment_details } from "./attachment_details";
import { scan_search_index } from "./scan";
import { create_body_probe } from "./body_probe";
import {
  PROGRESS_FLUSH_MS,
  can_refine_scan,
  candidates_are_cacheable,
  excluded_by_mailbox_scope,
  known_empty_chunks,
  options_signature,
  passes_search_filters,
  resolve_mailbox_scope,
} from "./scan_cache";
import {
  AppliedCorrection,
  AutocompleteState,
  DecryptedIndexEntry,
  EmptyChunkMemory,
  ScanCacheEntry,
  ScanCandidate,
  SearchOptions,
  SearchResultItem,
  SearchState,
} from "./types";

import { settle_within } from "@/services/search/index_total";
import { user_facing_error } from "@/utils/user_facing_error";
import { type MailItem } from "@/services/api/mail";
import { fetch_minimal_emails } from "@/services/fetch_minimal_emails";
import {
  meets_min_search_length,
  split_search_terms,
} from "@/utils/search_query";
import { parse_search_query } from "@/utils/search_operators";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { build_chunk_skip_plan } from "@/services/search_chunk_filter";
import {
  ensure_contact_email_index,
  has_contact_index,
  is_contact_index_fresh,
  subscribe_contact_index,
} from "@/services/contact_email_index";
import {
  get_sender_trust_context,
  subscribe_sender_trust_context,
} from "@/lib/sender_trust_store";
import {
  reset_index_download_state,
  set_index_download_paused,
} from "@/services/search/index_download_control";
import {
  MIN_CORRECTED_RESULTS,
  remember_never_correct_term,
  suggest_query_correction,
} from "@/services/search/spelling";
import {
  MAIL_EVENTS,
  type MailItemUpdatedEventDetail,
} from "@/hooks/mail_events";

export function use_search() {
  const { user } = use_auth();
  const { t } = use_i18n();
  const { preferences } = use_preferences();

  const ttl = preferences.low_network_mode
    ? INDEX_TTL_MS_LOW_NETWORK
    : INDEX_TTL_MS;
  const [state, set_state] = useState<SearchState>({
    query: "",
    results: [],
    results_query: "",
    correction: null,
    is_loading: false,
    is_searching: false,
    is_loading_more: false,
    has_more: false,
    total_results: 0,
    search_time_ms: 0,
    error: null,
    index_building: false,
    hidden_spam_trash: 0,
    index_incomplete: false,
    index_pending: false,
    indexed_count: 0,
  });

  const abort_ref = useRef<AbortController | null>(null);
  const search_seq_ref = useRef(0);
  const requested_query_ref = useRef("");
  const search_ref = useRef<
    (
      query: string,
      options?: SearchOptions,
      applied_correction?: AppliedCorrection,
    ) => Promise<void>
  >(async () => {});
  const last_scan_ref = useRef<ScanCacheEntry | null>(null);
  const empty_chunks_ref = useRef<EmptyChunkMemory | null>(null);
  const index_incomplete_ref = useRef(false);
  const last_search_ref = useRef<{
    query: string;
    options?: SearchOptions;
  } | null>(null);
  const result_limit_ref = useRef(MAX_SEARCH_RESULTS);
  const preserve_limit_ref = useRef(false);

  const [autocomplete_state] = useState<AutocompleteState>({
    suggestions: [],
    selected_index: -1,
  });

  const clear_index = useCallback(() => {
    reset_index_cache();
    last_scan_ref.current = null;
    empty_chunks_ref.current = null;
    reset_index_download_state();
    reset_indexing_progress();
  }, []);

  useEffect(() => {
    empty_chunks_ref.current = null;
  }, [user?.email]);

  const hidden_ids_ref = useRef<Set<string>>(new Set());

  const apply_flag_patch = useCallback(
    (ids: string[], patch: IndexedFlagPatch) => {
      if (ids.length === 0) return;

      patch_indexed_flags(ids, patch);
      last_scan_ref.current = null;

      const last = last_search_ref.current;
      const scope = last
        ? resolve_mailbox_scope(parse_search_query(last.query).operators)
        : { include_spam: false, include_trash: false };
      const leaves_scope =
        (patch.is_trashed === true && !scope.include_trash) ||
        (patch.is_spam === true && !scope.include_spam);
      const touched = new Set(ids);

      set_state((prev) => {
        let changed = false;
        let newly_hidden = 0;
        const next: SearchResultItem[] = [];

        for (const result of prev.results) {
          const members = result.grouped_email_ids?.length
            ? result.grouped_email_ids
            : [result.id];
          const hits = members.filter((id) => touched.has(id));

          if (hits.length === 0) {
            next.push(result);
            continue;
          }

          if (leaves_scope && hits.length === members.length) {
            for (const id of hits) hidden_ids_ref.current.add(id);
            newly_hidden += hits.length;
            changed = true;
            continue;
          }

          const single = members.length === 1;
          let updated = result;

          if (
            patch.is_starred !== undefined &&
            (single || patch.is_starred) &&
            result.is_starred !== patch.is_starred
          ) {
            updated = { ...updated, is_starred: patch.is_starred };
          }
          if (
            patch.is_read !== undefined &&
            (single || !patch.is_read || hits.length === members.length) &&
            result.is_read !== patch.is_read
          ) {
            updated = { ...updated, is_read: patch.is_read };
          }
          if (updated !== result) changed = true;
          next.push(updated);
        }

        if (!changed) return prev;

        const removed = prev.results.length - next.length;

        return {
          ...prev,
          results: next,
          total_results: Math.max(prev.total_results - removed, next.length),
          hidden_spam_trash: prev.hidden_spam_trash + newly_hidden,
        };
      });
    },
    [],
  );

  const remove_results = useCallback((ids: string[]) => {
    if (ids.length === 0) return;

    mark_search_index_stale();
    last_scan_ref.current = null;

    const removed = new Set(ids);

    set_state((prev) => {
      const next: SearchResultItem[] = [];

      for (const result of prev.results) {
        const members = result.grouped_email_ids?.length
          ? result.grouped_email_ids
          : [result.id];
        const kept = members.filter((id) => !removed.has(id));

        if (kept.length === members.length) {
          next.push(result);
          continue;
        }
        if (kept.length === 0) continue;

        next.push({
          ...result,
          id: removed.has(result.id) ? kept[0] : result.id,
          grouped_email_ids: kept,
        });
      }

      const dropped = prev.results.length - next.length;

      return {
        ...prev,
        results: next,
        total_results: Math.max(prev.total_results - dropped, next.length),
      };
    });
  }, []);

  const apply_membership_patch = useCallback(
    (ids: string[], patch: MembershipPatch) => {
      if (ids.length === 0) return;

      patch_indexed_membership(ids, patch);
      last_scan_ref.current = null;

      set_state((prev) => {
        const next = patch_results_membership(prev.results, ids, patch);

        return next ? { ...prev, results: next } : prev;
      });
    },
    [],
  );

  const restore_hidden_results = useCallback(async () => {
    const ids = Array.from(hidden_ids_ref.current);

    if (ids.length === 0) return;

    const { emails, failed } = await fetch_minimal_emails(ids);

    if (failed) return;

    const back = emails.filter((email) => !email.is_trashed && !email.is_spam);
    const returned = new Set(emails.map((email) => email.id));

    for (const id of ids) {
      if (!returned.has(id)) hidden_ids_ref.current.delete(id);
    }
    for (const email of back) hidden_ids_ref.current.delete(email.id);

    if (back.length === 0) return;

    for (const item of back) {
      patch_indexed_flags([item.id], {
        is_trashed: false,
        is_spam: false,
        is_archived: item.is_archived,
      });
    }

    const last = last_search_ref.current;

    if (!last) return;

    last_scan_ref.current = null;
    preserve_limit_ref.current = true;
    void search_ref.current(last.query, last.options);
  }, []);

  useEffect(() => {
    const handle_mail_changed = () => {
      mark_search_index_stale();
    };

    const handle_item_updated = (event: Event) => {
      mark_search_index_stale();

      const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

      if (!detail?.id) return;

      apply_flag_patch([detail.id], {
        is_read: detail.is_read,
        is_starred: detail.is_starred,
        is_trashed: detail.is_trashed,
        is_spam: detail.is_spam,
        is_archived: detail.is_archived,
      });

      if (detail.tags !== undefined || detail.folders !== undefined) {
        apply_membership_patch([detail.id], {
          tag_tokens: detail.tags?.map((tag) => tag.id),
          folders: detail.folders?.map((folder) => ({
            folder_token: folder.folder_token,
            name: folder.name,
          })),
          moved_from_sent: detail.moved_from_sent,
        });
      }
    };

    const handle_soft_refresh = () => {
      mark_search_index_stale();
      void restore_hidden_results();
    };

    const handle_mail_arrived = () => {
      mark_search_index_stale();
      schedule_arrivals_check();
    };

    const stale_events = [
      MAIL_EVENTS.EMAIL_SENT,
      MAIL_EVENTS.MAIL_ITEMS_REMOVED,
      MAIL_EVENTS.MAIL_CHANGED,
    ];

    for (const event of stale_events) {
      window.addEventListener(event, handle_mail_changed);
    }
    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handle_mail_arrived);
    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_item_updated);
    window.addEventListener(MAIL_EVENTS.MAIL_SOFT_REFRESH, handle_soft_refresh);

    return () => {
      for (const event of stale_events) {
        window.removeEventListener(event, handle_mail_changed);
      }
      window.removeEventListener(
        MAIL_EVENTS.EMAIL_RECEIVED,
        handle_mail_arrived,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        handle_item_updated,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_SOFT_REFRESH,
        handle_soft_refresh,
      );
    };
  }, [apply_flag_patch, apply_membership_patch, restore_hidden_results]);

  const search = useCallback(
    async (
      query: string,
      options?: SearchOptions,
      applied_correction?: AppliedCorrection,
    ) => {
      const my_seq = ++search_seq_ref.current;

      requested_query_ref.current = query;

      if (preserve_limit_ref.current) {
        preserve_limit_ref.current = false;
      } else {
        result_limit_ref.current = MAX_SEARCH_RESULTS;
      }

      set_state((prev) => ({
        ...prev,
        query,
        is_searching: true,
        error: null,
      }));

      if (!query || !meets_min_search_length(query)) {
        last_search_ref.current = null;
        last_scan_ref.current = null;
        empty_chunks_ref.current = null;
        abort_ref.current?.abort();
        abort_ref.current = null;
        set_state((prev) => ({
          ...prev,
          results: [],
          results_query: query,
          correction: null,
          is_searching: false,
          total_results: 0,
          search_time_ms: 0,
          has_more: false,
          hidden_spam_trash: 0,
          index_incomplete: false,
          index_pending: false,
          indexed_count: 0,
        }));

        return;
      }

      if (!applied_correction) {
        last_search_ref.current = { query, options };
      }
      abort_ref.current?.abort();

      const controller = new AbortController();

      abort_ref.current = controller;

      const start = Date.now();

      try {
        const parsed = parse_search_query(query);
        const terms = split_search_terms(parsed.text_query);
        const operators = parsed.operators;

        if (terms.length === 0 && operators.length === 0) {
          last_search_ref.current = null;
          last_scan_ref.current = null;
          empty_chunks_ref.current = null;
          controller.abort();
          set_state((prev) => ({
            ...prev,
            results: [],
            results_query: query,
            correction: null,
            is_searching: false,
            total_results: 0,
            search_time_ms: Date.now() - start,
            has_more: false,
            hidden_spam_trash: 0,
            index_incomplete: false,
            index_pending: false,
            indexed_count: 0,
          }));

          return;
        }

        const body_allowed = options?.search_body !== false;
        const search_body =
          body_allowed && query_requires_body(terms, operators);
        const index = await acquire_search_index(
          user?.email || "",
          search_body,
          ttl,
        );

        const index_pending =
          !index.complete || (search_body && !index.include_body);
        const index_settled = index.built_at !== 0;
        const arrivals = pending_arrivals_check();

        if (controller.signal.aborted) return;

        set_state((prev) => ({
          ...prev,
          index_building: false,
          index_pending,
          indexed_count: index.total_indexed,
        }));

        const candidates: ScanCandidate[] = [];
        const mailbox_scope = resolve_mailbox_scope(operators);
        const counts = { visible: 0, hidden: 0 };

        const visible_candidates = (): ScanCandidate[] =>
          candidates.filter((candidate) => !candidate.excluded_by_scope);

        const sorted_results = (): SearchResultItem[] =>
          visible_candidates()
            .map((candidate) => candidate.result)
            .sort(
              (a, b) =>
                new Date(b.timestamp).getTime() -
                new Date(a.timestamp).getTime(),
            );

        const attachment_details = await load_attachment_details(
          index,
          terms,
          operators,
          options,
          () => controller.signal.aborted,
        );

        if (controller.signal.aborted) return;

        const body_probe =
          body_allowed &&
          (index.include_body || index.meta?.include_body === true)
            ? create_body_probe(terms, operators)
            : null;

        const visit = (item: MailItem, data: DecryptedIndexEntry): boolean => {
          const { envelope, metadata, search_body_text } = data;
          const hay = entry_haystack(data);
          const body_hit = body_probe
            ? (term: string) => body_probe.matches(term, item.id, data)
            : undefined;

          if (
            !matches_query(
              terms,
              operators,
              envelope,
              metadata,
              item,
              options?.label_name_to_tokens,
              options?.fields,
              body_allowed,
              search_body_text,
              hay,
              attachment_details,
              body_hit,
            )
          ) {
            return true;
          }

          if (!passes_search_filters(item, metadata, options?.filters)) {
            return true;
          }

          const excluded = excluded_by_mailbox_scope(item, mailbox_scope);

          candidates.push({
            item,
            entry: data,
            result: to_search_result(item, envelope, metadata, t),
            excluded_by_scope: excluded,
          });

          if (excluded) {
            counts.hidden++;

            return true;
          }

          counts.visible++;

          return counts.visible < result_limit_ref.current;
        };

        let last_flush = 0;

        const flush_progress = () => {
          if (controller.signal.aborted) return;

          const now = Date.now();

          if (now - last_flush < PROGRESS_FLUSH_MS) return;

          last_flush = now;

          const partial = sorted_results();

          set_state((prev) => {
            if (my_seq !== search_seq_ref.current) return prev;

            const keep_previous =
              prev.results_query === query &&
              partial.length < prev.results.length;

            return {
              ...prev,
              results: keep_previous ? prev.results : partial,
              results_query: query,
              total_results: keep_previous
                ? prev.total_results
                : partial.length,
              search_time_ms: now - start,
              hidden_spam_trash: keep_previous
                ? Math.max(prev.hidden_spam_trash, counts.hidden)
                : counts.hidden,
              index_incomplete: index_incomplete_ref.current,
              index_pending,
              indexed_count: index.total_indexed,
            };
          });
        };

        const options_key = options_signature(options);
        const reusable = last_scan_ref.current;

        let stopped = false;

        if (
          !body_probe &&
          can_refine_scan(reusable, terms, operators, options_key, index)
        ) {
          for (const candidate of reusable!.candidates) {
            if (!visit(candidate.item, candidate.entry)) {
              stopped = true;
              break;
            }
          }
        } else {
          index_incomplete_ref.current = false;

          const probe_terms =
            options?.search_body === false ||
            (!index.include_body && index.meta?.include_body !== true);
          const empty_chunks: EmptyChunkMemory = {
            user_email: index.user_email,
            terms,
            operators,
            options_key,
            built_at: index.built_at,
            saved_at: index.meta?.saved_at ?? 0,
            empty_chunks: new Set(),
          };
          let settled_count = candidates.length;

          stopped = await scan_search_index(
            index,
            visit,
            () => controller.signal.aborted,
            {
              skip: build_chunk_skip_plan({
                terms,
                operators,
                filters: options?.filters,
                label_name_to_tokens: options?.label_name_to_tokens,
                probe_terms,
              }),
              body_probe,
              known_empty: known_empty_chunks(
                empty_chunks_ref.current,
                terms,
                operators,
                options_key,
                index,
              ),
              on_chunk: () => {
                settled_count = candidates.length;
                flush_progress();
              },
              on_chunk_settled: (chunk_id) => {
                if (candidates.length === settled_count) {
                  empty_chunks.empty_chunks.add(chunk_id);
                }
              },
              on_unreadable_chunk: () => {
                index_incomplete_ref.current = true;
              },
            },
          );

          if (controller.signal.aborted) return;

          empty_chunks_ref.current = index_settled ? empty_chunks : null;
        }

        if (controller.signal.aborted) return;

        const results = sorted_results();
        const total_results = results.length;

        if (results.length > result_limit_ref.current) {
          results.length = result_limit_ref.current;
        }

        const awaits_arrivals = !!arrivals && total_results === 0;

        if (
          !applied_correction &&
          !awaits_arrivals &&
          total_results === 0 &&
          terms.length > 0 &&
          index.complete
        ) {
          const correction = suggest_query_correction(query, terms);

          if (correction) {
            last_scan_ref.current = null;
            void search_ref.current(correction.corrected_query, options, {
              original_query: query,
              corrected_query: correction.corrected_query,
              original_term: correction.original_term,
              corrected_term: correction.corrected_term,
            });

            return;
          }
        }

        const correction_held =
          applied_correction && total_results >= MIN_CORRECTED_RESULTS
            ? applied_correction
            : null;

        last_scan_ref.current =
          stopped || !index_settled || !candidates_are_cacheable(candidates)
            ? null
            : {
                terms,
                operators,
                options_key,
                built_at: index.built_at,
                saved_at: index.meta?.saved_at ?? 0,
                candidates,
              };

        if (awaits_arrivals) {
          void settle_within(
            arrivals.then(() => 0),
            ARRIVALS_WAIT_MS,
          ).then(() => {
            if (my_seq !== search_seq_ref.current) return;
            if (pending_arrivals_check() === arrivals) {
              set_state((prev) => ({ ...prev, is_searching: false }));

              return;
            }
            preserve_limit_ref.current = true;
            void search_ref.current(query, options, applied_correction);
          });
        }

        set_state((prev) => {
          if (my_seq !== search_seq_ref.current) return prev;

          if (applied_correction && !correction_held) {
            return {
              ...prev,
              query: applied_correction.original_query,
              results: [],
              results_query: applied_correction.original_query,
              correction: null,
              is_searching: awaits_arrivals,
              total_results: 0,
              search_time_ms: Date.now() - start,
              has_more: false,
              hidden_spam_trash: 0,
              index_incomplete: false,
              index_pending,
              indexed_count: index.total_indexed,
            };
          }

          const keep_previous =
            !index.complete &&
            prev.results_query === query &&
            total_results < prev.results.length;

          return {
            ...prev,
            results: keep_previous ? prev.results : results,
            results_query: query,
            correction: correction_held,
            is_searching: awaits_arrivals,
            total_results: keep_previous ? prev.total_results : total_results,
            search_time_ms: Date.now() - start,
            has_more: keep_previous
              ? prev.has_more
              : stopped && total_results >= result_limit_ref.current,
            hidden_spam_trash: keep_previous
              ? Math.max(prev.hidden_spam_trash, counts.hidden)
              : counts.hidden,
            index_incomplete: index_incomplete_ref.current,
            index_pending,
            indexed_count: index.total_indexed,
          };
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        if (my_seq !== search_seq_ref.current) return;

        const message = user_facing_error(err, "");

        if (message === "search_index_cancelled") {
          set_state((prev) => ({
            ...prev,
            is_searching: false,
            index_building: false,
            index_pending: true,
          }));

          return;
        }

        const is_fetch_error = message.startsWith("search_fetch_failed:");

        set_state((prev) => ({
          ...prev,
          is_searching: false,
          index_building: false,
          error: is_fetch_error
            ? t("common.search_load_failed_try_again")
            : t("common.search_failed_try_again"),
        }));
      }
    },
    [user?.email, ttl, t],
  );

  search_ref.current = search;

  const correction_ref = useRef<AppliedCorrection | null>(null);

  correction_ref.current = state.correction;

  const dismiss_correction = useCallback(() => {
    const correction = correction_ref.current;

    if (!correction) return;

    remember_never_correct_term(correction.original_term);
    set_state((prev) => ({ ...prev, correction: null }));
    void search_ref.current(
      correction.original_query,
      last_search_ref.current?.options,
    );
  }, []);

  const repeat_last_search = useCallback(() => {
    const last = last_search_ref.current;

    last_scan_ref.current = null;
    empty_chunks_ref.current = null;

    if (!last) return;

    preserve_limit_ref.current = true;
    void search_ref.current(last.query, last.options);
  }, []);

  useEffect(
    () => subscribe_index_refresh(repeat_last_search),
    [repeat_last_search],
  );

  useEffect(() => {
    let { contacts } = get_sender_trust_context();

    void ensure_contact_email_index();

    const unsubscribe_index = subscribe_contact_index(() => {
      if (!is_contact_index_fresh()) void ensure_contact_email_index();
    });
    const unsubscribe_contacts = subscribe_sender_trust_context(() => {
      const next = get_sender_trust_context().contacts;

      if (next === contacts) return;
      contacts = next;
      if (has_contact_index()) repeat_last_search();
    });

    return () => {
      unsubscribe_index();
      unsubscribe_contacts();
    };
  }, [repeat_last_search]);

  const clear_results = useCallback(() => {
    last_search_ref.current = null;
    last_scan_ref.current = null;
    empty_chunks_ref.current = null;
    abort_ref.current?.abort();
    abort_ref.current = null;
    search_seq_ref.current += 1;
    requested_query_ref.current = "";
    set_state({
      query: "",
      results: [],
      results_query: "",
      correction: null,
      is_loading: false,
      is_searching: false,
      is_loading_more: false,
      has_more: false,
      total_results: 0,
      search_time_ms: 0,
      error: null,
      index_building: false,
      hidden_spam_trash: 0,
      index_incomplete: false,
      index_pending: false,
      indexed_count: 0,
    });
  }, []);

  const set_query = useCallback((query: string) => {
    if (requested_query_ref.current !== query) {
      requested_query_ref.current = query;
      abort_ref.current?.abort();
    }

    set_state((prev) => {
      if (prev.query === query) return prev;

      const cleared = !meets_min_search_length(query);

      return {
        ...prev,
        query,
        is_searching: cleared ? prev.is_searching : true,
        results: cleared ? [] : prev.results,
        results_query: cleared ? "" : prev.results_query,
        correction: cleared ? null : prev.correction,
        total_results: cleared ? 0 : prev.total_results,
      };
    });
  }, []);

  const load_more = useCallback(() => {
    const last = last_search_ref.current;

    if (!last) return;

    result_limit_ref.current += MAX_SEARCH_RESULTS;
    preserve_limit_ref.current = true;
    last_scan_ref.current = null;
    void search_ref.current(last.query, last.options);
  }, []);

  const start_index_build = useCallback(
    (include_body: boolean) => {
      set_index_download_paused(false);
      build_search_index(user?.email || "", include_body, ttl).catch(() => {
        // first real search will surface the error
      });
    },
    [user?.email, ttl],
  );

  return {
    state,
    autocomplete_state,
    search,
    dismiss_correction,
    clear_results,
    clear_index,
    apply_flag_patch,
    remove_results,
    apply_membership_patch,
    start_index_build,
    load_more,
    set_query,
    navigate_to_result: (_id: string) => {},
    get_autocomplete: (_query: string, _field?: string) => {},
    select_autocomplete: (_index: number) => {},
    clear_autocomplete: () => {},
  };
}
