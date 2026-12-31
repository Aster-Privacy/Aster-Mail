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
import { MAIL_EVENTS } from "@/hooks/mail_events";
import type { MailItemMetadata } from "@/types/email";

import { api_client, type ApiResponse } from "./client";
import {
  BULK_REQUEST_LIMIT,
  merge_affected,
  send_in_chunks,
} from "./chunked_request";
import { begin_foreground_request } from "./client/request_priority";
import { is_background_paused } from "./client/request_governor";
import { with_folder_unlock } from "./folder_unlock_retry";

import { ignore_error } from "@/lib/ignore_error";
import { MAX_INBOX_PAGE_SIZE } from "@/lib/inbox_page_size";
import { get_unlock_token } from "@/services/folder_unlock_store";
import { note_locked_folder_listing } from "@/services/locked_folder_listing";
import {
  ack_flag_intents,
  clear_flag_intents,
  note_flag_intents,
  pick_flag_intents,
  type FlagIntents,
} from "@/services/read_intent";
import { ingest_unseen_reaction_flags } from "@/services/unseen_reactions";
import { note_purged_mail } from "@/services/search/index_removals";
import {
  note_moved_from_sent,
  note_sent_move,
  set_sent_moves_supported,
} from "@/services/sent_moves";
import {
  note_own_mail_mutation,
  begin_bulk_mutation_hold,
  settle_own_mail_mutation,
} from "@/services/own_mail_mutations";
import {
  remember_items_folder_context,
  remember_item_folder_context,
  resolve_item_unlock_token,
  resolve_items_unlock_token,
  set_active_folder_token,
} from "@/services/folder_context";

function get_unlock_token_for_label(
  label_token: string | undefined,
): string | null {
  if (!label_token) return null;

  return get_unlock_token(label_token);
}

export interface MailItemFolder {
  token: string;
  name: string;
  color: string;
  icon?: string;
}

export type MailItemLabel = MailItemFolder;

export interface ReactionSummary {
  reaction_mail_item_id: string;
  source: "internal" | "external_inbound" | "external_outbound";
  emoji?: string;
  reactor_email?: string;
  is_own?: boolean;
  is_unseen?: boolean;
  created_at: string;
}

export interface MailItem {
  id: string;
  item_type: "received" | "sent" | "draft" | "scheduled" | "outbox";
  encrypted_envelope: string;
  envelope_nonce: string;
  payload_unavailable?: boolean;
  ephemeral_key?: string;
  ephemeral_pq_key?: string;
  sender_sealed?: string;
  folder_token: string;
  is_external: boolean;
  system_origin?: boolean;
  has_recipient_key?: boolean;
  thread_token?: string;
  thread_message_count?: number;
  thread_unread_count?: number;
  routing_token?: string;
  created_at: string;
  labels?: MailItemLabel[];
  moved_from_sent?: boolean;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  metadata_version?: number;
  scheduled_at?: string;
  send_status?: string;
  send_error?: string;
  message_ts?: string;
  snoozed_until?: string;
  is_trashed?: boolean;
  is_archived?: boolean;
  is_spam?: boolean;
  is_read?: boolean;
  is_starred?: boolean;
  is_pinned?: boolean;
  has_attachments?: boolean;
  attachment_count?: number;
  size_bytes?: number;
  folders?: MailItemFolder[];
  tag_tokens?: string[];
  metadata?: MailItemMetadata;
  expires_at?: string;
  expiry_type?: "sender" | "recipient";
  phishing_level?: "safe" | "suspicious" | "dangerous";
  message_group_id?: string;
  rule_category?: string;
  sender_verified?: boolean;
  sender_verified_domain?: string;
  sender_aligned?: boolean;
  is_reaction?: boolean;
  reactions?: ReactionSummary[];
  has_unseen_reaction?: boolean;
  spf_result?: string;
  dkim_result?: string;
  dmarc_result?: string;
}

export interface MailItemsListResponse {
  items: MailItem[];
  total: number;
  next_cursor?: string;
  has_more: boolean;
}

export interface ListMailItemsParams {
  limit?: number;
  offset?: number;
  cursor?: string;
  item_type?: "received" | "sent" | "draft" | "scheduled" | "all";
  is_snoozed?: boolean;
  is_starred?: boolean;
  is_trashed?: boolean;
  is_archived?: boolean;
  is_spam?: boolean;
  is_read?: boolean;
  has_attachments?: boolean;
  include_spam?: boolean;
  include_trash?: boolean;
  ids?: string[];
  folder_filter_token?: string;
  label_token?: string;
  tag_token?: string;
  routing_token?: string;
  direction?: "received" | "sent" | "either";
  group_by_thread?: boolean;
  thread_pages?: boolean;
  order?: "asc" | "desc";
  skip_total?: boolean;
  include_envelope?: boolean;
  pinned_first?: boolean;
  exclude_moved_sent?: boolean;
  folder_unlock_token?: string;
}

export interface ListEncryptedMailItemsParams {
  limit?: number;
  cursor?: string;
  item_type?: "received" | "sent" | "draft" | "scheduled";
  include_envelope?: boolean;
  include_reactions?: boolean;
}

