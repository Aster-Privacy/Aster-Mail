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
import { moves_out_of_sent } from "@/services/sent_moves";
import { FolderIcon as MenuFolderIcon } from "@heroicons/react/24/solid";
import { LabelMenuIcon } from "@/components/ui/email_tag";
import type { EmailCategory, InboxFilterType } from "@/types/email";
import type { AliasDirection } from "@/hooks/email_list_helpers/alias_view";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  AdjustmentsHorizontalIcon,
  CalendarIcon,
  ArchiveBoxArrowDownIcon,
  TrashIcon,
  ArrowUturnLeftIcon,
  InboxIcon,
  ClockIcon,
  FolderIcon,
  FolderArrowDownIcon,
  TagIcon,
  PlusIcon,
  StarIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";
import { ChevronDownIcon, CheckIcon } from "@heroicons/react/16/solid";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";
import { Capacitor } from "@capacitor/core";

import {
  MarkReadIcon,
  MarkUnreadIcon,
} from "@/components/email/read_state_icons";
import { ReportSpamIcon } from "@/components/email/spam_action_icons";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown_menu";
import {
  SYSTEM_MOVE_TARGET_LABEL_KEYS,
  resolve_mail_location,
  system_move_targets,
  type SystemMoveTarget,
} from "@/lib/system_move_targets";
import { use_i18n } from "@/lib/i18n/context";
import {
  HeaderToolbar,
  MobileOverflowMenu,
  ToolbarModals,
  use_batch_actions,
} from "@/components/inbox/header/header_toolbar";
import { is_compact_density } from "@/lib/list_density";
import { use_preferences } from "@/contexts/preferences_context";
import { FilterDropdown } from "@/components/inbox/header/header_filters";
import { SortDropdown } from "@/components/inbox/header/sort_menu_items";
import { HeaderPagination } from "@/components/inbox/header/header_pagination";
import { resolve_select_all_banner } from "@/components/inbox/header/select_all_banner";
import { fit_selection_bar } from "@/components/inbox/header/fit_selection_bar";
import { SelectAllControl } from "@/components/inbox/header/select_all_control";
import { DEFAULT_PAGE_SIZE } from "@/hooks/email_list_helpers";
import { ignore_error } from "@/lib/ignore_error";
import { app_locale } from "@/utils/date_format";
import { compute_snooze_target } from "@/utils/snooze_targets";
import { folder_option_indent } from "@/hooks/use_folders/tree";
import { open_create_tag_modal } from "@/components/tags/create_tag_modal_host";
import { tag_option_indent } from "@/hooks/tag_tree";
import { CategoryMoveDropdownSub } from "@/components/email/inbox/category_move_menu";

interface FolderOption {
  folder_token: string;
  name: string;
  color: string;
  status: "all" | "some" | "none";
  depth?: number;
}

interface TagOption {
  icon?: string | null;
  tag_token: string;
  name: string;
  color: string;
  depth?: number;
  status: "all" | "some" | "none";
}

interface InboxHeaderProps {
  on_settings_click: () => void;
  on_quick_settings_click?: () => void;
  view_title: string;
  alias_direction?: AliasDirection;
  on_compose?: () => void;
  active_filter?: InboxFilterType;
  on_filter_change?: (filter: InboxFilterType) => void;
  on_search_click?: () => void;
  on_search_result_click?: (id: string) => void;
  on_search_submit?: (query: string) => void;
  search_context?: string;
  all_selected?: boolean;
  some_selected?: boolean;
  on_toggle_select_all?: () => void;
  select_all_label?: string;
  filtered_count?: number;
  display_count?: number;
  total_messages?: number;
  current_page?: number;
  page_size?: number;
  total_pages?: number;
  page_row_count?: number;
  on_page_change?: (page: number) => void;
  on_jump_to_page?: (page: number) => void;
  is_trash_view?: boolean;
  on_empty_trash?: () => void;
  trash_count?: number;
  is_spam_view?: boolean;
  on_empty_spam?: () => void;
  spam_count?: number;
  on_navigate_prev?: () => void;
  on_navigate_next?: () => void;
  can_go_prev?: boolean;
  can_go_next?: boolean;
  current_email_index?: number;
  total_email_count?: number;
  on_view_change?: (route: string) => void;
  selected_count?: number;
  selection_is_read?: boolean;
  on_archive?: () => void;
  on_unarchive?: () => void;
  on_delete?: () => void;
  on_mark_read?: () => void;
  on_mark_unread?: () => void;
  on_toggle_star?: () => void;
  on_select_by_filter?: (
    mode: "all" | "none" | "read" | "unread" | "starred" | "unstarred",
  ) => void;
  on_spam?: () => void;
  on_category_change?: (category: EmailCategory) => void;
  on_restore?: () => void;
  is_archive_view?: boolean;
  on_snooze?: (snooze_until: Date) => void;
  on_custom_snooze?: () => void;
  folders?: FolderOption[];
  on_folder_toggle?: (folder_token: string) => void;
  tags?: TagOption[];
  on_tag_toggle?: (tag_token: string) => void;
  is_drafts_view?: boolean;
  is_scheduled_view?: boolean;
  hide_view_switcher?: boolean;
  hide_refresh?: boolean;
  hide_quick_actions?: boolean;
  hide_filter?: boolean;
  current_view?: string;
  leading_toolbar_slot?: React.ReactNode;
  leading_left_slot?: React.ReactNode;
  overflow_menu_slot?: React.ReactNode;
  select_all_mode?: boolean;
  selection_scope_title?: string;
  on_activate_select_all_mode?: () => void;
  on_clear_selection?: () => void;
  page_selected_count?: number;
  excluded_count?: number;
  list_empty?: boolean;
  continuous?: boolean;
  select_all_disabled?: boolean;
}

