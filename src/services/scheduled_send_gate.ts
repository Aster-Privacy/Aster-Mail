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
  ensure_post_quantum_consent,
  type PostQuantumConsentBlock,
} from "./post_quantum_consent";
import { has_saved_key_under_default } from "./expiring_outside_send";
import { settle_recipient_routes } from "./key_trust_consent";
import { is_internal_recipient } from "./recipient_classification";
import {
  hosted_recipients_shown_locked,
  type RecipientLockScope,
} from "./recipient_lock_state";
import { send_awaits_settings } from "./send_encryption_setting";
import { collect_settled_pgp_recipients } from "./settled_recipient_locks";
import { RecipientClassificationUnavailableError } from "./send_queue_types";

import { exceeds_sealed_schedule_window } from "@/lib/schedule_window";
import { is_future_instant } from "@/utils/schedule_targets";
import type { PostQuantumGrant } from "@/services/crypto/post_quantum_grant";

export type ScheduledGateBlock =
  | "common.scheduled_requires_encryption"
  | "common.scheduled_no_pgp"
  | "common.scheduled_too_far_ahead"
  | "mail_rules.snooze_needs_future"
  | "errors.recipient_classification_unavailable"
  | "common.offline_settings_unavailable"
  | PostQuantumConsentBlock;

export type ScheduledGateResult =
  | { proceed: true; post_quantum_grant?: PostQuantumGrant }
  | { proceed: false; blocked_by?: ScheduledGateBlock; message?: string };

export async function check_scheduled_send(
  recipients: string[],
  sender_email: string | undefined,
  scheduled_at: Date,
  require_encryption: boolean,
  lock_scope: RecipientLockScope | null = null,
  pgp_override: boolean | null = null,
): Promise<ScheduledGateResult> {
  if (!is_future_instant(scheduled_at)) {
    return { proceed: false, blocked_by: "mail_rules.snooze_needs_future" };
  }

  if (exceeds_sealed_schedule_window(scheduled_at)) {
    return { proceed: false, blocked_by: "common.scheduled_too_far_ahead" };
  }

  const shown_locked = hosted_recipients_shown_locked(
    lock_scope,
    recipients,
    pgp_override,
  );

  try {
    if (!(await settle_recipient_routes(recipients))) {
      return { proceed: false };
    }
  } catch (error) {
    if (!(error instanceof RecipientClassificationUnavailableError)) {
      return { proceed: false, blocked_by: "errors.key_trust_check_failed" };
    }

    return {
      proceed: false,
      blocked_by: "errors.recipient_classification_unavailable",
      message: error.message,
    };
  }

  const has_external = recipients.some((r) => !is_internal_recipient(r));
  const internal = recipients.filter((r) => is_internal_recipient(r));
  const outside = recipients.filter((r) => !is_internal_recipient(r));

  if (has_external && require_encryption) {
    return {
      proceed: false,
      blocked_by: "common.scheduled_requires_encryption",
    };
  }

  if (has_external && send_awaits_settings(require_encryption)) {
    return {
      proceed: false,
      blocked_by: "common.offline_settings_unavailable",
    };
  }

  const pgp_recipients = await collect_settled_pgp_recipients({
    lock_scope,
    recipients,
    shown_locked,
    pgp_override,
  });

  if ((has_external && pgp_override === true) || pgp_recipients.length > 0) {
    return { proceed: false, blocked_by: "common.scheduled_no_pgp" };
  }

  if (pgp_override !== false && (await has_saved_key_under_default(outside))) {
    return { proceed: false, blocked_by: "common.scheduled_no_pgp" };
  }

  if (!is_future_instant(scheduled_at)) {
    return { proceed: false, blocked_by: "mail_rules.snooze_needs_future" };
  }

  if (internal.length === 0) {
    return { proceed: true, post_quantum_grant: undefined };
  }

  const consent = await ensure_post_quantum_consent(internal, sender_email);

  if (!consent.proceed) {
    return {
      proceed: false,
      blocked_by: consent.blocked_by,
      message: consent.message,
    };
  }

  if (!is_future_instant(scheduled_at)) {
    return { proceed: false, blocked_by: "mail_rules.snooze_needs_future" };
  }

  return {
    proceed: true,
    post_quantum_grant: consent.post_quantum_grant,
  };
}
