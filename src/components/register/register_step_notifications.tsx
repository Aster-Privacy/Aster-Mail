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
import app_icon from "@/assets/app_icons/mail.svg";
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { Island } from "@aster/ui";

import {
  OnboardingButton,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";

interface RegisterStepNotificationsProps {
  reg: UseRegistrationReturn;
}

export const RegisterStepNotifications = ({
  reg,
}: RegisterStepNotificationsProps) => (
  <StepShell
    step_key="notifications"
    subtitle={reg.t("auth.notifications_step_desc")}
    title={reg.t("auth.notifications_step_title")}
  >
    <Island aria-hidden="true" className="select-none" padding="lg">
      <div className="flex items-center gap-4">
        <img
          alt=""
          className="h-9 w-9 flex-shrink-0 object-contain"
          draggable={false}
          src={app_icon}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[14px] font-semibold leading-5 text-txt-primary">
              {reg.t("auth.notification_preview_title")}
            </span>
            <span className="flex-shrink-0 text-[12px] text-txt-muted">
              {reg.t("common.now")}
            </span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-[13.5px] leading-5 text-txt-secondary">
            {reg.t("auth.notification_preview_body")}
          </p>
        </div>
      </div>
    </Island>

    <p className="mt-3 px-1 text-center text-[13px] leading-5 text-txt-muted">
      {reg.t("auth.notifications_private_note")}
    </p>

    <OnboardingButton
      className="mt-7"
      is_loading={reg.notifications_busy}
      variant="primary"
      onClick={() => void reg.handle_notifications_turn_on()}
    >
      {reg.t("auth.turn_on_notifications")}
    </OnboardingButton>

    <SkipLink
      label={reg.t("common.not_now")}
      on_click={reg.handle_notifications_skip}
    />
  </StepShell>
);
