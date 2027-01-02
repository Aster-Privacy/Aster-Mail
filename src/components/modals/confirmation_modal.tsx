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
import { useState, useEffect, useRef, type ReactNode } from "react";
import { Checkbox } from "@aster/ui";
import { Button } from "@/components/ui/button";

import { use_i18n } from "@/lib/i18n/context";
import { ignore_error } from "@/lib/ignore_error";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert_dialog";

type ConfirmationVariant = "danger" | "warning" | "info";

interface ConfirmationModalProps {
  is_open: boolean;
  on_confirm: () => void;
  on_cancel: () => void;
  on_dont_ask_again?: () => void | Promise<void>;
  title: string;
  message: string;
  confirm_text?: string | null;
  cancel_text?: string | null;
  show_cancel?: boolean;
  focus_cancel?: boolean;
  variant?: ConfirmationVariant;
  show_dont_ask_again?: boolean;
  learn_more_url?: string;
  learn_more_label?: string;
  extra_content?: ReactNode;
  is_loading?: boolean;
}

const VARIANT_MAP: Record<ConfirmationVariant, "destructive" | "depth"> = {
  danger: "destructive",
  warning: "destructive",
  info: "depth",
};

const ANIMATION_DURATION = 150;

export function ConfirmationModal({
  is_open,
  on_confirm,
  on_cancel,
  on_dont_ask_again,
  title,
  message,
  confirm_text,
  cancel_text,
  show_cancel = true,
  focus_cancel = false,
  variant = "info",
  show_dont_ask_again = false,
  learn_more_url,
  learn_more_label,
  extra_content,
  is_loading = false,
}: ConfirmationModalProps) {
  const { t } = use_i18n();
  const resolved_confirm_text = confirm_text ?? t("common.confirm");
  const resolved_cancel_text = cancel_text ?? t("common.cancel");
  const [dont_ask, set_dont_ask] = useState(false);
  const [is_saving, set_is_saving] = useState(false);
  const [internal_open, set_internal_open] = useState(false);
  const closing_ref = useRef(false);
  const confirm_button_ref = useRef<HTMLButtonElement>(null);
  const cancel_button_ref = useRef<HTMLButtonElement>(null);
  const button_variant = VARIANT_MAP[variant];
  const is_busy = is_saving || is_loading;

  useEffect(() => {
    if (is_open) {
      closing_ref.current = false;
      requestAnimationFrame(() => {
        set_internal_open(true);
      });
    } else {
      closing_ref.current = false;
      set_internal_open(false);
      set_dont_ask(false);
      set_is_saving(false);
    }
  }, [is_open]);

  useEffect(() => {
    if (internal_open) return;
    const t = window.setTimeout(() => {
      if (document.body.style.pointerEvents === "none") {
        document.body.style.pointerEvents = "";
      }
    }, ANIMATION_DURATION + 50);

    return () => window.clearTimeout(t);
  }, [internal_open]);

  const close_with_animation = (action: () => void) => {
    if (closing_ref.current) return;
    closing_ref.current = true;
    set_internal_open(false);
    setTimeout(action, ANIMATION_DURATION);
  };

  const handle_confirm = async () => {
    if (dont_ask && on_dont_ask_again) {
      set_is_saving(true);
      try {
        await on_dont_ask_again();
      } catch (err) {
        ignore_error("confirmation_modal_dont_ask_again", err);
      } finally {
        set_is_saving(false);
      }
    }
    close_with_animation(on_confirm);
  };

  const handle_cancel = () => {
    close_with_animation(on_cancel);
  };

  return (
    <AlertDialog
      open={internal_open}
      onOpenChange={(open) => {
        if (!open) handle_cancel();
      }}
    >
      <AlertDialogContent
        className="gap-0 p-0 max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] overflow-y-auto overscroll-contain max-w-[380px]"
        on_overlay_click={handle_cancel}
        onEscapeKeyDown={(e) => e.stopPropagation()}
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          const target =
            focus_cancel && show_cancel
              ? cancel_button_ref
              : confirm_button_ref;

          target.current?.focus({ preventScroll: true });
        }}
      >
        <div className="px-6 pt-6 pb-5">
          <AlertDialogHeader className="space-y-2">
            <AlertDialogTitle className="text-[16px] font-semibold">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[14px] leading-normal [overflow-wrap:anywhere]">
              {message}
            </AlertDialogDescription>
            {learn_more_url && (
              <a
                className="inline-block text-[15px] font-medium text-brand hover:underline"
                href={learn_more_url}
                rel="noopener noreferrer"
                target="_blank"
              >
                {learn_more_label ?? t("common.learn_more")}
              </a>
            )}
          </AlertDialogHeader>

          {extra_content}

          {show_dont_ask_again && (
            <label
              className="inline-flex items-center gap-2 cursor-pointer select-none mt-5"
              htmlFor="confirmation-dont-ask-checkbox"
            >
              <Checkbox
                checked={dont_ask}
                id="confirmation-dont-ask-checkbox"
                onCheckedChange={(checked) => set_dont_ask(checked === true)}
              />
              <span
                className="text-[13px]"
                style={{ color: "var(--text-muted)" }}
              >
                {t("common.dont_ask_again")}
              </span>
            </label>
          )}
        </div>

        <AlertDialogFooter className="flex-row flex-wrap gap-3 px-6 pb-6 pt-2 sm:justify-end">
          {show_cancel && (
            <Button
              ref={cancel_button_ref}
              className="mt-0 whitespace-nowrap max-sm:flex-1"
              disabled={is_busy}
              variant="outline"
              onClick={handle_cancel}
            >
              {resolved_cancel_text}
            </Button>
          )}
          <Button
            ref={confirm_button_ref}
            className="whitespace-nowrap max-sm:flex-1"
            disabled={is_busy}
            is_loading={is_busy}
            variant={button_variant}
            onClick={handle_confirm}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.repeat) e.preventDefault();
            }}
          >
            {resolved_confirm_text}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
