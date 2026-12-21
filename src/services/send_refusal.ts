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
import { format_time_remaining } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";
import { format_bytes } from "@/lib/utils";
import { SENDING_LIMITED_CODE } from "@/services/sending_state";

export const SENDER_NOT_AUTHORIZED_CODE = "SENDER_NOT_AUTHORIZED";
export const ALIAS_SENDING_DISABLED_REFUSAL_CODE = "ALIAS_SENDING_DISABLED";
export const ALIAS_REMOVED_FOR_SAFETY_CODE = "ALIAS_REMOVED_FOR_SAFETY";
export const SEND_VERIFICATION_REQUIRED_CODE = "SEND_VERIFICATION_REQUIRED";

export interface SendRefusalSource {
  code?: string;
  server_code?: string;
  resets_at?: string;
  details?: Record<string, unknown>;
}

export interface SendRefusal {
  kind: "rate_limited" | "send_failed";
  message: string;
}

export function describe_sender_refusal(
  result: SendRefusalSource,
): string | null {
  if (result.server_code === SENDING_LIMITED_CODE) {
    return get_active_translations().errors.sending_limited;
  }

  if (result.server_code === ALIAS_REMOVED_FOR_SAFETY_CODE) {
    return get_active_translations().errors.alias_removed_for_safety_body;
  }

  if (result.server_code === ALIAS_SENDING_DISABLED_REFUSAL_CODE) {
    return get_active_translations().errors.alias_sending_disabled;
  }

  if (result.server_code === SEND_VERIFICATION_REQUIRED_CODE) {
    return get_active_translations().errors.send_verification_required;
  }

  return result.server_code === SENDER_NOT_AUTHORIZED_CODE
    ? get_active_translations().errors.sender_address_refused
    : null;
}

export function describe_send_refusal(
  result: SendRefusalSource,
): SendRefusal | null {
  if (result.server_code === "RECIPIENT_CONCENTRATION" && result.resets_at) {
    const domain = result.details?.domain;

    return {
      kind: "rate_limited",
      message: get_active_translations()
        .errors.recipient_concentration.replace(
          "{{domain}}",
          typeof domain === "string" && domain.length > 0
            ? domain
            : get_active_translations().errors.that_provider,
        )
        .replace("{{time}}", format_time_remaining(result.resets_at)),
    };
  }

  if (result.server_code === ALIAS_SENDING_DISABLED_REFUSAL_CODE) {
    return {
      kind: "send_failed",
      message: get_active_translations().errors.alias_sending_disabled,
    };
  }

  if (result.server_code === "TOO_MANY_RECIPIENTS") {
    const max_allowed = result.details?.max_allowed;

    return {
      kind: "send_failed",
      message: get_active_translations().errors.too_many_recipients.replace(
        "{{max}}",
        typeof max_allowed === "number" ? String(max_allowed) : "",
      ),
    };
  }

  if (result.server_code === "ATTACHMENTS_TOO_LARGE") {
    const max_bytes = result.details?.max_bytes;

    return {
      kind: "send_failed",
      message: get_active_translations().errors.attachments_too_large.replace(
        "{{size}}",
        typeof max_bytes === "number" ? format_bytes(max_bytes) : "",
      ),
    };
  }

  if (result.server_code === "TOO_MANY_ATTACHMENTS") {
    const max_allowed = result.details?.max_allowed;

    return {
      kind: "send_failed",
      message: get_active_translations().errors.too_many_attachments.replace(
        "{{max}}",
        typeof max_allowed === "number" ? String(max_allowed) : "",
      ),
    };
  }

  if (result.server_code === "ENCRYPTION_REQUIRED_NO_KEY") {
    return {
      kind: "send_failed",
      message: get_active_translations().errors.cannot_send_no_recipient_keys,
    };
  }

  if (result.server_code === "ENCRYPTED_RECIPIENT_UNAVAILABLE") {
    return {
      kind: "send_failed",
      message: get_active_translations().errors.failed_pgp_encrypt,
    };
  }

  const sender_refusal = describe_sender_refusal(result);

  if (sender_refusal) {
    return { kind: "send_failed", message: sender_refusal };
  }

  if (result.code === "RATE_LIMIT_EXCEEDED" && result.resets_at) {
    return {
      kind: "rate_limited",
      message: get_active_translations().errors.daily_limit_reached.replace(
        "{{time}}",
        format_time_remaining(result.resets_at),
      ),
    };
  }

  return null;
}
