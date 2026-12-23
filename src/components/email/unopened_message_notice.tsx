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
import type { DecryptedThreadMessage } from "@/types/thread";

import { LockedMailNotice } from "@/components/email/viewer_shared/locked_mail_notice";
import {
  emit_mail_soft_refresh,
  emit_refresh_requested,
} from "@/hooks/mail_events";
import { use_i18n } from "@/lib/i18n/context";
import { request_undecryptable_recovery } from "@/services/crypto/undecryptable_recovery";

const BUTTON_CLASS =
  "mt-3 me-2 px-4 py-2 text-sm font-medium rounded-xl transition-colors bg-surf-secondary text-txt-primary";
const TEXT_CLASS = "text-sm text-txt-muted";

function reload_message(): void {
  emit_refresh_requested();
  emit_mail_soft_refresh();
}

export function unopened_message_preview_key(
  message: Pick<
    DecryptedThreadMessage,
    "payload_unavailable" | "decrypt_failed"
  >,
):
  | "common.message_temporarily_unavailable"
  | "common.unable_to_decrypt"
  | null {
  if (message.payload_unavailable) {
    return "common.message_temporarily_unavailable";
  }

  return message.decrypt_failed ? "common.unable_to_decrypt" : null;
}

export function UnopenedMessageNotice({
  message,
}: {
  message: DecryptedThreadMessage;
}): React.ReactElement {
  const { t } = use_i18n();

  return (
    <div
      className="mx-4 mb-3 rounded-3xl bg-surf-primary px-4 py-3"
      role="presentation"
      onClick={(event) => event.stopPropagation()}
    >
      {message.payload_unavailable ? (
        <p className={TEXT_CLASS}>
          {t("common.message_temporarily_unavailable")}
        </p>
      ) : (
        <LockedMailNotice
          button_class_name={BUTTON_CLASS}
          error={t("common.failed_to_decrypt_email")}
          message_created_at={message.timestamp}
          on_recovered={reload_message}
          secondary_button_class_name={BUTTON_CLASS}
          text_class_name={TEXT_CLASS}
        />
      )}
      <button
        className={BUTTON_CLASS}
        type="button"
        onClick={() => {
          if (message.decrypt_failed) request_undecryptable_recovery();
          reload_message();
        }}
      >
        {t("common.unavailable_try_again")}
      </button>
    </div>
  );
}
