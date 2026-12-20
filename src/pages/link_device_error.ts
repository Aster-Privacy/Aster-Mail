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

export interface LinkErrorResponse {
  error?: string;
  code?: string;
  server_code?: string;
  resets_at?: string;
  details?: Record<string, unknown>;
}

const GUARD_LINK_ERRORS: Record<string, TranslationKey> = {
  DEVICE_UPDATE_REQUIRED: "auth.link_device_update_required",
  STEP_UP_REQUIRED: "guard.link_device_step_up_failed",
  GUARD_DEVICE_REQUIRED: "guard.link_device_needs_approver",
  GUARD_DEVICE_UNKNOWN: "guard.link_device_needs_approver",
  GUARD_INVALID_KEY: "guard.link_device_keys_changed",
  GUARD_PAUSED: "auth.link_device_rate_limited",
  GUARD_TOO_MANY_REQUESTS: "auth.link_device_rate_limited",
  GUARD_ACTION_INVALID: "auth.link_device_failed",
  GUARD_NOT_ALLOWED: "guard.link_device_not_allowed",
};

const REPLACE_LINK_CODE = "GUARD_DEVICE_ALREADY_LINKED";

export interface LinkErrorClassification {
  key: TranslationKey;
  restart: boolean;
  replace_device_id?: string;
}

function old_link_id(response: LinkErrorResponse): string | null {
  if (response.server_code !== REPLACE_LINK_CODE) return null;
  const id = response.details?.device_id;

  return typeof id === "string" && id.length > 0 ? id : null;
}

export function classify_link_error(
  response: LinkErrorResponse,
): LinkErrorClassification {
  const raw = (response.error || "").toLowerCase();
  const code = (response.code || "").toUpperCase();
  const replace_device_id = old_link_id(response);

  if (replace_device_id) {
    return {
      key: "guard.link_device_replace_old",
      restart: false,
      replace_device_id,
    };
  }
  if (response.server_code === REPLACE_LINK_CODE) {
    return { key: "guard.link_device_not_allowed", restart: false };
  }

  const guard_key = response.server_code
    ? GUARD_LINK_ERRORS[response.server_code]
    : undefined;

  if (guard_key) return { key: guard_key, restart: false };

  if (code === "NETWORK_ERROR" || code === "TIMEOUT_ERROR") {
    return { key: "errors.connection_failed", restart: false };
  }
  if (
    code === "CONFLICT" ||
    raw.includes("already enrolled") ||
    raw.includes("already linked")
  ) {
    return { key: "auth.link_device_already_linked", restart: false };
  }
  if (
    code === "RATE_LIMIT_EXCEEDED" ||
    Boolean(response.resets_at) ||
    raw.includes("rate limit") ||
    raw.includes("too many")
  ) {
    return { key: "auth.link_device_rate_limited", restart: false };
  }
  if (raw.includes("suspend")) {
    return { key: "auth.link_device_account_suspended", restart: false };
  }
  if (
    code === "NOT_FOUND" ||
    raw.includes("expired") ||
    raw.includes("not found") ||
    raw.includes("no longer") ||
    raw.includes("invalid or expired")
  ) {
    return { key: "auth.link_device_expired_code", restart: true };
  }

  return { key: "auth.link_device_failed", restart: false };
}
