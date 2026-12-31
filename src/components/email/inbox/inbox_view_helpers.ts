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
import type { InboxEmail, InboxFilterType } from "@/types/email";
import type { DecryptedFolder } from "@/hooks/use_folders";
import type { TranslationKey } from "@/lib/i18n/types";

import {
  alias_address_of,
  parse_alias_view,
} from "@/hooks/email_list_helpers/alias_view";

export const MAX_EMPTY_VIEW_RECOVERIES = 3;

export interface EmptyViewRecoveryState {
  categories_enabled: boolean;
  is_client_filtered: boolean;
  is_alias_view: boolean;
  current_page: number;
  has_initial_load: boolean;
  is_loading: boolean;
  skeleton_visible: boolean;
  email_count: number;
  effective_total: number;
  attempts: number;
}

export function should_recover_empty_view(
  state: EmptyViewRecoveryState,
): boolean {
  if (state.categories_enabled) return false;
  if (state.is_client_filtered) return false;
  if (state.is_alias_view) return false;
  if (state.current_page !== 0) return false;
  if (!state.has_initial_load) return false;
  if (state.is_loading || state.skeleton_visible) return false;
  if (state.email_count > 0) return false;
  if (state.effective_total <= 0) return false;
  if (state.attempts >= MAX_EMPTY_VIEW_RECOVERIES) return false;

  return true;
}

export function slice_client_page<T>(
  items: T[],
  current_page: number,
  page_size: number,
): T[] {
  if (page_size <= 0) return items;
  const start = Math.max(0, current_page) * page_size;

  return items.slice(start, start + page_size);
}

export function local_filtered_page(
  items: InboxEmail[],
  filter: InboxFilterType,
  current_page: number,
  page_size: number,
  open_email_id?: string | null,
): { emails: InboxEmail[]; matching_total: number } {
  const matching = apply_active_filter(
    items,
    filter,
    kept_open_email_id(items, filter, open_email_id),
  );

  return {
    emails: slice_client_page(matching, current_page, page_size),
    matching_total: matching.length,
  };
}

export function compute_total_pages(params: {
  effective_total: number;
  page_size: number;
  current_page: number;
  has_more: boolean;
  server_paged: boolean;
  page_has_rows?: boolean;
  page_loaded?: boolean;
}): number {
  const total_covers_unloaded_page =
    params.page_loaded === false &&
    params.effective_total > params.current_page * params.page_size;
  const reached_pages =
    !params.server_paged || total_covers_unloaded_page
      ? 0
      : params.has_more
        ? params.current_page + 2
        : params.page_has_rows
          ? params.current_page + 1
          : 0;
  const floor = reached_pages * params.page_size;
  const total = Math.max(params.effective_total, floor);

  return Math.max(1, Math.ceil(total / params.page_size));
}

export function resolve_filtered_pager_total(
  matching_total: number,
  total_pages: number,
  page_size: number,
): number {
  if (page_size <= 0) return matching_total;
  if (Math.max(1, Math.ceil(matching_total / page_size)) >= total_pages) {
    return matching_total;
  }

  return (total_pages - 1) * page_size + 1;
}

export function get_view_title(
  current_view: string,
  folders: DecryptedFolder[],
  tags?: { tag_token: string; name: string }[],
  t?: (key: TranslationKey) => string,
): string {
  const static_titles: Record<string, string> = {
    all: t ? t("mail.all_mail") : "All mail",
    starred: t ? t("mail.starred") : "Starred",
    sent: t ? t("mail.sent") : "Sent",
    drafts: t ? t("mail.drafts") : "Drafts",
    scheduled: t ? t("mail.scheduled") : "Scheduled",
    snoozed: t ? t("mail.snoozed") : "Snoozed",
    archive: t ? t("mail.archive") : "Archive",
    spam: t ? t("mail.spam") : "Spam",
    trash: t ? t("mail.trash") : "Trash",
  };

  if (current_view.startsWith("folder-")) {
    const folder_token = current_view.replace("folder-", "");
    const folder = folders.find((f) => f.folder_token === folder_token);

    return folder?.name || (t ? t("mail.folder") : "Folder");
  }

  if (current_view.startsWith("tag-")) {
    const tag_token = current_view.replace("tag-", "");
    const tag = tags?.find((t) => t.tag_token === tag_token);

    return tag?.name || (t ? t("mail.label") : "Label");
  }

  if (current_view.startsWith("alias-")) {
    return alias_address_of(current_view) ?? current_view;
  }

  return static_titles[current_view] || (t ? t("mail.inbox") : "Inbox");
}