export interface CreateMailItemRequest {
  item_type: string;
  encrypted_envelope: string;
  envelope_nonce: string;
  folder_token: string;
  content_hash: string;
  ephemeral_key?: string;
  ephemeral_pq_key?: string;
  sender_sealed?: string;
  scheduled_at?: string;
  is_external?: boolean;
  thread_token?: string;
  encrypted_metadata?: string;
  metadata_nonce?: string;
}

export interface CreateMailItemResponse {
  id: string;
  success: boolean;
}

export interface UpdateMailItemRequest {
  folder_token?: string;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  encrypted_envelope?: string;
  envelope_nonce?: string;
  expected_envelope_sha256?: string;
}

export interface BulkUpdateRequest {
  ids: string[];
}

export interface MailItemFolderRequest {
  folder_token: string;
  moved_from_sent?: boolean;
}

export interface MailItemFoldersResponse {
  labels: string[];
}

export type MailItemLabelRequest = MailItemFolderRequest;
export type MailItemLabelsResponse = MailItemFoldersResponse;

export interface MoveToFolderRequest {
  folder_token: string;
  from_folder_token?: string;
}

export interface RestoreMailItemRequest {
  target?: "inbox" | "archive";
}

export interface RestoreMailItemResponse {
  success: boolean;
  restored_count: number;
  restored_ids?: string[];
}

export interface MailUserStatsResponse {
  total_items: number;
  total_items_collapsed?: number;
  inbox: number;
  sent: number;
  sent_not_moved?: number;
  drafts: number;
  scheduled: number;
  starred: number;
  archived: number;
  spam: number;
  trash: number;
  unread: number;
  storage_used_bytes: number;
  storage_total_bytes: number;
}

export async function get_mail_stats(
  fresh = false,
): Promise<ApiResponse<MailUserStatsResponse>> {
  const response = await api_client.get<MailUserStatsResponse>(
    fresh ? "/mail/v1/messages/stats?fresh=1" : "/mail/v1/messages/stats",
    fresh ? { skip_cache: true } : undefined,
  );

  return apply_sent_move_stats(response);
}

export function apply_sent_move_stats(
  response: ApiResponse<MailUserStatsResponse>,
): ApiResponse<MailUserStatsResponse> {
  if (!response.data) return response;

  const moved_sent = response.data.sent_not_moved;

  if (set_sent_moves_supported(typeof moved_sent === "number")) {
    window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
  }

  return typeof moved_sent === "number"
    ? { ...response, data: { ...response.data, sent: moved_sent } }
    : response;
}

const MAIL_ITEM_FETCH_RETRIES = 2;
const MAIL_ITEM_FETCH_TIMEOUT_MS = 45_000;

export async function list_mail_items(
  params: ListMailItemsParams = {},
): Promise<ApiResponse<MailItemsListResponse>> {
  if (params.ids && params.ids.length > 0) {
    const batch_ids = params.ids;
    const known_token =
      params.folder_unlock_token ??
      get_unlock_token_for_label(params.label_token) ??
      resolve_items_unlock_token(batch_ids);
    const response = await send_in_chunks<string, MailItemsListResponse>(
      batch_ids,
      BULK_REQUEST_LIMIT,
      (chunk) =>
        with_folder_unlock<MailItemsListResponse>(known_token, (unlock_token) =>
          api_client.post<MailItemsListResponse>(
            "/mail/v1/messages/batch",
            {
              ids: chunk,
              limit: params.limit,
            },
            unlock_token ? { folder_unlock_token: unlock_token } : {},
          ),
        ),
      (total, next) => ({
        ...next,
        items: [...total.items, ...next.items],
        total: total.total + next.total,
        has_more: total.has_more || next.has_more,
      }),
    );

    if (response.data?.items) {
      remember_items_folder_context(response.data.items, params.label_token);
      ingest_unseen_reaction_flags(response.data.items);
      note_moved_from_sent(response.data.items);
    }

    return response;
  }

  const endpoint = build_mail_list_endpoint(params);
  const is_bulk_scan =
    params.limit !== undefined &&
    params.limit > MAX_INBOX_PAGE_SIZE &&
    params.offset === undefined;
  const unlock_token =
    params.folder_unlock_token ??
    get_unlock_token_for_label(params.label_token) ??
    undefined;

  if (unlock_token && params.label_token) {
    set_active_folder_token(params.label_token);
  }

  const prefetched = unlock_token ? null : take_prefetched_mail_list(endpoint);
  const prefetched_response = prefetched ? await prefetched : null;
  const response =
    prefetched_response &&
    !prefetched_response.error &&
    prefetched_response.data
      ? prefetched_response
      : await api_client.get<MailItemsListResponse>(endpoint, {
          retry: 2,
          retry_on_timeout: false,
          ...(is_bulk_scan ? { request_priority: "background" as const } : {}),
          ...(unlock_token ? { folder_unlock_token: unlock_token } : {}),
        });

  if (response.data?.items) {
    remember_items_folder_context(response.data.items, params.label_token);
    ingest_unseen_reaction_flags(response.data.items);
    note_moved_from_sent(response.data.items);
    if (unlock_token && params.label_token) {
      note_locked_folder_listing(params.label_token, response.data.items);
    }
  }

  return response;
}

