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

import { type ListMailItemsParams } from "@/services/api/mail";
import {
  get_alias_hash_by_address,
  subscribe_aliases,
} from "@/hooks/use_sidebar_aliases";
import { parse_alias_view } from "@/hooks/email_list_helpers/alias_view";
import { moves_out_of_sent } from "@/services/sent_moves";

export const DEFAULT_PAGE_SIZE = 50;

export const UNKNOWN_TOTAL = -1;

export const MAX_PAGE_TOP_UP_ROUNDS = 3;

export function resolve_list_total(
  server_total: number | undefined,
  retained: number,
  offset: number,
  carried_total: number,
): number {
  if (typeof server_total === "number" && server_total >= 0) {
    return server_total + retained;
  }

  return offset > 0 ? Math.max(0, carried_total) : 0;
}

export function grow_list_total(total: number, added: number): number {
  return total > 0 ? total + added : total;
}

export type MailView =
  | "inbox"
  | "sent"
  | "scheduled"
  | "starred"
  | "trash"
  | "archive"
  | "spam"
  | "snoozed"
  | "all";

export const VIEW_PARAMS: Record<MailView, Partial<ListMailItemsParams>> = {
  inbox: {
    item_type: "received",
    is_trashed: false,
    is_spam: false,
    is_archived: false,
  },
  sent: { item_type: "sent", is_trashed: false, is_spam: false },
  scheduled: { item_type: "scheduled", is_trashed: false, is_spam: false },
  starred: { is_starred: true, is_trashed: false, is_spam: false },
  trash: { is_trashed: true },
  archive: { is_archived: true, is_trashed: false, is_spam: false },
  spam: { is_spam: true },
  snoozed: { is_snoozed: true, is_trashed: false, is_spam: false },
  all: { item_type: "all", include_spam: false, include_trash: false },
};

export function build_view_list_params(view: string): ListMailItemsParams {
  const params: ListMailItemsParams = { ...VIEW_PARAMS[view as MailView] };

  if (moves_out_of_sent(view)) params.exclude_moved_sent = true;

  if (view.startsWith("folder-")) {
    params.label_token = view.replace("folder-", "");
    delete params.item_type;
  } else if (view.startsWith("tag-")) {
    params.tag_token = view.replace("tag-", "");
    delete params.item_type;
  } else if (view.startsWith("alias-")) {
    const alias_view = parse_alias_view(view);
    const alias_hash = alias_view
      ? get_alias_hash_by_address(alias_view.address)
      : null;

    if (alias_hash) {
      params.routing_token = alias_hash;
      params.direction =
        alias_view?.direction === "sent"
          ? "sent"
          : alias_view?.direction === "received"
            ? "received"
            : "either";
    }
    delete params.item_type;
  } else if (!VIEW_PARAMS[view as MailView]) {
    params.item_type = "received";
  }

  return params;
}

export function build_list_page_params(
  view: string,
  view_params: ListMailItemsParams,
  page: ListPageShape,
): ListMailItemsParams {
  const { limit, cursor, offset, is_read, has_attachments } = page;
  const should_group =
    page.conversation_grouping && view !== "scheduled" && view !== "snoozed";
  const order = page.sort_order === "oldest_first" ? "asc" : "desc";

  return {
    ...view_params,
    limit,
    order,
    pinned_first: true,
    ...(offset !== undefined ? { offset } : cursor ? { cursor } : {}),
    ...(offset !== undefined ? { group_by_thread: should_group } : {}),
    ...(should_group ? { thread_pages: true } : {}),
    ...((offset !== undefined && offset > 0) || cursor
      ? { skip_total: true }
      : {}),
    ...(is_read !== undefined ? { is_read } : {}),
    ...(has_attachments ? { has_attachments: true } : {}),
  };
}

export interface ListPageShape {
  limit: number;
  cursor?: string;
  offset?: number;
  conversation_grouping: boolean;
  sort_order: "newest_first" | "oldest_first";
  is_read?: boolean;
  has_attachments?: boolean;
}

export const ALIAS_RESOLVE_TIMEOUT_MS = 10_000;

export function is_unresolved_alias_view(
  view: string,
  params: ListMailItemsParams,
): boolean {
  return view.startsWith("alias-") && !params.routing_token;
}

export async function resolve_view_list_params(
  view: string,
  signal?: AbortSignal,
  timeout_ms = ALIAS_RESOLVE_TIMEOUT_MS,
): Promise<ListMailItemsParams | null> {
  const params = build_view_list_params(view);

  if (!is_unresolved_alias_view(view, params)) return params;
  if (signal?.aborted) return null;

  await new Promise<void>((resolve) => {
    let unsubscribe: () => void = () => {};
    const finish = () => {
      clearTimeout(timer);
      unsubscribe();
      signal?.removeEventListener("abort", finish);
      resolve();
    };
    const timer = setTimeout(finish, timeout_ms);

    unsubscribe = subscribe_aliases(() => {
      if (!is_unresolved_alias_view(view, build_view_list_params(view))) {
        finish();
      }
    });
    signal?.addEventListener("abort", finish);
  });

  const resolved = build_view_list_params(view);

  return is_unresolved_alias_view(view, resolved) ? null : resolved;
}

export const VIEWS_EXCLUDING_TRASHED_SPAM = new Set<string>([
  "inbox",
  "sent",
  "scheduled",
  "starred",
  "archive",
  "snoozed",
  "all",
]);

export function should_exclude_trashed_spam(view: string): boolean {
  return (
    VIEWS_EXCLUDING_TRASHED_SPAM.has(view) ||
    view.startsWith("folder-") ||
    view.startsWith("tag-") ||
    view.startsWith("alias-")
  );
}

export const OUTGOING_VIEWS = new Set<string>(["sent", "drafts", "scheduled"]);

export function is_outgoing_view(current_view: string | undefined): boolean {
  return current_view != null && OUTGOING_VIEWS.has(current_view);
}

const OUTGOING_ITEM_TYPES = new Set<string>([
  "sent",
  "draft",
  "scheduled",
  "outbox",
]);

export function is_outgoing_row(
  current_view: string | undefined,
  item_type?: string,
): boolean {
  return (
    is_outgoing_view(current_view) ||
    (item_type != null && OUTGOING_ITEM_TYPES.has(item_type))
  );
}
