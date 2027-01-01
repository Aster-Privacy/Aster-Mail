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
import { useState, useCallback, useEffect, useRef } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import { RoundedQrCode } from "@/components/ui/rounded_qr_code";
import { spoken_secret } from "@/utils/spoken_secret";
import { show_toast } from "@/components/toast/simple_toast";
import { Input } from "@/components/ui/input";
import { TotpBackupCodesModal } from "@/components/settings/security/totp_backup_codes_modal";
import { StepUpModal } from "@/components/settings/step_up_modal";
import {
  initiate_totp_setup,
  verify_totp_setup,
  TotpSetupInitiateResponse,
} from "@/services/api/totp";
import {
  STEP_UP_REQUIRED_CODE,
  to_reauth_proof,
  type StepUpCredentials,
} from "@/services/api/step_up";
import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";
import { copy_text } from "@/utils/copy_text";
import { clear_copied_secret } from "@/utils/clear_copied_secret";
import {
  clear_totp_setup_cache,
  read_cached_totp_setup,
  store_totp_setup,
} from "@/components/settings/security/totp_setup_cache";
import { sign_up_page_url } from "@/lib/site_hosts";

const CODE_LENGTH = 6;

interface TotpInlineSetupProps {
  on_success: () => void;
  on_cancel?: () => void;
  on_busy_change?: (busy: boolean) => void;
}