export const MAIL_LIST_PREFETCH_TTL_MS = 15_000;

interface PrefetchedMailList {
  user_id: string;
  started_at: number;
  response: Promise<ApiResponse<MailItemsListResponse>>;
}

const prefetched_mail_lists = new Map<string, PrefetchedMailList>();

function prefetch_key(user_id: string, endpoint: string): string {
  return `${user_id}|${endpoint}`;
}

function drop_expired_prefetches(now: number): void {
  for (const [key, entry] of prefetched_mail_lists) {
    if (now - entry.started_at > MAIL_LIST_PREFETCH_TTL_MS) {
      prefetched_mail_lists.delete(key);
    }
  }
}

export function prefetch_mail_list(
  user_id: string,
  params: ListMailItemsParams,
): boolean {
  if (!user_id || (params.ids && params.ids.length > 0)) return false;
  if (get_unlock_token_for_label(params.label_token)) return false;

  const now = Date.now();

  drop_expired_prefetches(now);

  const endpoint = build_mail_list_endpoint(params);
  const key = prefetch_key(user_id, endpoint);

  if (prefetched_mail_lists.has(key)) return true;

  const response = api_client
    .get<MailItemsListResponse>(endpoint, {
      retry: 2,
      retry_on_timeout: false,
    })
    .catch((caught: unknown): ApiResponse<MailItemsListResponse> => ({
      error: caught instanceof Error ? caught.message : "prefetch failed",
    }));

  prefetched_mail_lists.set(key, { user_id, started_at: now, response });

  return true;
}

export function take_prefetched_mail_list(
  endpoint: string,
): Promise<ApiResponse<MailItemsListResponse>> | null {
  if (prefetched_mail_lists.size === 0) return null;

  const user_id = api_client.get_expected_user_id();

  if (!user_id) return null;

  const now = Date.now();

  drop_expired_prefetches(now);

  const key = prefetch_key(user_id, endpoint);
  const entry = prefetched_mail_lists.get(key);

  if (!entry || entry.user_id !== user_id) return null;

  prefetched_mail_lists.delete(key);

  return entry.response;
}

export function clear_prefetched_mail_lists(): void {
  prefetched_mail_lists.clear();
}

export function build_mail_list_endpoint(params: ListMailItemsParams): string {
  const query_params = new URLSearchParams();

  if (params.limit) query_params.set("limit", params.limit.toString());
  if (params.offset !== undefined)
    query_params.set("offset", params.offset.toString());
  if (params.cursor) query_params.set("cursor", params.cursor);
  if (params.item_type) query_params.set("item_type", params.item_type);
  if (params.is_snoozed !== undefined)
    query_params.set("is_snoozed", String(params.is_snoozed));
  if (params.is_starred !== undefined)
    query_params.set("is_starred", String(params.is_starred));
  if (params.is_trashed !== undefined)
    query_params.set("is_trashed", String(params.is_trashed));
  if (params.is_archived !== undefined)
    query_params.set("is_archived", String(params.is_archived));
  if (params.is_spam !== undefined)
    query_params.set("is_spam", String(params.is_spam));
  if (params.is_read !== undefined)
    query_params.set("is_read", String(params.is_read));
  if (params.has_attachments !== undefined)
    query_params.set("has_attachments", String(params.has_attachments));
  if (params.include_spam !== undefined)
    query_params.set("include_spam", String(params.include_spam));
  if (params.include_trash !== undefined)
    query_params.set("include_trash", String(params.include_trash));
  if (params.exclude_moved_sent) query_params.set("exclude_moved_sent", "true");
  if (params.label_token) query_params.set("label_token", params.label_token);
  if (params.tag_token) query_params.set("tag_token", params.tag_token);
  if (params.routing_token)
    query_params.set("routing_token", params.routing_token);
  if (params.direction) query_params.set("direction", params.direction);
  if (params.group_by_thread !== undefined)
    query_params.set("group_by_thread", params.group_by_thread.toString());
  if (params.thread_pages) query_params.set("thread_pages", "true");
  if (params.order) query_params.set("order", params.order);
  if (params.skip_total) query_params.set("skip_total", "true");
  if (params.include_envelope === false)
    query_params.set("include_envelope", "false");
  if (params.pinned_first) query_params.set("pinned_first", "true");

  const query_string = query_params.toString();

  return `/mail/v1/messages${query_string ? `?${query_string}` : ""}`;
}