export function InboxHeader({
  on_settings_click,
  on_quick_settings_click,
  view_title,
  alias_direction,
  current_view,
  on_compose: _on_compose,
  active_filter = "all",
  on_filter_change,
  on_search_click: _on_search_click,
  on_search_result_click: _on_search_result_click,
  on_search_submit: _on_search_submit,
  search_context: _search_context,
  all_selected = false,
  some_selected = false,
  on_toggle_select_all,
  select_all_label,
  filtered_count = 0,
  display_count,
  current_page = 0,
  page_size = DEFAULT_PAGE_SIZE,
  total_pages,
  page_row_count,
  on_page_change,
  on_jump_to_page,
  is_trash_view = false,
  on_empty_trash,
  trash_count = 0,
  is_spam_view = false,
  on_empty_spam,
  spam_count = 0,
  on_navigate_prev,
  on_navigate_next,
  can_go_prev = false,
  can_go_next = false,
  current_email_index,
  total_email_count = 0,
  on_view_change,
  selected_count = 0,
  selection_is_read = false,
  on_archive,
  on_unarchive,
  on_delete,
  on_mark_read,
  on_mark_unread,
  on_toggle_star,
  on_select_by_filter,
  on_spam,
  on_category_change,
  on_restore,
  is_archive_view = false,
  on_snooze,
  on_custom_snooze,
  folders = [],
  on_folder_toggle,
  tags = [],
  on_tag_toggle,
  is_drafts_view = false,
  is_scheduled_view = false,
  hide_view_switcher = false,
  hide_refresh = false,
  hide_quick_actions = false,
  hide_filter = false,
  leading_toolbar_slot,
  leading_left_slot,
  overflow_menu_slot,
  select_all_mode = false,
  selection_scope_title,
  on_activate_select_all_mode,
  on_clear_selection,
  page_selected_count = 0,
  excluded_count = 0,
  total_messages = 0,
  list_empty = false,
  continuous = false,
  select_all_disabled,
}: InboxHeaderProps) {
  const { t } = use_i18n();
  const moves_sent = moves_out_of_sent(current_view);
  const folder_action_label = moves_sent
    ? t("mail.move_to_folder")
    : t("common.add_to_folders");
  const { preferences } = use_preferences();
  const navigate = useNavigate();
  const is_native = Capacitor.isNativePlatform();
  const compact_rows = is_compact_density(
    preferences.mail_list_density ?? "",
    preferences.compact_mode ?? false,
  );
  const show_profile_pictures = preferences.show_profile_pictures !== false;
  const offer_unread = selection_is_read && !!on_mark_unread;
  const read_label = offer_unread
    ? t("mail.mark_as_unread")
    : t("mail.mark_as_read");
  const ReadActionIcon = offer_unread ? MarkUnreadIcon : MarkReadIcon;
  const has_selection = all_selected || some_selected;
  const bulk_move_handlers: Partial<
    Record<SystemMoveTarget, (() => void) | undefined>
  > = {
    inbox:
      is_trash_view || is_spam_view
        ? on_restore
        : is_archive_view
          ? on_unarchive
          : undefined,
    archive: on_archive,
    spam: on_spam,
    trash: on_delete,
  };
  const bulk_move_targets = system_move_targets(
    resolve_mail_location({
      current_view: is_drafts_view
        ? "drafts"
        : is_scheduled_view
          ? "scheduled"
          : is_trash_view
            ? "trash"
            : is_spam_view
              ? "spam"
              : is_archive_view
                ? "archive"
                : "inbox",
    }),
    {
      inbox: !!bulk_move_handlers.inbox,
      archive: !!bulk_move_handlers.archive,
      spam: !!bulk_move_handlers.spam,
      trash: !!bulk_move_handlers.trash,
    },
  );
  const bulk_move_icon = (target: SystemMoveTarget) => {
    if (target === "inbox") return <InboxIcon className="w-4 h-4 me-2" />;
    if (target === "archive")
      return <ArchiveBoxArrowDownIcon className="w-4 h-4 me-2" />;
    if (target === "spam") return <ReportSpamIcon className="w-4 h-4 me-2" />;

    return <TrashIcon className="w-4 h-4 me-2" />;
  };
  const scope_selected_count = Math.max(total_messages - excluded_count, 0);
  const page_count =
    total_pages ?? (page_size > 0 ? Math.ceil(filtered_count / page_size) : 0);
  const select_all_banner = resolve_select_all_banner({
    all_selected: has_selection && all_selected,
    select_all_mode,
    total_messages,
    page_selected_count,
    has_next_page: current_page < page_count - 1,
    can_activate: !!on_activate_select_all_mode,
    can_clear: !!on_clear_selection,
  });
  const display_selected_label =
    select_all_banner === "selected_unknown"
      ? t("mail.all")
      : (select_all_mode
          ? scope_selected_count
          : selected_count
        ).toLocaleString(app_locale());
  const hide_mail_actions = is_drafts_view || is_scheduled_view;
  const bar_ref = useRef<HTMLDivElement>(null);
  const [advanced_toolbar, set_advanced_toolbar] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("astermail:advanced_toolbar") === "1";
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    const bar = bar_ref.current;
    if (!bar || typeof ResizeObserver === "undefined") return;

    const fit = () => {
      if (has_selection) {
        fit_selection_bar(bar);

        return;
      }
      delete bar.dataset.fit;
      const label = bar.querySelector<HTMLElement>("[data-page-count]");
      const title = bar.querySelector<HTMLElement>("[data-view-title]");
      const spacer = bar.querySelector<HTMLElement>("[data-bar-space]");
      if (!label || !title || !spacer) return;
      const hidden = label.style.position === "absolute";
      const spare = spacer.getBoundingClientRect().width;
      const clipped = title.scrollWidth > title.clientWidth;
      const collapse =
        clipped || (hidden && spare < label.getBoundingClientRect().width + 12);
      if (hidden === collapse) return;
      label.style.position = collapse ? "absolute" : "";
      label.style.visibility = collapse ? "hidden" : "";
    };

    const observer = new ResizeObserver(fit);
    observer.observe(bar);
    for (const el of bar.querySelectorAll(
      "[data-view-title], [data-page-count], [data-bar-space]",
    ))
      observer.observe(el);
    fit();
    return () => observer.disconnect();
  }, [
    view_title,
    display_count,
    has_selection,
    display_selected_label,
    advanced_toolbar,
    current_page,
    total_email_count,
    filtered_count,
  ]);

  const [refresh_turn, set_refresh_turn] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "astermail:advanced_toolbar",
        advanced_toolbar ? "1" : "0",
      );
    } catch (caught) {
      ignore_error("components/inbox/inbox_header:InboxHeader", caught);
    }
  }, [advanced_toolbar]);

  const {
    is_refreshing,
    handle_refresh,
    handle_batch_action,
    is_sender_modal_open,
    set_is_sender_modal_open,
    sender_modal_action,
    is_unsubscribe_modal_open,
    set_is_unsubscribe_modal_open,
    is_snooze_modal_open,
    set_is_snooze_modal_open,
    is_archive_newsletters_modal_open,
    set_is_archive_newsletters_modal_open,
    pending_quick_action,
    handle_quick_action_confirm,
    handle_quick_action_cancel,
    handle_quick_action_dont_ask_again,
  } = use_batch_actions(t);

  const handle_view_change = (key: string) => {
    const routes: Record<string, string> = {
      inbox: "/",
      starred: "/starred",
      sent: "/sent",
      drafts: "/drafts",
      scheduled: "/scheduled",
      archive: "/archive",
      spam: "/spam",
      trash: "/trash",
    };
    const route = routes[key];

    if (key === "inbox") {
      window.dispatchEvent(new CustomEvent("astermail:inbox-home"));
    }

    if (route) {
      if (on_view_change) {
        on_view_change(route);
      } else {
        navigate(route);
      }
    }
  };

  return (
    <>
      <div
        ref={bar_ref}
        data-inbox-toolbar
        className="@container/listbar flex select-none items-center justify-between gap-1 ps-3 pe-1 sm:ps-4 sm:pe-2 py-1 min-h-[44px] md:min-h-[52px] overflow-hidden"
      >
        <div
          className={`-ms-2 ps-2 flex items-center gap-2 @max-[390px]/listbar:gap-1 ${has_selection ? "shrink-0" : "min-w-0 shrink overflow-hidden"}`}
        >
          {leading_left_slot}
          {on_toggle_select_all && (
            <SelectAllControl
              all_selected={all_selected}
              compact={compact_rows}
              disabled={!has_selection && (select_all_disabled ?? list_empty)}
              label={select_all_label}
              on_select_by_filter={on_select_by_filter}
              on_toggle={on_toggle_select_all}
              show_profile_pictures={show_profile_pictures}
              some_selected={some_selected}
            />
          )}

          {!hide_refresh && (
            <Tooltip tip={t("common.refresh")}>
              <Button
                aria-busy={is_refreshing}
                aria-label={t("common.refresh")}
                data-fit-drop="1"
                className="hidden md:flex @max-[440px]/listbar:hidden! h-9 w-9 shrink-0 rounded-full hover:bg-[var(--bg-hover)] active:bg-surf-tertiary text-[var(--icon-secondary)] hover:text-[var(--icon-active)] aria-busy:text-[var(--accent-color)]"
                size="icon"
                variant="ghost"
                onClick={() => {
                  if (is_refreshing) return;
                  set_refresh_turn(true);
                  handle_refresh();
                }}
              >
                <span
                  className={`inline-flex size-5 ${refresh_turn || is_refreshing ? "animate-spin [animation-duration:640ms]" : ""}`}
                  onAnimationIteration={() => {
                    if (!is_refreshing) set_refresh_turn(false);
                  }}
                >
                  <ArrowPathIcon className="size-5 stroke-current stroke-[0.45]" />
                </span>
              </Button>
            </Tooltip>
          )}

          {overflow_menu_slot}

          {!has_selection && !hide_view_switcher && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex h-9 items-center gap-1.5 ps-3 pe-2.5 rounded-[var(--aster-radius-control)] hover:bg-[var(--bg-hover)] transition-colors min-w-0 select-none focus:outline-none focus-visible:outline-none">
                  <span
                    data-view-title
                    className="text-base leading-tight font-semibold text-[var(--text-primary)] truncate max-w-[140px] sm:max-w-[280px] lg:max-w-[420px]"
                  >
                    {view_title}
                  </span>
                  {!!display_count && display_count > 0 && (
                    <span className="text-base leading-tight font-semibold text-[var(--accent-text)] tabular-nums flex-shrink-0">
                      {display_count.toLocaleString(app_locale())}
                    </span>
                  )}
                  <ChevronDownIcon className="w-4 h-4 text-[var(--icon-muted)] flex-shrink-0" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-48">
                <DropdownMenuLabel>{t("mail.views")}</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => handle_view_change("inbox")}>
                  {t("mail.inbox")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handle_view_change("sent")}>
                  {t("mail.sent")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handle_view_change("scheduled")}
                >
                  {t("mail.scheduled")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handle_view_change("drafts")}>
                  {t("mail.drafts")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>{t("common.more")}</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => handle_view_change("starred")}>
                  {t("mail.starred")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handle_view_change("archive")}>
                  {t("mail.archive")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handle_view_change("spam")}>
                  {t("mail.spam")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handle_view_change("trash")}>
                  {t("mail.trash")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {has_selection && (
          <div className="flex flex-shrink-0 items-center gap-0.5">
            <span className="text-base leading-tight font-bold text-[var(--accent-text)] tabular-nums px-1.5 flex-shrink-0">
              {display_selected_label}
            </span>
            <span
              className="text-base leading-tight flex-shrink-0 me-2 hidden sm:inline @max-[360px]/listbar:hidden!"
              data-fit-drop="4"
              style={{ color: "var(--text-muted)" }}
            >
              {t("common.selected")}
            </span>

            <div className="flex flex-shrink-0 items-center gap-0.5">
              {(is_trash_view || is_spam_view) && on_restore && (
                <Tooltip
                  tip={
                    is_spam_view
                      ? `${t("mail.restore")} - ${t("mail.not_spam_reports_domains")}`
                      : t("mail.restore")
                  }
                >
                  <button
                    aria-label={
                      is_spam_view
                        ? `${t("mail.restore")} - ${t("mail.not_spam_reports_domains")}`
                        : t("mail.restore")
                    }
                    className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                    onClick={on_restore}
                  >
                    <ArrowUturnLeftIcon className="w-5 h-5 rtl:-scale-x-100" />
                  </button>
                </Tooltip>
              )}

              {!is_trash_view &&
                !is_spam_view &&
                !hide_mail_actions &&
                (is_archive_view ? (
                  <Tooltip tip={t("mail.move_to_inbox")}>
                    <button
                      aria-label={t("mail.move_to_inbox")}
                      className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                      onClick={on_unarchive}
                    >
                      <InboxIcon className="w-5 h-5" />
                    </button>
                  </Tooltip>
                ) : (
                  <Tooltip tip={t("mail.archive_action")}>
                    <button
                      aria-label={t("mail.archive_action")}
                      className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                      onClick={on_archive}
                    >
                      <ArchiveBoxArrowDownIcon className="w-5 h-5" />
                    </button>
                  </Tooltip>
                ))}

              <Tooltip
                tip={
                  is_trash_view
                    ? t("mail.delete_permanently")
                    : t("common.delete")
                }
              >
                <button
                  aria-label={t("common.delete")}
                  className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                  onClick={on_delete}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </Tooltip>

              {!hide_mail_actions && (
                <Tooltip tip={read_label}>
                  <button
                    aria-label={read_label}
                    className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                    onClick={offer_unread ? on_mark_unread : on_mark_read}
                  >
                    <ReadActionIcon className="w-5 h-5" />
                  </button>
                </Tooltip>
              )}

              {advanced_toolbar && !hide_mail_actions && on_toggle_star && (
                <Tooltip tip={t("common.star_selected")}>
                  <button
                    aria-label={t("common.star_selected")}
                    data-fit-drop="5"
                    className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                    onClick={on_toggle_star}
                  >
                    <StarIcon className="w-5 h-5" />
                  </button>
                </Tooltip>
              )}

              {advanced_toolbar && !hide_mail_actions && on_snooze && (
                <DropdownMenu>
                  <Tooltip tip={t("common.snooze_until")}>
                    <DropdownMenuTrigger asChild>
                      <button
                        data-fit-drop="5"
                        aria-label={t("common.snooze_until")}
                        className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                      >
                        <ClockIcon className="w-5 h-5" />
                      </button>
                    </DropdownMenuTrigger>
                  </Tooltip>
                  <DropdownMenuContent align="start" sideOffset={8}>
                    <DropdownMenuLabel>
                      {t("common.snooze_until")}
                    </DropdownMenuLabel>
                    <DropdownMenuItem
                      onClick={() => {
                        on_snooze(compute_snooze_target("later_today"));
                      }}
                    >
                      <ClockIcon className="w-4 h-4 me-2" />
                      {t("mail.later_today_snooze")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        on_snooze(compute_snooze_target("tomorrow"));
                      }}
                    >
                      <ClockIcon className="w-4 h-4 me-2" />
                      {t("mail.tomorrow_snooze")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        on_snooze(compute_snooze_target("this_weekend"));
                      }}
                    >
                      <ClockIcon className="w-4 h-4 me-2" />
                      {t("mail.this_weekend_snooze")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        on_snooze(compute_snooze_target("next_week"));
                      }}
                    >
                      <ClockIcon className="w-4 h-4 me-2" />
                      {t("mail.next_week_snooze")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        on_snooze(compute_snooze_target("next_month"));
                      }}
                    >
                      <ClockIcon className="w-4 h-4 me-2" />
                      {t("common.next_month")}
                    </DropdownMenuItem>
                    {on_custom_snooze && (
                      <DropdownMenuItem onClick={on_custom_snooze}>
                        <CalendarIcon className="w-4 h-4 me-2" />
                        {t("mail.pick_date_time")}
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {advanced_toolbar &&
                !is_trash_view &&
                !is_spam_view &&
                !hide_mail_actions &&
                on_spam && (
                  <Tooltip tip={t("mail.report_spam")}>
                    <button
                      aria-label={t("mail.report_spam")}
                      data-fit-drop="5"
                      className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                      onClick={on_spam}
                    >
                      <ReportSpamIcon className="w-5 h-5" />
                    </button>
                  </Tooltip>
                )}

              {advanced_toolbar &&
                !is_native &&
                !hide_mail_actions &&
                folders.length > 0 &&
                on_folder_toggle && (
                  <DropdownMenu>
                    <Tooltip tip={folder_action_label}>
                      <DropdownMenuTrigger asChild>
                        <button
                          data-fit-drop="5"
                          aria-label={folder_action_label}
                          className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                        >
                          {moves_sent ? (
                            <FolderArrowDownIcon className="w-5 h-5" />
                          ) : (
                            <FolderIcon className="w-5 h-5" />
                          )}
                        </button>
                      </DropdownMenuTrigger>
                    </Tooltip>
                    <DropdownMenuContent
                      align="start"
                      className="max-h-64 overflow-y-auto"
                      sideOffset={8}
                    >
                      <DropdownMenuLabel>
                        {folder_action_label}
                      </DropdownMenuLabel>
                      {moves_sent && (
                        <p className="max-w-60 px-2 pb-1.5 text-xs text-txt-muted">
                          {t("mail.removing_returns_to_sent")}
                        </p>
                      )}
                      {folders.map((folder) => (
                        <DropdownMenuItem
                          key={folder.folder_token}
                          onClick={() => on_folder_toggle(folder.folder_token)}
                        >
                          {folder.depth ? (
                            <span
                              aria-hidden="true"
                              className="flex-shrink-0"
                              style={{
                                width: folder_option_indent(folder.depth),
                              }}
                            />
                          ) : null}
                          <MenuFolderIcon
                            aria-hidden="true"
                            className="w-4 h-4 flex-shrink-0 me-2"
                            style={{ color: folder.color || "#3b82f6" }}
                          />
                          <span className="flex-1 truncate">{folder.name}</span>
                          {(folder.status === "all" ||
                            folder.status === "some") && (
                            <CheckIcon
                              className={`w-4 h-4 ms-2 flex-shrink-0 ${folder.status === "some" ? "opacity-50" : ""}`}
                            />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}

              {advanced_toolbar &&
                !is_native &&
                !hide_mail_actions &&
                on_tag_toggle && (
                  <DropdownMenu>
                    <Tooltip tip={t("common.labels")}>
                      <DropdownMenuTrigger asChild>
                        <button
                          data-fit-drop="5"
                          aria-label={t("common.labels")}
                          className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                        >
                          <TagIcon className="w-5 h-5" />
                        </button>
                      </DropdownMenuTrigger>
                    </Tooltip>
                    <DropdownMenuContent
                      align="start"
                      className="max-h-64 overflow-y-auto"
                      sideOffset={8}
                    >
                      {tags.map((tag) => (
                        <DropdownMenuItem
                          key={tag.tag_token}
                          onClick={() => on_tag_toggle(tag.tag_token)}
                        >
                          {tag.depth ? (
                            <span
                              aria-hidden="true"
                              className="flex-shrink-0"
                              style={{
                                width: tag_option_indent(tag.depth),
                              }}
                            />
                          ) : null}
                          <LabelMenuIcon
                            icon={tag.icon}
                            color={tag.color}
                            className="me-2"
                          />
                          <span className="flex-1 truncate">{tag.name}</span>
                          {(tag.status === "all" || tag.status === "some") && (
                            <CheckIcon
                              className={`w-4 h-4 ms-2 flex-shrink-0 ${tag.status === "some" ? "opacity-50" : ""}`}
                            />
                          )}
                        </DropdownMenuItem>
                      ))}
                      {tags.length > 0 && <DropdownMenuSeparator />}
                      <DropdownMenuItem onSelect={() => open_create_tag_modal()}>
                        <PlusIcon className="me-2 h-4 w-4" />
                        {t("common.create_new_label")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}

              {!hide_mail_actions && (
                <DropdownMenu>
                  <Tooltip tip={t("common.more")}>
                    <DropdownMenuTrigger asChild>
                      <button
                        aria-label={t("common.more")}
                        className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)]"
                      >
                        <EllipsisHorizontalIcon className="w-5 h-5" />
                      </button>
                    </DropdownMenuTrigger>
                  </Tooltip>
                  <DropdownMenuContent
                    align="start"
                    className="max-h-[70vh] overflow-y-auto"
                    sideOffset={8}
                  >
                    {on_mark_unread && !offer_unread && !hide_mail_actions && (
                      <DropdownMenuItem onClick={on_mark_unread}>
                        <MarkUnreadIcon className="w-4 h-4 me-2" />
                        {t("mail.mark_as_unread")}
                      </DropdownMenuItem>
                    )}
                    {!hide_mail_actions && on_toggle_star && (
                      <DropdownMenuItem onClick={on_toggle_star}>
                        <StarIcon className="w-4 h-4 me-2" />
                        {t("common.star_selected")}
                      </DropdownMenuItem>
                    )}
                    {!is_trash_view &&
                      !is_spam_view &&
                      !hide_mail_actions &&
                      on_spam && (
                        <DropdownMenuItem
                          className="text-amber-600 dark:text-amber-400"
                          onClick={on_spam}
                        >
                          <ReportSpamIcon className="w-4 h-4 me-2" />
                          {t("mail.report_spam")}
                        </DropdownMenuItem>
                      )}
                    {bulk_move_targets.length > 0 && (
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                          <FolderIcon className="w-4 h-4 me-2" />
                          {t("mail.move_to")}
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="min-w-48">
                          {bulk_move_targets.map((target) => (
                            <DropdownMenuItem
                              key={target}
                              onSelect={() => bulk_move_handlers[target]?.()}
                            >
                              {bulk_move_icon(target)}
                              {t(SYSTEM_MOVE_TARGET_LABEL_KEYS[target])}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    )}
                    {!is_trash_view &&
                      !is_spam_view &&
                      !is_archive_view &&
                      !is_drafts_view &&
                      !is_scheduled_view &&
                      on_category_change && (
                        <CategoryMoveDropdownSub
                          on_select={on_category_change}
                        />
                      )}
                    {!hide_mail_actions && on_snooze && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>
                          {t("common.snooze_until")}
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => {
                            on_snooze(compute_snooze_target("later_today"));
                          }}
                        >
                          <ClockIcon className="w-4 h-4 me-2" />
                          {t("mail.later_today_snooze")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            on_snooze(compute_snooze_target("tomorrow"));
                          }}
                        >
                          <ClockIcon className="w-4 h-4 me-2" />
                          {t("mail.tomorrow_snooze")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            on_snooze(compute_snooze_target("this_weekend"));
                          }}
                        >
                          <ClockIcon className="w-4 h-4 me-2" />
                          {t("mail.this_weekend_snooze")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            on_snooze(compute_snooze_target("next_week"));
                          }}
                        >
                          <ClockIcon className="w-4 h-4 me-2" />
                          {t("mail.next_week_snooze")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            on_snooze(compute_snooze_target("next_month"));
                          }}
                        >
                          <ClockIcon className="w-4 h-4 me-2" />
                          {t("common.next_month")}
                        </DropdownMenuItem>
                        {on_custom_snooze && (
                          <DropdownMenuItem onClick={on_custom_snooze}>
                            <CalendarIcon className="w-4 h-4 me-2" />
                            {t("mail.pick_date_time")}
                          </DropdownMenuItem>
                        )}
                      </>
                    )}
                    {!is_native &&
                      !hide_mail_actions &&
                      folders.length > 0 &&
                      on_folder_toggle && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel>
                            {folder_action_label}
                          </DropdownMenuLabel>
                          {moves_sent && (
                            <p className="max-w-60 px-2 pb-1.5 text-xs text-txt-muted">
                              {t("mail.removing_returns_to_sent")}
                            </p>
                          )}
                          {folders.map((folder) => (
                            <DropdownMenuItem
                              key={folder.folder_token}
                              onClick={() =>
                                on_folder_toggle(folder.folder_token)
                              }
                            >
                              {folder.depth ? (
                                <span
                                  aria-hidden="true"
                                  className="flex-shrink-0"
                                  style={{
                                    width: folder_option_indent(folder.depth),
                                  }}
                                />
                              ) : null}
                              <MenuFolderIcon
                                aria-hidden="true"
                                className="w-4 h-4 flex-shrink-0 me-2"
                                style={{ color: folder.color || "#3b82f6" }}
                              />
                              <span className="flex-1 truncate">
                                {folder.name}
                              </span>
                              {(folder.status === "all" ||
                                folder.status === "some") && (
                                <CheckIcon
                                  className={`w-4 h-4 ms-2 flex-shrink-0 ${folder.status === "some" ? "opacity-50" : ""}`}
                                />
                              )}
                            </DropdownMenuItem>
                          ))}
                        </>
                      )}
                    {!is_native && !hide_mail_actions && on_tag_toggle && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>
                          {t("common.labels")}
                        </DropdownMenuLabel>
                        {tags.map((tag) => (
                          <DropdownMenuItem
                            key={tag.tag_token}
                            onClick={() => on_tag_toggle(tag.tag_token)}
                          >
                            {tag.depth ? (
                              <span
                                aria-hidden="true"
                                className="flex-shrink-0"
                                style={{
                                  width: tag_option_indent(tag.depth),
                                }}
                              />
                            ) : null}
                            <LabelMenuIcon
                              icon={tag.icon}
                              color={tag.color}
                              className="me-2"
                            />
                            <span className="flex-1 truncate">{tag.name}</span>
                            {(tag.status === "all" ||
                              tag.status === "some") && (
                              <CheckIcon
                                className={`w-4 h-4 ms-2 flex-shrink-0 ${tag.status === "some" ? "opacity-50" : ""}`}
                              />
                            )}
                          </DropdownMenuItem>
                        ))}
                        {tags.length > 0 && <DropdownMenuSeparator />}
                        <DropdownMenuItem onSelect={() => open_create_tag_modal()}>
                          <PlusIcon className="me-2 h-4 w-4" />
                          {t("common.create_new_label")}
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.preventDefault();
                        set_advanced_toolbar((v) => !v);
                      }}
                    >
                      <AdjustmentsHorizontalIcon className="w-4 h-4 me-2" />
                      {advanced_toolbar
                        ? t("common.simple_toolbar")
                        : t("common.advanced_toolbar")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        )}

        <div data-bar-space className="flex-1 min-w-0" />

        <div className="flex items-center gap-0.5 flex-shrink-0">
          <div
            className="flex items-center gap-0.5 @max-[360px]/listbar:hidden"
            data-fit-drop="2"
          >
            <HeaderToolbar
              filter_slot={
                hide_filter ? undefined : (
                  <>
                    <SortDropdown
                      active_filter={active_filter}
                      current_view={current_view}
                    />
                    <FilterDropdown
                      active_filter={active_filter}
                      alias_direction={alias_direction}
                      on_filter_change={on_filter_change}
                    />
                  </>
                )
              }
              handle_batch_action={handle_batch_action}
              handle_refresh={handle_refresh}
              hide_quick_actions={hide_quick_actions}
              hide_refresh={true}
              is_refreshing={is_refreshing}
              is_spam_view={is_spam_view}
              is_trash_view={is_trash_view}
              leading_slot={leading_toolbar_slot}
              on_empty_spam={on_empty_spam}
              on_empty_trash={on_empty_trash}
              on_quick_settings_click={on_quick_settings_click}
              on_settings_click={on_settings_click}
              spam_count={spam_count}
              trash_count={trash_count}
            />
          </div>

          <div className="contents" data-fit-drop="6">
            <HeaderPagination
              can_go_next={can_go_next}
              can_go_prev={can_go_prev}
              continuous={continuous}
              current_email_index={current_email_index}
              current_page={current_page}
              filtered_count={filtered_count}
              list_empty={list_empty}
              on_navigate_next={on_navigate_next}
              on_jump_to_page={on_jump_to_page}
              on_navigate_prev={on_navigate_prev}
              on_page_change={on_page_change}
              page_row_count={page_row_count}
              page_size={page_size}
              total_email_count={total_email_count}
              total_pages={total_pages}
            />
          </div>

          <div
            className="md:hidden @max-[580px]/listbar:block!"
            data-fit-drop="2"
          >
            <MobileOverflowMenu
              active_filter={active_filter}
              current_view={current_view}
              handle_batch_action={handle_batch_action}
              handle_refresh={handle_refresh}
              on_filter_change={on_filter_change}
              on_settings_click={on_settings_click}
            />
          </div>
        </div>
      </div>

      {select_all_banner !== "none" && (
        <div
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 border-y border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-4 py-1.5 text-center text-[13px] leading-5 text-[var(--text-secondary)]"
          data-testid="select_all_banner"
        >
          {select_all_banner === "offer" ||
          select_all_banner === "offer_unknown" ? (
            <>
              <span>
                {t("mail.all_on_page_selected", {
                  count: page_selected_count,
                })}
              </span>
              <button
                className="min-w-0 rounded-md px-2 py-1 text-[13px] font-medium leading-5 text-[var(--accent-text)] hover:bg-[color-mix(in_srgb,var(--accent-color)_10%,transparent)] transition-colors"
                onClick={on_activate_select_all_mode}
              >
                {select_all_banner === "offer"
                  ? t("mail.select_all_in_folder", {
                      count: total_messages,
                      folder: selection_scope_title ?? view_title,
                    })
                  : t("mail.select_all_in_folder_unknown", {
                      folder: selection_scope_title ?? view_title,
                    })}
              </button>
            </>
          ) : (
            <>
              <span>
                {select_all_banner === "selected"
                  ? t("mail.all_in_folder_selected", {
                      count: scope_selected_count,
                    })
                  : t("mail.all_in_folder_selected_unknown", {
                      folder: selection_scope_title ?? view_title,
                    })}
              </span>
              <button
                className="min-w-0 rounded-md px-2 py-1 text-[13px] font-medium leading-5 text-[var(--accent-text)] hover:bg-[color-mix(in_srgb,var(--accent-color)_10%,transparent)] transition-colors"
                onClick={on_clear_selection}
              >
                {t("mail.clear_selection")}
              </button>
            </>
          )}
        </div>
      )}

      <ToolbarModals
        handle_quick_action_cancel={handle_quick_action_cancel}
        handle_quick_action_confirm={handle_quick_action_confirm}
        handle_quick_action_dont_ask_again={handle_quick_action_dont_ask_again}
        is_archive_newsletters_modal_open={is_archive_newsletters_modal_open}
        is_sender_modal_open={is_sender_modal_open}
        is_snooze_modal_open={is_snooze_modal_open}
        is_unsubscribe_modal_open={is_unsubscribe_modal_open}
        pending_quick_action={pending_quick_action}
        sender_modal_action={sender_modal_action}
        set_is_archive_newsletters_modal_open={
          set_is_archive_newsletters_modal_open
        }
        set_is_sender_modal_open={set_is_sender_modal_open}
        set_is_snooze_modal_open={set_is_snooze_modal_open}
        set_is_unsubscribe_modal_open={set_is_unsubscribe_modal_open}
      />
    </>
  );
}