export function get_search_context(
  current_view: string,
  folders: DecryptedFolder[],
  tags?: { tag_token: string; name: string }[],
): string | undefined {
  if (current_view.startsWith("folder-")) {
    const folder_token = current_view.replace("folder-", "");
    const folder = folders.find((f) => f.folder_token === folder_token);

    return folder ? `folder:${folder.name}` : undefined;
  }

  if (current_view.startsWith("tag-")) {
    const tag_token = current_view.replace("tag-", "");
    const tag = tags?.find((t) => t.tag_token === tag_token);

    return tag ? `label:${tag.name}` : undefined;
  }

  return undefined;
}

export function canonical_alias_address(address: string): string {
  const trimmed = (address ?? "").trim().toLowerCase();
  const at = trimmed.lastIndexOf("@");

  if (at <= 0) return trimmed;

  const local = trimmed.slice(0, at).split("+")[0].replace(/\./g, "");
  const domain = trimmed.slice(at + 1);

  return `${local}@${domain}`;
}

export function filter_emails_by_view(
  emails: InboxEmail[],
  _current_view: string,
  alias_hash: string | null = null,
): InboxEmail[] {
  const alias_view = parse_alias_view(_current_view);

  if (alias_view) {
    const alias_address = canonical_alias_address(alias_view.address);
    const matches_sender = (e: InboxEmail) =>
      canonical_alias_address(e.sender_email) === alias_address;
    const matches_recipient = (e: InboxEmail) =>
      (!!alias_hash && e.routing_token === alias_hash) ||
      !!e.recipient_addresses?.some(
        (addr) => canonical_alias_address(addr) === alias_address,
      );

    if (alias_view.direction === "sent") {
      return emails.filter(matches_sender);
    }
    if (alias_view.direction === "received") {
      return emails.filter(matches_recipient);
    }

    return emails.filter((e) => matches_sender(e) || matches_recipient(e));
  }

  return emails;
}

function matches_active_filter(
  email: InboxEmail,
  filter: InboxFilterType,
): boolean {
  switch (filter) {
    case "read":
      return email.is_read;
    case "unread":
      return !email.is_read;
    case "attachments":
      return email.has_attachment;
    default:
      return true;
  }
}

let remembered_filter: { key: string; filter: InboxFilterType } | null = null;

export function remembered_inbox_filter(key: string): InboxFilterType {
  return remembered_filter?.key === key ? remembered_filter.filter : "all";
}

export function remember_inbox_filter(
  key: string,
  filter: InboxFilterType,
): void {
  remembered_filter = { key, filter };
}

export const INBOX_FILTER_REQUEST_EVENT = "astermail:inbox-filter-request";

let requested_filter: { view: string; filter: InboxFilterType } | null = null;

export function request_inbox_filter(
  view: string,
  filter: InboxFilterType,
): void {
  requested_filter = { view, filter };
  window.dispatchEvent(new CustomEvent(INBOX_FILTER_REQUEST_EVENT));
}

export function take_requested_inbox_filter(
  view: string,
): InboxFilterType | null {
  if (requested_filter?.view !== view) return null;

  const { filter } = requested_filter;

  requested_filter = null;

  return filter;
}

export function kept_open_email_id(
  emails: InboxEmail[],
  filter: InboxFilterType,
  open_email_id: string | null | undefined,
): string | null {
  if (!open_email_id || filter === "attachments") return null;

  const open_email = emails.find((e) => e.id === open_email_id);

  return open_email && !matches_active_filter(open_email, filter)
    ? open_email_id
    : null;
}

export function apply_active_filter(
  emails: InboxEmail[],
  filter: InboxFilterType,
  kept_id: string | null = null,
): InboxEmail[] {
  if (filter === "all") return emails;

  return emails.filter(
    (e) => e.id === kept_id || matches_active_filter(e, filter),
  );
}
