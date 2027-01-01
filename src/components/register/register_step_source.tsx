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

import { useState } from "react";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import { Island, IslandRow } from "@aster/ui";

import {
  OnboardingButton,
  OnboardingField,
  OnboardingInput,
  StepShell,
} from "@/components/register/register_shared";
import {
  recognize_provider,
  type MailProvider,
} from "@/lib/onboarding/provider_recognition";

interface RegisterStepSourceProps {
  reg: UseRegistrationReturn;
}

export const PROVIDER_TILES: {
  id: MailProvider;
  name: string;
  logo?: string;
}[] = [
  { id: "gmail", name: "Gmail", logo: "/providers/gmail_logo.svg" },
  { id: "outlook", name: "Outlook", logo: "/providers/outlook_logo.svg" },
  { id: "yahoo", name: "Yahoo", logo: "/providers/yahoo_mail_logo.svg" },
  { id: "icloud", name: "iCloud", logo: "/providers/icloud_logo.svg" },
  { id: "proton", name: "Proton", logo: "/providers/proton_mail_logo.svg" },
  { id: "other", name: "" },
];

export const RegisterStepSource = ({ reg }: RegisterStepSourceProps) => {
  const [is_other_open, set_is_other_open] = useState(false);
  const [old_address, set_old_address] = useState("");
  const match = recognize_provider(old_address);

  return (
    <StepShell
      centered
      step_key="source"
      subtitle={reg.t("auth.setup_source_question")}
      title={reg.t("auth.setup_source_title")}
    >
      <Island divided className="w-full text-start">
        {PROVIDER_TILES.map((tile) => (
          <IslandRow
            key={tile.id}
            chevron
            icon={
              tile.logo ? (
                <img
                  draggable={false}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 object-contain"
                  src={tile.logo}
                />
              ) : (
                <EnvelopeIcon className="h-5 w-5 text-txt-secondary" />
              )
            }
            label={
              <span className={tile.name ? "notranslate" : undefined}>
                {tile.name || reg.t("auth.setup_source_other")}
              </span>
            }
            on_press={() => {
              if (tile.id === "other") {
                set_is_other_open(true);

                return;
              }
              reg.handle_source_pick(tile.id);
            }}
          />
        ))}
      </Island>

      {is_other_open && (
        <form
          className="mt-4 w-full"
          onSubmit={(event) => {
            event.preventDefault();
            if (match) reg.handle_source_pick(match.provider);
          }}
        >
          <OnboardingField
            hint={reg.t("auth.setup_source_private")}
            html_for="register_old_address"
            label={reg.t("auth.setup_source_old_address")}
          >
            <OnboardingInput
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              id="register_old_address"
              inputMode="email"
              spellCheck={false}
              placeholder={reg.t("auth.setup_source_old_placeholder")}
              type="text"
              value={old_address}
              onChange={(e) => set_old_address(e.target.value)}
            />
          </OnboardingField>
          <OnboardingButton className="mt-3" disabled={!match} type="submit">
            {reg.t("common.continue")}
          </OnboardingButton>
        </form>
      )}

      <OnboardingButton
        className="mt-5"
        variant="secondary"
        onClick={reg.handle_source_new}
      >
        {reg.t("auth.setup_source_new")}
      </OnboardingButton>
    </StepShell>
  );
};
