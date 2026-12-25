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
import type { DraftOptionKinds } from "@/services/draft_send_options";

import { useEffect, useRef, useState } from "react";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { set_draft_options_prompt_handler } from "@/services/draft_options_consent";

function message_key(missing: DraftOptionKinds) {
  if (missing.expiry && missing.password) {
    return "common.draft_options_send_both" as const;
  }

  return missing.password
    ? ("common.draft_options_send_password" as const)
    : ("common.draft_options_send_expiry" as const);
}

export function DraftOptionsSendPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [missing, set_missing] = useState<DraftOptionKinds>({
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
      confirm_text={t("common.draft_options_send_confirm")}
      confirm_variant="destructive"
      description={t(message_key(missing))}
      dont_ask={false}
      on_cancel={() => settle(false)}
      on_confirm={() => settle(true)}
      on_dont_ask_change={() => {}}
      show={is_open}
      title={t("common.draft_options_send_title")}
    />
  );
}
