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
import { LabelMenuIcon } from "@/components/ui/email_tag";
import type { InboxEmail, EmailCategory } from "@/types/email";

import {
  useState,
  useCallback,
  useRef,
  memo,
  useSyncExternalStore,
} from "react";
import {
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  FolderPlusIcon,
  FolderIcon,
  TagIcon,
  PlusIcon,
  ArchiveBoxIcon,
  TrashIcon,
  PrinterIcon,
  InboxIcon,
  ArrowPathIcon,
  ClockIcon,
  CalendarIcon,
  Squares2X2Icon,
  MagnifyingGlassIcon,
  ArrowTopRightOnSquareIcon,
  PaperClipIcon,
} from "@heroicons/react/24/solid";
import { CheckIcon } from "@heroicons/react/16/solid";

import {
  MarkReadIcon,
  MarkUnreadIcon,
} from "@/components/email/read_state_icons";
import {
  NotSpamIcon,
  ReportPhishingIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import { PinIcon } from "@/components/common/icons";
import { category_icon } from "@/data/category_icons";
import { use_i18n } from "@/lib/i18n/context";
import { use_forward_as_attachment } from "@/components/compose/use_forward_as_attachment";
import {
  get_active_tab_options,
  get_version as get_category_index_version,
  subscribe as subscribe_category_index,
} from "@/services/category_index";
import { displayed_category } from "@/services/effective_category";
import { can_move_to_category } from "@/components/email/inbox/category_move";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context_menu";
import { compute_snooze_target } from "@/utils/snooze_targets";
import { is_tauri_env } from "@/services/api/client/helpers";
import { folder_option_indent } from "@/hooks/use_folders/tree";
import { open_create_tag_modal } from "@/components/tags/create_tag_modal_host";
import { tag_option_indent } from "@/hooks/tag_tree";
import { safe_sender_name } from "@/lib/sender_trust_store";
import {
  SYSTEM_MOVE_TARGET_LABEL_KEYS,
  resolve_mail_location,
  system_move_targets,
  type SystemMoveTarget,
} from "@/lib/system_move_targets";
import { can_report_phishing } from "@/components/email/viewer_shared/report_phishing";

interface FolderOption {
  id: string;
  name: string;
  color: string;
  is_assigned?: boolean;
  depth?: number;
}

interface TagOption {
  icon?: string | null;
  tag_token: string;
  name: string;
  color: string;
  depth?: number;
  is_assigned: boolean;
}

export interface ContextMenuSelectionScope {
  count: number;
  is_all_mode: boolean;
  has_unread: boolean;
  has_read: boolean;
}

export interface EmailContextMenuContentProps {
  email: InboxEmail;
  selection?: ContextMenuSelectionScope;
  folders?: FolderOption[];
  tags?: TagOption[];
  current_view?: string;
  on_reply?: () => void;
  on_reply_all?: () => void;
  on_forward?: () => void;
  on_find_from_sender?: () => void;
  on_open_in_new_window?: () => void;
  on_toggle_read?: () => void;
  on_mark_read?: () => void;
  on_mark_unread?: () => void;
  on_toggle_pin?: () => void;
  on_snooze?: (snooze_until: Date) => Promise<boolean | void>;
  on_custom_snooze?: () => void;
  on_unsnooze?: () => Promise<void>;
  on_archive?: () => void;
  on_spam?: () => void;
  on_delete?: () => void;
  on_print?: () => void;
  on_folder_toggle?: (folder_id: string) => void;
  on_tag_toggle?: (tag_token: string) => void;
  on_move_to_inbox?: () => void;
  on_restore?: () => void;
  on_mark_not_spam?: () => void;
  on_report_phishing?: () => void;
  on_category_change?: (category: EmailCategory) => void;
  categories_enabled?: boolean;
  disabled?: boolean;
}

interface EmailContextMenuProps extends EmailContextMenuContentProps {
  children: React.ReactNode;
}

function EmailContextMenuContentInner({
  email,
  selection,
  folders = [],
  tags = [],
  current_view = "inbox",
  on_reply,
  on_reply_all,
  on_forward,
  on_find_from_sender,
  on_open_in_new_window,
  on_toggle_read,
  on_mark_read,
  on_mark_unread,
  on_toggle_pin,
  on_snooze,
  on_custom_snooze,
  on_unsnooze,
  on_archive,
  on_spam,
  on_delete,
  on_print,
  on_folder_toggle,
  on_tag_toggle,
  on_move_to_inbox,
  on_restore,
  on_mark_not_spam,
  on_report_phishing,
  on_category_change,
  categories_enabled = false,
  disabled = false,
}: EmailContextMenuContentProps): React.ReactElement {
  const { t } = use_i18n();
  const forward_mail_as_attachment = use_forward_as_attachment();
  const [loading_action, set_loading_action] = useState<string | null>(null);

  useSyncExternalStore(subscribe_category_index, get_category_index_version);

  const handle_action = useCallback(
    async (action_name: string, handler?: () => void | Promise<void>) => {
      if (!handler || disabled) return;
      set_loading_action(action_name);
      try {
        await handler();
      } finally {
        set_loading_action(null);
      }
    },
    [disabled],
  );

  const is_selection = !!selection;
  const supports_id_scope = !selection || !selection.is_all_mode;
  const is_trash = current_view === "trash" || email.is_trashed;
  const is_spam = current_view === "spam" || email.is_spam;
  const is_archive = current_view === "archive" || email.is_archived;
  const is_sent = current_view === "sent";
  const is_drafts = current_view === "drafts";
  const is_scheduled = current_view === "scheduled";
  const show_report_spam =
    !is_trash &&
    !is_spam &&
    !is_drafts &&
    !is_scheduled &&
    !is_sent &&
    email.item_type !== "sent" &&
    !!on_spam;
  const show_report_phishing =
    !is_drafts &&
    !is_scheduled &&
    !is_sent &&
    (is_selection || can_report_phishing(email.item_type)) &&
    !!on_report_phishing;
  const has_colored_item = show_report_spam || show_report_phishing;

  const show_find_from_sender =
    !is_selection &&
    !!on_find_from_sender &&
    !!email.sender_email &&
    !is_drafts &&
    !is_scheduled &&
    !is_sent &&
    email.item_type !== "sent";
  const show_open_in_new_window =
    !is_selection &&
    !!on_open_in_new_window &&
    !is_drafts &&
    !is_scheduled &&
    !is_tauri_env();

  const email_folders = email.folders || [];
  const current_folder_id =
    email_folders.length > 0 ? email_folders[0].folder_token : "";

  const assigned_folder_ids = selection
    ? folders.filter((folder) => folder.is_assigned).map((folder) => folder.id)
    : current_folder_id
      ? [current_folder_id]
      : [];
  const is_bin = is_trash || is_spam;
  const show_category_menu =
    categories_enabled &&
    !!on_category_change &&
    !is_trash &&
    !is_spam &&
    !is_sent &&
    !is_archive &&
    !is_drafts &&
    !is_scheduled &&
    (is_selection || can_move_to_category(email)) &&
    get_active_tab_options().length > 1;
  const can_move_out_of_bin =
    is_bin && !!on_move_to_inbox && !is_drafts && !is_scheduled;
  const can_move_to_inbox =
    can_move_out_of_bin ||
    (assigned_folder_ids.length > 0 &&
      !!on_folder_toggle &&
      !is_bin &&
      !is_archive &&
      !is_drafts &&
      !is_scheduled);
  const can_move_archived_to_inbox = is_archive && !!on_move_to_inbox;
  const show_folder_targets =
    supports_id_scope &&
    folders.length > 0 &&
    !!on_folder_toggle &&
    !is_drafts &&
    !is_scheduled;
  const move_targets = system_move_targets(
    resolve_mail_location({
      current_view,
      is_trashed: email.is_trashed,
      is_spam: email.is_spam,
      is_archived: email.is_archived,
      in_custom_folder: assigned_folder_ids.length > 0,
      is_sent_item: email.item_type === "sent",
    }),
    {
      inbox:
        can_move_out_of_bin ||
        can_move_archived_to_inbox ||
        (can_move_to_inbox && supports_id_scope),
      archive: !!on_archive,
      spam: !!on_spam,
      trash: !!on_delete,
    },
  );
  const show_move_menu = move_targets.length > 0 || show_folder_targets;

  const run_move_target = (target: SystemMoveTarget): void => {
    if (target === "archive") {
      void handle_action("archive", on_archive);

      return;
    }
    if (target === "spam") {
      void handle_action("spam", on_spam);

      return;
    }
    if (target === "trash") {
      void handle_action("delete", on_delete);

      return;
    }
    if (can_move_out_of_bin || can_move_archived_to_inbox) {
      void handle_action("move_inbox", on_move_to_inbox);

      return;
    }
    if (!on_folder_toggle) return;
    assigned_folder_ids.forEach((folder_id) => on_folder_toggle(folder_id));
  };

  const move_target_icon = (target: SystemMoveTarget): React.ReactElement => {
    const class_name = "me-2 h-4 w-4 flex-shrink-0";

    if (target === "archive") return <ArchiveBoxIcon className={class_name} />;
    if (target === "spam") return <ReportSpamIcon className={class_name} />;
    if (target === "trash") return <TrashIcon className={class_name} />;

    return <InboxIcon className={class_name} />;
  };

  return (
    <ContextMenuContent className="min-w-56">
      {selection && (
        <>
          <ContextMenuLabel className="text-xs font-medium text-txt-muted">
            {selection.is_all_mode
              ? t("mail.menu_applies_to_all", {
                  count: selection.count,
                })
              : t("mail.menu_applies_to_selection", {
                  count: selection.count,
                })}
          </ContextMenuLabel>
          <ContextMenuSeparator />
        </>
      )}

      {!is_selection && on_reply && !is_sent && !is_drafts && !is_scheduled && (
        <ContextMenuItem
          disabled={loading_action === "reply"}
          onClick={() => handle_action("reply", on_reply)}
        >
          <ArrowUturnLeftIcon className="stroke-current stroke-[0.75] me-2 h-4 w-4 rtl:-scale-x-100" />
          {t("mail.reply")}
        </ContextMenuItem>
      )}

      {!is_selection &&
        on_reply_all &&
        !is_sent &&
        !is_drafts &&
        !is_scheduled && (
          <ContextMenuItem
            disabled={loading_action === "reply_all"}
            onClick={() => handle_action("reply_all", on_reply_all)}
          >
            <svg
              className="me-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13 15L7 9m0 0l6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t("mail.reply_all")}
          </ContextMenuItem>
        )}

      {!is_selection && on_forward && !is_drafts && !is_scheduled && (
        <ContextMenuItem
          disabled={loading_action === "forward"}
          onClick={() => handle_action("forward", on_forward)}
        >
          <ArrowUturnRightIcon className="stroke-current stroke-[0.75] me-2 h-4 w-4 rtl:-scale-x-100" />
          {t("mail.forward")}
        </ContextMenuItem>
      )}

      {!is_selection && on_forward && !is_drafts && !is_scheduled && (
        <ContextMenuItem
          disabled={loading_action === "forward_as_attachment"}
          onClick={() =>
            handle_action("forward_as_attachment", () =>
              forward_mail_as_attachment([email.id]),
            )
          }
        >
          <PaperClipIcon className="stroke-current stroke-[0.75] me-2 h-4 w-4" />
          {t("mail.forward_as_attachment")}
        </ContextMenuItem>
      )}

      {!is_selection &&
        (on_reply || on_forward) &&
        !is_sent &&
        !is_drafts &&
        !is_scheduled && <ContextMenuSeparator />}

      {!is_selection && on_toggle_read && !is_drafts && !is_scheduled && (
        <ContextMenuItem
          disabled={loading_action === "read"}
          onClick={() => handle_action("read", on_toggle_read)}
        >
          {email.is_read ? (
            <>
              <MarkUnreadIcon className="me-2 h-4 w-4" />
              {t("mail.mark_as_unread")}
            </>
          ) : (
            <>
              <MarkReadIcon className="me-2 h-4 w-4" />
              {t("mail.mark_as_read")}
            </>
          )}
        </ContextMenuItem>
      )}

      {selection && on_mark_read && selection.has_unread && (
        <ContextMenuItem
          disabled={loading_action === "mark_read"}
          onClick={() => handle_action("mark_read", on_mark_read)}
        >
          <MarkReadIcon className="me-2 h-4 w-4" />
          {t("mail.mark_as_read")}
        </ContextMenuItem>
      )}

      {selection && on_mark_unread && selection.has_read && (
        <ContextMenuItem
          disabled={loading_action === "mark_unread"}
          onClick={() => handle_action("mark_unread", on_mark_unread)}
        >
          <MarkUnreadIcon className="me-2 h-4 w-4" />
          {t("mail.mark_as_unread")}
        </ContextMenuItem>
      )}

      {!is_selection && on_toggle_pin && !is_drafts && !is_scheduled && (
        <ContextMenuItem
          disabled={loading_action === "pin"}
          onClick={() => handle_action("pin", on_toggle_pin)}
        >
          <PinIcon
            className={`me-2 h-4 w-4 ${email.is_pinned ? "-rotate-[38deg] text-[var(--accent-color)]" : ""}`}
            filled
          />
          {email.is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}
        </ContextMenuItem>
      )}

      {!is_selection &&
        !is_drafts &&
        !is_scheduled &&
        !is_trash &&
        email.snoozed_until &&
        on_unsnooze && (
          <ContextMenuItem
            disabled={loading_action === "unsnooze"}
            onClick={() => handle_action("unsnooze", on_unsnooze)}
          >
            <ClockIcon className="me-2 h-4 w-4" />
            {t("mail.unsnooze")}
          </ContextMenuItem>
        )}

      {supports_id_scope &&
        !is_drafts &&
        !is_scheduled &&
        !is_trash &&
        (is_selection || !email.snoozed_until) &&
        on_snooze && (
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <ClockIcon className="me-2 h-4 w-4" />
              {t("mail.snooze")}
            </ContextMenuSubTrigger>
            <ContextMenuSubContent className="min-w-48">
              <ContextMenuItem
                onClick={() => {
                  handle_action("snooze", async () => {
                    await on_snooze(compute_snooze_target("later_today"));
                  });
                }}
              >
                {t("mail.later_today_snooze")}
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => {
                  handle_action("snooze", async () => {
                    await on_snooze(compute_snooze_target("tomorrow"));
                  });
                }}
              >
                {t("mail.tomorrow_snooze")}
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => {
                  handle_action("snooze", async () => {
                    await on_snooze(compute_snooze_target("this_weekend"));
                  });
                }}
              >
                {t("mail.this_weekend_snooze")}
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => {
                  handle_action("snooze", async () => {
                    await on_snooze(compute_snooze_target("next_week"));
                  });
                }}
              >
                {t("mail.next_week_snooze")}
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => {
                  handle_action("snooze", async () => {
                    await on_snooze(compute_snooze_target("next_month"));
                  });
                }}
              >
                {t("common.next_month")}
              </ContextMenuItem>
              {on_custom_snooze && (
                <>
                  <ContextMenuSeparator />
                  <ContextMenuItem onClick={on_custom_snooze}>
                    <CalendarIcon className="me-2 h-4 w-4" />
                    {t("mail.pick_date_time")}
                  </ContextMenuItem>
                </>
              )}
            </ContextMenuSubContent>
          </ContextMenuSub>
        )}

      {(show_move_menu ||
        (supports_id_scope && on_tag_toggle && !is_drafts && !is_scheduled) ||
        show_category_menu ||
        ((is_archive || is_trash) && on_move_to_inbox)) && (
        <ContextMenuSeparator />
      )}

      {show_move_menu && (
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <FolderPlusIcon className="me-2 h-4 w-4" />
            {t("mail.move_to")}
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            {move_targets.map((target) => (
              <ContextMenuItem
                key={target}
                onSelect={() => run_move_target(target)}
              >
                {move_target_icon(target)}
                <span className="truncate">
                  {t(SYSTEM_MOVE_TARGET_LABEL_KEYS[target])}
                </span>
              </ContextMenuItem>
            ))}
            {move_targets.length > 0 && show_folder_targets && (
              <ContextMenuSeparator />
            )}
            {show_folder_targets &&
              on_folder_toggle &&
              folders.map((folder) => (
                <ContextMenuItem
                  key={folder.id}
                  onSelect={() => on_folder_toggle(folder.id)}
                >
                  {folder.depth ? (
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0"
                      style={{ width: folder_option_indent(folder.depth) }}
                    />
                  ) : null}
                  <FolderIcon
                    aria-hidden="true"
                    className="me-2 h-4 w-4 flex-shrink-0"
                    style={{ color: folder.color || "#3b82f6" }}
                  />
                  <span className="truncate">{folder.name}</span>
                  {(selection
                    ? folder.is_assigned
                    : current_folder_id === folder.id) && (
                    <CheckIcon className="ms-auto h-3 w-3 flex-shrink-0" />
                  )}
                </ContextMenuItem>
              ))}
          </ContextMenuSubContent>
        </ContextMenuSub>
      )}

      {supports_id_scope && on_tag_toggle && !is_drafts && !is_scheduled && (
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <TagIcon className="me-2 h-4 w-4" />
            {t("common.labels")}
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            {tags.map((tag) => (
              <ContextMenuItem
                key={tag.tag_token}
                onSelect={(e) => {
                  e.preventDefault();
                  on_tag_toggle(tag.tag_token);
                }}
              >
                {tag.depth ? (
                  <span
                    aria-hidden="true"
                    className="flex-shrink-0"
                    style={{ width: tag_option_indent(tag.depth) }}
                  />
                ) : null}
                <LabelMenuIcon
                  icon={tag.icon}
                  color={tag.color}
                  className="me-2"
                />
                <span className="truncate">{tag.name}</span>
                {tag.is_assigned && (
                  <CheckIcon className="ms-auto h-3 w-3 flex-shrink-0" />
                )}
              </ContextMenuItem>
            ))}
            {tags.length > 0 && <ContextMenuSeparator />}
            <ContextMenuItem onSelect={() => open_create_tag_modal()}>
              <PlusIcon className="me-2 h-4 w-4" />
              {t("common.create_new_label")}
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      )}

      {show_category_menu && on_category_change && (
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Squares2X2Icon className="me-2 h-4 w-4" />
            {t("mail.move_to_category")}
          </ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-48">
            {get_active_tab_options().map(({ id, icon, label_key, name }) => {
              const Icon = category_icon(
                icon,
                !selection && displayed_category(email) === id,
              );

              return (
                <ContextMenuItem
                  key={id}
                  onSelect={() => on_category_change(id as EmailCategory)}
                >
                  <Icon className="me-2 h-4 w-4 flex-shrink-0" />
                  <span className="truncate">
                    {label_key ? t(label_key) : (name ?? id)}
                  </span>
                  {!selection && displayed_category(email) === id && (
                    <CheckIcon className="ms-auto h-3 w-3 flex-shrink-0" />
                  )}
                </ContextMenuItem>
              );
            })}
          </ContextMenuSubContent>
        </ContextMenuSub>
      )}

      {(is_archive || is_trash) && on_move_to_inbox && (
        <ContextMenuItem
          disabled={loading_action === "move_inbox"}
          onClick={() => handle_action("move_inbox", on_move_to_inbox)}
        >
          <InboxIcon className="me-2 h-4 w-4" />
          {t("mail.move_to_inbox")}
        </ContextMenuItem>
      )}

      {!is_drafts &&
        !is_scheduled &&
        (is_trash || is_spam || on_archive || on_spam || on_delete) && (
          <ContextMenuSeparator />
        )}

      {is_trash && on_restore && (
        <ContextMenuItem
          disabled={loading_action === "restore"}
          onClick={() => handle_action("restore", on_restore)}
        >
          <ArrowPathIcon className="me-2 h-4 w-4" />
          {t("mail.restore")}
        </ContextMenuItem>
      )}

      {is_spam && on_mark_not_spam && (
        <ContextMenuItem
          disabled={loading_action === "not_spam"}
          title={t("mail.not_spam_reports_domains")}
          onClick={() => handle_action("not_spam", on_mark_not_spam)}
        >
          <NotSpamIcon className="me-2 h-4 w-4" />
          {t("mail.not_spam")}
        </ContextMenuItem>
      )}

      {!is_trash &&
        !is_spam &&
        !is_drafts &&
        !is_scheduled &&
        on_archive &&
        !is_archive && (
          <ContextMenuItem
            disabled={loading_action === "archive"}
            onClick={() => handle_action("archive", on_archive)}
          >
            <ArchiveBoxIcon className="me-2 h-4 w-4" />
            {t("mail.archive_action")}
          </ContextMenuItem>
        )}

      {show_report_spam && (
        <ContextMenuItem
          className="text-amber-600 dark:text-amber-400"
          disabled={loading_action === "spam"}
          onClick={() => handle_action("spam", on_spam)}
        >
          <ReportSpamIcon className="me-2 h-4 w-4" />
          {t("mail.report_spam")}
        </ContextMenuItem>
      )}

      {show_report_phishing && (
        <ContextMenuItem
          className="text-red-600 dark:text-red-400"
          disabled={loading_action === "report_phishing"}
          onClick={() => handle_action("report_phishing", on_report_phishing)}
        >
          <ReportPhishingIcon className="me-2 h-4 w-4" />
          {t("common.report_phishing")}
        </ContextMenuItem>
      )}

      {on_delete && (
        <ContextMenuItem
          className={
            is_trash || is_drafts || !has_colored_item
              ? "text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
              : undefined
          }
          disabled={loading_action === "delete"}
          onClick={() => handle_action("delete", on_delete)}
        >
          <TrashIcon className="me-2 h-4 w-4" />
          {is_scheduled
            ? t(
                (selection?.count ?? 1) > 1
                  ? "mail.cancel_scheduled_emails"
                  : "mail.cancel_scheduled_email",
              )
            : is_trash || is_drafts
              ? t("mail.delete_permanently")
              : t("mail.move_to_trash")}
        </ContextMenuItem>
      )}

      {(show_find_from_sender || show_open_in_new_window) && (
        <ContextMenuSeparator />
      )}

      {show_find_from_sender && (
        <ContextMenuItem
          onClick={() => handle_action("find_from_sender", on_find_from_sender)}
        >
          <MagnifyingGlassIcon className="stroke-current stroke-[0.75] me-2 h-4 w-4" />
          <span className="truncate">
            {t("mail.find_emails_from", {
              sender:
                safe_sender_name(email.sender_name, email.sender_email) ||
                email.sender_email ||
                "",
            })}
          </span>
        </ContextMenuItem>
      )}

      {show_open_in_new_window && (
        <ContextMenuItem
          onClick={() =>
            handle_action("open_in_new_window", on_open_in_new_window)
          }
        >
          <ArrowTopRightOnSquareIcon className="stroke-current stroke-[0.75] me-2 h-4 w-4" />
          {t("mail.open_in_new_window")}
        </ContextMenuItem>
      )}

      {!is_selection && on_print && (
        <>
          <ContextMenuSeparator />
          <ContextMenuItem
            disabled={loading_action === "print"}
            onClick={() => handle_action("print", on_print)}
          >
            <PrinterIcon className="me-2 h-4 w-4" />
            {t("mail.print")}
          </ContextMenuItem>
        </>
      )}
    </ContextMenuContent>
  );
}

export const EmailContextMenuContent = memo(EmailContextMenuContentInner);

export function EmailContextMenu({
  children,
  ...content_props
}: EmailContextMenuProps): React.ReactElement {
  const close_time_ref = useRef(0);

  const handle_open_change = useCallback((open: boolean) => {
    if (!open) {
      close_time_ref.current = Date.now();
    }
  }, []);

  const handle_trigger_context_menu = useCallback((e: React.MouseEvent) => {
    if (Date.now() - close_time_ref.current < 300) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  return (
    <ContextMenu modal={false} onOpenChange={handle_open_change}>
      <ContextMenuTrigger asChild onContextMenu={handle_trigger_context_menu}>
        {children}
      </ContextMenuTrigger>
      <EmailContextMenuContent {...content_props} />
    </ContextMenu>
  );
}
