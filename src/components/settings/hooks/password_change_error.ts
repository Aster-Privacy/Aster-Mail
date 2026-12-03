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

const FINGERPRINT_MISMATCH_CODE = "FINGERPRINT_MISMATCH";

const CLIENT_UPGRADE_REQUIRED_CODE = "CLIENT_UPGRADE_REQUIRED";

const ALIAS_REENCRYPTION_INCOMPLETE_CODE = "ALIAS_REENCRYPTION_INCOMPLETE";

const IDENTITY_CONTINUITY_REQUIRED_CODE = "IDENTITY_CONTINUITY_REQUIRED";

const DATA_NOT_CARRIED_CODE = "PASSWORD_CHANGE_DATA_NOT_CARRIED";

const VAULT_CHANGED_CODE = "VAULT_CHANGED";

const SERVER_ERROR_TRANSLATION_KEYS: Record<string, TranslationKey> = {
  [FINGERPRINT_MISMATCH_CODE]: "settings.password_change_fingerprint_mismatch",
  [CLIENT_UPGRADE_REQUIRED_CODE]:
    "settings.password_change_client_upgrade_required",
  [ALIAS_REENCRYPTION_INCOMPLETE_CODE]:
    "settings.password_change_reencryption_incomplete",
  [IDENTITY_CONTINUITY_REQUIRED_CODE]:
    "settings.password_change_identity_continuity_required",
  [DATA_NOT_CARRIED_CODE]: "settings.password_change_data_not_carried",
  [VAULT_CHANGED_CODE]: "settings.password_change_vault_changed",
  TOTP_REQUIRED: "settings.please_enter_2fa_code",
  INVALID_TWO_FACTOR_CODE: "settings.invalid_2fa_code",
  TOTP_CODE_REPLAYED: "auth.two_fa_code_already_used",
  SECURITY_KEY_REQUIRED: "common.step_up_security_key_hint",
};

export function resolve_password_change_error(
  server_error: string,
  translate: (key: TranslationKey) => string,
  server_code?: string,
): string {
  const by_code = server_code
    ? SERVER_ERROR_TRANSLATION_KEYS[server_code.trim().toUpperCase()]
    : undefined;

  if (by_code) return translate(by_code);

  const normalized = server_error.trim().toUpperCase();
  const translation_key = SERVER_ERROR_TRANSLATION_KEYS[normalized];

  if (translation_key) return translate(translation_key);

  if (normalized.includes(IDENTITY_CONTINUITY_REQUIRED_CODE)) {
    return translate(
      SERVER_ERROR_TRANSLATION_KEYS[IDENTITY_CONTINUITY_REQUIRED_CODE],
    );
  }

  return server_error;
}
