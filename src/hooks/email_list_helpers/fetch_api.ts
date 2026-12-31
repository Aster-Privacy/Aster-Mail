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
import type {
  InboxEmail,
  DecryptedEnvelope,
  MailItemMetadata,
} from "@/types/email";

import { decrypt_envelope } from "./decrypt";
import {
  decrypt_list_item_cached,
  has_reusable_list_items,
  reuse_list_item_without_envelope,
  type ReusedListItem,
} from "./decrypt_cache";
import { should_keep_email_in_view } from "./display";
import { group_emails_by_thread, sort_emails_by_timestamp } from "./grouping";
import { fetch_index_sorted_page } from "./index_sorted_page";
import { mail_to_email_safe, type ListBodySummary } from "./mapping";
import { settle_page_rows } from "./settle_page_rows";
import {
  build_list_page_params,
  resolve_view_list_params,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_TOP_UP_ROUNDS,
  UNKNOWN_TOTAL,
  is_outgoing_view,
} from "./views";

import { classify } from "@/services/mail_categorizer";
import { type InboxSortField } from "@/services/api/preferences";
import { is_index_sortable_view } from "@/services/mail_sort/view_membership";
import { is_primary_locked_sender } from "@/services/learned_sender_gate";
import {
  list_mail_items,
  type ListMailItemsParams,
  type MailItem,
  type MailItemsListResponse,
} from "@/services/api/mail";
import { type ApiResponse } from "@/services/api/client";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { decrypt_mail_metadata } from "@/services/crypto/mail_metadata";
import { type FormatOptions } from "@/utils/date_format";
import { decrypt_body_text_with_bundle } from "@/utils/email_crypto";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";
import {
  is_decrypt_pending,
  note_decrypt_ready,
} from "@/services/crypto/decrypt_readiness";
import { settle_bundle_subject } from "@/services/crypto/sealed_message_fields";
import { is_reaction_payload_body } from "@/lib/reaction_payload";
import {
  filter_locked_mail_items,
  is_folder_token_locked,
  request_folder_unlock,
} from "@/services/locked_folders";
import { resolve_sender_profiles } from "@/services/api/sender_profiles";
import { map_sync_in_chunks } from "@/lib/scheduling";
import {
  apply_flag_intents,
  is_removal_intended,
} from "@/services/read_intent";

const MAP_CHUNK_SIZE = 25;
const ENVELOPE_BATCH_SIZE = 100;

export interface FetchMailOptions {
  reuse_known_envelopes?: boolean;
  is_read?: boolean;
  has_attachments?: boolean;
  sort_field?: InboxSortField;
  categories_enabled?: boolean;
}

async function list_reusing_known_envelopes(
  params: ListMailItemsParams,
  user_email: string,
  reused: Map<string, ReusedListItem>,
): Promise<ApiResponse<MailItemsListResponse> | null> {
  const response = await list_mail_items({
    ...params,
    limit: params.limit,
    include_envelope: false,
  });

  if (!response.data) return response;

  const known = new Map<string, ReusedListItem>();
  const unknown_ids: string[] = [];

  for (const item of filter_locked_mail_items(response.data.items)) {
    if (item.is_reaction === true) continue;

    const hit = reuse_list_item_without_envelope(item, user_email);

    if (hit) known.set(item.id, hit);
    else unknown_ids.push(item.id);
  }

  const fetched = new Map<string, MailItem>();

  for (let i = 0; i < unknown_ids.length; i += ENVELOPE_BATCH_SIZE) {
    const batch = await list_mail_items({
      ids: unknown_ids.slice(i, i + ENVELOPE_BATCH_SIZE),
      label_token: params.label_token,
    });

    if (!batch.data) return null;

    for (const item of batch.data.items) fetched.set(item.id, item);
  }

  if (unknown_ids.some((id) => !fetched.has(id))) return null;

  for (const [id, hit] of known) reused.set(id, hit);

  return {
    ...response,
    data: {
      ...response.data,
      items: response.data.items.map((item) => {
        const full = fetched.get(item.id);

        return full
          ? {
              ...item,
              encrypted_envelope: full.encrypted_envelope,
              envelope_nonce: full.envelope_nonce,
              ephemeral_key: full.ephemeral_key,
              ephemeral_pq_key: full.ephemeral_pq_key,
              sender_sealed: full.sender_sealed,
              payload_unavailable: full.payload_unavailable,
            }
          : item;
      }),
    },
  };
}

