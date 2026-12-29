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
import { is_moved_out_of_sent } from "@/services/sent_moves";
import type { MailItem } from "@/services/api/mail";
import type { MailListGroupBy } from "@/lib/mail_date_groups";

import { is_snoozed_in_future } from "@/hooks/email_list_helpers/display";
import { is_folder_token_locked } from "@/services/locked_folders";

const SYSTEM_VIEWS = new Set([
  "inbox",
  "sent",
  "starred",
  "archive",
  "trash",
  "spam",
  "all",
]);

const FOLDER_PREFIX = "folder-";

function folder_token_of(view: string): string | null {
  if (!view.startsWith(FOLDER_PREFIX)) return null;

  const token = view.slice(FOLDER_PREFIX.length);

  return token || null;
}

export function is_index_sortable_view(
  view: string,
  options: { categories_enabled: boolean },
): boolean {
  if (view === "inbox") return !options.categories_enabled;
  if (SYSTEM_VIEWS.has(view)) return true;

  const token = folder_token_of(view);

  return token !== null && !is_folder_token_locked(token);
}

export function sorts_by_date_in_view(
  field: string | undefined,
  view: string,
  options: { categories_enabled: boolean },
): boolean {
  return !field || field === "date" || !is_index_sortable_view(view, options);
}

export function list_group_by_in_view(
  field: string | undefined,
  view: string,
  options: { categories_enabled: boolean },
): MailListGroupBy | null {
  if (sorts_by_date_in_view(field, view, options)) return "date";
  if (field === "sender" && view !== "sent") return "sender";

  return null;
}

function in_folder(item: MailItem, token: string): boolean {
  const folders = [...(item.folders ?? []), ...(item.labels ?? [])];

  return folders.some((folder) => folder.token === token);
}

export function item_in_sortable_view(item: MailItem, view: string): boolean {
  if (item.is_reaction === true) return false;

  const trashed = item.is_trashed === true;
  const spam = item.is_spam === true;
  const archived = item.is_archived === true;

  switch (view) {
    case "inbox":
      return (
        item.item_type === "received" &&
        !trashed &&
        !spam &&
        !archived &&
        !is_snoozed_in_future(item.snoozed_until)
      );
    case "sent":
      return (
        item.item_type === "sent" &&
        !trashed &&
        !spam &&
        !is_moved_out_of_sent(item)
      );
    case "starred":
      return item.is_starred === true && !trashed && !spam;
    case "archive":
      return archived && !trashed && !spam;
    case "trash":
      return trashed;
    case "spam":
      return spam;
    case "all":
      return !trashed && !spam;
  }

  const token = folder_token_of(view);

  return token !== null && !trashed && !spam && in_folder(item, token);
}
