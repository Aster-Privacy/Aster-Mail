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
import type { DraftSendQuestion } from "@/services/draft_options_consent";

import { useEffect, useRef, useState } from "react";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { set_draft_options_prompt_handler } from "@/services/draft_options_consent";
import { has_option_kinds } from "@/services/draft_send_options";

function title_key(missing: DraftSendQuestion) {
  if (!missing.attachments) return "common.draft_options_send_title" as const;

  return has_option_kinds(missing)
    ? ("common.draft_files_options_send_title" as const)
    : ("common.draft_files_send_title" as const);
}

function message_key(missing: DraftSendQuestion) {
  if (missing.expiry && missing.password) {
    return "common.draft_options_send_both" as const;
  }

  return missing.password
    ? ("common.draft_options_send_password" as const)
    : ("common.draft_options_send_expiry" as const);
}

function missing_files_text(
  t: ReturnType<typeof use_i18n>["t"],
  files: DraftSendQuestion["missing_files"],
): string {
  if (!files || files.count === 0) return t("common.draft_files_missing");

  return files.names.length === files.count
    ? t("common.draft_files_missing_named", { names: files.names.join(", ") })
    : t("common.draft_files_missing_count", { count: files.count });
}

export function DraftOptionsSendPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [missing, set_missing] = useState<DraftSendQuestion>({
    expiry: true,
    password: true,
  });
  const [is_open, set_is_open] = useState(false);
  const pending_resolve = useRef<((allow: boolean) => void) | null>(null);

  const settle = (allow: boolean) => {
    const resolve = pending_resolve.current;

    pending_resolve.current = null;
    set_is_open(false);
    resolve?.(allow);
  };

  useEffect(() => {
    set_draft_options_prompt_handler((kinds) => {
      pending_resolve.current?.(false);

      return new Promise<boolean>((resolve) => {
        pending_resolve.current = resolve;
        set_missing(kinds);
        set_is_open(true);
      });
    });

    return () => {
      set_draft_options_prompt_handler(null);
      pending_resolve.current?.(false);
      pending_resolve.current = null;
    };
  }, []);

  return (
    <ConfirmModal
      hide_dont_ask
      confirm_text={t(
        missing.attachments
          ? "common.draft_files_send_confirm"
          : "common.draft_options_send_confirm",
      )}
      confirm_variant="destructive"
      description={
        <>
          {has_option_kinds(missing) && t(message_key(missing))}
          {missing.attachments && (
            <span
              className={has_option_kinds(missing) ? "mt-2 block" : undefined}
            >
              {missing_files_text(t, missing.missing_files)}
            </span>
          )}
        </>
      }
      dont_ask={false}
      on_cancel={() => settle(false)}
      on_confirm={() => settle(true)}
      on_dont_ask_change={() => {}}
      show={is_open}
      title={t(title_key(missing))}
    />
  );
}