export async function list_locked_folder_page(
  label_token: string,
  offset: number,
  limit: number,
  trashed: boolean,
): Promise<ApiResponse<MailItemsListResponse>> {
  const unlock_token = get_unlock_token_for_label(label_token);

  if (!unlock_token) return { error: "folder locked", status: 403 };

  const query: [string, string][] = [
    ["label_token", label_token],
    ...(trashed ? ([["is_trashed", "true"]] as [string, string][]) : []),
    ["offset", String(offset)],
    ["include_envelope", "true"],
    ["skip_total", "true"],
    ["limit", String(limit)],
    ["group_by_thread", "false"],
    ["order", "asc"],
  ];
  const query_string = query
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
    )
    .join("&");

  return api_client.get<MailItemsListResponse>(
    `/mail/v1/messages?${query_string}`,
    {
      cache_ttl: 0,
      request_priority: "background",
      folder_unlock_token: unlock_token,
    },
  );
}

export async function list_encrypted_mail_items(
  params: ListEncryptedMailItemsParams = {},
): Promise<ApiResponse<MailItemsListResponse>> {
  const query_params = new URLSearchParams();

  if (params.limit) query_params.set("limit", params.limit.toString());
  if (params.cursor) query_params.set("cursor", params.cursor);
  if (params.item_type) query_params.set("item_type", params.item_type);
  if (params.include_envelope === false)
    query_params.set("include_envelope", "false");
  if (params.include_reactions) query_params.set("include_reactions", "true");

  const query_string = query_params.toString();
  const endpoint = `/mail/v1/messages/encrypted${query_string ? `?${query_string}` : ""}`;

  return api_client.get<MailItemsListResponse>(endpoint, {
    cache_ttl: 0,
    request_priority: "background",
  });
}

async function fetch_mail_item(
  item_id: string,
): Promise<ApiResponse<MailItem>> {
  const end_foreground_request = begin_foreground_request();

  try {
    const response = await with_folder_unlock<MailItem>(
      resolve_item_unlock_token(item_id),
      (unlock_token) =>
        api_client.get<MailItem>(`/mail/v1/messages/${item_id}`, {
          retry: MAIL_ITEM_FETCH_RETRIES,
          timeout: MAIL_ITEM_FETCH_TIMEOUT_MS,
          ...(unlock_token ? { folder_unlock_token: unlock_token } : {}),
        }),
    );

    if (response.data) {
      remember_item_folder_context(response.data);
      note_moved_from_sent([response.data]);
    }

    return response;
  } finally {
    end_foreground_request();
  }
}

export function prefetch_mail_item(
  item_id: string,
  on_item?: (item: MailItem) => void,
): void {
  if (is_background_paused()) return;

  fetch_mail_item(item_id)
    .then((response) => {
      if (response.data) on_item?.(response.data);
    })
    .catch((caught) =>
      ignore_error("services/api/mail:prefetch_mail_item", caught),
    );
}

export async function get_mail_item(
  item_id: string,
): Promise<ApiResponse<MailItem>> {
  return fetch_mail_item(item_id);
}

export async function create_mail_item(
  data: CreateMailItemRequest,
): Promise<ApiResponse<CreateMailItemResponse>> {
  return api_client.post<CreateMailItemResponse>("/mail/v1/messages", data);
}

export async function update_mail_item(
  item_id: string,
  data: UpdateMailItemRequest,
): Promise<ApiResponse<{ success: boolean; updated_count: number }>> {
  return api_client.put<{ success: boolean; updated_count: number }>(
    `/mail/v1/messages/${item_id}`,
    data,
  );
}

export async function reencrypt_mail_item_envelope(
  item_id: string,
  data: { encrypted_envelope: string; envelope_nonce: string },
): Promise<ApiResponse<{ success: boolean }>> {
  return api_client.put<{ success: boolean }>(
    `/mail/v1/messages/${item_id}/envelope-migrate`,
    data,
  );
}

export interface RewrapMailItemEnvelopeRequest {
  encrypted_envelope: string;
  envelope_nonce: string;
  expected_envelope_sha256: string;
}

export async function rewrap_mail_item_envelope(
  item_id: string,
  data: RewrapMailItemEnvelopeRequest,
): Promise<ApiResponse<{ success: boolean }>> {
  return api_client.put<{ success: boolean }>(
    `/mail/v1/messages/${item_id}/envelope-rewrap`,
    data,
  );
}

export async function delete_mail_item(
  item_id: string,
): Promise<ApiResponse<{ status: string }>> {
  const own = note_own_mail_mutation([item_id], ["delete"]);
  const result = await api_client.delete<{ status: string }>(
    `/mail/v1/messages/${item_id}`,
  );

  settle_own_mail_mutation(own, !result.error);

  return result;
}

export async function bulk_update_mail_items(
  data: BulkUpdateRequest,
): Promise<ApiResponse<{ status: string; affected: number }>> {
  const { ids, ...fields } = data;

  return send_in_chunks(
    ids,
    BULK_REQUEST_LIMIT,
    (chunk) =>
      api_client.put<{ status: string; affected: number }>(
        "/mail/v1/messages/bulk",
        { ...fields, ids: chunk },
      ),
    merge_affected,
  );
}

export interface FolderScopeOptions {
  include_thread?: boolean;
  moved_from_sent?: boolean;
}

export interface FolderBulkResponse {
  status: string;
  affected: number;
  ids?: string[];
}

