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
import {
  ClipboardDocumentIcon,
  QuestionMarkCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import { RoundedQrCode } from "@/components/ui/rounded_qr_code";
import { spoken_secret } from "@/utils/spoken_secret";
import { show_toast } from "@/components/toast/simple_toast";
import { OtpInput } from "@/components/ui/otp_input";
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
import mail_logo_url from "@/assets/mail_logo.webp";
import { copy_text } from "@/utils/copy_text";
import { clear_copied_secret } from "@/utils/clear_copied_secret";
import {
  clear_totp_setup_cache,
  read_cached_totp_setup,
  store_totp_setup,
} from "@/components/settings/security/totp_setup_cache";
import { marketing_url } from "@/lib/site_hosts";

interface TotpInlineSetupProps {
  on_success: () => void;
  on_cancel?: () => void;
}

export function TotpInlineSetup({
  on_success,
  on_cancel,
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
    if (!setup_data || code.length !== 6 || verifying_ref.current) return;

    verifying_ref.current = true;
    set_is_loading(true);
    set_error("");

    const response = await verify_totp_setup({
      code,
      setup_token: setup_data.setup_token,
    });

    if (response.server_code === STEP_UP_REQUIRED_CODE) {
      clear_totp_setup_cache();
      set_setup_data(null);
      verifying_ref.current = false;
      set_is_loading(false);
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

      return;
    }

    if (response.data) {
      clear_totp_setup_cache();
      set_backup_codes(response.data.backup_codes);
      set_show_backup_codes(true);
    }

    verifying_ref.current = false;
    set_is_loading(false);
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
    set_verification_code(value);
    if (error) set_error("");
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
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
          <p className="text-sm font-semibold text-txt-primary">
            {t("settings.enable_2fa")}
          </p>
          <a
            className="flex items-center gap-1 text-xs font-medium text-txt-muted hover:text-txt-primary transition-colors flex-shrink-0"
            href={marketing_url(
              "/blog/how-to-set-up-two-factor-authentication",
            )}
            rel="noopener noreferrer"
            target="_blank"
          >
            <QuestionMarkCircleIcon className="w-4 h-4" />
            {t("settings.view_guide")}
          </a>
        </div>

        {is_loading && !setup_data ? (
          <div className="flex items-center justify-center py-10">
            <Spinner className="text-txt-muted" size="lg" />
          </div>
        ) : error && !setup_data && !is_loading ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <ExclamationTriangleIcon className="w-10 h-10 text-red-500" />
            <p className="text-sm text-center text-red-500">{error}</p>
            <Button variant="secondary" onClick={() => void initiate_setup()}>
              {t("settings.try_again")}
            </Button>
          </div>
        ) : setup_data ? (
          <div className="flex flex-col lg:flex-row gap-3 lg:items-start min-w-0">
            <div
              aria-hidden="true"
              className="flex-shrink-0 flex justify-center"
            >
              <RoundedQrCode
                logo_src={mail_logo_url}
                size={210}
                value={setup_data.otpauth_uri}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-txt-secondary">
                {t("settings.scan_qr_code_description")}
              </p>
              <button
                aria-label={`${t("settings.cant_scan_enter_manually")} ${spoken_secret(setup_data.secret)}. ${t("common.copy")}`}
                className="flex items-center gap-2 mt-1.5 group"
                type="button"
                onClick={copy_secret}
              >
                <code className="px-2 py-1 rounded-md text-xs font-mono break-all bg-surf-tertiary text-txt-primary group-hover:bg-surf-quaternary transition-colors">
                  {setup_data.secret}
                </code>
                <ClipboardDocumentIcon className="w-4 h-4 text-txt-muted flex-shrink-0 group-hover:text-txt-primary transition-colors" />
              </button>
              <div className="mt-2.5">
                <OtpInput
                  align="left"
                  disabled={is_loading}
                  status={error ? "error" : "default"}
                  value={verification_code}
                  onChange={handle_code_change}
                  onComplete={handle_verify}
                />
                {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
              </div>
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
