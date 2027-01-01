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
import type { ImportSource } from "@/services/api/email_import";
import type { MailProvider } from "@/lib/onboarding/provider_recognition";

import { useEffect, useRef, useState } from "react";
import { Island, IslandRow } from "@aster/ui";
import { EnvelopeIcon, InboxStackIcon } from "@heroicons/react/24/solid";

import {
  Alert,
  OnboardingButton,
  OnboardingField,
  OnboardingInput,
  OnboardingNote,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";
import { EyeIcon, EyeSlashIcon } from "@/components/auth/auth_styles";
import { GuideStep, ImportGuide } from "@/components/register/import_guide";
import {
  MAIL_GUIDE_BRANDS,
  MAIL_GUIDE_TEXT,
  MAIL_GUIDES,
} from "@/components/register/mail_import_guides";
import { ImportProgressBar } from "@/components/register/import_progress";
import { use_setup_import } from "@/components/register/hooks/use_setup_import";
import { PROVIDER_TILES } from "@/components/register/register_step_source";
import { ImportModal } from "@/components/settings/import_modal";
import { OAuthFolderPickerModal } from "@/components/settings/oauth_folder_picker_modal";

interface RegisterStepBringMailProps {
  reg: UseRegistrationReturn;
}

const FREE_STORAGE_BYTES = 10 * 1024 ** 3;

const APP_PASSWORD_URLS: Partial<Record<MailProvider, string>> = {
  gmail: "https://myaccount.google.com/apppasswords",
  yahoo: "https://login.yahoo.com/account/security",
  icloud: "https://account.apple.com",
};

const FILE_SOURCES: Partial<Record<MailProvider, ImportSource>> = {
  gmail: "gmail",
  outlook: "outlook",
  yahoo: "yahoo",
};

const to_gigabytes = (bytes: number) => (bytes / 1024 ** 3).toFixed(1);

export const RegisterStepBringMail = ({ reg }: RegisterStepBringMailProps) => {
  const [is_sheet_dismissed, set_is_sheet_dismissed] = useState(false);
  const [is_file_open, set_is_file_open] = useState(false);
  const [is_password_visible, set_is_password_visible] = useState(false);
  const [guide_page, set_guide_page] = useState<number | null>(null);
  const has_imported_ref = useRef(false);
  const source = reg.mail_source ?? "other";
  const tile = PROVIDER_TILES.find((item) => item.id === source);
  const provider = tile?.name || reg.t("auth.setup_bring_old_provider");
  const { mail_mode: mode, set_mail_mode: set_mode } = reg;
  const is_new_only = mode === "new";
  const setup = use_setup_import(reg, source, provider, is_new_only);
  const progress = reg.import_progress;
  const has_failed = progress?.status === "failed";
  const message =
    setup.error || (has_failed ? reg.t("auth.setup_import_failed") : "");
  const error_id = setup.error ? "register_import_error" : undefined;
  const guide = MAIL_GUIDES[source];
  const page = guide_page ?? (message ? guide.length : 0);
  const is_file_only = source === "proton" || source === "other";
  const overflow = progress ? progress.size_bytes - FREE_STORAGE_BYTES : 0;

  useEffect(() => {
    if (message) set_guide_page((current) => current ?? guide.length);
  }, [message, guide.length]);

  if (progress && !has_failed) {
    return (
      <StepShell
        centered
        key={progress.status === "done" ? "done" : "importing"}
        step_key="bring_mail"
        title={
          progress.is_new_only
            ? reg.t("auth.setup_bring_connect", { provider })
            : reg.t("auth.setup_bring_title")
        }
      >
        <ImportProgressBar progress={progress} />
        {progress.status !== "done" && (
          <p className="mt-4 text-center text-sm leading-relaxed text-txt-secondary">
            {reg.t("auth.setup_bring_started")}
          </p>
        )}
        {overflow > 0 && !is_sheet_dismissed && (
          <OnboardingNote className="mt-4" tone="warning">
            <p>
              {reg.t("auth.setup_bring_storage", {
                total: to_gigabytes(progress.size_bytes),
                rest: to_gigabytes(overflow),
              })}
            </p>
            <div className="mt-3 flex gap-2">
              <OnboardingButton onClick={reg.handle_bring_upgrade}>
                {reg.t("auth.setup_bring_see_plans")}
              </OnboardingButton>
              <OnboardingButton
                variant="secondary"
                onClick={() => set_is_sheet_dismissed(true)}
              >
                {reg.t("auth.setup_bring_not_now")}
              </OnboardingButton>
            </div>
          </OnboardingNote>
        )}
        <OnboardingButton
          className={progress.status === "done" ? undefined : "mt-6"}
          onClick={reg.handle_bring_done}
        >
          {reg.t("common.continue")}
        </OnboardingButton>
      </StepShell>
    );
  }

  const change_provider = () => {
    reg.set_import_account(null);
    reg.set_step("source");
  };

  if (!is_file_only && mode === null && !message) {
    return (
      <StepShell
        centered
        key="mode"
        step_key="bring_mail"
        title={reg.t("auth.setup_mode_title", { provider })}
      >
        <Island divided className="w-full text-start">
          <IslandRow
            chevron
            description={reg.t("auth.setup_mode_all_tip")}
            icon={<InboxStackIcon className="h-5 w-5" />}
            label={reg.t("auth.setup_mode_all")}
            on_press={() => set_mode("all")}
          />
          <IslandRow
            chevron
            description={reg.t("auth.setup_mode_new_tip")}
            icon={<EnvelopeIcon className="h-5 w-5" />}
            label={reg.t("auth.setup_mode_new")}
            on_press={() => set_mode("new")}
          />
        </Island>
        <SkipLink
          label={reg.t("auth.setup_bring_change")}
          on_click={change_provider}
        />
        <SkipLink
          className="mt-0"
          label={reg.t("auth.skip_for_now")}
          on_click={reg.handle_bring_done}
        />
      </StepShell>
    );
  }

  if (page < guide.length) {
    return (
      <ImportGuide
        logo={tile?.logo}
        on_leave={is_file_only ? change_provider : () => set_mode(null)}
        on_page={set_guide_page}
        on_skip={reg.handle_bring_done}
        page={page}
        pages={guide}
        provider={MAIL_GUIDE_BRANDS[source] ?? provider}
        skip_label={reg.t("auth.skip_for_now")}
        t={reg.t}
        text={MAIL_GUIDE_TEXT}
      />
    );
  }

  const body = reg.t(
    is_file_only
      ? "auth.setup_bring_file_body"
      : source === "outlook"
        ? "auth.setup_guide_outlook_body"
        : "auth.setup_bring_sign_in_body",
    { provider },
  );
  const last_step = { current: guide.length + 1, total: guide.length + 1 };

  return (
    <StepShell
      centered
      step_key="bring_mail"
      subtitle={
        guide.length > 0 ? (
          <GuideStep label={reg.t("auth.setup_guide_step", last_step)}>
            {body}
          </GuideStep>
        ) : (
          body
        )
      }
      title={
        is_new_only
          ? reg.t("auth.setup_bring_connect", { provider })
          : reg.t("auth.setup_bring_title")
      }
    >
      <form
        noValidate
        className="w-full"
        onSubmit={(event) => {
          event.preventDefault();
          if (is_file_only) {
            set_is_file_open(true);

            return;
          }
          if (setup.is_busy) return;
          reg.set_import_account(null);
          setup.connect();
        }}
      >
        {setup.needs_password && (
          <>
            <OnboardingField
              html_for="register_import_email"
              label={reg.t("auth.setup_bring_email", { provider })}
            >
              <OnboardingInput
                aria-describedby={error_id}
                aria-invalid={setup.error ? true : undefined}
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                disabled={setup.is_busy}
                id="register_import_email"
                inputMode="email"
                placeholder={`${reg.t("auth.setup_source_old_placeholder").split("@")[0]}@${source}.com`}
                spellCheck={false}
                status={setup.error ? "error" : "default"}
                type="text"
                value={setup.email}
                onChange={(event) => setup.set_email(event.target.value)}
              />
            </OnboardingField>
            <OnboardingField
              className="mt-3"
              hint={
                <>
                  <span className="block">
                    {reg.t("auth.setup_bring_password_hint")}
                  </span>
                  <button
                    className="me-4 font-medium text-txt-secondary underline underline-offset-2 hover:text-txt-primary"
                    type="button"
                    onClick={() => set_guide_page(0)}
                  >
                    {reg.t("auth.setup_guide_show")}
                  </button>
                  <a
                    className="inline-block font-medium text-txt-secondary underline underline-offset-2 hover:text-txt-primary"
                    href={setup.app_password_url ?? APP_PASSWORD_URLS[source]}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {reg.t("settings.app_password_create_link")}
                  </a>
                </>
              }
              html_for="register_import_password"
              label={reg.t("settings.gmail_wizard_password_label")}
            >
              <div className="relative">
                <OnboardingInput
                  aria-describedby={[error_id, "register_import_password_hint"]
                    .filter(Boolean)
                    .join(" ")}
                  aria-invalid={setup.error ? true : undefined}
                  autoComplete="off"
                  className="pe-12"
                  disabled={setup.is_busy}
                  id="register_import_password"
                  placeholder={reg.t("settings.gmail_wizard_password_label")}
                  spellCheck={false}
                  status={setup.error ? "error" : "default"}
                  type={is_password_visible ? "text" : "password"}
                  value={setup.password}
                  onChange={(event) => setup.set_password(event.target.value)}
                />
                <button
                  aria-label={reg.t(
                    is_password_visible
                      ? "settings.hide_password_toggle"
                      : "settings.show_password_toggle",
                  )}
                  className="absolute end-2 top-1/2 flex h-8 w-8 max-lg:h-11 max-lg:w-11 max-lg:end-0.5 -translate-y-1/2 items-center justify-center rounded-md text-txt-muted hover:text-txt-primary"
                  type="button"
                  onClick={() => set_is_password_visible((shown) => !shown)}
                >
                  {is_password_visible ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>
            </OnboardingField>
          </>
        )}

        {message && (
          <Alert
            id="register_import_error"
            is_centered={!setup.needs_password}
            message={message}
          />
        )}

        <OnboardingButton
          className={setup.needs_password || message ? "mt-5" : undefined}
          is_loading={setup.is_busy}
          type="submit"
        >
          {is_file_only
            ? reg.t("auth.setup_bring_file")
            : setup.needs_password
              ? reg.t("auth.setup_bring_connect", { provider })
              : reg.t("auth.setup_bring_sign_in", { provider })}
        </OnboardingButton>
      </form>

      {!is_file_only && (
        <OnboardingButton
          className="mt-3"
          disabled={setup.is_busy}
          variant="secondary"
          onClick={() => set_is_file_open(true)}
        >
          {reg.t("auth.setup_bring_file")}
        </OnboardingButton>
      )}

      {is_file_only && (
        <SkipLink
          label={reg.t("auth.setup_guide_show")}
          on_click={() => set_guide_page(0)}
        />
      )}
      <SkipLink
        className={is_file_only ? "mt-0" : undefined}
        label={reg.t("auth.setup_bring_change")}
        on_click={change_provider}
      />
      <SkipLink
        className="mt-0"
        label={reg.t("auth.skip_for_now")}
        on_click={reg.handle_bring_done}
      />

      <ImportModal
        is_open={is_file_open}
        on_close={() => {
          set_is_file_open(false);
          if (has_imported_ref.current) reg.handle_bring_done();
        }}
        on_imported={() => {
          has_imported_ref.current = true;
        }}
        provider={is_file_open ? (FILE_SOURCES[source] ?? "mbox") : null}
      />
      <OAuthFolderPickerModal
        for_import
        import_choice={!is_new_only}
        account_token={setup.picker_token}
        is_submitting={setup.is_applying}
        on_cancel={setup.cancel_picker}
        on_confirm={setup.confirm_picker}
      />
    </StepShell>
  );
};