export async function add_mail_item_folder(
  item_id: string,
  data: MailItemFolderRequest,
  scope?: FolderScopeOptions,
): Promise<ApiResponse<{ status: string }>> {
  if (scope?.include_thread) {
    return bulk_add_folder([item_id], data.folder_token, scope);
  }

  const response = await api_client.post<{ status: string }>(
    `/mail/v1/messages/${item_id}/labels`,
    scope?.moved_from_sent === undefined
      ? data
      : { ...data, moved_from_sent: scope.moved_from_sent },
  );

  if (!response.error) note_sent_move([item_id], scope?.moved_from_sent);

  return response;
}

export async function remove_mail_item_folder(
  item_id: string,
  folder_token: string,
  scope?: FolderScopeOptions,
): Promise<ApiResponse<{ status: string }>> {
  if (scope?.include_thread) {
    return bulk_remove_folder([item_id], folder_token, scope);
  }

  return api_client.delete<{ status: string }>(
    `/mail/v1/messages/${item_id}/labels/${folder_token}`,
  );
}

export async function get_mail_item_folders(
  item_id: string,
): Promise<ApiResponse<MailItemFoldersResponse>> {
  return api_client.get<MailItemFoldersResponse>(
    `/mail/v1/messages/${item_id}/labels`,
  );
}

export const add_mail_item_label = add_mail_item_folder;
export const remove_mail_item_label = remove_mail_item_folder;
export const get_mail_item_labels = get_mail_item_folders;

export async function move_mail_item(
  item_id: string,
  data: MoveToFolderRequest,
  scope?: FolderScopeOptions,
): Promise<ApiResponse<{ status: string }>> {
  const added = await add_mail_item_folder(
    item_id,
    { folder_token: data.folder_token },
    scope,
  );

  if (added.error) {
    return added;
  }

  if (data.from_folder_token && data.from_folder_token !== data.folder_token) {
    await remove_mail_item_folder(item_id, data.from_folder_token, scope);
  }

  return added;
}

export async function restore_mail_item(
  item_id: string,
  data: RestoreMailItemRequest = {},
): Promise<ApiResponse<RestoreMailItemResponse>> {
  return api_client.put<RestoreMailItemResponse>(
    `/mail/v1/messages/${item_id}/restore`,
    data,
  );
}

export async function permanent_delete_mail_item(
  item_id: string,
): Promise<ApiResponse<{ success: boolean; deleted_count: number }>> {
  const own = note_own_mail_mutation([item_id], ["delete"]);
  const result = await api_client.delete<{
    success: boolean;
    deleted_count: number;
  }>(`/mail/v1/messages/${item_id}/permanent`);

  settle_own_mail_mutation(own, !result.error);
  if (!result.error) {
    note_purged_mail({ ids: [item_id] });
    await forget_deleted_mail([item_id]);
  }

  return result;
}

export async function bulk_permanent_delete(
  ids: string[],
): Promise<ApiResponse<{ success: boolean; deleted_count: number }>> {
  const own = note_own_mail_mutation(ids, ["delete"]);
  const result = await send_in_chunks(
    ids,
    BULK_REQUEST_LIMIT,
    (chunk) =>
      api_client.delete<{
        success: boolean;
        deleted_count: number;
      }>("/mail/v1/messages/trash/bulk", { data: { ids: chunk } }),
    (total, next) => ({
      success: total.success && next.success,
      deleted_count: total.deleted_count + next.deleted_count,
    }),
  );

  settle_own_mail_mutation(own, !result.error);
  if (!result.error) {
    note_purged_mail({ ids });
    if ((result.data?.deleted_count ?? 0) >= new Set(ids).size) {
      await forget_deleted_mail(ids);
    }
  }

  return result;
}

const MAX_DOOMED_PAGES = 50;

async function list_scope_ids(
  filter: Pick<ListMailItemsParams, "is_trashed" | "is_spam">,
): Promise<string[]> {
  const ids: string[] = [];
  let cursor: string | undefined;

  try {
    for (let page = 0; page < MAX_DOOMED_PAGES; page += 1) {
      const response = await list_mail_items({
        ...filter,
        limit: BULK_REQUEST_LIMIT,
        skip_total: true,
        cursor,
      });

      ids.push(...(response.data?.items ?? []).map((item) => item.id));
      cursor = response.data?.next_cursor;

      if (!response.data?.has_more || !cursor) break;
    }
  } catch (caught) {
    ignore_error("services/api/mail:list_scope_ids", caught);
  }

  return ids;
}

async function forget_deleted_mail(ids: readonly string[]): Promise<void> {
  await import("@/services/crypto/ratchet_plaintext_cache")
    .then((cache) => cache.forget_deleted_plaintext(ids))
    .catch((caught) =>
      ignore_error("services/api/mail:forget_deleted_mail", caught),
    );
}

export async function empty_trash(): Promise<
  ApiResponse<{ success: boolean; deleted_count: number }>
> {
  const doomed = await list_scope_ids({ is_trashed: true });
  const result = await api_client.delete<{
    success: boolean;
    deleted_count: number;
  }>("/mail/v1/messages/trash", { timeout: 120000 });

  if (!result.error) {
    note_purged_mail({ scope: "trash" });
    await forget_deleted_mail(doomed);
  }

  return result;
}

