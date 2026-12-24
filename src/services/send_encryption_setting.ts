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
import { cached_require_encryption } from "./api/preferences";
import { is_listed_pgp_recipient } from "./recipient_lock_state";
import { create_error, type SendError } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";

export function send_awaits_settings(
  require_encryption: boolean | undefined,
): boolean {
  return require_encryption !== true && cached_require_encryption() !== false;
}

export function settings_unavailable_message(): string {
  return get_active_translations().common.offline_settings_unavailable;
}

export function settings_unavailable_error(): SendError {
  return create_error("encryption_failed", settings_unavailable_message());
}

export function assert_encryption_setting_known(params: {
  outside_recipients: string[];
  client_copies: Record<string, unknown> | undefined;
  require_encryption?: boolean;
  is_password_protected?: boolean;
}): void {
  if (params.is_password_protected) return;
  if (!send_awaits_settings(params.require_encryption)) return;

  const encrypted_to = Object.keys(params.client_copies ?? {});

  if (
    params.outside_recipients.every((recipient) =>
      is_listed_pgp_recipient(encrypted_to, recipient),
    )
  ) {
    return;
  }

  throw settings_unavailable_error();
}
