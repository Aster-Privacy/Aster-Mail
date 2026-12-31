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
import type { DraftOriginSummary } from "@/services/draft_origin";

import { useEffect, useRef, useState } from "react";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { set_draft_origin_prompt_handler } from "@/services/draft_origin";

const NO_SUMMARY: DraftOriginSummary = { to: [], cc: [], bcc: [], files: [] };

export function DraftOriginSendPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [summary, set_summary] = useState(NO_SUMMARY);
  const [is_open, set_is_open] = useState(false);
  const pending_resolve = useRef<((allow: boolean) => void) | null>(null);

  const settle = (allow: boolean) => {
    const resolve = pending_resolve.current;

    pending_resolve.current = null;
    set_is_open(false);
    resolve?.(allow);
  };

  useEffect(() => {
    set_draft_origin_prompt_handler((asked) => {
      pending_resolve.current?.(false);

      return new Promise<boolean>((resolve) => {
        pending_resolve.current = resolve;
        set_summary(asked);
        set_is_open(true);
      });
    });

    return () => {
      set_draft_origin_prompt_handler(null);
      pending_resolve.current?.(false);
      pending_resolve.current = null;
    };
  }, []);

  const lines = [
    { label: t("mail.from"), values: summary.from ? [summary.from] : [] },
    { label: t("mail.to"), values: summary.to },
    { label: t("mail.cc"), values: summary.cc },
    { label: t("mail.bcc"), values: summary.bcc },
    {
      label: `${t("mail.attachments")} (${summary.files.length})`,
      values: summary.files,
    },
  ].filter(({ values }) => values.length > 0);

  return (
    <ConfirmModal
      hide_dont_ask
      confirm_text={t("common.draft_origin_send_confirm")}
      confirm_variant="destructive"
      description={
        <span className="block max-h-[calc(100dvh-13rem)] overflow-y-auto">
          <span className="block">{t("common.draft_origin_send_message")}</span>
          {lines.map(({ label, values }) => (
            <span key={label} className="mt-2 block break-all">
              <span className="font-medium">{label}: </span>
              {values.join(", ")}
            </span>
          ))}
        </span>
      }
      dont_ask={false}
      on_cancel={() => settle(false)}
      on_confirm={() => settle(true)}
      on_dont_ask_change={() => {}}
      show={is_open}
      title={t("common.draft_origin_send_title")}
    />
  );
}
