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
import type {} from "@/services/api/mail";
import type {} from "@/services/api/multi_drafts";
import type {} from "@/lib/html_sanitizer";
import type {} from "@/components/email/use_email_viewer";
import type {} from "@/components/email/hooks/preload_cache";

import React from "react";
import { Button } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { ViewSourceModal } from "@/components/modals/view_source_modal";
import { LockedMailNotice } from "@/components/email/viewer_shared/locked_mail_notice";
import { FailedOpenPendingReplies } from "@/components/email/failed_open_pending_replies";
import { viewer_error_code } from "@/components/email/viewer_shared/error_code";

export interface ViewerViewSourceProps {
  view_source_message: DecryptedThreadMessage | null;
  on_close: () => void;
}

export function ViewerViewSource({
  view_source_message,
  on_close,
}: ViewerViewSourceProps): React.ReactElement {
  return (
    <ViewSourceModal
      html_body={view_source_message?.body ?? ""}
      is_open={!!view_source_message}
      message_id={view_source_message?.id ?? ""}
      on_close={on_close}
    />
  );
}

export interface ViewerErrorStateProps {
  error: string | null;
  on_dismiss: () => void;
  on_retry?: () => void;
  show_back_button?: boolean;
  decrypt_failed?: boolean;
  payload_unavailable?: boolean;
  message_created_at?: string | null;
  email_id?: string | null;
}

export function ViewerErrorState({
  error,
  on_dismiss,
  on_retry,
  show_back_button = false,
  decrypt_failed = false,
  payload_unavailable = false,
  message_created_at = null,
  email_id = null,
}: ViewerErrorStateProps): React.ReactElement {
  const { t } = use_i18n();

  const code = viewer_error_code({
    error,
    decrypt_failed,
    payload_unavailable,
    locked_folder_message: t("common.email_in_locked_folder"),
    unavailable_message: t("common.message_temporarily_unavailable"),
    missing_data_message: t("common.email_data_missing"),
  });

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="text-center">
        {decrypt_failed && error && !payload_unavailable ? (
          <LockedMailNotice
            button_class_name="aster_btn aster_btn_depth aster_btn_md mt-4 mx-1"
            error={error}
            message_created_at={message_created_at}
            on_recovered={on_retry}
            secondary_button_class_name="aster_btn aster_btn_secondary aster_btn_md mt-4 mx-1"
            text_class_name="text-sm text-txt-primary max-w-sm mx-auto"
          />
        ) : (
          <p className="text-[15px] font-medium text-txt-primary max-w-sm mx-auto">
            {error || t("common.failed_to_load_email")}
          </p>
        )}
        <p className="mt-2 font-mono text-xs text-txt-muted select-all">
          {code}
        </p>
        <div className="mt-5 flex items-center justify-center gap-2">
          {on_retry && (
            <Button type="button" variant="depth" onClick={on_retry}>
              {payload_unavailable
                ? t("common.unavailable_try_again")
                : t("common.retry")}
            </Button>
          )}
          {show_back_button && (
            <Button type="button" variant="secondary" onClick={on_dismiss}>
              {t("common.back_to_inbox")}
            </Button>
          )}
        </div>
        <FailedOpenPendingReplies email_id={email_id} thread_token={null} />
      </div>
    </div>
  );
}
