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
import { FolderIcon as MenuFolderIcon } from "@heroicons/react/24/solid";
import type { DecryptedThreadMessage } from "@/types/thread";
import type { MailItem } from "@/services/api/mail";
import type {} from "@/services/api/multi_drafts";
import type {} from "@/lib/html_sanitizer";
import type { DecryptedEmail } from "@/components/email/use_email_viewer";
import type {} from "@/components/email/hooks/preload_cache";
import type { MessageLabels } from "@/components/email/hooks/use_message_labels";

import React from "react";
import {
  NoSymbolIcon,
  TrashIcon,
  PrinterIcon,
  FolderIcon,
  AdjustmentsHorizontalIcon,
  ArchiveBoxIcon,
  InboxIcon,
  ClockIcon,
  TagIcon,
} from "@heroicons/react/24/solid";
import { CheckIcon } from "@heroicons/react/16/solid";
import {
  EllipsisHorizontalIcon,
  ChevronDoubleUpIcon,
  ChevronDoubleDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import {
  MarkReadIcon,
  MarkUnreadIcon,
  ReadToggleIcon,
} from "@/components/email/read_state_icons";
import {
  NotSpamIcon,
  ReportPhishingIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import { use_toolbar_fit } from "@/components/email/viewer_shared/use_toolbar_fit";
import { use_label_picker } from "@/components/email/hooks/use_label_picker";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { PinIcon } from "@/components/common/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { type ThreadMessagesListRef } from "@/components/email/thread_message_block";
import { app_locale } from "@/utils/date_format";
import { folder_option_indent } from "@/hooks/use_folders/tree";
import { CategoryMoveDropdownSub } from "@/components/email/inbox/category_move_menu";
import { is_mail_item_in_trash } from "@/components/email/viewer_shared/trash_placement";
import {
  can_move_to_category,
  mail_item_move_item,
  move_items_to_category,
} from "@/components/email/inbox/category_move";
import {
  SYSTEM_MOVE_TARGET_LABEL_KEYS,
  resolve_mail_location,
  system_move_targets,
  type SystemMoveTarget,
} from "@/lib/system_move_targets";

type ToolbarActionId =
  | "move"
  | "snooze"
  | "labels"
  | "read"
  | "expand"
  | "pin"
  | "spam"
  | "archive"
  | "trash";

export interface ViewerToolbarActionsProps {
  is_pinned: boolean;
  is_pin_loading: boolean;
  is_archive_loading: boolean;
  is_trash_loading: boolean;
  is_spam_loading: boolean;
  is_read: boolean;
  thread_messages: DecryptedThreadMessage[];
  thread_expand_state: {
    all_expanded: boolean;
    all_collapsed: boolean;
    has_unread: boolean;
  };
  thread_list_ref: React.RefObject<ThreadMessagesListRef | null>;
  email: DecryptedEmail;
  mail_item: MailItem | null;
  on_pin_toggle: () => void;
  on_archive: () => void;
  is_archived?: boolean;
  on_unarchive?: () => void;
  on_trash: () => void;
  on_read_toggle: () => void;
  on_spam?: () => void;
  on_not_spam?: () => void;
  on_report_phishing?: () => void;
  is_phishing_reported?: boolean;
  is_spam?: boolean;
  on_print: () => void;
  on_unsubscribe: () => void;
  on_snooze?: () => void;
  on_block_sender_on_alias?: () => void;
  show_block_sender_on_alias?: boolean;
  folders?: { id: string; name: string; color: string; depth?: number }[];
  on_folder_toggle?: (folder_id: string) => void;
  on_move_out_of_bin?: () => void;
  can_go_prev?: boolean;
  can_go_next?: boolean;
  on_navigate_prev?: () => void;
  on_navigate_next?: () => void;
  current_index?: number;
  total_count?: number;
  button_size?: string;
  button_px?: number;
  icon_size?: string;
  dropdown_align?: "start" | "end";
  spread_layout?: boolean;
  show_nav?: boolean;
  show_pin?: boolean;
  show_read_toggle?: boolean;
  labels?: MessageLabels;
}

export function ViewerToolbarActions({
  is_pinned,
  is_pin_loading,
  is_archive_loading,
  is_trash_loading,
  is_spam_loading,
  is_read,
  thread_messages,
  thread_expand_state,
  thread_list_ref,
  email,
  mail_item,
  on_pin_toggle,
  on_archive,
  is_archived = false,
  on_unarchive,
  on_trash,
  on_read_toggle,
  on_spam,
  on_not_spam,
  on_report_phishing,
  is_phishing_reported = false,
  is_spam,
  on_print,
  on_unsubscribe,
  on_snooze,
  on_block_sender_on_alias,
  show_block_sender_on_alias = false,
  folders = [],
  on_folder_toggle,
  on_move_out_of_bin,
  button_size = "h-9 w-9",
  button_px,
  icon_size = "w-5 h-5",
  dropdown_align = "end",
  spread_layout = false,
  show_nav = false,
  show_pin = true,
  show_read_toggle,
  can_go_prev,
  can_go_next,
  on_navigate_prev,
  on_navigate_next,
  current_index,
  total_count,
  labels,
}: ViewerToolbarActionsProps): React.ReactElement {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const { button_ref, more_ref, open_picker, keep_focus_in_picker, picker } =
    use_label_picker(labels);
  const is_advanced = preferences.viewer_toolbar_mode === "advanced";
  const show_category_move =
    preferences.inbox_categories_enabled !== false &&
    can_move_to_category(mail_item);
  const inline_read_toggle = show_read_toggle ?? is_advanced;
  const has_expand_toggle = thread_messages.length > 1;
  const collapse_order = [
    is_advanced && "move",
    is_advanced && on_snooze && "snooze",
    labels && "labels",
    inline_read_toggle && "read",
    has_expand_toggle && "expand",
    show_pin && "pin",
    ((is_spam && on_not_spam) || on_spam) && "spam",
    "archive",
    "trash",
  ].filter(Boolean) as ToolbarActionId[];
  const hidden_count = use_toolbar_fit(
    more_ref,
    collapse_order.length,
    [...collapse_order, current_index, total_count, app_locale()].join("|"),
  );
  const hidden_actions = new Set(collapse_order.slice(0, hidden_count));
  const btn_style = button_px
    ? {
        width: button_px,
        height: button_px,
        minWidth: button_px,
        minHeight: button_px,
      }
    : undefined;

  const muted_style = btn_style
    ? { ...btn_style, color: "var(--text-muted)" }
    : { color: "var(--text-muted)" };
  const btn_common = `flex-shrink-0 rounded-full ${button_size}`;
  const btn_base = `${btn_common} hover:!text-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)]`;
  const btn_trash = btn_base;
  const btn_spam = btn_base;
  const thread_message_count = thread_messages.length;
  const archive_label =
    thread_message_count > 1
      ? t("mail.archive_conversation_count", { count: thread_message_count })
      : t("mail.archive_action");
  const is_trashed_item = mail_item
    ? is_mail_item_in_trash(mail_item)
    : email?.is_trashed === true;
  const trash_label = is_trashed_item
    ? t("mail.delete_permanently")
    : thread_message_count > 1
      ? t("mail.move_conversation_to_trash_count", {
          count: thread_message_count,
        })
      : t("mail.move_to_trash");

  const assigned_folder_tokens = (mail_item?.folders ?? []).map((f) => f.token);
  const is_bin_item = is_trashed_item || !!is_spam;
  const can_move_to_inbox = is_bin_item
    ? !!on_move_out_of_bin
    : assigned_folder_tokens.length > 0 && !is_archived && !!on_folder_toggle;

  const move_to_inbox = () => {
    if (is_bin_item) {
      on_move_out_of_bin?.();

      return;
    }
    if (is_archived) {
      on_unarchive?.();

      return;
    }
    if (!on_folder_toggle) return;
    assigned_folder_tokens.forEach((token) => on_folder_toggle(token));
  };

  const move_targets = system_move_targets(
    resolve_mail_location({
      is_trashed: is_trashed_item,
      is_spam: !!is_spam,
      is_archived,
      in_custom_folder: assigned_folder_tokens.length > 0,
      is_sent_item: mail_item?.item_type === "sent",
    }),
    {
      inbox: can_move_to_inbox || (is_archived && !!on_unarchive),
      archive: true,
      spam: !!on_spam,
      trash: true,
    },
  );
  const show_folder_targets = folders.length > 0 && !!on_folder_toggle;
  const show_move_menu = move_targets.length > 0 || show_folder_targets;

  const run_move_target = (target: SystemMoveTarget): void => {
    if (target === "archive") on_archive();
    else if (target === "spam") on_spam?.();
    else if (target === "trash") on_trash();
    else move_to_inbox();
  };

  const move_target_icon = (target: SystemMoveTarget): React.ReactElement => {
    const class_name = "me-2 h-4 w-4 flex-shrink-0";

    if (target === "archive") return <ArchiveBoxIcon className={class_name} />;
    if (target === "spam") return <ReportSpamIcon className={class_name} />;
    if (target === "trash") return <TrashIcon className={class_name} />;

    return <InboxIcon className={class_name} />;
  };

  const move_menu_items = (
    <>
      {move_targets.map((target) => (
        <DropdownMenuItem key={target} onSelect={() => run_move_target(target)}>
          {move_target_icon(target)}
          <span className="truncate">
            {t(SYSTEM_MOVE_TARGET_LABEL_KEYS[target])}
          </span>
        </DropdownMenuItem>
      ))}
      {move_targets.length > 0 && show_folder_targets && (
        <DropdownMenuSeparator />
      )}
      {show_folder_targets &&
        on_folder_toggle &&
        folders.map((folder) => {
          const current_folders = mail_item?.folders || [];
          const is_current = current_folders.some((f) => f.token === folder.id);

          return (
            <DropdownMenuItem
              key={folder.id}
              onSelect={(e) => {
                e.preventDefault();
                on_folder_toggle(folder.id);
              }}
            >
              {folder.depth ? (
                <span
                  aria-hidden="true"
                  className="flex-shrink-0"
                  style={{ width: folder_option_indent(folder.depth) }}
                />
              ) : null}
              <MenuFolderIcon
                aria-hidden="true"
                className="w-4 h-4 flex-shrink-0 me-2"
                style={{ color: folder.color || "#3b82f6" }}
              />
              <span className="truncate">{folder.name}</span>
              {is_current && (
                <CheckIcon className="ms-auto h-3 w-3 flex-shrink-0" />
              )}
            </DropdownMenuItem>
          );
        })}
    </>
  );

  const toggle_thread_expansion = () => {
    if (thread_expand_state.all_expanded) {
      thread_list_ref.current?.collapse_all();
    } else {
      thread_list_ref.current?.expand_all();
    }
  };

  const collapse_expand_button =
    has_expand_toggle && !hidden_actions.has("expand") ? (
      <Tooltip
        tip={
          thread_expand_state.all_expanded
            ? t("common.collapse_all")
            : t("common.expand_all")
        }
      >
        <Button
          aria-label={
            thread_expand_state.all_expanded
              ? t("common.collapse_all")
              : t("common.expand_all")
          }
          className={btn_base}
          size="icon"
          style={muted_style}
          variant="ghost"
          onClick={toggle_thread_expansion}
        >
          {thread_expand_state.all_expanded ? (
            <ChevronDoubleUpIcon className={icon_size} />
          ) : (
            <ChevronDoubleDownIcon className={icon_size} />
          )}
        </Button>
      </Tooltip>
    ) : null;

  const nav_buttons =
    (spread_layout || show_nav) && (on_navigate_prev || on_navigate_next) ? (
      <div className="flex h-8 flex-shrink-0 select-none items-center rounded-full bg-[var(--aster-field-bg)]">
        <Tooltip tip={t("mail.shortcut_previous_email")}>
          <Button
            aria-label={t("mail.shortcut_previous_email")}
            aria-disabled={!can_go_prev}
            className={`flex-shrink-0 h-8 w-8 rounded-full ${can_go_prev ? "hover:!text-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)]" : "opacity-40 cursor-default"}`}
            size="icon"
            style={muted_style}
            tabIndex={can_go_prev ? undefined : -1}
            variant="ghost"
            onClick={() => {
              if (can_go_prev) on_navigate_prev?.();
            }}
          >
            <ChevronLeftIcon className="h-4 w-4 rtl:-scale-x-100" />
          </Button>
        </Tooltip>
        {current_index != null && total_count != null && total_count > 0 && (
          <span className="tabular-nums whitespace-nowrap px-1 text-[13px] font-medium text-[var(--text-secondary)]">
            {(current_index + 1).toLocaleString(app_locale())} {t("common.of")}{" "}
            {total_count.toLocaleString(app_locale())}
          </span>
        )}
        <Tooltip tip={t("mail.shortcut_next_email")}>
          <Button
            aria-label={t("mail.shortcut_next_email")}
            aria-disabled={!can_go_next}
            className={`flex-shrink-0 h-8 w-8 rounded-full ${can_go_next ? "hover:!text-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)]" : "opacity-40 cursor-default"}`}
            size="icon"
            style={muted_style}
            tabIndex={can_go_next ? undefined : -1}
            variant="ghost"
            onClick={() => {
              if (can_go_next) on_navigate_next?.();
            }}
          >
            <ChevronRightIcon className="h-4 w-4 rtl:-scale-x-100" />
          </Button>
        </Tooltip>
      </div>
    ) : null;

  return (
    <>
      {show_pin && !hidden_actions.has("pin") && (
        <Tooltip tip={is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}>
          <Button
            aria-label={is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}
            className={`${btn_common} ${is_pinned ? "!text-[var(--accent-color)] bg-[color-mix(in_srgb,var(--accent-color)_12%,transparent)]" : "hover:!text-[var(--accent-color)] hover:bg-[color-mix(in_srgb,var(--accent-color)_12%,transparent)]"}`}
            disabled={is_pin_loading}
            size="icon"
            style={is_pinned ? btn_style : muted_style}
            variant="ghost"
            onClick={on_pin_toggle}
          >
            <PinIcon
              className={`${icon_size} ${is_pinned ? "-rotate-[38deg]" : ""}`}
              filled
            />
          </Button>
        </Tooltip>
      )}

      {hidden_actions.has("archive") ? null : is_archived && on_unarchive ? (
        <Tooltip tip={t("mail.move_to_inbox")}>
          <Button
            aria-label={t("mail.move_to_inbox")}
            className={btn_base}
            disabled={is_archive_loading}
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={on_unarchive}
          >
            <InboxIcon className={icon_size} />
          </Button>
        </Tooltip>
      ) : (
        <Tooltip tip={archive_label}>
          <Button
            aria-label={archive_label}
            className={btn_base}
            disabled={is_archive_loading}
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={on_archive}
          >
            <ArchiveBoxIcon className={icon_size} />
          </Button>
        </Tooltip>
      )}

      {hidden_actions.has("spam") ? null : is_spam && on_not_spam ? (
        <Tooltip
          tip={`${t("mail.not_spam")} - ${t("mail.not_spam_reports_domains")}`}
        >
          <Button
            aria-label={t("mail.not_spam")}
            className={btn_base}
            disabled={is_spam_loading}
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={on_not_spam}
          >
            <NotSpamIcon className={icon_size} />
          </Button>
        </Tooltip>
      ) : on_spam ? (
        <Tooltip tip={t("mail.report_spam")}>
          <Button
            aria-label={t("mail.report_spam")}
            className={btn_spam}
            disabled={is_spam_loading}
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={on_spam}
          >
            <ReportSpamIcon className={icon_size} />
          </Button>
        </Tooltip>
      ) : null}

      {!hidden_actions.has("trash") && (
        <Tooltip tip={trash_label}>
          <Button
            aria-label={trash_label}
            className={btn_trash}
            disabled={is_trash_loading}
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={on_trash}
          >
            <TrashIcon className={icon_size} />
          </Button>
        </Tooltip>
      )}

      {inline_read_toggle && !hidden_actions.has("read") && (
        <Tooltip
          tip={is_read ? t("mail.mark_as_unread") : t("mail.mark_as_read")}
        >
          <Button
            aria-label={
              is_read ? t("mail.mark_as_unread") : t("mail.mark_as_read")
            }
            className={btn_base}
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={on_read_toggle}
          >
            <ReadToggleIcon className={icon_size} is_read={is_read} />
          </Button>
        </Tooltip>
      )}

      {labels && !hidden_actions.has("labels") && (
        <Tooltip tip={t("common.labels")}>
          <Button
            ref={button_ref}
            aria-label={t("common.labels")}
            className={btn_base}
            data-testid="viewer-labels-button"
            size="icon"
            style={muted_style}
            variant="ghost"
            onClick={open_picker}
          >
            <TagIcon className={icon_size} />
          </Button>
        </Tooltip>
      )}

      {is_advanced && (
        <>
          {on_snooze && !hidden_actions.has("snooze") && (
            <Tooltip tip={t("mail.snooze")}>
              <Button
                aria-label={t("mail.snooze")}
                className={btn_base}
                size="icon"
                style={muted_style}
                variant="ghost"
                onClick={on_snooze}
              >
                <ClockIcon className={icon_size} />
              </Button>
            </Tooltip>
          )}

          {hidden_actions.has("move") ? null : show_move_menu ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label={t("mail.move_to")}
                  className={btn_base}
                  size="icon"
                  style={muted_style}
                  title={t("mail.move_to")}
                  variant="ghost"
                >
                  <FolderIcon className={icon_size} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {move_menu_items}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Tooltip tip={t("mail.move_to")}>
              <Button
                aria-label={t("mail.move_to")}
                disabled
                className={btn_base}
                size="icon"
                style={muted_style}
                variant="ghost"
              >
                <FolderIcon className={icon_size} />
              </Button>
            </Tooltip>
          )}
        </>
      )}

      {!spread_layout && collapse_expand_button}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={more_ref}
            className={`flex-shrink-0 ${button_size} hover:!text-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)]`}
            size="icon"
            style={muted_style}
            title={t("common.more")}
            variant="ghost"
          >
            <EllipsisHorizontalIcon className={icon_size} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align={dropdown_align}
          className="min-w-48"
          onCloseAutoFocus={keep_focus_in_picker}
        >
          <DropdownMenuItem onClick={on_read_toggle}>
            {is_read ? (
              <>
                <MarkUnreadIcon className="w-4 h-4 me-2" />
                {t("mail.mark_as_unread")}
              </>
            ) : (
              <>
                <MarkReadIcon className="w-4 h-4 me-2" />
                {t("mail.mark_as_read")}
              </>
            )}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={on_pin_toggle}>
            <PinIcon
              className={`w-4 h-4 me-2 ${is_pinned ? "-rotate-[38deg] text-[var(--accent-color)]" : ""}`}
              filled
            />
            {is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}
          </DropdownMenuItem>
          {hidden_actions.has("snooze") && on_snooze && (
            <DropdownMenuItem onSelect={on_snooze}>
              <ClockIcon className="w-4 h-4 me-2" />
              {t("mail.snooze")}
            </DropdownMenuItem>
          )}
          {hidden_actions.has("expand") && (
            <DropdownMenuItem onSelect={toggle_thread_expansion}>
              {thread_expand_state.all_expanded ? (
                <ChevronDoubleUpIcon className="w-4 h-4 me-2" />
              ) : (
                <ChevronDoubleDownIcon className="w-4 h-4 me-2" />
              )}
              {thread_expand_state.all_expanded
                ? t("common.collapse_all")
                : t("common.expand_all")}
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          {hidden_actions.has("archive") && (
            <DropdownMenuItem
              disabled={is_archive_loading}
              onSelect={is_archived && on_unarchive ? on_unarchive : on_archive}
            >
              {is_archived && on_unarchive ? (
                <InboxIcon className="w-4 h-4 me-2" />
              ) : (
                <ArchiveBoxIcon className="w-4 h-4 me-2" />
              )}
              {is_archived && on_unarchive
                ? t("mail.move_to_inbox")
                : archive_label}
            </DropdownMenuItem>
          )}
          {is_spam && on_not_spam ? (
            <DropdownMenuItem
              disabled={is_spam_loading}
              title={t("mail.not_spam_reports_domains")}
              onClick={on_not_spam}
            >
              <NotSpamIcon className="w-4 h-4 me-2" />
              {t("mail.not_spam")}
            </DropdownMenuItem>
          ) : on_spam ? (
            <DropdownMenuItem
              className="text-amber-600 dark:text-amber-400"
              disabled={is_spam_loading}
              onClick={on_spam}
            >
              <ReportSpamIcon className="w-4 h-4 me-2" />
              {t("mail.report_spam")}
            </DropdownMenuItem>
          ) : null}
          {on_report_phishing && (
            <DropdownMenuItem
              className="text-red-600 dark:text-red-400"
              disabled={is_phishing_reported}
              onClick={on_report_phishing}
            >
              <ReportPhishingIcon className="w-4 h-4 me-2" />
              {is_phishing_reported
                ? t("common.reported_as_phishing")
                : t("common.report_phishing")}
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            className={
              is_trashed_item ||
              (!(on_spam && !(is_spam && on_not_spam)) && !on_report_phishing)
                ? "text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                : undefined
            }
            disabled={is_trash_loading}
            onClick={on_trash}
          >
            <TrashIcon className="w-4 h-4 me-2" />
            {trash_label}
          </DropdownMenuItem>
          {show_move_menu && (
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <FolderIcon className="w-4 h-4 me-2" />
                {t("mail.move_to")}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-48">
                {move_menu_items}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          )}
          {labels && (
            <DropdownMenuItem onSelect={open_picker}>
              <TagIcon className="w-4 h-4 me-2" />
              {t("common.labels")}
            </DropdownMenuItem>
          )}
          {show_category_move && mail_item && (
            <CategoryMoveDropdownSub
              on_select={(category) => {
                void move_items_to_category(
                  [
                    mail_item_move_item(
                      mail_item,
                      email?.sender_email,
                      email?.sender_verification,
                    ),
                  ],
                  category,
                  { t, custom_categories: preferences.custom_categories },
                );
              }}
              source={mail_item}
            />
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={on_print}>
            <PrinterIcon className="w-4 h-4 me-2" />
            {t("mail.print")}
          </DropdownMenuItem>
          {thread_messages.length > 1 && thread_expand_state.has_unread && (
            <DropdownMenuItem
              onClick={() => thread_list_ref.current?.mark_all_read()}
            >
              <MarkReadIcon className="w-4 h-4 me-2" />
              {t("mail.mark_all_read")}
            </DropdownMenuItem>
          )}
          {email.unsubscribe_info?.has_unsubscribe && (
            <DropdownMenuItem onClick={on_unsubscribe}>
              <XMarkIcon className="w-4 h-4 me-2" />
              {t("mail.unsubscribe")}
            </DropdownMenuItem>
          )}
          {show_block_sender_on_alias && on_block_sender_on_alias && (
            <DropdownMenuItem onClick={on_block_sender_on_alias}>
              <NoSymbolIcon className="w-4 h-4 me-2" />
              {t("mail.block_sender_on_alias")}
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() =>
              update_preference(
                "viewer_toolbar_mode",
                is_advanced ? "simple" : "advanced",
                true,
              )
            }
          >
            <AdjustmentsHorizontalIcon className="w-4 h-4 me-2" />
            {is_advanced
              ? t("common.switch_to_simple")
              : t("common.switch_to_advanced")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {spread_layout && <div data-toolbar-space className="flex-1" />}

      {spread_layout && collapse_expand_button}

      {nav_buttons}

      {picker}
    </>
  );
}
