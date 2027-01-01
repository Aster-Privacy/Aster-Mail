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
import {
  Button,
  IslandSection,
  IslandSections,
  SettingControlRow,
} from "@aster/ui";
import {
  ArrowUturnLeftIcon,
  BellIcon,
  CheckCircleIcon,
  ChatBubbleLeftRightIcon,
  PencilSquareIcon,
  PhotoIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

import {
  SelectSetting,
  ToggleSetting,
} from "@/components/settings/behavior_section/shared";
import {
  OnboardingButton,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";
import { GrowingTextArea } from "@/components/register/growing_text_area";
import {
  RegisterAliasChips,
  type CommitTypedAlias,
} from "@/components/register/register_alias_chips";
import { ImportProgressBar } from "@/components/register/import_progress";
import {
  read_alias_draft,
  use_alias_chips,
  type AliasDraft,
} from "@/components/register/hooks/use_alias_chips";
import {
  forget_setup_draft,
  use_restored_setup_draft,
  use_saved_setup_draft,
  type SetupDraft,
} from "@/components/register/hooks/use_setup_draft";
import { can_show_notifications } from "@/services/notification_service";
import { TotpInlineSetup } from "@/components/settings/security/totp_inline_setup";

interface RegisterStepSetupMailProps {
  reg: UseRegistrationReturn;
}

export interface MailSetupChoices {
  block_images: boolean;
  notifications: boolean;
  conversation_view: boolean;
  undo_seconds: number;
  signature: string;
}

const UNDO_OPTIONS = [5, 10, 20, 30];

const MAX_SIGNATURE_LENGTH = 500;

const RECOMMENDED_CHOICES: MailSetupChoices = {
  block_images: true,
  notifications: false,
  conversation_view: true,
  undo_seconds: 10,
  signature: "",
};

function read_mail_choices(value: unknown): MailSetupChoices {
  const saved = (value ?? {}) as Partial<
    Record<keyof MailSetupChoices, unknown>
  >;

  return {
    block_images: saved.block_images !== false,
    notifications: saved.notifications === true,
    conversation_view: saved.conversation_view !== false,
    undo_seconds:
      UNDO_OPTIONS.find((seconds) => seconds === saved.undo_seconds) ??
      RECOMMENDED_CHOICES.undo_seconds,
    signature:
      typeof saved.signature === "string"
        ? saved.signature.slice(0, MAX_SIGNATURE_LENGTH)
        : "",
  };
}

export const RegisterStepSetupMail = ({ reg }: RegisterStepSetupMailProps) => {
  const owner = `${reg.username}@${reg.email_domain}`;
  const draft = use_restored_setup_draft(owner);

  if (draft === undefined) {
    return (
      <StepShell
        step_key="setup_mail"
        subtitle={reg.t("auth.setup_mail_subtitle")}
        title={reg.t("auth.setup_mail_title")}
        width="wide"
      >
        <div aria-busy="true" className="min-h-screen" />
      </StepShell>
    );
  }

  return <SetupMailForm draft={draft} owner={owner} reg={reg} />;
};

interface SetupMailFormProps extends RegisterStepSetupMailProps {
  owner: string;
  draft: SetupDraft | null;
}

const SetupMailForm = ({ reg, owner, draft }: SetupMailFormProps) => {
  const [choices, set_choices] = useState<MailSetupChoices>(() =>
    draft ? read_mail_choices(draft.choices) : RECOMMENDED_CHOICES,
  );
  const [is_saving, set_is_saving] = useState(false);
  const [two_factor, set_two_factor] = useState<"off" | "open" | "on">(
    draft?.has_two_factor === true ? "on" : "off",
  );
  const [restored_aliases] = useState<AliasDraft | undefined>(() =>
    draft ? read_alias_draft(draft.aliases) : undefined,
  );
  const chips = use_alias_chips(reg, restored_aliases);
  const commit_ref = useRef<CommitTypedAlias | null>(null);
  const [is_verifying_code, set_is_verifying_code] = useState(false);

  use_saved_setup_draft(owner, {
    choices,
    aliases: chips.draft,
    has_two_factor: two_factor === "on",
  });

  const save = async () => {
    if (is_saving || is_verifying_code) return;
    set_is_saving(true);
    const typed = await commit_ref.current?.();

    if (typed === false) {
      set_is_saving(false);

      return;
    }
    await chips.save(typed ? [typed] : []).catch(() => undefined);
    forget_setup_draft();
    reg.handle_setup_save(choices);
  };

  const skip = () => {
    forget_setup_draft();
    reg.handle_setup_skip();
  };

  const [is_editing_signature, set_is_editing_signature] = useState(false);
  const change = (patch: Partial<MailSetupChoices>) =>
    set_choices((current) => ({ ...current, ...patch }));
  const toggle_notifications = async () => {
    if (choices.notifications) {
      reg.handle_setup_notifications_off();
      change({ notifications: false });

      return;
    }
    change({ notifications: await reg.handle_setup_notifications_on() });
  };
  const undo_label = (seconds: number) =>
    reg.t("auth.setup_mail_seconds", { count: seconds });

  return (
    <StepShell
      step_key="setup_mail"
      subtitle={reg.t("auth.setup_mail_subtitle")}
      title={reg.t("auth.setup_mail_title")}
      width="wide"
    >
      <IslandSections className="setup_rows w-full">
        <IslandSection>
          <ToggleSetting
            description={reg.t("auth.setup_mail_images_tip")}
            icon={<PhotoIcon className="h-5 w-5" />}
            enabled={choices.block_images}
            title={reg.t("auth.setup_mail_images")}
            on_toggle={() => change({ block_images: !choices.block_images })}
          />
          {can_show_notifications() && (
            <ToggleSetting
              description={reg.t("auth.setup_mail_notify_tip")}
              icon={<BellIcon className="h-5 w-5" />}
              enabled={choices.notifications}
              title={reg.t("auth.setup_mail_notify")}
              on_toggle={() => void toggle_notifications()}
            />
          )}
          <ToggleSetting
            description={reg.t("auth.setup_mail_conversation_tip")}
            icon={<ChatBubbleLeftRightIcon className="h-5 w-5" />}
            enabled={choices.conversation_view}
            title={reg.t("auth.setup_mail_conversation")}
            on_toggle={() =>
              change({ conversation_view: !choices.conversation_view })
            }
          />
          <SelectSetting
            description={reg.t("auth.setup_mail_undo_tip")}
            icon={<ArrowUturnLeftIcon className="h-5 w-5" />}
            options={UNDO_OPTIONS.map((seconds) => ({
              value: String(seconds),
              label: undo_label(seconds),
            }))}
            title={reg.t("auth.setup_mail_undo")}
            value={String(choices.undo_seconds)}
            on_change={(value) => change({ undo_seconds: Number(value) })}
          />
          <SettingControlRow
            control={
              <Button
                aria-expanded={is_editing_signature}
                className="w-full"
                size="md"
                type="button"
                variant="secondary"
                onClick={() => set_is_editing_signature((open) => !open)}
              >
                {is_editing_signature
                  ? reg.t("common.done")
                  : reg.t("common.edit")}
              </Button>
            }
            control_width={152}
            description={
              !is_editing_signature && choices.signature.trim() ? (
                <span className="notranslate line-clamp-2 whitespace-pre-line break-words">
                  {choices.signature.trim().replace(/\s*\n\s*/g, "\n")}
                </span>
              ) : (
                reg.t("auth.setup_mail_signature_tip")
              )
            }
            icon={<PencilSquareIcon className="h-5 w-5" />}
            label={reg.t("auth.setup_mail_signature")}
          />
          {is_editing_signature && (
            <div className="p-3">
              <GrowingTextArea
                label={reg.t("auth.setup_mail_signature")}
                max_length={MAX_SIGNATURE_LENGTH}
                placeholder={reg.t("settings.signature_content_placeholder")}
                value={choices.signature}
                on_change={(signature) => change({ signature })}
              />
            </div>
          )}
          <SettingControlRow
            control={
              two_factor === "on" ? (
                <span
                  className="flex w-full items-center justify-center gap-1.5 text-sm font-medium"
                  role="status"
                  style={{ color: "var(--color-success)" }}
                >
                  <CheckCircleIcon aria-hidden="true" className="h-5 w-5" />
                  {reg.t("common.enabled")}
                </span>
              ) : (
                <Button
                  aria-expanded={two_factor === "open"}
                  className="w-full"
                  disabled={is_verifying_code}
                  size="md"
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    set_two_factor(two_factor === "open" ? "off" : "open")
                  }
                >
                  {two_factor === "open"
                    ? reg.t("common.cancel")
                    : reg.t("auth.setup_mail_two_factor_now")}
                </Button>
              )
            }
            control_width={152}
            description={reg.t("auth.setup_mail_two_factor_tip")}
            icon={<ShieldCheckIcon className="h-5 w-5" />}
            label={reg.t("auth.setup_mail_two_factor")}
          />
          {two_factor === "open" && (
            <div className="px-5 py-4">
              <TotpInlineSetup
                on_busy_change={set_is_verifying_code}
                on_cancel={() => set_two_factor("off")}
                on_success={() => set_two_factor("on")}
              />
            </div>
          )}
        </IslandSection>

        <RegisterAliasChips chips={chips} commit_ref={commit_ref} reg={reg} />
      </IslandSections>

      <ImportProgressBar is_quiet_start progress={reg.import_progress} />

      <p className="mt-3 text-center text-[13px] text-txt-muted">
        {reg.t("auth.setup_mail_later")}
      </p>
      <OnboardingButton
        className="mt-5"
        disabled={is_verifying_code}
        is_loading={is_saving}
        onClick={() => void save()}
      >
        {reg.t("auth.setup_mail_continue")}
      </OnboardingButton>
      <SkipLink
        disabled={is_verifying_code}
        label={reg.t("common.skip")}
        on_click={skip}
      />
    </StepShell>
  );
};