export async function empty_spam(): Promise<
  ApiResponse<{ success: boolean; deleted_count: number }>
> {
  const doomed = await list_scope_ids({ is_spam: true });
  const result = await api_client.delete<{
    success: boolean;
    deleted_count: number;
  }>("/mail/v1/messages/spam", { timeout: 120000 });

  if (!result.error) {
    note_purged_mail({ scope: "spam" });
    await forget_deleted_mail(doomed);
  }

  return result;
}

export type BulkScopeAction =
  | "trash"
  | "archive"
  | "unarchive"
  | "mark_read"
  | "mark_unread"
  | "star"
  | "unstar"
  | "mark_spam"
  | "unmark_spam"
  | "restore_trash";

export interface BulkScopeFilter {
  item_type?: string;
  is_archived?: boolean;
  is_trashed?: boolean;
  is_spam?: boolean;
  is_starred?: boolean;
  is_snoozed?: boolean;
  label_token?: string;
  tag_token?: string;
  exclude_moved_sent?: boolean;
}

export interface BulkScopeRequest {
  action: BulkScopeAction;
  scope: BulkScopeFilter;
  ids?: string[];
  exclude_ids?: string[];
}

export interface BulkScopeResponse {
  batch_id: string;
  affected_count: number;
  undoable: boolean;
  completed?: boolean;
}

export async function bulk_action_by_scope(
  data: BulkScopeRequest,
): Promise<ApiResponse<BulkScopeResponse>> {
  return api_client.post<BulkScopeResponse>(
    "/mail/v1/messages/bulk/scope",
    data,
    {
      timeout: 120000,
    },
  );
}

export interface BulkUndoResponse {
  success: boolean;
  restored_count: number;
}

export async function bulk_undo(
  batch_id: string,
): Promise<ApiResponse<BulkUndoResponse>> {
  return api_client.post<BulkUndoResponse>(
    "/mail/v1/messages/bulk/undo",
    { batch_id },
    { timeout: 120000 },
  );
}

export async function bulk_add_folder(
  ids: string[],
  folder_token: string,
  scope?: FolderScopeOptions,
): Promise<ApiResponse<FolderBulkResponse>> {
  const response = await send_in_chunks(
    ids,
    BULK_REQUEST_LIMIT,
    (chunk) =>
      api_client.post<FolderBulkResponse>(
        "/mail/v1/messages/bulk/labels",
        folder_bulk_body(chunk, folder_token, scope),
      ),
    merge_folder_bulk,
  );

  if (!response.error) note_sent_move(ids, scope?.moved_from_sent);

  return response;
}

export async function bulk_remove_folder(
  ids: string[],
  folder_token: string,
  scope?: FolderScopeOptions,
): Promise<ApiResponse<FolderBulkResponse>> {
  return send_in_chunks(
    ids,
    BULK_REQUEST_LIMIT,
    (chunk) =>
      api_client.post<FolderBulkResponse>(
        "/mail/v1/messages/bulk/labels/remove",
        folder_bulk_body(chunk, folder_token, scope),
      ),
    merge_folder_bulk,
  );
}

export function folder_bulk_body(
  ids: string[],
  folder_token: string,
  scope?: FolderScopeOptions,
): {
  ids: string[];
  label_token: string;
  include_thread?: boolean;
  moved_from_sent?: boolean;
} {
  return {
    ids,
    label_token: folder_token,
    ...(scope?.include_thread ? { include_thread: true } : {}),
    ...(scope?.moved_from_sent === undefined
      ? {}
      : { moved_from_sent: scope.moved_from_sent }),
  };
}

export function merge_folder_bulk(
  total: FolderBulkResponse,
  next: FolderBulkResponse,
): FolderBulkResponse {
  const merged = merge_affected(total, next);

  if (!total.ids && !next.ids) return merged;

  return {
    ...merged,
    ids: Array.from(new Set([...(total.ids ?? []), ...(next.ids ?? [])])),
  };
}

export const bulk_add_label = bulk_add_folder;
export const bulk_remove_label = bulk_remove_folder;

export interface SyncMailItemsParams {
  since?: string;
  limit?: number;
  cursor?: string;
  include_envelope?: boolean;
}

export interface SyncMailItemsResponse {
  items: MailItem[];
  next_cursor?: string;
  has_more: boolean;
  sync_token: string;
  deleted_ids?: string[];
}

export interface MigrationStatusResponse {
  is_migrated: boolean;
  migration_version: number;
}

export interface PatchMetadataRequest {
  encrypted_metadata?: string;
  metadata_nonce?: string;
  is_read?: boolean;
  is_starred?: boolean;
  is_pinned?: boolean;
  is_trashed?: boolean;
  is_archived?: boolean;
  is_spam?: boolean;
}

export interface BulkPatchMetadataItem {
  id: string;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  is_read?: boolean;
  is_starred?: boolean;
  is_pinned?: boolean;
  is_trashed?: boolean;
  is_archived?: boolean;
  is_spam?: boolean;
}

