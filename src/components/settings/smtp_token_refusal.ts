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
import type { TranslationKey } from "@/lib/i18n/types";

const REFUSAL_KEYS: Readonly<Record<string, TranslationKey>> = {
  FORBIDDEN: "settings.smtp_token_error_forbidden",
  SMTP_TOKEN_PLAN_REQUIRED: "settings.smtp_token_error_plan_required",
  SMTP_TOKEN_LIMIT_REACHED: "settings.smtp_token_error_limit_reached",
  SMTP_TOKEN_UNAVAILABLE: "settings.smtp_token_error_unavailable",
  SMTP_TOKEN_ADDRESS_DISABLED: "settings.smtp_token_error_address_disabled",
  SMTP_TOKEN_ADDRESS_UNVERIFIED: "settings.smtp_token_error_address_unverified",
};

export function smtp_token_refusal_key(
  server_code: string | undefined,
): TranslationKey | null {
  return REFUSAL_KEYS[server_code ?? "FORBIDDEN"] ?? null;
}
