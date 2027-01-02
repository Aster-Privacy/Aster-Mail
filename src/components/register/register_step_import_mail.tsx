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
import type { TranslationKey } from "@/lib/i18n/types";

import { DocumentArrowUpIcon, LockClosedIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

import {
  OnboardingNote,
  OptionList,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";

interface RegisterStepImportMailProps {
  reg: UseRegistrationReturn;
}

interface ImportSourceRow {
  id: string;
  icon: React.ReactNode;
  label_key: TranslationKey;
  description_key: TranslationKey;
}

const provider_logo = (src: string) => (
  <img
    draggable={false}
    alt=""
    aria-hidden="true"
    className="h-[22px] w-[22px] object-contain"
    src={src}
  />
);

const IMPORT_SOURCES: ImportSourceRow[] = [
  {
    id: "gmail",
    icon: provider_logo("/providers/gmail_logo.svg"),
    label_key: "settings.gmail_import",
    description_key: "settings.gmail_import_description",
  },
  {
    id: "outlook",
    icon: provider_logo("/providers/outlook_logo.svg"),
    label_key: "settings.outlook_import",
    description_key: "settings.outlook_import_description",
  },
  {
    id: "yahoo",
    icon: provider_logo("/providers/yahoo_mail_logo.svg"),
    label_key: "settings.yahoo_import",
    description_key: "settings.yahoo_import_description",
  },
  {
    id: "file",
    icon: <DocumentArrowUpIcon />,
    label_key: "settings.manual_import",
    description_key: "settings.manual_import_description",
  },
];

export const RegisterStepImportMail = ({
  reg,
}: RegisterStepImportMailProps) => {
  const [is_busy, set_is_busy] = useState(false);

  const run = async (fn: () => Promise<void>) => {
    if (is_busy) return;
    set_is_busy(true);
    try {
      await fn();
    } finally {
      set_is_busy(false);
    }
  };

  return (
    <StepShell
      step_key="import_mail"
      subtitle={reg.t("auth.import_mail_step_desc")}
      title={reg.t("auth.import_mail_step_title")}
    >
      <OptionList
        aria_label={reg.t("auth.import_mail_step_title")}
        items={IMPORT_SOURCES.map((source) => ({
          id: source.id,
          label: reg.t(source.label_key),
          description: reg.t(source.description_key),
          icon: source.icon,
          disabled: is_busy,
          on_press: () => void run(reg.handle_import_mail),
        }))}
      />

      <OnboardingNote className="mt-3" icon={<LockClosedIcon />}>
        {reg.t("auth.import_mail_privacy_note")}
      </OnboardingNote>

      <SkipLink
        disabled={is_busy}
        label={reg.t("auth.import_mail_skip")}
        on_click={() => void run(reg.handle_import_mail_skip)}
      />
    </StepShell>
  );
};
