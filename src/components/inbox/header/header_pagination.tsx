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
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import { PageJumpMenu } from "@/components/inbox/header/page_jump_menu";
import { resolve_page_range } from "@/components/inbox/header/page_range";
import { use_i18n } from "@/lib/i18n/context";
import { app_locale } from "@/utils/date_format";

interface HeaderPaginationProps {
  on_navigate_prev?: () => void;
  on_navigate_next?: () => void;
  can_go_prev: boolean;
  can_go_next: boolean;
  current_email_index?: number;
  total_email_count: number;
  filtered_count: number;
  current_page: number;
  page_size: number;
  total_pages?: number;
  page_row_count?: number;
  on_page_change?: (page: number) => void;
  on_jump_to_page?: (page: number) => void;
  list_empty?: boolean;
  continuous?: boolean;
}

export function HeaderPagination({
  on_navigate_prev,
  on_navigate_next,
  can_go_prev,
  can_go_next,
  current_email_index,
  total_email_count,
  filtered_count,
  current_page,
  page_size,
  total_pages: known_total_pages,
  page_row_count = 0,
  on_page_change,
  on_jump_to_page,
  list_empty = false,
  continuous = false,
}: HeaderPaginationProps) {
  const { t } = use_i18n();

  if (!on_navigate_prev && !on_navigate_next && !on_page_change) {
    return null;
  }

  const is_message_mode = Boolean(on_navigate_prev || on_navigate_next);

  if (continuous && !is_message_mode) return null;
  const total_pages =
    known_total_pages ??
    (page_size > 0 ? Math.ceil(filtered_count / page_size) : 0);
  const message_index_known =
    current_email_index !== undefined && current_email_index >= 0;

  if (!is_message_mode && filtered_count <= 0 && page_row_count <= 0) {
    return list_empty ? <EmptyPagination /> : null;
  }

  if (is_message_mode && !message_index_known && !can_go_prev && !can_go_next) {
    return null;
  }

  const range = resolve_page_range({
    current_page,
    page_size,
    page_row_count,
    total: filtered_count,
    total_pages,
  });
  const range_label =
    range.total === null
      ? `${range.start}-${range.end}`
      : `${range.start}-${range.end} ${t("common.of")} ${range.total}`;

  const prev_disabled = on_navigate_prev
    ? !can_go_prev
    : on_page_change
      ? current_page <= 0
      : true;
  const next_disabled = on_navigate_next
    ? !can_go_next
    : on_page_change
      ? current_page >= total_pages - 1
      : true;
  const jump_to_page = is_message_mode ? on_jump_to_page : on_page_change;
  const page_label = t("mail.page_of_total", {
    current: current_page + 1,
    total: Math.max(total_pages, 1),
  });
  const message_label = (
    <>
      {((current_email_index ?? 0) + 1).toLocaleString(app_locale())}
      {total_email_count > 0 && (
        <>
          {" "}
          {t("common.of")} {total_email_count.toLocaleString(app_locale())}
        </>
      )}
    </>
  );
  const range_content = (
    <>
      {range.start.toLocaleString(app_locale())}-
      {range.end.toLocaleString(app_locale())}
      {range.total !== null && (
        <>
          {" "}
          {t("common.of")} {range.total.toLocaleString(app_locale())}
        </>
      )}
    </>
  );
  const message_text =
    total_email_count > 0
      ? `${(current_email_index ?? 0) + 1} ${t("common.of")} ${total_email_count}`
      : `${(current_email_index ?? 0) + 1}`;
  const show_label = !continuous && (!is_message_mode || message_index_known);

  return (
    <div className="hidden h-8 flex-shrink-0 select-none items-center rounded-full bg-[var(--aster-field-bg)] text-[13px] text-[var(--text-secondary)] ms-1 md:flex">
      <Tooltip tip={t("common.previous")}>
        <span className="inline-flex">
          <Button
            aria-disabled={prev_disabled}
            aria-label={t("common.previous")}
            className={`h-8 w-8 rounded-full text-[var(--icon-secondary)] ${prev_disabled ? "opacity-40 pointer-events-none" : "hover:text-[var(--icon-active)]"}`}
            size="icon"
            tabIndex={prev_disabled ? -1 : undefined}
            variant="ghost"
            onClick={() => {
              if (prev_disabled) return;
              if (on_navigate_prev) {
                on_navigate_prev();
              } else if (on_page_change) {
                on_page_change(current_page - 1);
              }
            }}
            onMouseDown={(e) => e.preventDefault()}
          >
            <ChevronLeftIcon className="h-4 w-4 rtl:-scale-x-100" />
          </Button>
        </span>
      </Tooltip>
      {show_label &&
        (jump_to_page ? (
          <PageJumpMenu
            aria_label={`${is_message_mode ? message_text : range_label}, ${page_label}`}
            current_page={current_page}
            label={is_message_mode ? message_label : range_content}
            last_page_known={range.total !== null}
            total_pages={total_pages}
            on_jump={jump_to_page}
          />
        ) : is_message_mode ? (
          <span
            data-page-count=""
            className="tabular-nums text-[13px] font-medium whitespace-nowrap min-w-[3ch] px-1 text-center @max-[420px]/listbar:hidden!"
          >
            {message_label}
          </span>
        ) : (
          <Tooltip tip={page_label}>
            <span
              aria-label={range_label}
              data-page-count=""
              className="tabular-nums text-[13px] font-medium whitespace-nowrap px-1 text-center @max-[420px]/listbar:hidden!"
            >
              {range_content}
            </span>
          </Tooltip>
        ))}
      <Tooltip tip={t("common.next")}>
        <span className="inline-flex">
          <Button
            aria-disabled={next_disabled}
            aria-label={t("common.next")}
            className={`h-8 w-8 rounded-full text-[var(--icon-secondary)] ${next_disabled ? "opacity-40 pointer-events-none" : "hover:text-[var(--icon-active)]"}`}
            size="icon"
            tabIndex={next_disabled ? -1 : undefined}
            variant="ghost"
            onClick={() => {
              if (next_disabled) return;
              if (on_navigate_next) {
                on_navigate_next();
              } else if (on_page_change) {
                on_page_change(current_page + 1);
              }
            }}
            onMouseDown={(e) => e.preventDefault()}
          >
            <ChevronRightIcon className="h-4 w-4 rtl:-scale-x-100" />
          </Button>
        </span>
      </Tooltip>
    </div>
  );
}

