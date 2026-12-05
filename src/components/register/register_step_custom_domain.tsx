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
import { GlobeAltIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

import {
  OptionList,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";

interface RegisterStepCustomDomainProps {
  reg: UseRegistrationReturn;
}

export const RegisterStepCustomDomain = ({
  reg,
}: RegisterStepCustomDomainProps) => {
  const [is_busy, set_is_busy] = useState(false);

  const handle_new_domain = async () => {
    if (is_busy) return;
    set_is_busy(true);
    try {
      await reg.handle_custom_domain_new();
    } catch {
      set_is_busy(false);
    }
  };

  return (
    <StepShell
      step_key="custom_domain"
      subtitle={reg.t("auth.custom_domain_step_desc")}
      title={reg.t("auth.custom_domain_step_title")}
    >
      <OptionList
        aria_label={reg.t("auth.custom_domain_step_title")}
        items={[
          {
            id: "own",
            label: reg.t("auth.custom_domain_own"),
            description: reg.t("auth.custom_domain_own_desc"),
            icon: <GlobeAltIcon />,
            disabled: is_busy,
            on_press: () => void reg.handle_custom_domain_own(),
          },
          {
            id: "new",
            label: reg.t("auth.custom_domain_new"),
            description: reg.t("auth.custom_domain_new_desc"),
            icon: <MagnifyingGlassIcon />,
            disabled: is_busy,
            on_press: () => void handle_new_domain(),
          },
        ]}
      />

      <p className="mt-3 px-1 text-[13px] leading-5 text-txt-muted">
        {reg.t("auth.custom_domain_later_note")}
      </p>

      <SkipLink
        disabled={is_busy}
        label={reg.t("auth.skip_for_now")}
        on_click={() => void reg.handle_custom_domain_skip()}
      />
    </StepShell>
  );
};
