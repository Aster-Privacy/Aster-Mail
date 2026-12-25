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
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { is_internal_recipient } from "@/services/recipient_classification";
import { send_awaits_settings } from "@/services/send_encryption_setting";

export interface LinkedSenderGateInput {
  sender: Pick<SenderOption, "type"> | null | undefined;
  require_encryption: boolean | undefined;
  expires_at?: Date | string | null;
  expiry_password?: string | null;
  locked_by_choice?: boolean;
}

export function linked_sender_awaits_settings(
  sender: LinkedSenderGateInput["sender"],
  require_encryption: boolean | undefined,
): boolean {
  return (
    sender?.type === "external" && send_awaits_settings(require_encryption)
  );
}

export function has_locked_outside_recipient(
  pgp_override: boolean | null | undefined,
  recipients: string[],
): boolean {
  return (
    pgp_override === true &&
    recipients.some((recipient) => !is_internal_recipient(recipient))
  );
}

export function linked_sender_lacks_protection({
  sender,
  require_encryption,
  expires_at,
  expiry_password,
  locked_by_choice,
}: LinkedSenderGateInput): boolean {
  return (
    sender?.type === "external" &&
    (require_encryption === true ||
      locked_by_choice === true ||
      !!expires_at ||
      !!expiry_password)
  );
}
