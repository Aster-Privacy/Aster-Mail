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
import type { UnsubscribeInfo } from "@/types/email";
import type { MailItem } from "@/services/api/mail";
import type { MessageLabels } from "@/components/email/hooks/use_message_labels";
import type { TranslationKey } from "@/lib/i18n";
import type { PopupSize } from "@/components/email/hooks/use_popup_viewer";

import {
  ArchiveBoxIcon,
  InboxIcon,
  TrashIcon,
  PrinterIcon,
  FolderIcon,
  TagIcon,
} from "@heroicons/react/24/solid";
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  ArrowTopRightOnSquareIcon,
  XMarkIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/20/solid";
import { CheckIcon } from "@heroicons/react/16/solid";
import { Button, Tooltip } from "@aster/ui";

import {
  MarkReadIcon,
  MarkUnreadIcon,
} from "@/components/email/read_state_icons";
import {
  NotSpamIcon,
  ReportPhishingIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import { use_label_picker } from "@/components/email/hooks/use_label_picker";
import { PinIcon } from "@/components/common/icons";
import { folder_option_indent } from "@/hooks/use_folders/tree";
import { is_mail_item_in_trash } from "@/components/email/viewer_shared/trash_placement";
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

interface PopupEmailActionsProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  popup_size: PopupSize;
  is_fullscreen: boolean;
  is_dragging: boolean;
  is_read: boolean;
  is_pinned: boolean;
  is_pin_loading: boolean;
  is_archive_loading: boolean;
  is_spam_loading: boolean;
  is_trash_loading: boolean;
  mail_item: MailItem | null;
  unsubscribe_info: UnsubscribeInfo | null;
  is_archived?: boolean;
  is_spam?: boolean;
  folders?: { id: string; name: string; color: string; depth?: number }[];
  applied_folder_tokens?: string[];
  on_unarchive?: () => void;
  on_not_spam?: () => void;
  on_report_phishing?: () => void;
  is_phishing_reported?: boolean;
  on_folder_toggle?: (folder_id: string) => void | Promise<void>;
  on_move_out_of_bin?: () => void | Promise<void>;
  on_close: () => void;
  on_drag_start: (e: React.MouseEvent) => void;
  on_toggle_size: () => void;
  on_fullscreen: () => void;
  on_pin_toggle: () => void;
  on_archive: () => void;
  on_spam?: () => void;
  on_trash: () => void;
  on_read_toggle: () => void;
  on_print: () => void;
  on_unsubscribe: () => void;
  labels?: MessageLabels;
}

