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
import {
  classify_recipients,
  is_internal_recipient,
} from "./recipient_classification";
import {
  send_awaits_settings,
  settings_unavailable_message,
} from "./send_encryption_setting";
import { assert_required_encryption_keys } from "./send_queue_execute";
import { RecipientClassificationUnavailableError } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";

export async function check_reply_send(
  recipients: string[],
  require_encryption: boolean,
): Promise<string | null> {
  const strings = get_active_translations();

  try {
    await classify_recipients(recipients, { require_resolved: true });
  } catch (error) {
    return error instanceof RecipientClassificationUnavailableError
      ? error.message
      : strings.errors.key_trust_check_failed;
  }

  const external = recipients.filter((r) => !is_internal_recipient(r));

  const awaits_settings = send_awaits_settings(require_encryption);

  if (external.length > 0 && (require_encryption || awaits_settings)) {
    try {
      await assert_required_encryption_keys(external);
    } catch (error) {
      if (awaits_settings) return settings_unavailable_message();

      return error instanceof Error
        ? error.message
        : strings.errors.cannot_send_no_recipient_keys;
    }
  }

  return null;
}