export function TotpInlineSetup({
  on_success,
  on_cancel,
  on_busy_change,
}: TotpInlineSetupProps) {
  const { t } = use_i18n();
  const [setup_data, set_setup_data] =
    useState<TotpSetupInitiateResponse | null>(read_cached_totp_setup());
  const [verification_code, set_verification_code] = useState("");
  const [backup_codes, set_backup_codes] = useState<string[]>([]);
  const [show_backup_codes, set_show_backup_codes] = useState(false);
  const [is_loading, set_is_loading] = useState(false);
  const [error, set_error] = useState("");
  const [needs_step_up, set_needs_step_up] = useState(false);
  const verifying_ref = useRef(false);
  const initiated_ref = useRef(false);

  const initiate_setup = useCallback(async () => {
    set_is_loading(true);
    set_error("");

    const response = await initiate_totp_setup();

    if (response.server_code === STEP_UP_REQUIRED_CODE) {
      set_needs_step_up(true);
      set_is_loading(false);

      return;
    }

    if (response.error) {
      set_error(response.error);
      set_is_loading(false);

      return;
    }

    if (response.data) {
      store_totp_setup(response.data);
      set_setup_data(response.data);
    }

    set_is_loading(false);
  }, []);

  useEffect(() => {
    if (!initiated_ref.current) {
      initiated_ref.current = true;
      if (!read_cached_totp_setup()) {
        initiate_setup();
      }
    }
  }, [initiate_setup]);

  const handle_verify = async (code = verification_code) => {
    if (!setup_data || code.length !== CODE_LENGTH || verifying_ref.current)
      return;

    verifying_ref.current = true;
    set_is_loading(true);
    set_error("");
    on_busy_change?.(true);

    const response = await verify_totp_setup({
      code,
      setup_token: setup_data.setup_token,
    });

    if (response.server_code === STEP_UP_REQUIRED_CODE) {
      clear_totp_setup_cache();
      set_setup_data(null);
      verifying_ref.current = false;
      set_is_loading(false);
      on_busy_change?.(false);
      void initiate_setup();

      return;
    }

    if (response.error) {
      if (!read_cached_totp_setup()) {
        set_setup_data(null);
        void initiate_setup();
      }
      set_error(response.error);
      verifying_ref.current = false;
      set_is_loading(false);
      on_busy_change?.(false);

      return;
    }

    if (response.data) {
      clear_totp_setup_cache();
      set_backup_codes(response.data.backup_codes);
      set_show_backup_codes(true);
    }

    verifying_ref.current = false;
    set_is_loading(false);
    on_busy_change?.(false);
  };

  const handle_step_up_confirm = async (credentials: StepUpCredentials) => {
    const response = await initiate_totp_setup(to_reauth_proof(credentials));

    if (!response.data) {
      throw new Error(response.error || t("errors.generic"));
    }
    store_totp_setup(response.data);
    set_setup_data(response.data);
    set_error("");
    set_needs_step_up(false);
  };

  const handle_step_up_close = () => {
    set_needs_step_up(false);
    set_error("");
    on_cancel?.();
  };

  const handle_code_change = (value: string) => {
    const code = value.replace(/\D/g, "").slice(0, CODE_LENGTH);

    set_verification_code(code);
    if (error) set_error("");
    if (code.length === CODE_LENGTH && code !== verification_code) {
      void handle_verify(code);
    }
  };

  const copy_secret = async () => {
    if (!setup_data) return;
    if (await copy_text(setup_data.secret)) {
      clear_copied_secret(setup_data.secret);
      show_toast(t("common.copied_to_clipboard"), "success");
    } else {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  return (
    <>
      <div className="min-w-0">
        {is_loading && !setup_data ? (
          <div className="flex items-center justify-center py-10">
            <Spinner className="text-txt-muted" size="lg" />
          </div>
        ) : error && !setup_data && !is_loading ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <ExclamationTriangleIcon className="w-10 h-10 text-red-500" />
            <p className="text-sm text-center text-red-600 dark:text-red-400">
              {error}
            </p>
            <Button variant="secondary" onClick={() => void initiate_setup()}>
              {t("settings.try_again")}
            </Button>
          </div>
        ) : setup_data ? (
          <div className="flex min-w-0 flex-col items-center gap-5 sm:flex-row sm:items-stretch">
            <div aria-hidden="true" className="flex-shrink-0">
              <RoundedQrCode size={184} value={setup_data.otpauth_uri} />
            </div>
            <div className="flex w-full min-w-0 flex-1 flex-col justify-between gap-4">
              <div>
                <p className="text-[15px] font-[550] leading-[1.4] text-txt-primary">
                  {t("settings.scan_qr_code_description")}
                </p>
                <a
                  className="text-sm font-medium text-brand underline-offset-2 hover:underline"
                  href={sign_up_page_url(
                    "/blog/how-to-set-up-two-factor-authentication",
                  )}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {t("settings.view_guide")}
                </a>
              </div>
              <div>
                <p className="text-sm text-txt-secondary">
                  {t("settings.cant_scan_enter_manually")}
                </p>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <code
                    aria-label={spoken_secret(setup_data.secret)}
                    className="notranslate min-w-0 break-words font-mono text-sm font-medium text-txt-primary"
                    translate="no"
                  >
                    {setup_data.secret.replace(/(.{4})(?=.)/g, "$1 ")}
                  </code>
                  <button
                    className="flex-shrink-0 text-sm font-medium text-brand underline-offset-2 hover:underline"
                    type="button"
                    onClick={copy_secret}
                  >
                    {t("common.copy")}
                  </button>
                </div>
              </div>
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void handle_verify();
                }}
              >
                <Input
                  // eslint-disable-next-line jsx-a11y/no-autofocus
                  autoFocus
                  aria-describedby={error ? "totp_setup_error" : undefined}
                  aria-invalid={error ? true : undefined}
                  aria-label={t("settings.authenticator_code")}
                  autoComplete="one-time-code"
                  className="min-w-0 flex-1 tabular-nums"
                  inputMode="numeric"
                  maxLength={CODE_LENGTH + 1}
                  placeholder={t("settings.authenticator_code")}
                  readOnly={is_loading}
                  status={error ? "error" : "default"}
                  value={verification_code}
                  onChange={(e) => handle_code_change(e.target.value)}
                />
                <Button
                  className="flex-shrink-0"
                  disabled={
                    is_loading || verification_code.length !== CODE_LENGTH
                  }
                  size="md"
                  type="submit"
                  variant="primary"
                >
                  {t("common.verify")}
                </Button>
              </form>
              {error && (
                <p
                  className="-mt-2 text-sm text-red-600 dark:text-red-400"
                  id="totp_setup_error"
                  role="alert"
                >
                  {error}
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <TotpBackupCodesModal
        backup_codes={backup_codes}
        is_open={show_backup_codes}
        on_done={() => {
          set_show_backup_codes(false);
          on_success();
        }}
      />

      <StepUpModal
        confirm_label={t("common.continue")}
        description={t("common.step_up_description")}
        is_open={needs_step_up}
        on_close={handle_step_up_close}
        on_confirm={handle_step_up_confirm}
        title={t("settings.setup_two_factor_auth")}
      />
    </>
  );
}