export function PopupEmailActions({
  t,
  popup_size,
  is_fullscreen,
  is_dragging,
  is_read,
  is_pinned,
  is_pin_loading,
  is_archive_loading,
  is_spam_loading,
  is_trash_loading,
  mail_item,
  unsubscribe_info,
  is_archived = false,
  is_spam = false,
  folders = [],
  applied_folder_tokens = [],
  on_unarchive,
  on_not_spam,
  on_report_phishing,
  is_phishing_reported = false,
  on_folder_toggle,
  on_move_out_of_bin,
  on_close,
  on_drag_start,
  on_toggle_size,
  on_fullscreen,
  on_pin_toggle,
  on_archive,
  on_spam,
  on_trash,
  on_read_toggle,
  on_print,
  on_unsubscribe,
  labels,
}: PopupEmailActionsProps) {
  const { button_ref, more_ref, open_picker, keep_focus_in_picker, picker } =
    use_label_picker(labels);
  const is_in_trash = is_mail_item_in_trash(mail_item);
  const trash_label = is_in_trash
    ? t("mail.delete_permanently")
    : t("mail.move_to_trash");

  return (
    <div
      className="flex items-center gap-1 px-2 py-1.5 flex-shrink-0 select-none border-b border-edge-primary"
      role="presentation"
      style={{
        cursor: is_fullscreen ? "default" : is_dragging ? "grabbing" : "grab",
        borderTopLeftRadius: is_fullscreen ? "16px" : "12px",
        borderTopRightRadius: is_fullscreen ? "16px" : "12px",
      }}
      onMouseDown={on_drag_start}
    >
      <Tooltip tip={t("common.close")}>
        <Button
          data-no-drag
          className="aster_popup_close"
          size="icon"
          variant="ghost"
          aria-label={t("common.close")}
          onClick={on_close}
        >
          <XMarkIcon aria-hidden="true" className="size-5 shrink-0" />
        </Button>
      </Tooltip>

      {!is_fullscreen && (
        <Tooltip
          tip={
            popup_size === "default" ? t("common.expand") : t("common.minimize")
          }
        >
          <Button
            data-no-drag
            className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-txt-secondary hover:text-txt-primary"
            size="icon"
            variant="ghost"
            aria-label={
              popup_size === "default"
                ? t("common.expand")
                : t("common.minimize")
            }
            onClick={on_toggle_size}
          >
            {popup_size === "default" ? (
              <ArrowsPointingOutIcon
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            ) : (
              <ArrowsPointingInIcon
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            )}
          </Button>
        </Tooltip>
      )}

      <Tooltip
        tip={
          is_fullscreen ? t("common.exit_fullscreen") : t("common.fullscreen")
        }
      >
        <Button
          data-no-drag
          className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-txt-secondary hover:text-txt-primary"
          size="icon"
          variant="ghost"
          aria-label={
            is_fullscreen ? t("common.exit_fullscreen") : t("common.fullscreen")
          }
          onClick={on_fullscreen}
        >
          {is_fullscreen ? (
            <ArrowsPointingInIcon
              aria-hidden="true"
              className="size-5 shrink-0"
            />
          ) : (
            <ArrowTopRightOnSquareIcon
              aria-hidden="true"
              className="size-5 shrink-0"
            />
          )}
        </Button>
      </Tooltip>

      <div className="flex-1" />

      <Tooltip tip={is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}>
        <Button
          data-no-drag
          aria-label={is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}
          aria-pressed={is_pinned}
          className={`h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] ${is_pinned ? "text-[var(--accent-color)]" : "text-txt-muted hover:text-[var(--accent-color)]"}`}
          disabled={is_pin_loading}
          size="icon"
          variant="ghost"
          onClick={on_pin_toggle}
        >
          <PinIcon
            className={`size-5 ${is_pinned ? "-rotate-[38deg]" : ""}`}
            filled
          />
        </Button>
      </Tooltip>

      <Tooltip
        tip={
          is_archived && on_unarchive
            ? t("mail.move_to_inbox")
            : t("mail.archive_action")
        }
      >
        <Button
          data-no-drag
          className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
          aria-label={
            is_archived && on_unarchive
              ? t("mail.move_to_inbox")
              : t("mail.archive_action")
          }
          disabled={is_archive_loading}
          size="icon"
          variant="ghost"
          onClick={is_archived && on_unarchive ? on_unarchive : on_archive}
        >
          {is_archived && on_unarchive ? (
            <InboxIcon className="size-5" />
          ) : (
            <ArchiveBoxIcon className="size-5" />
          )}
        </Button>
      </Tooltip>

      {(on_spam || (is_spam && on_not_spam)) && (
        <Tooltip
          tip={
            is_spam && on_not_spam
              ? `${t("mail.not_spam")} - ${t("mail.not_spam_reports_domains")}`
              : t("mail.report_spam")
          }
        >
          <Button
            data-no-drag
            className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
            aria-label={
              is_spam && on_not_spam
                ? t("mail.not_spam")
                : t("mail.report_spam")
            }
            disabled={is_spam_loading}
            size="icon"
            variant="ghost"
            onClick={is_spam && on_not_spam ? on_not_spam : on_spam}
          >
            {is_spam && on_not_spam ? (
              <NotSpamIcon className="size-5" />
            ) : (
              <ReportSpamIcon className="size-5" />
            )}
          </Button>
        </Tooltip>
      )}

      <Tooltip tip={trash_label}>
        <Button
          data-no-drag
          aria-label={trash_label}
          className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
          disabled={is_trash_loading}
          size="icon"
          variant="ghost"
          onClick={on_trash}
        >
          <TrashIcon className="size-5" />
        </Button>
      </Tooltip>

      {labels && (
        <Tooltip tip={t("common.labels")}>
          <Button
            ref={button_ref}
            data-no-drag
            aria-label={t("common.labels")}
            className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
            data-testid="viewer-labels-button"
            size="icon"
            variant="ghost"
            onClick={open_picker}
          >
            <TagIcon className="size-5" />
          </Button>
        </Tooltip>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={more_ref}
            data-no-drag
            className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
            aria-label={t("common.more")}
            size="icon"
            title={t("common.more")}
            variant="ghost"
          >
            <EllipsisHorizontalIcon className="size-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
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
          <DropdownMenuSeparator />
          {is_archived && on_unarchive ? (
            <DropdownMenuItem
              disabled={is_archive_loading}
              onClick={on_unarchive}
            >
              <InboxIcon className="w-4 h-4 me-2" />
              {t("mail.move_to_inbox")}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              disabled={is_archive_loading}
              onClick={on_archive}
            >
              <ArchiveBoxIcon className="w-4 h-4 me-2" />
              {t("mail.archive_action")}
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
              is_in_trash ||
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
          {folders.length > 0 && on_folder_toggle ? (
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <FolderIcon className="w-4 h-4 me-2" />
                {t("mail.move_to_folder")}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-48">
                {on_move_out_of_bin && (
                  <>
                    <DropdownMenuItem
                      onSelect={(e) => {
                        e.preventDefault();
                        void on_move_out_of_bin();
                      }}
                    >
                      <InboxIcon className="w-4 h-4 me-2 flex-shrink-0" />
                      <span className="truncate">
                        {t("mail.move_to_inbox")}
                      </span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                )}
                {applied_folder_tokens.length > 0 &&
                  !is_in_trash &&
                  !is_spam &&
                  !is_archived && (
                    <>
                      <DropdownMenuItem
                        onSelect={(e) => {
                          e.preventDefault();
                          void (async () => {
                            for (const token of applied_folder_tokens) {
                              await on_folder_toggle(token);
                            }
                          })();
                        }}
                      >
                        <InboxIcon className="w-4 h-4 me-2 flex-shrink-0" />
                        <span className="truncate">
                          {t("mail.move_to_inbox")}
                        </span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                    </>
                  )}
                {folders.map((folder) => {
                  const is_current = applied_folder_tokens.includes(folder.id);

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
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          ) : (
            <DropdownMenuItem disabled>
              <FolderIcon className="w-4 h-4 me-2" />
              {t("mail.move_to_folder")}
            </DropdownMenuItem>
          )}
          {labels && (
            <DropdownMenuItem onSelect={open_picker}>
              <TagIcon className="w-4 h-4 me-2" />
              {t("common.labels")}
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={on_print}>
            <PrinterIcon className="w-4 h-4 me-2" />
            {t("mail.print")}
          </DropdownMenuItem>
          {unsubscribe_info?.has_unsubscribe && (
            <DropdownMenuItem onClick={on_unsubscribe}>
              <XMarkIcon className="w-4 h-4 me-2" />
              {t("mail.unsubscribe")}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {picker}
    </div>
  );
}