export interface BulkPatchMetadataRequest {
  items: BulkPatchMetadataItem[];
}

export async function sync_mail_items(
  params: SyncMailItemsParams = {},
): Promise<ApiResponse<SyncMailItemsResponse>> {
  const query_params = new URLSearchParams();

  if (params.since) query_params.set("since", params.since);
  if (params.limit) query_params.set("limit", params.limit.toString());
  if (params.cursor) query_params.set("cursor", params.cursor);
  if (params.include_envelope === false) {
    query_params.set("include_envelope", "false");
  }

  const query_string = query_params.toString();
  const endpoint = `/mail/v1/messages/sync${query_string ? `?${query_string}` : ""}`;

  return api_client.get<SyncMailItemsResponse>(endpoint, {
    skip_cache: true,
  });
}

export async function get_migration_status(): Promise<
  ApiResponse<MigrationStatusResponse>
> {
  return api_client.get<MigrationStatusResponse>(
    "/mail/v1/messages/migration/status",
  );
}

export async function start_migration(): Promise<
  ApiResponse<MigrationStatusResponse>
> {
  return api_client.post<MigrationStatusResponse>(
    "/mail/v1/messages/migration/start",
    {},
  );
}

export async function complete_migration(): Promise<
  ApiResponse<MigrationStatusResponse>
> {
  return api_client.post<MigrationStatusResponse>(
    "/mail/v1/messages/migration/complete",
    {},
  );
}

export async function patch_mail_item_metadata(
  item_id: string,
  data: PatchMetadataRequest,
): Promise<ApiResponse<{ success: boolean; updated_count: number }>> {
  const intent = pick_flag_intents(data);

  note_flag_intents([item_id], intent);

  const own = note_own_mail_mutation(
    [item_id],
    metadata_echo_actions([intent]),
  );
  const result = await api_client.put<{
    success: boolean;
    updated_count: number;
  }>(`/mail/v1/messages/${item_id}/metadata`, data);

  settle_own_mail_mutation(own, !result.error);
  if (result.error) clear_flag_intents([item_id], intent);
  else ack_flag_intents([item_id], intent);

  return result;
}

const METADATA_ECHO_ALIASES: ReadonlyArray<
  [keyof FlagIntents, boolean, readonly string[]]
> = [
  ["is_archived", true, ["archive"]],
  ["is_archived", false, ["unarchive"]],
  ["is_trashed", true, ["trash"]],
  ["is_trashed", false, ["restore_trash"]],
  ["is_spam", true, ["mark_spam", "spam"]],
  ["is_spam", false, ["unmark_spam"]],
  ["is_read", true, ["mark_read"]],
  ["is_read", false, ["mark_unread"]],
  ["is_starred", true, ["star"]],
  ["is_starred", false, ["unstar"]],
];

function metadata_echo_actions(intents: FlagIntents[]): string[] {
  const actions = ["update_metadata"];

  for (const [flag, value, names] of METADATA_ECHO_ALIASES) {
    if (intents.every((intent) => intent[flag] === value)) {
      actions.push(...names);
    }
  }

  return actions;
}

function note_bulk_read_intents(items: BulkPatchMetadataItem[]): void {
  for (const item of items) {
    note_flag_intents([item.id], pick_flag_intents(item));
  }
}

function settle_bulk_read_intents(
  items: BulkPatchMetadataItem[],
  failed_ids: Iterable<string>,
): void {
  const failed = new Set(failed_ids);

  for (const item of items) {
    const settle = failed.has(item.id) ? clear_flag_intents : ack_flag_intents;

    settle([item.id], pick_flag_intents(item));
  }
}

export async function bulk_patch_metadata(
  data: BulkPatchMetadataRequest,
): Promise<ApiResponse<{ success: boolean; updated_count: number }>> {
  note_bulk_read_intents(data.items);

  const own = note_own_mail_mutation(
    data.items.map((item) => item.id),
    metadata_echo_actions(data.items.map((item) => pick_flag_intents(item))),
  );
  const { items, ...rest } = data;
  const result = await send_in_chunks(
    items,
    BULK_REQUEST_LIMIT,
    (chunk) =>
      api_client.put<{
        success: boolean;
        updated_count: number;
      }>("/mail/v1/messages/bulk/metadata", { ...rest, items: chunk }),
    (total, next) => ({
      success: total.success && next.success,
      updated_count: total.updated_count + next.updated_count,
    }),
  );

  settle_own_mail_mutation(own, !result.error);

  settle_bulk_read_intents(
    data.items,
    result.error ? data.items.map((item) => item.id) : [],
  );

  return result;
}

export interface BatchedMetadataResult {
  succeeded_ids: string[];
  failed_ids: string[];
  was_cancelled: boolean;
}