function DisabledPageButton({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip tip={label}>
      <span className="inline-flex">
        <Button
          aria-disabled
          aria-label={label}
          className="h-8 w-8 rounded-full text-[var(--icon-secondary)] opacity-40 pointer-events-none"
          size="icon"
          tabIndex={-1}
          variant="ghost"
        >
          {children}
        </Button>
      </span>
    </Tooltip>
  );
}

function EmptyPagination() {
  const { t } = use_i18n();
  const zero = (0).toLocaleString(app_locale());

  return (
    <div
      className="hidden h-8 flex-shrink-0 select-none items-center rounded-full bg-[var(--aster-field-bg)] text-[13px] text-[var(--text-secondary)] ms-1 md:flex"
      data-testid="header-pagination-empty"
    >
      <DisabledPageButton label={t("common.previous")}>
        <ChevronLeftIcon className="h-4 w-4 rtl:-scale-x-100" />
      </DisabledPageButton>
      <span
        data-page-count=""
        className="tabular-nums text-[13px] font-medium whitespace-nowrap px-1 text-center @max-[420px]/listbar:hidden!"
      >
        {zero} {t("common.of")} {zero}
      </span>
      <DisabledPageButton label={t("common.next")}>
        <ChevronRightIcon className="h-4 w-4 rtl:-scale-x-100" />
      </DisabledPageButton>
    </div>
  );
}
