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
import { useEffect, useRef, useState } from "react";
import { Button } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert_dialog";
import {
  settle_quote_choice,
  subscribe_quote_choice,
  type QuoteChoice,
  type QuoteChoiceRequest,
} from "@/services/quote_choice_request";

export function QuoteChoiceModal() {
  const { t } = use_i18n();
  const [request, set_request] = useState<QuoteChoiceRequest | null>(null);
  const [is_open, set_is_open] = useState(false);
  const [attachment_names, set_attachment_names] = useState<string[]>([]);
  const settled_ref = useRef<QuoteChoiceRequest | null>(null);

  useEffect(
    () =>
      subscribe_quote_choice((next) => {
        set_request(next);
        set_is_open(true);
      }),
    [],
  );

  useEffect(() => {
    let is_current = true;

    set_attachment_names([]);
    request?.attachment_names?.then(
      (names) => {
        if (is_current) set_attachment_names(names);
      },
      () => undefined,
    );

    return () => {
      is_current = false;
    };
  }, [request]);

  const settle = (choice: QuoteChoice) => {
    if (!request || settled_ref.current === request) return;
    settled_ref.current = request;
    set_is_open(false);
    settle_quote_choice(request, choice);
  };

  const is_attachment = request?.kind === "attachment";
  const has_attachment_names = attachment_names.length > 0;

  return (
    <AlertDialog
      open={is_open}
      onOpenChange={(open) => {
        if (!open) settle("cancel");
      }}
    >
      <AlertDialogContent
        className="gap-0 p-0 overflow-hidden w-[calc(100%-2rem)] max-w-[420px]"
        on_overlay_click={() => settle("cancel")}
      >
        <div className="flex min-w-0 max-h-[calc(100dvh-2rem)] flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-6 pb-5">
            <AlertDialogHeader className="space-y-2 text-start">
              <AlertDialogTitle className="text-[16px] font-semibold">
                {is_attachment
                  ? t("mail.attach_encrypted_title")
                  : t("mail.quote_choice_title")}
              </AlertDialogTitle>
              <AlertDialogDescription
                className="text-[14px] leading-5 [overflow-wrap:anywhere]"
                style={{ color: "var(--text-tertiary)" }}
              >
                {is_attachment
                  ? t("mail.attach_encrypted_body")
                  : has_attachment_names
                    ? t("mail.quote_choice_body_with_attachments", {
                        names: attachment_names.join(", "),
                      })
                    : t("mail.quote_choice_body")}
              </AlertDialogDescription>
            </AlertDialogHeader>
          </div>

          <AlertDialogFooter className="flex-row flex-wrap gap-3 px-6 pb-6 pt-2 sm:justify-end max-sm:pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)]">
            <Button
              className="mt-0 whitespace-nowrap max-sm:flex-1"
              variant="outline"
              onClick={() => settle("cancel")}
            >
              {t("common.cancel")}
            </Button>
            {!is_attachment && (
              <Button
                className="whitespace-nowrap max-sm:flex-1"
                variant="outline"
                onClick={() => settle("leave_out")}
              >
                {t("mail.leave_out_quoted_text")}
              </Button>
            )}
            <Button
              className="whitespace-nowrap max-sm:flex-1"
              variant="depth"
              onClick={() => settle("include")}
            >
              {is_attachment
                ? t("mail.attach_message_action")
                : has_attachment_names
                  ? t("mail.include_text_and_attachments")
                  : t("mail.include_quoted_text")}
            </Button>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