export async function batched_bulk_patch_metadata(
  items: BulkPatchMetadataItem[],
  options?: BatchedBulkOptions,
): Promise<BatchedMetadataResult> {
  const { BATCH_LIMITS } = await import("@/constants/batch_config");
  const { process_batches, batch_retry_after_ms } =
    await import("@/services/batch_processor");
  const items_by_id = new Map(items.map((item) => [item.id, item]));

  note_bulk_read_intents(items);

  const result = await process_batches({
    ids: [...items_by_id.keys()],
    batch_size: BATCH_LIMITS.MAIL_BULK,
    signal: options?.signal,
    on_progress: options?.on_progress,
    process_batch: async (batch_ids) => {
      const batch = batch_ids
        .map((id) => items_by_id.get(id))
        .filter((item): item is BulkPatchMetadataItem => item !== undefined);
      const response = await bulk_patch_metadata({ items: batch }).catch(
        () => null,
      );

      if (!response) return { ok: false };

      return {
        ok: !response.error,
        retry_after_ms: batch_retry_after_ms(response),
      };
    },
  });

  const failed = new Set(result.failed_ids);

  settle_bulk_read_intents(items, failed);

  return {
    succeeded_ids: [...items_by_id.keys()].filter((id) => !failed.has(id)),
    failed_ids: result.failed_ids,
    was_cancelled: result.was_cancelled,
  };
}

export interface BatchedBulkResult {
  success: boolean;
  affected_total: number;
  failed_ids: string[];
  was_cancelled: boolean;
}

export interface BatchedBulkOptions {
  signal?: AbortSignal;
  on_progress?: (completed: number, total: number) => void;
  hold_remote_refresh?: boolean;
}

async function run_batched_operation(
  ids: string[],
  batch_size: number,
  api_call: (batch: string[]) => Promise<ApiResponse<unknown>>,
  options?: BatchedBulkOptions,
): Promise<BatchedBulkResult> {
  const { process_batches, batch_retry_after_ms } =
    await import("@/services/batch_processor");
  const release_hold = options?.hold_remote_refresh
    ? begin_bulk_mutation_hold()
    : null;

  let result: Awaited<ReturnType<typeof process_batches>>;

  try {
    result = await process_batches({
      ids,
      batch_size,
      signal: options?.signal,
      on_progress: options?.on_progress,
      process_batch: async (batch) => {
        const response = await api_call(batch);

        return {
          ok: !response.error,
          retry_after_ms: batch_retry_after_ms(response),
        };
      },
    });
  } finally {
    if (release_hold?.()) {
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
    }
  }

  return {
    success: result.failed === 0 && !result.was_cancelled,
    affected_total: result.succeeded,
    failed_ids: result.failed_ids,
    was_cancelled: result.was_cancelled,
  };
}

export async function batched_bulk_update(
  request: BulkUpdateRequest,
  options?: BatchedBulkOptions,
): Promise<BatchedBulkResult> {
  const { BATCH_LIMITS } = await import("@/constants/batch_config");
  const { ids, ...fields } = request;

  return run_batched_operation(
    ids,
    BATCH_LIMITS.MAIL_BULK,
    (batch) => bulk_update_mail_items({ ids: batch, ...fields }),
    options,
  );
}

export async function batched_bulk_add_folder(
  ids: string[],
  folder_token: string,
  options?: BatchedBulkOptions & FolderScopeOptions,
): Promise<BatchedBulkResult> {
  const { BATCH_LIMITS } = await import("@/constants/batch_config");
  const { include_thread, moved_from_sent, ...batch_options } = options ?? {};

  return run_batched_operation(
    ids,
    BATCH_LIMITS.LABELS,
    (batch) =>
      bulk_add_folder(batch, folder_token, {
        include_thread,
        moved_from_sent,
      }),
    { ...batch_options, hold_remote_refresh: true },
  );
}

export async function batched_bulk_remove_folder(
  ids: string[],
  folder_token: string,
  options?: BatchedBulkOptions & FolderScopeOptions,
): Promise<BatchedBulkResult> {
  const { BATCH_LIMITS } = await import("@/constants/batch_config");
  const { include_thread, ...batch_options } = options ?? {};

  return run_batched_operation(
    ids,
    BATCH_LIMITS.LABELS,
    (batch) => bulk_remove_folder(batch, folder_token, { include_thread }),
    { ...batch_options, hold_remote_refresh: true },
  );
}

export async function batched_bulk_permanent_delete(
  ids: string[],
  options?: BatchedBulkOptions,
): Promise<BatchedBulkResult> {
  const { BATCH_LIMITS } = await import("@/constants/batch_config");

  return run_batched_operation(
    ids,
    BATCH_LIMITS.MAIL_BULK,
    (batch) => bulk_permanent_delete(batch),
    options,
  );
}

export type {
  MailThread,
  ThreadMessageItem,
  SpamSignal,
  ThreadWithMessages,
  ThreadsListResponse,
  ListThreadsParams,
  CreateThreadRequest,
  RethreadItem,
  RethreadResponse,
  TrashThreadResponse,
  SpamThreadResponse,
} from "./mail_threads";
export {
  list_threads,
  get_thread,
  get_thread_messages,
  mark_thread_read,
  trash_thread,
  spam_thread,
  create_thread,
  link_mail_to_thread,
  rethread_items,
  report_spam_sender,
  remove_spam_sender,
  retract_spam_report,
} from "./mail_threads";
