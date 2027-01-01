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
import type { StepUpCredentials } from "@/services/api/step_up";
import type { StepUpProof } from "@/services/api/guard";

import { useState, useRef, useEffect, useCallback } from "react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { ButtonSpinner } from "@/components/ui/spinner";
import { derive_step_up_credentials } from "@/services/api/step_up";
import { use_totp_required } from "@/hooks/use_totp_required";
import {
  list_hardware_keys,
  perform_step_up_webauthn_assertion,
} from "@/services/api/webauthn";
import {
  build_step_up_proof,
  passkey_step_up_proof,
} from "@/services/guard/sign_action";
import { is_passkey_supported } from "@/services/api/passkeys";
import { is_desktop } from "@/native/invoke_bridge";
import { open_external } from "@/utils/open_link";
import { use_i18n } from "@/lib/i18n/context";
import { clamp_password } from "@/services/sanitize";
import { ignore_error } from "@/lib/ignore_error";
import { user_facing_error } from "@/utils/user_facing_error";

function rejected_field(err: unknown): string {
  const field = (err as { field?: unknown } | null)?.field;

  return typeof field === "string" ? field : "all";
}

interface StepUpModalProps {
  is_open: boolean;
  on_close: () => void;
  on_confirm?: (credentials: StepUpCredentials) => Promise<void>;
  on_proof?: (proof: StepUpProof) => Promise<void>;
  allow_passkey?: boolean;
  allow_password_without_key?: boolean;
  allow_security_key?: boolean;
  title: string;
  description: string;
  confirm_label: string;
  destructive?: boolean;
  security_key_hint?: string;
}

