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
import { useState, useEffect } from "react";
import { Button } from "@aster/ui";

import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import { Input } from "@/components/ui/input";
import { ButtonSpinner } from "@/components/ui/spinner";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { matches_account_deletion_phrase } from "@/lib/confirm_phrase";
import { clamp_password } from "@/services/sanitize";
import { api_client } from "@/services/api/client";
import { get_user_salt } from "@/services/api/auth";
import { peek_totp_required } from "@/services/api/step_up_cache";
import { classify_totp_error, get_totp_status } from "@/services/api/totp";
import {
  SECURITY_KEY_REQUIRED_CODE,
  with_security_key,
} from "@/services/api/webauthn";
import { hash_email, base64_to_array } from "@/services/crypto/key_manager";
import {
  derive_current_account_proof,
  read_kdf_version,
  unpin_accounts,
  user_hash_pin_key,
  user_id_pin_key,
} from "@/services/crypto/login_proof";

interface DeleteAccountModalProps {
  is_open: boolean;
  on_close: () => void;
  on_deleted: () => void;
}

export function DeleteAccountModal({
  is_open,
  on_close,
  on_deleted,
}: DeleteAccountModalProps) {
  const { t } = use_i18n();
  const { user, logout } = use_auth();
  const [confirmation_text, set_confirmation_text] = useState("");
  const [password, set_password] = useState("");
  const [totp_code, set_totp_code] = useState("");
  const [two_factor_enabled, set_two_factor_enabled] = useState(
    () => peek_totp_required() === true,
  );
  const [is_deleting, set_is_deleting] = useState(false);
  const [error, set_error] = useState<string | null>(null);

  const is_valid_totp_or_backup_code = (code: string): boolean => {
    if (/^\d{6}$/.test(code)) return true;
    const normalized = code.toUpperCase().replace(/[^A-Z0-9]/g, "");

    return normalized.length === 8 || normalized.length === 12;
  };

  const confirmation_word = t("settings.delete_confirmation_word");
  const is_delete_typed = matches_account_deletion_phrase(confirmation_text, [
    confirmation_word,
    t("common.delete_confirm_phrase"),
  ]);
  const can_submit =
    is_delete_typed &&
    password.length > 0 &&
    (!two_factor_enabled || is_valid_totp_or_backup_code(totp_code));

  useEffect(() => {
    if (!is_open) {
      set_confirmation_text("");
      set_password("");
      set_totp_code("");
      set_is_deleting(false);
      set_error(null);

      return;
    }

    const check_totp = async () => {
      try {
        const status = await get_totp_status();

        set_two_factor_enabled(status.data?.enabled ?? false);
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        set_two_factor_enabled(peek_totp_required() === true);
      }
    };

    check_totp();
  }, [is_open]);

  const handle_delete_account = async () => {
    if (!can_submit || !user?.email || is_deleting) return;

    set_is_deleting(true);
    set_error(null);

    try {
      const user_hash = await hash_email(user.email);
      const salt_response = await get_user_salt({ user_hash });

      if (salt_response.error || !salt_response.data) {
        set_error(t("common.delete_account_error"));
        set_is_deleting(false);

        return;
      }

      const salt = base64_to_array(salt_response.data.salt);
      const password_hash = await derive_current_account_proof(
        password,
        salt,
        read_kdf_version(salt_response.data.kdf_version),
        [user_hash_pin_key(user_hash)],
      );

      const response = await with_security_key((hardware_key_assertion) =>
        api_client.delete<{
          success: boolean;
          message?: string;
        }>("/core/v1/auth/me", {
          data: {
            password_hash,
            totp_code: two_factor_enabled ? totp_code : undefined,
            hardware_key_assertion,
          },
        }),
      );

      if (response.data?.success || response.data?.message) {
        unpin_accounts([
          user_hash_pin_key(user_hash),
          user_id_pin_key(user.id),
        ]);
        await logout();
        on_deleted();
      } else if (response.server_code === SECURITY_KEY_REQUIRED_CODE) {
        set_error(response.error || t("common.failed_to_delete_account"));
      } else if (response.server_code === "INVALID_CREDENTIALS") {
        set_error(t("settings.incorrect_password_error"));
      } else if (classify_totp_error(response) === "locked") {
        set_error(t("auth.two_fa_temporarily_locked"));
      } else if (classify_totp_error(response) === "replayed") {
        set_error(t("auth.two_fa_code_already_used"));
      } else if (response.server_code === "INVALID_TWO_FACTOR_CODE") {
        set_error(t("settings.invalid_2fa_code"));
      } else if (response.server_code === "TWO_FACTOR_CODE_REQUIRED") {
        set_two_factor_enabled(true);
        set_error(t("settings.please_enter_2fa_code"));
      } else if (
        response.server_code === "VALIDATION_ERROR" ||
        (response.code === "VALIDATION_ERROR" && !response.server_code)
      ) {
        set_error(t("settings.invalid_2fa_code"));
      } else if (response.code === "UNAUTHORIZED") {
        set_error(t("settings.session_expired_sign_in"));
      } else {
        set_error(response.error || t("common.failed_to_delete_account"));
      }
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      set_error(
        t(login_safety_error_key(error) ?? "common.delete_account_error"),
      );
    } finally {
      set_is_deleting(false);
    }
  };

  const handle_close = () => {
    if (!is_deleting) {
      on_close();
    }
  };

  return (
    <Modal
      close_on_overlay={!is_deleting}
      is_open={is_open}
      on_close={handle_close}
      show_close_button={!is_deleting}
      size="md"
    >
      <ModalHeader>
        <ModalTitle>{t("settings.delete_your_account")}</ModalTitle>
      </ModalHeader>

      <ModalBody>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label
              className="text-[13px] font-medium"
              htmlFor="delete-password"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("settings.password_label")}
            </label>
            <Input
              autoComplete="current-password"
              disabled={is_deleting}
              id="delete-password"
              maxLength={128}
              name="password"
              placeholder={t("settings.enter_your_password_placeholder")}
              size="lg"
              type="password"
              value={password}
              onChange={(e) => set_password(clamp_password(e.target.value))}
            />
          </div>

          {two_factor_enabled && (
            <div className="space-y-1.5">
              <label
                className="text-[13px] font-medium"
                htmlFor="delete-totp"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("settings.authenticator_or_backup_code")}
              </label>
              <Input
                autoComplete="one-time-code"
                disabled={is_deleting}
                id="delete-totp"
                maxLength={20}
                placeholder="000000"
                size="lg"
                value={totp_code}
                onChange={(e) =>
                  set_totp_code(
                    e.target.value
                      .toUpperCase()
                      .replace(/[^A-Z0-9-]/g, "")
                      .slice(0, 20),
                  )
                }
              />
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t("settings.disable_2fa_code_hint")}
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              className="text-[13px] font-medium"
              htmlFor="delete-confirmation"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("settings.type_delete_to_confirm", {
                word: confirmation_word,
              })}
            </label>
            <Input
              autoComplete="off"
              disabled={is_deleting}
              id="delete-confirmation"
              placeholder={t("settings.type_delete_placeholder", {
                word: confirmation_word,
              })}
              size="lg"
              spellCheck={false}
              value={confirmation_text}
              onChange={(e) => set_confirmation_text(e.target.value)}
              onKeyDown={(e) => {
                if (e["key"] === "Enter" && can_submit) {
                  handle_delete_account();
                }
              }}
            />
          </div>

          {error && (
            <p className="text-[13px]" style={{ color: "var(--color-danger)" }}>
              {error}
            </p>
          )}
        </div>
      </ModalBody>

      <ModalFooter>
        <Button disabled={is_deleting} variant="ghost" onClick={handle_close}>
          {t("common.cancel")}
        </Button>
        <Button
          disabled={!can_submit || is_deleting}
          variant="destructive"
          onClick={handle_delete_account}
        >
          {is_deleting ? (
            <>
              {t("settings.deleting_label")}
              <ButtonSpinner />
            </>
          ) : (
            t("settings.delete_account_button")
          )}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
