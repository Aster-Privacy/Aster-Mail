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
import type { TranslationKey } from "@/lib/i18n/types";
import type { NavigateFunction } from "react-router-dom";

import {
  ArrowLeftIcon,
  ArchiveBoxIcon,
  TrashIcon,
  PrinterIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/solid";
import { EllipsisVerticalIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/16/solid";
import { Button, IslandIconButton, Tooltip } from "@aster/ui";

import {
  ReportPhishingIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import { leave_email_detail } from "@/components/email/email_detail/use_email_detail_shortcuts";
import { MobileMenuButton } from "@/components/layout/sidebar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown_menu";

interface EmailDetailHeaderProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  navigate: NavigateFunction;
  toggle_mobile_sidebar: () => void;
  preferences: {
    confirm_before_archive: boolean;
    confirm_before_delete: boolean;
  };
  set_is_archive_confirm_open: (open: boolean) => void;
  set_is_trash_confirm_open: (open: boolean) => void;
  handle_archive: () => void;
  handle_trash: () => void;
  is_trashed?: boolean;
  handle_print: () => void;
  is_archive_loading: boolean;
  is_trash_loading: boolean;
  email_list: string[];
  current_email_index: number;
  can_go_newer: boolean;
  can_go_older: boolean;
  handle_go_newer: () => void;
  handle_go_older: () => void;
  is_popup?: boolean;
  handle_view_source?: () => void;
  handle_report_spam?: () => void;
  handle_report_phishing?: () => void;
  is_phishing_reported?: boolean;
}

export function EmailDetailHeader({
  t,
  navigate,
  toggle_mobile_sidebar,
  preferences,
  set_is_archive_confirm_open,
  set_is_trash_confirm_open,
  handle_archive,
  handle_trash,
  is_trashed = false,
  handle_print,
  is_archive_loading,
  is_trash_loading,
  email_list,
  current_email_index,
  can_go_newer,
  can_go_older,
  handle_go_newer,
  handle_go_older,
  is_popup = false,
  handle_view_source,
  handle_report_spam,
  handle_report_phishing,
  is_phishing_reported = false,
}: EmailDetailHeaderProps) {
  return (
    <div className="flex items-center gap-1 px-2 sm:px-3 lg:px-5 py-2 border-b flex-shrink-0 border-edge-secondary">
      {!is_popup && (
        <div className="md:hidden me-1">
          <MobileMenuButton on_click={toggle_mobile_sidebar} />
        </div>
      )}
      {is_popup ? (
        <button
          className="flex items-center gap-1.5 h-9 px-3 rounded-xl text-txt-secondary hover:bg-[var(--aster-hover)] transition-colors cursor-pointer border-none bg-transparent"
          onClick={() => window.close()}
        >
          <XMarkIcon className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">{t("common.close")}</span>
        </button>
      ) : (
        <button
          className="flex items-center gap-1.5 h-9 px-3 rounded-xl text-txt-secondary hover:bg-[var(--aster-hover)] transition-colors cursor-pointer border-none bg-transparent"
          onClick={() => leave_email_detail(navigate, false)}
        >
          <ArrowLeftIcon className="w-5 h-5 flex-shrink-0 rtl:-scale-x-100" />
          <span className="text-sm font-medium">{t("common.back")}</span>
        </button>
      )}

      <div className="hidden sm:block w-px h-5 mx-1 bg-edge-secondary" />

      <div className="hidden sm:flex items-center gap-1">
        <Tooltip tip={t("mail.archive_action")}>
          <Button
            aria-label={t("mail.archive_action")}
            className="h-8 w-8"
            disabled={is_archive_loading}
            size="icon"
            variant="ghost"
            onClick={() =>
              preferences.confirm_before_archive
                ? set_is_archive_confirm_open(true)
                : handle_archive()
            }
          >
            <ArchiveBoxIcon className="w-4 h-4 text-txt-secondary" />
          </Button>
        </Tooltip>

        {handle_report_spam && (
          <Tooltip tip={t("mail.report_spam")}>
            <Button
              aria-label={t("mail.report_spam")}
              className="h-8 w-8"
              size="icon"
              variant="ghost"
              onClick={handle_report_spam}
            >
              <ReportSpamIcon className="w-4 h-4 text-txt-secondary" />
            </Button>
          </Tooltip>
        )}

        <Tooltip
          tip={
            is_trashed ? t("mail.delete_permanently") : t("mail.move_to_trash")
          }
        >
          <Button
            aria-label={
              is_trashed
                ? t("mail.delete_permanently")
                : t("mail.move_to_trash")
            }
            className="trash_btn h-8 w-8"
            disabled={is_trash_loading}
            size="icon"
            variant="ghost"
            onClick={() =>
              preferences.confirm_before_delete && !is_trashed
                ? set_is_trash_confirm_open(true)
                : handle_trash()
            }
          >
            <TrashIcon className="w-4 h-4 text-txt-secondary" />
          </Button>
        </Tooltip>

        <div className="hidden lg:block w-px h-5 mx-1 bg-edge-secondary" />

        <div className="hidden lg:flex items-center gap-1">
          {handle_view_source && (
            <Tooltip tip={t("mail.view_source")}>
              <Button
                aria-label={t("mail.view_source")}
                className="h-8 w-8"
                size="icon"
                variant="ghost"
                onClick={handle_view_source}
              >
                <DocumentTextIcon className="w-4 h-4 text-txt-secondary" />
              </Button>
            </Tooltip>
          )}

          <Tooltip tip={t("mail.print")}>
            <Button
              aria-label={t("mail.print")}
              className="h-8 w-8"
              size="icon"
              variant="ghost"
              onClick={handle_print}
            >
              <PrinterIcon className="w-4 h-4 text-txt-secondary" />
            </Button>
          </Tooltip>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <IslandIconButton className="lg:hidden" label={t("common.more")}>
            <EllipsisVerticalIcon />
          </IslandIconButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <div className="sm:hidden">
            <DropdownMenuItem
              onClick={() =>
                preferences.confirm_before_archive
                  ? set_is_archive_confirm_open(true)
                  : handle_archive()
              }
            >
              <ArchiveBoxIcon className="w-4 h-4 me-2" />
              {t("mail.archive_action")}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                preferences.confirm_before_delete && !is_trashed
                  ? set_is_trash_confirm_open(true)
                  : handle_trash()
              }
            >
              <TrashIcon className="w-4 h-4 me-2" />
              {is_trashed ? t("mail.delete_permanently") : t("common.delete")}
            </DropdownMenuItem>
            {handle_report_spam && (
              <DropdownMenuItem
                className="text-amber-600 dark:text-amber-400"
                onClick={handle_report_spam}
              >
                <ReportSpamIcon className="w-4 h-4 me-2" />
                {t("mail.report_spam")}
              </DropdownMenuItem>
            )}
            {handle_report_phishing && (
              <DropdownMenuItem
                className="text-red-600 dark:text-red-400"
                disabled={is_phishing_reported}
                onClick={handle_report_phishing}
              >
                <ReportPhishingIcon className="w-4 h-4 me-2" />
                {is_phishing_reported
                  ? t("common.reported_as_phishing")
                  : t("common.report_phishing")}
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
          </div>
          <div className="lg:hidden sm:block hidden">
            <DropdownMenuItem onClick={handle_print}>
              <PrinterIcon className="w-4 h-4 me-2" />
              {t("mail.print")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </div>
          {handle_view_source && (
            <DropdownMenuItem onClick={handle_view_source}>
              <DocumentTextIcon className="w-4 h-4 me-2" />
              {t("mail.view_source")}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex-1" />

      {email_list.length > 0 && current_email_index !== -1 && (
        <span className="hidden sm:inline text-xs text-txt-muted me-1">
          {t("common.x_of_y", {
            current: current_email_index + 1,
            total: email_list.length,
          })}
        </span>
      )}
      <Tooltip tip={t("common.previous")}>
        <Button
          aria-label={t("common.previous")}
          className="h-7 w-7"
          disabled={!can_go_newer}
          size="icon"
          variant="ghost"
          onClick={handle_go_newer}
        >
          <ChevronLeftIcon className="w-4 h-4 text-txt-secondary rtl:-scale-x-100" />
        </Button>
      </Tooltip>
      <Tooltip tip={t("common.next")}>
        <Button
          aria-label={t("common.next")}
          className="h-7 w-7"
          disabled={!can_go_older}
          size="icon"
          variant="ghost"
          onClick={handle_go_older}
        >
          <ChevronRightIcon className="w-4 h-4 text-txt-secondary rtl:-scale-x-100" />
        </Button>
      </Tooltip>
    </div>
  );
}
