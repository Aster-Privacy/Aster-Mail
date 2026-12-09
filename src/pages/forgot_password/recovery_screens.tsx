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
import type { ChangeEvent, KeyboardEvent, ReactNode } from "react";
import type { RecoveryStep } from "./shared";
import type { use_recovery_flow } from "./use_recovery_flow";

import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowDownTrayIcon,
  CheckIcon,
  DocumentDuplicateIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  KeyIcon,
  LifebuoyIcon,
  PrinterIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import { Checkbox, Island, IslandRow } from "@aster/ui";

import { AccountChip, Alert, PasswordStrengthIndicator } from "./shared";
import {
  caret_after_format,
  format_recovery_code_typing,
} from "./recovery_code_input";

import {
  OnboardingButton,
  OnboardingField,
  OnboardingInput,
  OnboardingNote,
  OptionList,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";
import {
  EyeIcon,
  EyeSlashIcon,
  InputWithEndContent,
} from "@/components/auth/auth_styles";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";
import { sanitize_username, clamp_password } from "@/services/sanitize";
import { format_guard_time } from "@/components/guard/guard_waiting_screen";
import { Spinner } from "@/components/ui/spinner";
import { open_external } from "@/utils/open_link";

export type RecoveryFlow = ReturnType<typeof use_recovery_flow>;

const SUPPORT_MAIL_URL = "mailto:support@astermail.org";
const HELP_CENTER_URL = "https://astermail.org/help";
const ASTER_DOMAINS = ["astermail.org", "aster.cx"] as const;

type AsterDomain = (typeof ASTER_DOMAINS)[number];

export function split_recovery_address(raw: string): {
  username: string;
  domain: AsterDomain | null;
} {
  const at_index = raw.indexOf("@");

  if (at_index === -1) {
    return { username: sanitize_username(raw), domain: null };
  }

  const local = sanitize_username(raw.substring(0, at_index));
  const domain_part = raw
    .substring(at_index + 1)
    .toLowerCase()
    .replace(/\.$/, "");
  const matched = ASTER_DOMAINS.find((domain) => domain === domain_part);

  if (matched) return { username: local, domain: matched };

  return {
    username: `${local}@${domain_part.replace(/[^a-z0-9.-]/g, "")}`,
    domain: null,
  };
}

const on_enter =
  (action: () => void) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") action();
  };

interface VisibilityToggleProps {
  visible: boolean;
  on_toggle: () => void;
  show_label: string;
  hide_label: string;
}

const VisibilityToggle = ({
  visible,
  on_toggle,
  show_label,
  hide_label,
}: VisibilityToggleProps) => (
  <button
    aria-label={visible ? hide_label : show_label}
    className="flex items-center justify-center focus:outline-none"
    type="button"
    onClick={on_toggle}
  >
    {visible ? <EyeSlashIcon /> : <EyeIcon />}
  </button>
);

interface ScreenErrorProps {
  message: string;
  is_dark: boolean;
}

const ScreenError = ({ message, is_dark }: ScreenErrorProps) => (
  <AnimatePresence>
    {message && <Alert is_dark={is_dark} message={message} />}
  </AnimatePresence>
);

interface RecoveryScreensProps {
  flow: RecoveryFlow;
}