export async function fetch_mail_from_api(
  view: string,
  signal: AbortSignal,
  format_options: FormatOptions,
  user_email = "",
  limit = DEFAULT_PAGE_SIZE,
  cursor?: string,
  offset?: number,
  conversation_grouping = true,
  sort_order: "newest_first" | "oldest_first" = "newest_first",
  options: FetchMailOptions = {},
): Promise<{
  emails: InboxEmail[];
  total: number;
  has_more: boolean;
  next_cursor?: string;
  raw_consumed: number;
} | null> {
  const should_group =
    conversation_grouping && view !== "scheduled" && view !== "snoozed";
  const sort_field = options.sort_field ?? "date";

  if (
    sort_field !== "date" &&
    options.is_read === undefined &&
    is_index_sortable_view(view, {
      categories_enabled: options.categories_enabled !== false,
    })
  ) {
    const sorted = await fetch_index_sorted_page(
      view,
      signal,
      format_options,
      user_email,
      limit,
      offset ?? 0,
      should_group,
      sort_field,
      sort_order,
      options.has_attachments === true,
    );

    if (sorted !== "unavailable") return sorted;
    if ((offset ?? 0) > 0) return null;
  }

  const order = sort_order === "oldest_first" ? "asc" : "desc";
  const category_index_module =
    view === "inbox" ? await import("@/services/category_index") : null;
  const index_generation = category_index_module?.get_index_generation();

  const view_params = await resolve_view_list_params(view, signal);

  if (signal.aborted) return null;
  if (!view_params) {
    return { emails: [], total: 0, has_more: false, raw_consumed: 0 };
  }

  const params = build_list_page_params(view, view_params, {
    limit,
    cursor,
    offset,
    conversation_grouping,
    sort_order,
    is_read: options.is_read,
    has_attachments: options.has_attachments,
  });

  const reused = new Map<string, ReusedListItem>();
  const reuse_envelopes =
    options.reuse_known_envelopes === true &&
    !is_outgoing_view(view) &&
    has_reusable_list_items();
  const list_page = async (page_params: ListMailItemsParams) =>
    (reuse_envelopes
      ? await list_reusing_known_envelopes(page_params, user_email, reused)
      : null) ?? (await list_mail_items(page_params));

  const owner = await capture_session_owner();
  const fetched_at = Date.now();
  const response = await list_page(params);

  if (
    response.code === "FORBIDDEN" &&
    params.label_token &&
    is_folder_token_locked(params.label_token)
  ) {
    request_folder_unlock(params.label_token);

    return { emails: [], total: 0, has_more: false, raw_consumed: 0 };
  }

  if (signal.aborted || !response.data) return null;

  const returned_items = filter_locked_mail_items(response.data.items);
  const items = returned_items.filter((item) => item.is_reaction !== true);
  const hidden_count = returned_items.length - items.length;
  const raw_total = response.data.total ?? 0;
  const total_is_unknown = raw_total < 0;
  let total = total_is_unknown
    ? UNKNOWN_TOTAL
    : Math.max(0, raw_total - hidden_count);
  let has_more = response.data.has_more;
  let next_cursor = response.data.next_cursor;
  let raw_consumed = response.data.items.length;

  const process_items = async (batch: MailItem[]) => {
    const results = await settle_page_rows(
      batch.map(async (item) => {
        if (signal.aborted) throw new Error("aborted");

        const known = reused.get(item.id);

        if (known) return { item, ...known, decrypt_pending: false };

        const { envelope, metadata, body_summary } =
          await decrypt_list_item_cached(item, user_email, async () => {
            const payload_unavailable = item.payload_unavailable === true;
            let cacheable = !payload_unavailable;
            const has_metadata = !!(
              item.encrypted_metadata && item.metadata_nonce
            );

            const [envelope, metadata] = await Promise.all([
              payload_unavailable
                ? Promise.resolve(null)
                : decrypt_envelope(
                    item.encrypted_envelope,
                    item.envelope_nonce,
                    item.id,
                  ),
              has_metadata
                ? decrypt_mail_metadata(
                    item.encrypted_metadata!,
                    item.metadata_nonce!,
                    item.metadata_version,
                  )
                : Promise.resolve(null),
            ]);

            if (envelope?.body_text) {
              const bundle = await decrypt_body_text_with_bundle(
                envelope.body_text,
                user_email,
                envelope.from?.email || "",
                item.id,
                item.created_at,
                owner,
              );

              envelope.body_text = bundle.body;
              settle_bundle_subject(envelope, bundle);
              if (
                bundle.pgp_undecrypted ||
                is_pending_decrypt_body(bundle.body)
              ) {
                cacheable = false;
              }
            }

            return { envelope, metadata, cacheable };
          });

        return {
          item,
          envelope,
          metadata,
          body_summary,
          decrypt_pending: !envelope && is_decrypt_pending(item.id),
        };
      }),
      (index) => ({
        item: batch[index],
        envelope: null as DecryptedEnvelope | null,
        metadata: null as MailItemMetadata | null,
        body_summary: undefined as ListBodySummary | undefined,
        decrypt_pending: true,
      }),
      (index) => note_decrypt_ready([batch[index].id]),
    );

    if (signal.aborted) return null;

    const successful = results
      .map((r, index) =>
        r.status === "fulfilled"
          ? r.value
          : {
              item: batch[index],
              envelope: null as DecryptedEnvelope | null,
              metadata: null as MailItemMetadata | null,
              body_summary: undefined as ListBodySummary | undefined,
              decrypt_pending: is_decrypt_pending(batch[index].id),
            },
      )
      .filter(({ envelope }) => {
        const is_reaction_body =
          is_reaction_payload_body(envelope?.body_text) ||
          is_reaction_payload_body(envelope?.text_body);

        if (is_reaction_body && !total_is_unknown) {
          total = Math.max(0, total - 1);
        }

        return !is_reaction_body;
      });

    const sender_emails = successful
      .map(({ envelope }) => envelope?.from?.email)
      .filter((e): e is string => !!e);

    if (sender_emails.length > 0) {
      await resolve_sender_profiles(sender_emails);
    }

    const mapped = await map_sync_in_chunks(
      successful,
      ({ item, envelope, metadata, body_summary, decrypt_pending }) =>
        mail_to_email_safe(item, envelope, metadata, format_options, {
          collapsed_threads: should_group,
          body_summary,
          decrypt_pending,
          envelope_chars: reused.get(item.id)?.envelope_chars,
        }),
      MAP_CHUNK_SIZE,
      signal,
    );

    if (signal.aborted) return null;

    if (options.has_attachments) {
      mapped.forEach((email, index) => {
        if (email && successful[index].item.has_attachments === true) {
          email.has_attachment = true;
        }
      });
    }

    let emails = apply_flag_intents(
      mapped.filter((email): email is InboxEmail => email !== null),
      fetched_at,
    );

    if (view === "inbox" && category_index_module) {
      const index_entries = successful
        .filter(({ envelope }) => !!envelope)
        .filter(
          ({ item, metadata }) =>
            !category_index_module.is_item_outside_inbox(item) &&
            !metadata?.is_trashed &&
            !metadata?.is_archived &&
            !metadata?.is_spam &&
            !is_removal_intended(item.id),
        )
        .flatMap(({ item, envelope, metadata }) => {
          try {
            const system_locked = is_primary_locked_sender(
              envelope!.from?.email || "",
              { ...item, sender_verification: envelope!.sender_verification },
            );

            return [
              {
                id: item.id,
                thread_token: item.thread_token,
                message_ts: item.message_ts || item.created_at,
                is_read: item.is_read ?? metadata?.is_read ?? false,
                category: classify(envelope!, metadata, {
                  rule_category: item.rule_category,
                  trust: item,
                }),
                category_pinned:
                  !system_locked &&
                  metadata?.category_pinned === true &&
                  !!metadata?.category,
                is_pinned: item.is_pinned ?? metadata?.is_pinned ?? false,
                has_files: item.has_attachments === true,
                ...(system_locked ? { system_locked: true } : {}),
              },
            ];
          } catch {
            return [];
          }
        });

      if (index_entries.length > 0) {
        category_index_module.upsert_entries(
          index_entries,
          index_generation,
          fetched_at,
        );
      }
    }

    emails = emails.filter((e) =>
      should_keep_email_in_view(
        {
          is_trashed: e.is_trashed,
          is_spam: e.is_spam,
          is_archived: e.is_archived,
          item_type: e.item_type,
          snoozed_until: e.snoozed_until,
        },
        view,
      ),
    );

    return emails;
  };

  const finalize = (emails: InboxEmail[]) => {
    const sorted = sort_emails_by_timestamp(emails, order);

    return should_group ? group_emails_by_thread(sorted) : sorted;
  };

  const head_batch = await process_items(items);

  if (head_batch === null) return null;

  const collected: InboxEmail[] = [...head_batch];
  const supports_top_up = offset !== undefined;

  let top_up_rounds = 0;

  while (
    supports_top_up &&
    has_more &&
    collected.length < limit &&
    top_up_rounds < MAX_PAGE_TOP_UP_ROUNDS
  ) {
    top_up_rounds += 1;

    const top_up_response = await list_page({
      ...params,
      limit: limit - collected.length,
      offset: offset + raw_consumed,
      skip_total: true,
    });

    if (signal.aborted) return null;
    if (!top_up_response.data) break;

    const top_up_returned = top_up_response.data.items;
    const top_up_visible = filter_locked_mail_items(top_up_returned);

    if (top_up_returned.length === 0) {
      has_more = top_up_response.data.has_more;
      break;
    }

    raw_consumed += top_up_returned.length;
    has_more = top_up_response.data.has_more;
    next_cursor = top_up_response.data.next_cursor;

    const seen_ids = new Set(collected.map((e) => e.id));
    const top_up_batch = await process_items(
      top_up_visible.filter((item) => item.is_reaction !== true),
    );

    if (top_up_batch === null) return null;

    collected.push(...top_up_batch.filter((e) => !seen_ids.has(e.id)));
  }

  return {
    emails: finalize(collected),
    total,
    has_more,
    next_cursor,
    raw_consumed,
  };
}
