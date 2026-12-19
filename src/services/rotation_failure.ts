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
import type { TranslationKey } from "@/lib/i18n/types";

export type rotation_failure_reason =
  | "plan_required"
  | "keys_rejected"
  | "server_unavailable"
  | "key_generation_failed"
  | "identity_sign_failed"
  | "identity_out_of_date"
  | null;

export function classify_rotation_failure(
  error_code: string | undefined,
  status: number | undefined,
): rotation_failure_reason {
  if (error_code === "RATCHET_KEYS_FAILED") return "key_generation_failed";
  if (error_code === "IDENTITY_SIGN_FAILED") return "identity_sign_failed";
  if (error_code === "STALE_KEY_VAULT") return "identity_out_of_date";
  if (error_code === "PLAN_LIMIT_EXCEEDED" || status === 403) {
    return "plan_required";
  }
  if (status === 400 || status === 422) return "keys_rejected";
  if (status === 0 || (status !== undefined && status >= 500)) {
    return "server_unavailable";
  }

  return null;
}

export function rotation_failure_i18n_key(
  reason: rotation_failure_reason,
): TranslationKey | null {
  switch (reason) {
    case "plan_required":
      return "common.rotation_plan_required";
    case "keys_rejected":
      return "common.rotation_keys_rejected";
    case "server_unavailable":
      return "common.rotation_server_unavailable";
    case "key_generation_failed":
    case "identity_sign_failed":
      return "common.rotation_key_generation_failed";
    case "identity_out_of_date":
      return "common.rotation_identity_out_of_date";
    default:
      return null;
  }
}
