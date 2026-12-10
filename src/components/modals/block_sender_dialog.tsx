// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

import type { ReactNode } from "react";
import type { BlockMode } from "@/services/api/blocked_senders";

import { useId } from "react";
import { Button, Checkbox, Radio } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert_dialog";

export interface BlockSenderDialogProps {
  is_open: boolean;
  title: string;
  mode: BlockMode;
  move_existing: boolean;
  existing_count: number | null;
  retention_days: number | null;
  show_report: boolean;
  report_spam: boolean;
  is_submitting: boolean;
  can_submit: boolean;
  editor?: ReactNode;
  on_mode_change: (mode: BlockMode) => void;
  on_move_existing_change: (value: boolean) => void;
  on_report_spam_change: (value: boolean) => void;
  on_confirm: () => void;
  on_cancel: () => void;
}

interface ModeOptionProps {
  label: string;
  description: string;
  is_selected: boolean;
  on_select: () => void;
}

function ModeOption({
  label,
  description,
  is_selected,
  on_select,
}: ModeOptionProps) {
  return (
    <button
      aria-checked={is_selected}
      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-start transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        is_selected
          ? "border-brand bg-surf-selected"
          : "border-edge-secondary bg-transparent"
      }`}
      role="radio"
      type="button"
      onClick={on_select}
    >
      <span className="min-w-0">
        <span className="block text-sm font-medium text-txt-primary">
          {label}
        </span>
        <span className="mt-0.5 block text-xs leading-4 text-txt-muted">
          {description}
        </span>
      </span>
      <span className="pointer-events-none flex-shrink-0">
        <Radio readOnly checked={is_selected} tabIndex={-1} />
      </span>
    </button>
  );
}

export function BlockSenderDialog({
  is_open,
  title,
  mode,
  move_existing,
  existing_count,
  retention_days,
  show_report,
  report_spam,
  is_submitting,
  can_submit,
  editor,
  on_mode_change,
  on_move_existing_change,
  on_report_spam_change,
  on_confirm,
  on_cancel,
}: BlockSenderDialogProps) {
  const { t } = use_i18n();
  const move_id = useId();
  const report_id = useId();

  const move_label =
    existing_count !== null && existing_count > 0
      ? t("settings.block_move_existing_count", { count: existing_count })
      : t("settings.block_move_existing");
  const restore_hint =
    retention_days !== null && retention_days > 0
      ? t("settings.block_restore_hint_days", { count: retention_days })
      : t("settings.block_restore_hint");

  return (
    <AlertDialog
      open={is_open}
      onOpenChange={(open) => {
        if (!open && !is_submitting) on_cancel();
      }}
    >
      <AlertDialogContent
        className="gap-0 p-0 overflow-hidden w-[calc(100%-2rem)] max-w-[460px]"
        on_overlay_click={() => {
          if (!is_submitting) on_cancel();
        }}
      >
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-6 pb-4">
            <AlertDialogHeader className="space-y-2 text-start">
              <AlertDialogTitle className="text-[16px] font-semibold [overflow-wrap:anywhere]">
                {title}
              </AlertDialogTitle>
              <AlertDialogDescription className="sr-only">
                {t("settings.block_mode_label")}
              </AlertDialogDescription>
            </AlertDialogHeader>

            {editor && <div className="mt-4">{editor}</div>}

            <div
              aria-label={t("settings.block_mode_label")}
              className="mt-4 flex flex-col gap-2"
              role="radiogroup"
            >
              <ModeOption
                description={t("settings.block_mode_block_description")}
                is_selected={mode === "block"}
                label={t("settings.block_mode_block")}
                on_select={() => on_mode_change("block")}
              />
              <ModeOption
                description={t("settings.block_mode_spam_description")}
                is_selected={mode === "spam"}
                label={t("settings.block_mode_spam")}
                on_select={() => on_mode_change("spam")}
              />
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={move_existing}
                  className="mt-0.5 flex-shrink-0"
                  data-testid="block_move_existing"
                  id={move_id}
                  onCheckedChange={(value) =>
                    on_move_existing_change(value === true)
                  }
                />
                <label className="min-w-0 cursor-pointer" htmlFor={move_id}>
                  <span className="block text-sm text-txt-primary">
                    {move_label}
                  </span>
                  {move_existing && (
                    <span className="mt-0.5 block text-xs text-txt-muted">
                      {restore_hint}
                    </span>
                  )}
                </label>
              </div>
              {show_report && (
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={report_spam}
                    className="mt-0.5 flex-shrink-0"
                    data-testid="block_report_spam"
                    id={report_id}
                    onCheckedChange={(value) =>
                      on_report_spam_change(value === true)
                    }
                  />
                  <label
                    className="min-w-0 cursor-pointer text-sm text-txt-primary"
                    htmlFor={report_id}
                  >
                    {t("settings.block_also_report")}
                  </label>
                </div>
              )}
            </div>
          </div>

          <AlertDialogFooter className="flex-row flex-wrap gap-3 px-6 pb-6 pt-2 sm:justify-end max-sm:pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)]">
            <Button
              className="mt-0 whitespace-nowrap max-sm:flex-1"
              disabled={is_submitting}
              variant="outline"
              onClick={on_cancel}
            >
              {t("common.cancel")}
            </Button>
            <Button
              className="whitespace-nowrap max-sm:flex-1"
              disabled={!can_submit || is_submitting}
              is_loading={is_submitting}
              variant="depth_destructive"
              onClick={on_confirm}
            >
              {t("common.block")}
            </Button>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