export const RecoveryScreens = ({ flow }: RecoveryScreensProps) => {
  const { t } = use_i18n();
  const [is_busy, set_is_busy] = useState(false);
  const code_input_ref = useRef<HTMLInputElement | null>(null);

  const run = async (action: () => unknown) => {
    if (is_busy) return;
    set_is_busy(true);
    try {
      await action();
    } finally {
      set_is_busy(false);
    }
  };

  const go_to = (next: RecoveryStep) => {
    flow.set_error("");
    flow.go_to(next);
  };

  const sign_in = () => flow.navigate("/sign-in");

  const account_chip = (allow_change: boolean) =>
    flow.email ? (
      <div className="mb-5 flex justify-center">
        <AccountChip
          email={flow.email}
          label={t("auth.change_account")}
          on_click={allow_change ? () => go_to("email") : undefined}
        />
      </div>
    ) : null;

  const password_toggle = (visible: boolean, on_toggle: () => void) => (
    <VisibilityToggle
      hide_label={t("settings.hide_password_toggle")}
      on_toggle={on_toggle}
      show_label={t("settings.show_password_toggle")}
      visible={visible}
    />
  );

  const handle_code_change = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    const caret = event.target.selectionStart ?? raw.length;
    const formatted = format_recovery_code_typing(raw);
    const next_caret = caret_after_format(raw, caret, formatted);

    if (flow.error) flow.set_error("");
    flow.set_recovery_code(formatted);
    window.requestAnimationFrame(() => {
      const input = code_input_ref.current;

      if (input && document.activeElement === input) {
        input.setSelectionRange(next_caret, next_caret);
      }
    });
  };

  const shell = (
    step_key: string,
    title: string,
    subtitle: ReactNode,
    children: ReactNode,
  ) => (
    <StepShell
      centered
      key={step_key}
      step_key={step_key}
      subtitle={subtitle}
      title={title}
    >
      {children}
    </StepShell>
  );

  switch (flow.step) {
    case "email":
      return shell(
        "email",
        t("auth.recover_your_account"),
        t("auth.enter_email_associated"),
        <>
          <OnboardingField
            error={flow.error || undefined}
            hint={t("auth.recovery_domain_hint")}
            html_for="recovery_address"
            label={t("auth.recovery_email_label")}
          >
            <div className="relative">
              <OnboardingInput
                autoFocus
                aria-describedby={
                  flow.error
                    ? "recovery_address_error"
                    : "recovery_address_hint"
                }
                aria-invalid={flow.error ? true : undefined}
                autoCapitalize="none"
                autoComplete="username"
                autoCorrect="off"
                className="notranslate pe-32"
                id="recovery_address"
                maxLength={55}
                name="username"
                placeholder={t("common.yourname_placeholder")}
                spellCheck={false}
                status={flow.error ? "error" : "default"}
                translate="no"
                type="text"
                value={flow.username}
                onChange={(event) => {
                  const next = split_recovery_address(event.target.value);

                  if (flow.error) flow.set_error("");
                  flow.set_username(next.username);
                  if (next.domain) flow.set_email_domain(next.domain);
                }}
                onKeyDown={on_enter(flow.handle_email_next)}
              />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    aria-label={t("auth.switch_domain")}
                    className="notranslate absolute end-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-[var(--aster-radius-item)] px-1.5 py-1 text-sm text-txt-secondary transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary"
                    translate="no"
                    type="button"
                  >
                    @{flow.email_domain}
                    <svg
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  {ASTER_DOMAINS.map((domain) => (
                    <DropdownMenuItem
                      key={domain}
                      className="notranslate"
                      translate="no"
                      onClick={() => flow.set_email_domain(domain)}
                    >
                      @{domain}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </OnboardingField>
          <OnboardingButton className="mt-5" onClick={flow.handle_email_next}>
            {t("common.continue")}
          </OnboardingButton>
          <SkipLink label={t("auth.back_to_sign_in")} on_click={sign_in} />
        </>,
      );

    case "other_ways":
      return shell(
        "other_ways",
        t("auth.other_ways_title"),
        t("auth.other_ways_desc"),
        <>
          {account_chip(true)}
          <OptionList
            aria_label={t("auth.other_ways_title")}
            items={[
              {
                id: "code",
                icon: <KeyIcon />,
                label: t("auth.other_way_code_title"),
                description: t("auth.other_way_code_desc"),
                on_press: () => go_to("code"),
              },
              {
                id: "email",
                icon: <EnvelopeIcon />,
                label: t("auth.other_way_email_title"),
                description: t("auth.other_way_email_desc"),
                on_press: () => go_to("reset_email_confirm"),
              },
            ]}
          />
          <div className="mt-3">
            <OptionList
              items={[
                {
                  id: "none",
                  icon: <QuestionMarkCircleIcon />,
                  label: t("auth.other_way_none_title"),
                  description: t("auth.other_way_none_desc"),
                  on_press: () => go_to("support"),
                },
              ]}
            />
          </div>
          <ScreenError is_dark={flow.is_dark} message={flow.error} />
          <SkipLink
            label={t("common.back")}
            on_click={() => flow.go_back("email")}
          />
        </>,
      );

    case "code":
      return shell(
        "code",
        t("auth.enter_recovery_code"),
        t("auth.enter_recovery_code_desc"),
        <>
          {account_chip(true)}
          <OnboardingField
            error={flow.error || undefined}
            hint={t("auth.recovery_code_hint")}
            html_for="recovery_code"
            label={t("auth.recovery_code_label")}
          >
            <OnboardingInput
              ref={code_input_ref}
              autoFocus
              aria-describedby={
                flow.error ? "recovery_code_error" : "recovery_code_hint"
              }
              aria-invalid={flow.error ? true : undefined}
              autoCapitalize="characters"
              autoComplete="one-time-code"
              autoCorrect="off"
              className="notranslate font-mono tracking-wider"
              disabled={is_busy}
              id="recovery_code"
              inputMode="text"
              maxLength={29}
              placeholder="ASTER-XXXX-XXXX-XXXX-XXXX"
              spellCheck={false}
              status={flow.error ? "error" : "default"}
              translate="no"
              type="text"
              value={flow.recovery_code}
              onChange={handle_code_change}
              onKeyDown={on_enter(() => void run(flow.handle_code_submit))}
            />
          </OnboardingField>
          <OnboardingButton
            className="mt-5"
            disabled={is_busy || !flow.recovery_code.trim()}
            is_loading={is_busy}
            onClick={() => void run(flow.handle_code_submit)}
          >
            {t("common.continue")}
          </OnboardingButton>
          <SkipLink
            disabled={is_busy}
            label={t("auth.try_another_way")}
            on_click={() => flow.go_back("other_ways")}
          />
        </>,
      );

    case "reset_email_confirm":
      return shell(
        "reset_email_confirm",
        t("auth.reset_account_title"),
        t("auth.reset_account_desc"),
        <>
          {account_chip(true)}
          <ScreenError is_dark={flow.is_dark} message={flow.error} />
          <OnboardingButton
            className="mt-5"
            disabled={is_busy}
            is_loading={is_busy}
            onClick={() => void run(flow.handle_email_reset_link)}
          >
            {t("auth.send_reset_link")}
          </OnboardingButton>
          <SkipLink
            disabled={is_busy}
            label={t("common.back")}
            on_click={() => flow.go_back("other_ways")}
          />
        </>,
      );

    case "email_sent":
      return shell(
        "email_sent",
        t("auth.reset_link_sent_title"),
        t("auth.reset_link_sent_desc"),
        <>
          {account_chip(false)}
          <ScreenError is_dark={flow.is_dark} message={flow.error} />
          <OnboardingButton className="mt-1" onClick={sign_in}>
            {t("auth.back_to_sign_in")}
          </OnboardingButton>
          <OnboardingButton
            className="mt-2"
            disabled={flow.resend_cooldown > 0 || flow.is_resending}
            variant="secondary"
            onClick={() => void flow.handle_resend_reset_link()}
          >
            {flow.resend_cooldown > 0
              ? t("auth.resend_in_seconds", {
                  seconds: flow.resend_cooldown.toString(),
                })
              : flow.is_resending
                ? t("common.sending")
                : t("auth.resend_reset_link")}
          </OnboardingButton>
          <SkipLink
            label={t("auth.reset_use_recovery_code")}
            on_click={() => go_to("code")}
          />
        </>,
      );

    case "support":
      return shell(
        "support",
        t("auth.support_step_title"),
        t("auth.support_step_desc"),
        <>
          {account_chip(true)}
          <OptionList
            items={[
              {
                id: "mail",
                icon: <EnvelopeIcon />,
                label: t("auth.support_email_action"),
                on_press: () => open_external(SUPPORT_MAIL_URL),
              },
              {
                id: "help",
                icon: <LifebuoyIcon />,
                label: t("auth.support_help_center"),
                on_press: () => open_external(HELP_CENTER_URL),
              },
            ]}
          />
          <SkipLink
            label={t("common.back")}
            on_click={() => flow.go_back("other_ways")}
          />
        </>,
      );

    case "password": {
      const asks_previous =
        flow.needs_previous_password && !flow.previous_password_skipped;

      return shell(
        "password",
        t("auth.create_new_password"),
        t("auth.choose_strong_password"),
        <>
          {account_chip(false)}
          <div className="flex w-full flex-col gap-3">
            <OnboardingField
              html_for="recovery_new_password"
              label={t("auth.new_password_placeholder")}
            >
              <InputWithEndContent
                autoFocus
                autoComplete="new-password"
                end_content={password_toggle(flow.is_password_visible, () =>
                  flow.set_is_password_visible(!flow.is_password_visible),
                )}
                id="recovery_new_password"
                maxLength={128}
                status={flow.error ? "error" : "default"}
                type={flow.is_password_visible ? "text" : "password"}
                value={flow.password}
                onChange={(event) =>
                  flow.set_password(clamp_password(event.target.value))
                }
              />
              <PasswordStrengthIndicator password={flow.password} />
            </OnboardingField>
            <OnboardingField
              html_for="recovery_confirm_password"
              label={t("auth.confirm_password_placeholder")}
            >
              <InputWithEndContent
                autoComplete="new-password"
                end_content={password_toggle(flow.is_confirm_visible, () =>
                  flow.set_is_confirm_visible(!flow.is_confirm_visible),
                )}
                id="recovery_confirm_password"
                maxLength={128}
                status={flow.error ? "error" : "default"}
                type={flow.is_confirm_visible ? "text" : "password"}
                value={flow.confirm_password}
                onChange={(event) =>
                  flow.set_confirm_password(clamp_password(event.target.value))
                }
                onKeyDown={on_enter(
                  () => void run(flow.handle_password_submit),
                )}
              />
            </OnboardingField>
          </div>
          {flow.needs_previous_password && (
            <Island className="mt-5 flex flex-col gap-3" padding="md">
              <p className="text-[13.5px] leading-5 text-txt-secondary">
                {flow.previous_password_skipped
                  ? t("auth.recovery_previous_password_skipped_warning")
                  : t("auth.recovery_previous_password_body")}
              </p>
              {asks_previous && (
                <InputWithEndContent
                  aria-label={t("auth.recovery_previous_password_placeholder")}
                  autoComplete="current-password"
                  end_content={password_toggle(flow.is_previous_visible, () =>
                    flow.set_is_previous_visible(!flow.is_previous_visible),
                  )}
                  maxLength={128}
                  placeholder={t("auth.recovery_previous_password_placeholder")}
                  type={flow.is_previous_visible ? "text" : "password"}
                  value={flow.previous_password}
                  onChange={(event) =>
                    flow.set_previous_password(
                      clamp_password(event.target.value),
                    )
                  }
                  onKeyDown={on_enter(
                    () => void run(flow.handle_password_submit),
                  )}
                />
              )}
              <button
                className="self-start text-[13.5px] font-medium text-[var(--accent-color,var(--color-brand))] hover:underline"
                type="button"
                onClick={
                  flow.previous_password_skipped
                    ? flow.handle_use_previous_password
                    : flow.handle_skip_previous_password
                }
              >
                {flow.previous_password_skipped
                  ? t("auth.recovery_previous_password_use")
                  : t("auth.recovery_previous_password_forgot")}
              </button>
            </Island>
          )}
          <ScreenError is_dark={flow.is_dark} message={flow.error} />
          <OnboardingButton
            className="mt-5"
            disabled={is_busy}
            is_loading={is_busy}
            onClick={() => void run(flow.handle_password_submit)}
          >
            {t("auth.reset_password")}
          </OnboardingButton>
          <SkipLink
            disabled={is_busy}
            label={t("common.back")}
            on_click={() => flow.go_back("code")}
          />
        </>,
      );
    }

    case "processing":
      return shell(
        "processing",
        t("auth.recovering_your_account"),
        t("auth.please_dont_close"),
        <Island padding="md">
          <div aria-live="polite" className="flex items-center gap-3">
            <Spinner size="sm" />
            <span className="text-[14px] text-txt-secondary">
              {flow.processing_status}
            </span>
          </div>
        </Island>,
      );

    case "new_codes": {
      if (flow.codes_lost || flow.new_recovery_codes.length === 0) {
        return shell(
          "new_codes",
          t("auth.save_new_recovery_codes"),
          t("auth.recovery_password_changed"),
          <>
            <OnboardingNote icon={<ExclamationTriangleIcon />} tone="warning">
              {t("auth.recovery_codes_lost_body")}
            </OnboardingNote>
            <OnboardingButton
              className="mt-5"
              onClick={flow.handle_codes_continue}
            >
              {t("common.continue")}
            </OnboardingButton>
          </>,
        );
      }

      const can_continue = flow.codes_saved || flow.codes_downloaded;

      return shell(
        "new_codes",
        t("auth.save_new_recovery_codes"),
        t("auth.old_codes_invalidated"),
        <>
          <Island
            aria-label={t("auth.n_recovery_codes", {
              count: flow.new_recovery_codes.length,
            })}
            as="ol"
            className="flex flex-col gap-1.5"
            padding="md"
          >
            {flow.new_recovery_codes.map((code, index) => (
              <li key={code} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-7 flex-shrink-0 font-mono text-[13px] tabular-nums text-txt-muted"
                >
                  {index + 1}.
                </span>
                <span
                  className="notranslate min-w-0 flex-1 select-text whitespace-nowrap font-mono text-[15px] font-medium text-txt-primary"
                  data-testid="recovery-new-code"
                  translate="no"
                >
                  {code}
                </span>
              </li>
            ))}
          </Island>
          <OnboardingNote
            className="mt-3"
            icon={<ExclamationTriangleIcon />}
            tone="warning"
          >
            {t("auth.recovery_codes_only_way")}
          </OnboardingNote>
          <div className="mt-5">
            <OptionList
              items={[
                {
                  id: "download",
                  icon: <ArrowDownTrayIcon />,
                  label: t("common.download"),
                  on_press: () => void flow.handle_download_pdf(),
                },
                {
                  id: "copy",
                  icon: flow.copy_success ? (
                    <CheckIcon />
                  ) : (
                    <DocumentDuplicateIcon />
                  ),
                  label: flow.copy_success
                    ? t("common.copied")
                    : t("auth.copy_codes_to_clipboard"),
                  on_press: () => void flow.handle_copy_codes(),
                },
                {
                  id: "print",
                  icon: <PrinterIcon />,
                  label: t("auth.print_codes"),
                  on_press: flow.handle_print_codes,
                },
              ]}
            />
          </div>
          <Island className="mt-3" padding="md">
            <label className="flex cursor-pointer items-center gap-3 text-start">
              <Checkbox
                checked={flow.codes_saved}
                className="shrink-0"
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  flow.set_codes_saved(event.target.checked)
                }
              />
              <span className="text-[14px] text-txt-primary">
                {t("auth.i_saved_these_codes")}
              </span>
            </label>
          </Island>
          <ScreenError is_dark={flow.is_dark} message={flow.error} />
          <OnboardingButton
            className="mt-5"
            disabled={!can_continue}
            onClick={flow.handle_codes_continue}
          >
            {t("common.continue")}
          </OnboardingButton>
        </>,
      );
    }

    case "review_security":
      return shell(
        "review_security",
        t("auth.review_security_title"),
        t("auth.review_security_desc"),
        <>
          {flow.recovered_address && (
            <p
              className="mb-4 w-full text-[14px] text-txt-primary"
              data-testid="recovered-account-address"
            >
              {t("auth.recovered_account_address", {
                address: flow.recovered_address,
              })}
            </p>
          )}
          <Island divided>
            <IslandRow
              icon={<CheckIcon />}
              label={t("auth.review_devices_signed_out")}
            />
            {flow.review.second_factors_removed && (
              <IslandRow
                icon={<CheckIcon />}
                label={t("auth.review_two_step_off")}
              />
            )}
            <IslandRow
              icon={<CheckIcon />}
              label={
                flow.review.recovery_email_kept
                  ? t("auth.review_recovery_email_kept")
                  : t("auth.review_no_recovery_email")
              }
            />
            <IslandRow
              icon={<CheckIcon />}
              label={t("auth.review_codes_left", {
                count: flow.review.codes_remaining,
              })}
            />
            {flow.review.keys_left_locked && (
              <IslandRow
                icon={<ExclamationTriangleIcon />}
                label={t("auth.review_keys_left_locked")}
              />
            )}
          </Island>
          <OnboardingButton
            className="mt-5"
            onClick={flow.handle_navigate_sign_in}
          >
            {t("auth.sign_in")}
          </OnboardingButton>
        </>,
      );

    case "guard_held":
      return shell(
        "guard_held",
        t("guard.recovery_held_title"),
        t("guard.recovery_held_body", {
          time: format_guard_time(flow.guard_held_until ?? ""),
        }),
        <OnboardingButton
          data-testid="recovery_guard_held_back"
          onClick={sign_in}
        >
          {t("auth.back_to_sign_in")}
        </OnboardingButton>,
      );

    default:
      return null;
  }
};
