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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { AnimatePresence, motion } from "framer-motion";
import { Tooltip } from "@aster/ui";

import { EyeIcon, EyeSlashIcon } from "@/components/auth/auth_styles";
import {
  TurnstileWidget,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import {
  OnboardingButton,
  OnboardingField,
  OnboardingInput,
  StepShell,
} from "@/components/register/register_shared";
import { PASSWORD_MIN_LENGTH, clamp_password } from "@/services/sanitize";
import { marketing_url } from "@/lib/site_hosts";

interface RegisterStepPasswordProps {
  reg: UseRegistrationReturn;
}

interface OnboardingInputWithEndContentProps extends React.ComponentProps<
  typeof OnboardingInput
> {
  end_content: React.ReactNode;
}

const OnboardingInputWithEndContent = ({
  end_content,
  className,
  ...props
}: OnboardingInputWithEndContentProps) => (
  <div className="relative">
    <OnboardingInput className={`pe-12 ${className ?? ""}`} {...props} />
    <div className="absolute end-3 top-1/2 flex -translate-y-1/2 items-center text-txt-muted">
      {end_content}
    </div>
  </div>
);

const RuleIcon = ({ met }: { met: boolean }) => (
  <svg
    aria-hidden="true"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
  >
    {met ? (
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" strokeWidth="2" />
    ) : (
      <circle cx="8" cy="8" r="5.25" strokeWidth="1.5" />
    )}
  </svg>
);

interface RuleRowProps {
  label: string;
  met: boolean;
}

const RuleRow = ({ label, met }: RuleRowProps) => (
  <li className="flex items-center gap-2.5">
    <span
      className={`flex-shrink-0 transition-all duration-200 ${
        met ? "text-[var(--color-success)]" : "text-txt-muted"
      }`}
    >
      <RuleIcon met={met} />
    </span>
    <span
      className={`text-[13px] transition-colors duration-200 ${
        met ? "text-txt-primary" : "text-txt-tertiary"
      }`}
    >
      {label}
    </span>
  </li>
);

const TERMS_URL = marketing_url("/terms");
const PRIVACY_URL = marketing_url("/privacy");

export const RegisterStepPassword = ({ reg }: RegisterStepPasswordProps) => {
  const is_captcha_pending = !!TURNSTILE_SITE_KEY && !reg.captcha_token;
  const password = reg.password;
  const has_length = password.length >= PASSWORD_MIN_LENGTH;
  const has_case = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const has_number = /[0-9]/.test(password);
  const has_match =
    reg.confirm_password.length > 0 && reg.confirm_password === password;
  const mismatch_message = reg.t("auth.passwords_do_not_match_register");
  const is_mismatch_error = reg.error === mismatch_message;
  const is_password_error = !!reg.error && !is_mismatch_error;

  const clear_error = () => {
    if (reg.error) reg.set_error("");
  };

  const submit = () => {
    if (is_captcha_pending) {
      reg.set_error(reg.t("auth.complete_captcha_first"));

      return;
    }
    void reg.handle_password_next();
  };

  const eye_button = (visible: boolean, toggle: () => void) => (
    <Tooltip
      tip={
        visible
          ? reg.t("settings.hide_password_toggle")
          : reg.t("settings.show_password_toggle")
      }
    >
      <button
        aria-label={
          visible
            ? reg.t("settings.hide_password_toggle")
            : reg.t("settings.show_password_toggle")
        }
        className="flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:text-txt-primary focus:outline-none"
        tabIndex={-1}
        type="button"
        onClick={toggle}
      >
        {visible ? <EyeSlashIcon /> : <EyeIcon />}
      </button>
    </Tooltip>
  );

  return (
    <StepShell
      back_label={reg.t("common.back")}
      on_back={
        reg.is_claim
          ? undefined
          : () => {
              reg.set_error("");
              reg.set_step("email");
            }
      }
      step_key="password"
      subtitle={reg.t("auth.recommend_strong_password")}
      title={reg.t("auth.create_a_password")}
    >
      <form
        noValidate
        className="w-full"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <input
          hidden
          readOnly
          autoComplete="username"
          name="username"
          type="text"
          value={`${reg.username}@${reg.email_domain}`}
        />
        <div className="w-full space-y-3">
          <OnboardingField
            html_for="register_password"
            label={reg.t("auth.password")}
          >
            <OnboardingInputWithEndContent
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              autoComplete="new-password"
              end_content={eye_button(reg.is_password_visible, () =>
                reg.set_is_password_visible(!reg.is_password_visible),
              )}
              id="register_password"
              maxLength={128}
              placeholder={reg.t("auth.enter_password_placeholder")}
              status={is_password_error ? "error" : "default"}
              type={reg.is_password_visible ? "text" : "password"}
              value={password}
              onBlur={reg.handle_password_blur}
              onChange={(e) => {
                clear_error();
                reg.set_password(clamp_password(e.target.value));
              }}
            />
          </OnboardingField>
          <OnboardingField
            html_for="register_confirm_password"
            label={reg.t("auth.confirm_password")}
          >
            <OnboardingInputWithEndContent
              autoComplete="new-password"
              end_content={eye_button(reg.is_confirm_password_visible, () =>
                reg.set_is_confirm_password_visible(
                  !reg.is_confirm_password_visible,
                ),
              )}
              id="register_confirm_password"
              maxLength={128}
              placeholder={reg.t("auth.confirm_password_placeholder")}
              status={is_mismatch_error ? "error" : "default"}
              type={reg.is_confirm_password_visible ? "text" : "password"}
              value={reg.confirm_password}
              onChange={(e) => {
                clear_error();
                reg.set_confirm_password(clamp_password(e.target.value));
              }}
            />
          </OnboardingField>
        </div>

        <ul
          aria-label={reg.t("auth.password_requirements")}
          className="mt-4 flex flex-col gap-2 rounded-[var(--aster-radius-field,16px)] bg-[var(--aster-field-bg,color-mix(in_srgb,var(--text-primary)_7%,var(--bg-primary)))] px-4 py-3.5"
        >
          <RuleRow
            label={reg.t("auth.password_rule_length")}
            met={has_length}
          />
          <RuleRow label={reg.t("auth.password_rule_case")} met={has_case} />
          <RuleRow
            label={reg.t("auth.password_rule_number")}
            met={has_number}
          />
          <RuleRow label={reg.t("auth.passwords_match")} met={has_match} />
        </ul>

        <AnimatePresence initial={false}>
          {(reg.error || reg.password_breach_warning) && (
            <motion.p
              animate={{ opacity: 1, height: "auto" }}
              className="overflow-hidden px-1 text-start text-[13px]"
              exit={{ opacity: 0, height: 0 }}
              initial={{ opacity: 0, height: 0 }}
              role="alert"
              style={{
                color: reg.error
                  ? "var(--color-danger)"
                  : "var(--color-warning)",
              }}
              transition={{ duration: 0.15 }}
            >
              <span className="block pt-2">
                {reg.error || reg.t("auth.password_breach_warning")}
              </span>
            </motion.p>
          )}
        </AnimatePresence>

        <TurnstileWidget
          ref={reg.turnstile_ref}
          on_expire={() => reg.set_captcha_token("")}
          on_verify={reg.set_captcha_token}
        />

        <p className="mt-4 text-start text-xs leading-relaxed text-txt-muted">
          {reg.t("auth.terms_footer_continue")}{" "}
          <a
            className="underline hover:text-txt-primary"
            href={TERMS_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            {reg.t("auth.terms_of_service")}
          </a>{" "}
          {reg.t("common.and")}{" "}
          <a
            className="underline hover:text-txt-primary"
            href={PRIVACY_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            {reg.t("auth.privacy_policy")}
          </a>
          .
        </p>
        <OnboardingButton
          className="mt-5 w-full"
          type="submit"
          variant="primary"
        >
          {reg.t("common.continue")}
        </OnboardingButton>
      </form>
    </StepShell>
  );
};
