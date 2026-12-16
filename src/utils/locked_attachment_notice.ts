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
import type { TranslationKey } from "@/lib/i18n";

import { show_toast } from "@/components/toast/simple_toast";
import { AttachmentKeyUnavailableError } from "@/services/crypto/attachment_crypto";
import {
  note_locked_attachment,
  request_recover_data,
} from "@/services/locked_attachment_store";

export const LOCKED_ATTACHMENT_TOAST_MS = 10000;

export function is_locked_attachment_error(error: unknown): boolean {
  return error instanceof AttachmentKeyUnavailableError;
}

export function show_locked_attachment_notice(
  t: (key: TranslationKey) => string,
  account_id: string | null | undefined,
  attachment_id: string,
): void {
  note_locked_attachment(account_id, attachment_id);

  if (!account_id) {
    show_toast(t("common.attachment_locked"), "error");

    return;
  }

  show_toast(
    t("common.attachment_locked"),
    "error",
    LOCKED_ATTACHMENT_TOAST_MS,
    {
      label: t("common.locked_data_banner_action"),
      on_click: request_recover_data,
    },
  );
}
