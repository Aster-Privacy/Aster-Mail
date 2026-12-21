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
import type { InboxSortField } from "@/services/api/preferences";
import type { TranslationKey } from "@/lib/i18n";

import { BarsArrowDownIcon, BarsArrowUpIcon } from "@heroicons/react/20/solid";
import { CheckIcon } from "@heroicons/react/16/solid";
import { Button, Tooltip } from "@aster/ui";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_sort_index_ready } from "@/hooks/use_sort_index_ready";
import { is_index_sortable_view } from "@/services/mail_sort/view_membership";

type SortOrder = "newest_first" | "oldest_first";

const FIELD_LABELS: Record<InboxSortField, TranslationKey> = {
  date: "mail.sort_date",
  sender: "mail.sort_field_sender",
  subject: "mail.sort_field_subject",
  size: "mail.sort_field_size",
};

const DIRECTION_LABELS: Record<
  InboxSortField,
  Record<SortOrder, TranslationKey>
> = {
  date: {
    newest_first: "mail.newest_first",
    oldest_first: "mail.oldest_first",
  },
  sender: {
    newest_first: "mail.sort_a_to_z",
    oldest_first: "mail.sort_z_to_a",
  },
  subject: {
    newest_first: "mail.sort_a_to_z",
    oldest_first: "mail.sort_z_to_a",
  },
  size: {
    newest_first: "mail.sort_largest_first",
    oldest_first: "mail.sort_smallest_first",
  },
};

const FIELDS: InboxSortField[] = ["date", "sender", "subject", "size"];
const ORDERS: SortOrder[] = ["newest_first", "oldest_first"];

export interface SortMenuItemsProps {
  current_view?: string;
  active_filter?: string;
}

export function SortMenuItems({
  current_view = "",
  active_filter = "all",
}: SortMenuItemsProps) {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const { ready, progress } = use_sort_index_ready();
  const sort_order: SortOrder = preferences.inbox_sort_order ?? "newest_first";
  const saved_field: InboxSortField = preferences.inbox_sort_field ?? "date";
  const categories_enabled = preferences.inbox_categories_enabled !== false;
  const view_sortable = is_index_sortable_view(current_view, {
    categories_enabled,
  });
  const percent =
    progress.total > 0
      ? Math.min(99, Math.floor((progress.current / progress.total) * 100))
      : 0;
  const read_filtered = active_filter === "unread" || active_filter === "read";
  const reason = view_sortable
    ? read_filtered
      ? t("mail.sort_only_by_date_here")
      : ready
        ? null
        : t("mail.sort_waiting_for_index", { percent })
    : current_view === "inbox" && categories_enabled
      ? t("mail.sort_not_with_categories")
      : t("mail.sort_only_by_date_here");
  const applied_field: InboxSortField = reason ? "date" : saved_field;

  return (
    <>
      <DropdownMenuLabel>{t("mail.sort_by")}</DropdownMenuLabel>
      {FIELDS.map((field) => (
        <DropdownMenuItem
          key={field}
          data-testid={`sort-field-${field}`}
          disabled={field !== "date" && reason !== null}
          onClick={() => update_preference("inbox_sort_field", field, true)}
        >
          <span className="w-4 me-2">
            {saved_field === field && <CheckIcon className="w-4 h-4" />}
          </span>
          {t(FIELD_LABELS[field])}
        </DropdownMenuItem>
      ))}
      {reason && (
        <p
          className="max-w-64 pb-1.5 pe-2.5 ps-11 text-xs text-txt-muted"
          data-testid="sort-field-reason"
        >
          {reason}
        </p>
      )}
      <DropdownMenuSeparator />
      {ORDERS.map((order) => (
        <DropdownMenuItem
          key={order}
          data-testid={`sort-direction-${order}`}
          onClick={() => update_preference("inbox_sort_order", order, true)}
        >
          <span className="w-4 me-2">
            {sort_order === order && <CheckIcon className="w-4 h-4" />}
          </span>
          {t(DIRECTION_LABELS[applied_field][order])}
        </DropdownMenuItem>
      ))}
    </>
  );
}

export function SortDropdown({
  current_view,
  active_filter,
}: SortMenuItemsProps) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const field: InboxSortField = preferences.inbox_sort_field ?? "date";
  const order: SortOrder = preferences.inbox_sort_order ?? "newest_first";
  const is_custom = field !== "date" || order !== "newest_first";
  const label = `${t("common.sort")}: ${t(FIELD_LABELS[field])}, ${t(
    DIRECTION_LABELS[field][order],
  )}`;
  const reversed = order === "oldest_first";

  return (
    <DropdownMenu>
      <Tooltip tip={label}>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label={label}
            className="hidden md:flex h-9 w-9 rounded-xl"
            data-active={is_custom}
            data-sort-icon={reversed ? "bars-arrow-up" : "bars-arrow-down"}
            data-testid="sort-dropdown-trigger"
            size="icon"
            variant="ghost"
          >
            {reversed ? (
              <BarsArrowUpIcon className="w-5 h-5" />
            ) : (
              <BarsArrowDownIcon className="w-5 h-5" />
            )}
          </Button>
        </DropdownMenuTrigger>
      </Tooltip>
      <DropdownMenuContent align="end" className="min-w-56">
        <SortMenuItems
          active_filter={active_filter}
          current_view={current_view}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