export function StepUpModal({
  is_open,
  on_close,
  on_confirm,
  on_proof,
  allow_passkey = false,
  allow_password_without_key = false,
  allow_security_key = false,
  title,
  description,
  confirm_label,
  destructive = false,
  security_key_hint,
}: StepUpModalProps) {
  const { t } = use_i18n();
  const [password, set_password] = useState("");
  const [code, set_code] = useState("");
  const { totp_required, totp_unknown, totp_failed } =
    use_totp_required(is_open);
  const totp_optional = totp_failed;
  const [has_hardware_keys, set_has_hardware_keys] = useState(false);
  const [prefers_key, set_prefers_key] = useState(false);
  const [show_password, set_show_password] = useState(false);
  const [is_loading, set_is_loading] = useState(false);
  const [error, set_error] = useState("");
  const [error_field, set_error_field] = useState<string>("all");
  const [keys_error, set_keys_error] = useState(false);
  const input_ref = useRef<HTMLInputElement>(null);
  const submitting_ref = useRef(false);

  const load_hardware_keys = useCallback(() => {
    set_keys_error(false);

    return list_hardware_keys()
      .then((res) => {
        if (!res.data) {
          set_keys_error(true);

          return;
        }
        set_has_hardware_keys(res.data.keys.length > 0);
      })
      .catch((caught) => {
        set_keys_error(true);
        ignore_error("components/settings/step_up_modal:StepUpModal", caught);
      });
  }, []);

  useEffect(() => {
    set_password("");
    set_code("");
    if (!is_open) return;
    set_error("");
    set_error_field("all");
    set_show_password(false);
    set_has_hardware_keys(false);
    set_prefers_key(false);
    set_keys_error(false);
    setTimeout(() => input_ref.current?.focus(), 100);

    void load_hardware_keys();
  }, [is_open, load_hardware_keys]);

  const field_has_error = (field: string) =>
    !!error && (error_field === "all" || error_field === field);

  const passkeys_work = !is_desktop() && is_passkey_supported();
  const can_choose_key =
    allow_security_key &&
    !on_proof &&
    totp_required &&
    has_hardware_keys &&
    passkeys_work;
  const uses_key_choice = can_choose_key && prefers_key;
  const needs_code = totp_required && !uses_key_choice;
  const asks_for_key = !needs_code && has_hardware_keys && passkeys_work;
  const key_needs_browser =
    !on_proof &&
    !allow_password_without_key &&
    !totp_required &&
    has_hardware_keys &&
    !passkeys_work;
  const can_submit =
    !!password &&
    !totp_unknown &&
    (!needs_code || code.length === 6) &&
    !key_needs_browser &&
    !is_loading;

  const handle_confirm = async () => {
    if (!password || submitting_ref.current) return;
    if (totp_unknown || key_needs_browser) return;
    if (needs_code && code.length !== 6) return;

    submitting_ref.current = true;
    set_is_loading(true);
    set_error("");

    try {
      const credentials = await derive_step_up_credentials(
        password,
        !uses_key_choice && code.length === 6 ? code : undefined,
      );

      if (asks_for_key) {
        credentials.hardware_key_assertion =
          await perform_step_up_webauthn_assertion();
      }

      if (on_proof) {
        await on_proof(build_step_up_proof(credentials));
      } else if (on_confirm) {
        await on_confirm(credentials);
      }
      set_password("");
      set_code("");
    } catch (err) {
      const safety_key = login_safety_error_key(err);

      set_error_field(rejected_field(err));
      set_error(
        safety_key
          ? t(safety_key)
          : user_facing_error(err, t("common.step_up_error")),
      );
    } finally {
      submitting_ref.current = false;
      set_is_loading(false);
    }
  };

  const switch_second_factor = () => {
    set_prefers_key(!prefers_key);
    set_code("");
    set_error("");
    set_error_field("all");
  };

  const handle_passkey = async () => {
    if (!on_proof || submitting_ref.current) return;

    submitting_ref.current = true;
    set_is_loading(true);
    set_error("");

    try {
      await on_proof(await passkey_step_up_proof());
    } catch (err) {
      set_error_field(rejected_field(err));
      set_error(user_facing_error(err, t("common.step_up_error")));
    } finally {
      submitting_ref.current = false;
      set_is_loading(false);
    }
  };

  return (
    <Modal
      close_on_escape={!is_loading}
      close_on_overlay={!is_loading}
      is_open={is_open}
      on_close={on_close}
      show_close_button={!is_loading}
      size="md"
    >
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
        <ModalDescription>{description}</ModalDescription>
      </ModalHeader>
      <ModalBody>
        <div className="space-y-4">
          <div>
            <label
              className="text-sm font-medium block mb-2 text-txt-primary"
              htmlFor="step-up-password"
            >
              {t("settings.password")}
            </label>
            <div className="relative">
              <Input
                ref={input_ref}
                autoComplete="current-password"
                className="w-full pe-10"
                disabled={is_loading}
                id="step-up-password"
                maxLength={128}
                name="password"
                placeholder={t("settings.enter_your_password_placeholder")}
                status={field_has_error("password") ? "error" : "default"}
                type={show_password ? "text" : "password"}
                value={password}
                onChange={(e) => set_password(clamp_password(e.target.value))}
                onKeyDown={(e) =>
                  e["key"] === "Enter" && !needs_code && handle_confirm()
                }
              />
              <button
                aria-label={
                  show_password
                    ? t("settings.hide_password_toggle")
                    : t("settings.show_password_toggle")
                }
                className="absolute end-3 top-1/2 -translate-y-1/2 text-txt-muted"
                type="button"
                onClick={() => set_show_password(!show_password)}
              >
                {show_password ? (
                  <EyeSlashIcon className="w-4 h-4" />
                ) : (
                  <EyeIcon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {(needs_code ||
            totp_optional ||
            (!uses_key_choice && !!error && error_field === "code")) && (
            <div>
              <label
                className="text-sm font-medium block mb-2 text-txt-primary"
                htmlFor="step-up-code"
              >
                {t("settings.authenticator_code")}
              </label>
              <Input
                autoComplete="one-time-code"
                className="text-center text-2xl font-semibold tracking-[0.5em]"
                disabled={is_loading}
                id="step-up-code"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                status={field_has_error("code") ? "error" : "default"}
                type="text"
                value={code}
                onChange={(e) =>
                  set_code(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                onKeyDown={(e) => e["key"] === "Enter" && handle_confirm()}
              />
            </div>
          )}

          {key_needs_browser ? (
            <div className="flex flex-col items-start gap-2">
              <p className="text-sm text-txt-tertiary">
                {t("common.step_up_key_needs_browser")}
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => open_external("/settings/security")}
              >
                {t("settings.passkeys_open_in_browser")}
              </Button>
            </div>
          ) : (
            asks_for_key && (
              <p className="text-sm text-txt-tertiary">
                {security_key_hint ?? t("common.step_up_security_key_hint")}
              </p>
            )
          )}

          {can_choose_key && (
            <button
              className="text-start text-sm rounded-sm text-txt-muted underline underline-offset-2 transition-colors hover:text-txt-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] disabled:opacity-50"
              disabled={is_loading}
              type="button"
              onClick={switch_second_factor}
            >
              {uses_key_choice
                ? t("auth.use_authenticator_instead")
                : t("auth.reset_second_factor_use_key")}
            </button>
          )}

          {keys_error && (
            <div className="flex flex-col items-center gap-2">
              <p className="text-sm text-center text-txt-muted">
                {t("settings.failed_load_security_status")}
              </p>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => void load_hardware_keys()}
              >
                {t("settings.try_again")}
              </Button>
            </div>
          )}

          {on_proof && allow_passkey && passkeys_work && (
            <Button
              className="w-full"
              disabled={is_loading}
              size="sm"
              variant="ghost"
              onClick={() => void handle_passkey()}
            >
              {t("guard.step_up_use_passkey")}
            </Button>
          )}

          {error && (
            <p
              aria-live="polite"
              className="text-sm text-center text-red-600 dark:text-red-400"
              data-testid="step_up_error"
              role="alert"
            >
              {error}
            </p>
          )}
        </div>
      </ModalBody>
      <ModalFooter>
        <Button disabled={is_loading} variant="outline" onClick={on_close}>
          {t("common.cancel")}
        </Button>
        <Button
          disabled={!can_submit}
          variant={destructive ? "destructive" : "depth"}
          onClick={handle_confirm}
        >
          {confirm_label}
          {null}
          {is_loading && <ButtonSpinner />}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
