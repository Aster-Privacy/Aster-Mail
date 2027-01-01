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
import { RecoveryCodeList } from "@/components/common/recovery_code_list";
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownTrayIcon,
  DocumentDuplicateIcon,
  ExclamationTriangleIcon,
  PrinterIcon,
} from "@heroicons/react/24/solid";
import { Island, Spinner } from "@aster/ui";

import { ImportProgressBar } from "@/components/register/import_progress";
import {
  TurnstileWidget,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  OnboardingButton,
  OnboardingNote,
  OnboardingInput,
  OptionList,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";

interface RegisterStepRecoveryCodesProps {
  reg: UseRegistrationReturn;
}

export const RegisterStepRecoveryCodes = ({
  reg,
}: RegisterStepRecoveryCodesProps) => {
  const has_saved =
    reg.is_pdf_downloaded ||
    reg.is_text_downloaded ||
    reg.has_copied_key ||
    reg.has_printed_codes;

  return (
    <StepShell
      step_key="recovery_key"
      subtitle={reg.t("auth.store_codes_safely")}
      title={reg.t("auth.save_recovery_codes")}
    >
      {reg.session_issue && (
        <p className="mb-4 w-full text-[14px] text-txt-secondary">
          {reg.t("auth.account_created_sign_in_pending")}
        </p>
      )}
      {reg.is_invited && reg.generated_email && (
        <div className="mb-4 flex flex-col gap-0.5">
          <span className="text-xs text-txt-muted">
            {reg.t("auth.your_new_aster_address")}
          </span>
          <span
            className="text-sm font-semibold text-txt-primary notranslate"
            translate="no"
          >
            {reg.generated_email}
          </span>
        </div>
      )}

      <RecoveryCodeList codes={reg.recovery_codes} />

      <OnboardingNote
        className="mt-3"
        icon={<ExclamationTriangleIcon />}
        tone="warning"
      >
        {reg.t("auth.recovery_codes_only_way")}
      </OnboardingNote>

      <ImportProgressBar is_quiet_start progress={reg.import_progress} />

      <div className="mt-6">
        <OptionList
          items={[
            {
              id: "download",
              label: reg.t("common.download"),
              icon: <ArrowDownTrayIcon />,
              disabled: reg.is_downloading_key,
              on_press: () => void reg.handle_download_key(),
            },
            {
              id: "copy",
              label: reg.t("auth.copy_codes_to_clipboard"),
              icon: <DocumentDuplicateIcon />,
              on_press: () => void reg.handle_copy_codes(),
            },
            {
              id: "print",
              label: reg.t("auth.print_codes"),
              icon: <PrinterIcon />,
              on_press: reg.handle_print_codes,
            },
          ]}
        />
      </div>

      <OnboardingButton
        className="mt-7 w-full"
        disabled={reg.is_downloading_key}
        variant="primary"
        onClick={() => {
          if (has_saved) {
            void reg.handle_advance_from_recovery_key();
          } else {
            reg.set_show_skip_confirmation(true);
          }
        }}
      >
        {reg.t("common.continue")}
      </OnboardingButton>

      <ConfirmationModal
        cancel_text={reg.t("common.go_back")}
        confirm_text={reg.t("common.continue_anyway")}
        is_open={reg.show_skip_confirmation}
        message={reg.t("auth.recovery_codes_warning")}
        on_cancel={() => reg.set_show_skip_confirmation(false)}
        on_confirm={() => {
          reg.set_show_skip_confirmation(false);
          void reg.handle_advance_from_recovery_key();
        }}
        title={reg.t("common.are_you_sure")}
        variant="warning"
      />
    </StepShell>
  );
};

interface RegisterStepRecoveryEmailProps {
  reg: UseRegistrationReturn;
}

export const RegisterStepRecoveryEmailVerification = ({
  reg,
}: RegisterStepRecoveryEmailProps) => {
  return (
    <StepShell
      step_key="recovery_email_verification"
      subtitle={
        reg.is_email_verified
          ? reg.t("auth.recovery_email_verified_desc")
          : reg.t("auth.verification_email_sent_to_desc", {
              email: reg.recovery_email.trim(),
            })
      }
      title={
        reg.is_email_verified
          ? reg.t("auth.recovery_email_verified")
          : reg.t("auth.check_your_inbox")
      }
    >
      {!reg.is_email_verified && (
        <>
          <Island padding="md">
            <div aria-live="polite" className="flex items-center gap-3">
              <Spinner size="sm" />
              <span className="text-[14px] text-txt-secondary">
                {reg.t("auth.waiting_for_verification")}
              </span>
            </div>
          </Island>
          <p className="mt-3 px-1 text-[13px] leading-5 text-txt-muted">
            {reg.t("common.check_spam_folder_note")}
          </p>

          <OnboardingButton
            className="mt-4 w-full"
            disabled={reg.resend_cooldown > 0 || reg.is_resending_verification}
            variant="secondary"
            onClick={reg.handle_resend_verification}
          >
            {reg.resend_cooldown > 0
              ? reg.t("auth.resend_in_seconds", {
                  seconds: reg.resend_cooldown.toString(),
                })
              : reg.is_resending_verification
                ? reg.t("common.sending")
                : reg.t("auth.resend_verification_email")}
          </OnboardingButton>

          <OnboardingButton
            className="mt-3 w-full"
            variant="secondary"
            onClick={reg.handle_change_recovery_email}
          >
            {reg.t("auth.change_account")}
          </OnboardingButton>

          {!reg.recovery_email_required && (
            <SkipLink
              label={reg.t("auth.skip_verification")}
              on_click={reg.handle_skip_verification}
            />
          )}
        </>
      )}
    </StepShell>
  );
};

export const RegisterStepRecoveryEmail = ({
  reg,
}: RegisterStepRecoveryEmailProps) => {
  return (
    <StepShell
      step_key="recovery_email"
      subtitle={reg.t("auth.recovery_email_step_desc")}
      title={reg.t("auth.password_recovery_email")}
    >
      {reg.recovery_email_required && (
        <OnboardingNote
          className="mb-4"
          icon={<ExclamationTriangleIcon />}
          tone="warning"
        >
          {reg.t("auth.recovery_email_required_notice")}
        </OnboardingNote>
      )}

      <OnboardingInput
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        aria-describedby={
          reg.recovery_email_error ? "register_recovery_email_error" : undefined
        }
        aria-invalid={reg.recovery_email_error ? true : undefined}
        aria-label={reg.t("common.recovery_email_label")}
        autoComplete="email"
        disabled={reg.is_saving_recovery_email}
        placeholder={reg.t("auth.backup_email_placeholder")}
        status={reg.recovery_email_error ? "error" : "default"}
        type="email"
        value={reg.recovery_email}
        onChange={(e) => {
          reg.set_recovery_email(e.target.value);
          if (reg.recovery_email_error) reg.set_recovery_email_error("");
        }}
        onKeyDown={(e) =>
          e["key"] === "Enter" &&
          !reg.is_saving_recovery_email &&
          reg.handle_recovery_email_continue()
        }
      />

      <AnimatePresence>
        {reg.recovery_email_error && (
          <motion.p
            key="register_recovery_email_error"
            animate={{ opacity: 1 }}
            className="mt-2 px-1 text-start text-[13px]"
            exit={{ opacity: 0 }}
            id="register_recovery_email_error"
            initial={{ opacity: 0 }}
            role="alert"
            style={{ color: "var(--color-danger)" }}
            transition={{ duration: 0.15 }}
          >
            {reg.recovery_email_error}
          </motion.p>
        )}
      </AnimatePresence>

      <OnboardingButton
        className="mt-4 w-full"
        disabled={reg.is_saving_recovery_email}
        is_loading={reg.is_saving_recovery_email}
        variant="primary"
        onClick={reg.handle_recovery_email_continue}
      >
        {reg.t("common.continue")}
      </OnboardingButton>

      {!reg.recovery_email_required && (
        <SkipLink
          disabled={reg.is_saving_recovery_email}
          label={reg.t("auth.skip_for_now")}
          on_click={() => void reg.handle_recovery_email_skip()}
        />
      )}
    </StepShell>
  );
};

interface RegisterStepRecoveryEmailGateProps {
  reg: UseRegistrationReturn;
}

export const RegisterStepRecoveryEmailGate = ({
  reg,
}: RegisterStepRecoveryEmailGateProps) => {
  return (
    <StepShell
      step_key="recovery_email_gate"
      subtitle={reg.t("auth.recovery_email_required_gate_desc")}
      title={reg.t("auth.recovery_email_required_gate_title")}
    >
      <OnboardingInput
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        aria-describedby={
          reg.recovery_email_error ? "register_recovery_email_error" : undefined
        }
        aria-invalid={reg.recovery_email_error ? true : undefined}
        aria-label={reg.t("common.recovery_email_label")}
        autoComplete="email"
        disabled={reg.is_saving_recovery_email}
        placeholder={reg.t("auth.backup_email_placeholder")}
        status={reg.recovery_email_error ? "error" : "default"}
        type="email"
        value={reg.recovery_email}
        onChange={(e) => {
          reg.set_recovery_email(e.target.value);
          if (reg.recovery_email_error) reg.set_recovery_email_error("");
        }}
        onKeyDown={(e) =>
          e["key"] === "Enter" &&
          !reg.is_saving_recovery_email &&
          reg.handle_recovery_email_gate_submit()
        }
      />

      <AnimatePresence>
        {reg.recovery_email_error && (
          <motion.p
            key="register_recovery_email_error"
            animate={{ opacity: 1 }}
            className="mt-2 px-1 text-start text-[13px]"
            exit={{ opacity: 0 }}
            id="register_recovery_email_error"
            initial={{ opacity: 0 }}
            role="alert"
            style={{ color: "var(--color-danger)" }}
            transition={{ duration: 0.15 }}
          >
            {reg.recovery_email_error}
          </motion.p>
        )}
      </AnimatePresence>

      <TurnstileWidget
        ref={reg.turnstile_ref}
        on_expire={() => reg.set_captcha_token("")}
        on_verify={reg.set_captcha_token}
      />

      <OnboardingButton
        className="mt-4 w-full"
        disabled={
          reg.is_saving_recovery_email ||
          (!!TURNSTILE_SITE_KEY && !reg.captcha_token)
        }
        is_loading={reg.is_saving_recovery_email}
        variant="primary"
        onClick={reg.handle_recovery_email_gate_submit}
      >
        {reg.t("common.continue")}
      </OnboardingButton>
    </StepShell>
  );
};
