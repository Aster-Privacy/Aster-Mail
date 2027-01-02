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

import { useRef, useState } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";

import { EyeIcon, EyeSlashIcon } from "@/components/auth/auth_styles";
import {
  TurnstileWidget,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { apply_input_transform } from "@/utils/input_transform";
import { clamp_password, sanitize_username_input } from "@/services/sanitize";
import { abuse_message_key } from "@/components/register/hooks/use_registration";

import { DomainDropdown } from "@/components/register/domain_dropdown";
import { PasswordHint } from "@/components/register/password_hint";
import { get_password_hint } from "@/components/register/password_hint_state";
import {
  OnboardingButton,
  OnboardingField,
  OnboardingInput,
  OnboardingNote,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";
import { AddressStatusLine } from "@/components/register/address_status_line";
import { use_address_status } from "@/components/register/hooks/use_address_status";
import { display_name_from_address } from "@/lib/onboarding/address_suggestions";
import { parse_signup_domain } from "@/lib/mail_domains";
import { sign_up_page_url } from "@/lib/site_hosts";

const ADDRESS_ERRORS = [
  "auth.username_in_use",
  "auth.username_not_available",
  "auth.username_taken_during_signup",
  "auth.username_alphanumeric",
  "auth.username_min_length",
  "auth.username_max_length",
  "auth.username_check_rate_limited",
] as const;

type RequiredField = "address" | "password" | "confirm";

interface RegisterStepAccountProps {
  reg: UseRegistrationReturn;
}

export const RegisterStepAccount = ({ reg }: RegisterStepAccountProps) => {
  const input_ref = useRef<HTMLInputElement>(null);
  const password_ref = useRef<HTMLInputElement>(null);
  const confirm_ref = useRef<HTMLInputElement>(null);
  const [refused, set_refused] = useState<readonly RequiredField[]>([]);
  const [typed_domain, set_typed_domain] = useState<string | null>(null);
  const is_busy = reg.step === "generating" || reg.is_checking_username;
  const [name_edited, set_name_edited] = useState(!!reg.display_name);
  const { status, suggestions } = use_address_status(
    reg.username,
    reg.email_domain,
    name_edited ? reg.display_name : "",
  );
  const shown_name = name_edited
    ? reg.display_name
    : display_name_from_address(reg.username);
  const shown_error =
    reg.error && !reg.is_abuse_blocked ? reg.error : undefined;
  const is_address_error = ADDRESS_ERRORS.some(
    (key) => shown_error === reg.t(key),
  );
  const password_hint = get_password_hint(reg.password, reg.confirm_password);
  const is_password_unmet = !["confirm", "mismatch", "good"].includes(
    password_hint,
  );
  const address_error = refused.includes("address")
    ? reg.t("auth.username_min_length")
    : is_address_error
      ? shown_error
      : undefined;
  const is_address_refused = status === "taken" || !!address_error;
  const is_password_refused = refused.includes("password");
  const is_confirm_refused =
    refused.includes("confirm") || password_hint === "mismatch";
  const form_error = is_address_error ? undefined : shown_error;

  const clear_error = (field: RequiredField) => {
    set_refused((current) => current.filter((item) => item !== field));
    if (reg.error) reg.set_error("");
  };

  const submit = () => {
    const missing: RequiredField[] = [];

    set_typed_domain(null);
    if (reg.username.replace(/\./g, "").length < 3) missing.push("address");
    if (is_password_unmet) missing.push("password");
    if (reg.confirm_password !== reg.password || !reg.confirm_password) {
      missing.push("confirm");
    }
    set_refused(missing);
    if (missing.length > 0) {
      const first = {
        address: input_ref,
        password: password_ref,
        confirm: confirm_ref,
      }[missing[0]];

      reg.set_error("");
      first.current?.focus();

      return;
    }
    if (TURNSTILE_SITE_KEY && !reg.captcha_token) {
      reg.set_error(reg.t("auth.complete_captcha_first"));

      return;
    }
    if (!name_edited) reg.set_display_name(shown_name);
    void reg.handle_address_submit(shown_name);
  };

  const password_toggle = (
    <button
      aria-label={reg.t(
        reg.is_password_visible
          ? "settings.hide_password_toggle"
          : "settings.show_password_toggle",
      )}
      className="absolute end-2 top-1/2 flex h-8 w-8 max-lg:h-11 max-lg:w-11 max-lg:end-0.5 -translate-y-1/2 items-center justify-center rounded-md text-txt-muted hover:text-txt-primary"
      type="button"
      onClick={() => reg.set_is_password_visible(!reg.is_password_visible)}
    >
      {reg.is_password_visible ? <EyeSlashIcon /> : <EyeIcon />}
    </button>
  );

  return (
    <StepShell
      centered
      step_key="email"
      title={reg.t("auth.create_your_account")}
    >
      {reg.is_abuse_blocked && (
        <OnboardingNote
          className="mb-4"
          icon={<ExclamationTriangleIcon />}
          tone="warning"
        >
          <span className="block">
            {reg.t(abuse_message_key(reg.abuse_block?.kind ?? null))}
          </span>
          {reg.abuse_block?.reference && (
            <span className="mt-1 block font-mono text-[12.5px] text-txt-secondary">
              {reg.t("auth.abuse_block_reference", {
                reference: reg.abuse_block.reference,
              })}
            </span>
          )}
        </OnboardingNote>
      )}

      <form
        noValidate
        className="w-full"
        onSubmit={(event) => {
          event.preventDefault();
          if (is_busy || status === "taken") return;
          submit();
        }}
      >
        <OnboardingField
          html_for="register_username"
          label={reg.t("auth.onboarding_address_label")}
        >
          <div className="relative w-full">
            <OnboardingInput
              ref={input_ref}
              aria-describedby="register_username_status"
              aria-invalid={is_address_refused || undefined}
              aria-required="true"
              status={is_address_refused ? "error" : "default"}
              id="register_username"
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              autoCapitalize="none"
              autoComplete="username"
              autoCorrect="off"
              className="notranslate pe-36"
              disabled={is_busy}
              maxLength={55}
              placeholder={reg.t("auth.username_placeholder")}
              spellCheck={false}
              translate="no"
              type="text"
              value={
                typed_domain === null
                  ? reg.username
                  : `${reg.username}@${typed_domain}`
              }
              onBlur={() => set_typed_domain(null)}
              onChange={(e) => {
                const raw = e.target.value;
                const at_index = raw.indexOf("@");

                clear_error("address");
                if (at_index === -1) {
                  set_typed_domain(null);
                  reg.set_username(
                    apply_input_transform(e.target, sanitize_username_input),
                  );

                  return;
                }
                reg.set_username(
                  sanitize_username_input(raw.substring(0, at_index)),
                );
                const after = raw.substring(at_index + 1);
                const known_domain = parse_signup_domain(after.toLowerCase());

                set_typed_domain(known_domain ? null : after);
                if (known_domain) reg.set_email_domain(known_domain);
              }}
            />
            <DomainDropdown
              domain={reg.email_domain}
              label={reg.t("auth.switch_domain")}
              on_close={() => input_ref.current?.focus()}
              on_select={(domain) => {
                clear_error("address");
                set_typed_domain(null);
                reg.set_email_domain(domain);
              }}
            />
          </div>
          <AddressStatusLine
            error={address_error}
            id="register_username_status"
            status={status}
          />
          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-x-4 px-1">
              {suggestions.map((item) => (
                <button
                  key={`${item.local_part}@${item.domain}`}
                  className="notranslate min-h-[28px] cursor-pointer break-all bg-transparent text-start text-[13px] font-medium decoration-[var(--accent-color)] underline-offset-4 hover:underline focus-visible:underline"
                  style={{ color: "var(--accent-color)" }}
                  translate="no"
                  type="button"
                  onClick={() => {
                    clear_error("address");
                    set_typed_domain(null);
                    reg.set_username(item.local_part);
                    reg.set_email_domain(
                      item.domain as typeof reg.email_domain,
                    );
                  }}
                >
                  {item.local_part}@{item.domain}
                </button>
              ))}
            </div>
          )}
        </OnboardingField>

        <OnboardingField
          className="mt-3"
          html_for="register_password"
          label={reg.t("auth.password")}
        >
          <div className="relative">
            <OnboardingInput
              ref={password_ref}
              autoComplete="new-password"
              className="pe-12"
              disabled={is_busy}
              id="register_password"
              aria-invalid={is_password_refused || undefined}
              aria-required="true"
              status={is_password_refused ? "error" : "default"}
              aria-describedby="register_password_hint"
              placeholder={reg.t("auth.enter_password_placeholder")}
              type={reg.is_password_visible ? "text" : "password"}
              value={reg.password}
              onChange={(e) => {
                const value = clamp_password(e.target.value);

                clear_error("password");
                reg.set_password(value);
              }}
            />
            {password_toggle}
          </div>
        </OnboardingField>

        <OnboardingField
          className="mt-3"
          html_for="register_confirm_password"
          label={reg.t("auth.confirm_password")}
        >
          <div className="relative">
            <OnboardingInput
              ref={confirm_ref}
              autoComplete="new-password"
              className="pe-12"
              disabled={is_busy}
              id="register_confirm_password"
              aria-invalid={is_confirm_refused || undefined}
              aria-required="true"
              status={is_confirm_refused ? "error" : "default"}
              aria-describedby="register_password_hint"
              placeholder={reg.t("auth.confirm_password_placeholder")}
              type={reg.is_password_visible ? "text" : "password"}
              value={reg.confirm_password}
              onChange={(e) => {
                clear_error("confirm");
                reg.set_confirm_password(clamp_password(e.target.value));
              }}
            />
            {password_toggle}
          </div>
          <PasswordHint
            confirm_password={reg.confirm_password}
            is_refused={
              is_password_unmet ? is_password_refused : is_confirm_refused
            }
            password={reg.password}
            show_intro
          />
        </OnboardingField>

        <OnboardingField
          className="mt-3"
          html_for="register_display_name"
          label={reg.t("auth.setup_name_label")}
        >
          <OnboardingInput
            autoComplete="name"
            disabled={is_busy}
            id="register_display_name"
            maxLength={64}
            type="text"
            placeholder={reg.t("auth.setup_name_label")}
            value={shown_name}
            onChange={(e) => {
              set_name_edited(true);
              reg.set_display_name(e.target.value);
            }}
          />
        </OnboardingField>

        {TURNSTILE_SITE_KEY && (
          <div className="mt-4 flex w-full justify-center">
            <TurnstileWidget
              ref={reg.turnstile_ref}
              on_expire={() => reg.set_captcha_token("")}
              on_verify={(token) => reg.set_captcha_token(token)}
            />
          </div>
        )}

        {form_error && (
          <p
            className="mt-3 text-start text-sm"
            role="alert"
            style={{ color: "var(--color-danger)" }}
          >
            {form_error}
          </p>
        )}

        <OnboardingButton
          className="mt-5 w-full"
          disabled={is_busy || status === "taken"}
          is_loading={is_busy}
          type="submit"
        >
          {reg.t("auth.create_account")}
        </OnboardingButton>
      </form>

      <p className="mt-3 text-center text-[12.5px] leading-5 text-txt-muted">
        {reg.t("auth.terms_footer_continue")}{" "}
        <a
          className="underline hover:text-txt-primary"
          href={sign_up_page_url("/terms")}
          rel="noopener noreferrer"
          target="_blank"
        >
          {reg.t("auth.terms_of_service")}
        </a>{" "}
        {reg.t("common.and")}{" "}
        <a
          className="underline hover:text-txt-primary"
          href={sign_up_page_url("/privacy")}
          rel="noopener noreferrer"
          target="_blank"
        >
          {reg.t("auth.privacy_policy")}
        </a>
        .
      </p>

      {reg.is_adding_account && reg.is_authenticated ? (
        <SkipLink
          label={reg.t("auth.back_to_inbox")}
          on_click={reg.handle_cancel_add_account}
        />
      ) : null}

      <p className="mt-4 text-center text-sm text-txt-tertiary">
        {reg.t("auth.already_have_account")}{" "}
        <a
          className="font-medium text-[var(--accent-color)] hover:underline"
          href="/sign-in"
        >
          {reg.t("auth.sign_in")}
        </a>
      </p>
    </StepShell>
  );
};
