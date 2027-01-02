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

import {
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/solid";

import {
  OnboardingButton,
  OptionList,
  StepShell,
} from "@/components/register/register_shared";
import { sign_up_page_url } from "@/lib/site_hosts";

interface RegisterStepDownloadAppsProps {
  reg: UseRegistrationReturn;
}

const MOBILE_DOWNLOAD_URL = sign_up_page_url("/download#mobile");
const DESKTOP_DOWNLOAD_URL = sign_up_page_url("/download");

export const RegisterStepDownloadApps = ({
  reg,
}: RegisterStepDownloadAppsProps) => (
  <StepShell
    step_key="download_apps"
    subtitle={reg.t("auth.download_apps_desc")}
    title={reg.t("auth.download_apps_title")}
  >
    <OptionList
      aria_label={reg.t("auth.download_apps_title")}
      items={[
        {
          id: "mobile",
          label: reg.t("auth.mail_mobile"),
          description: reg.t("auth.mail_mobile_platforms"),
          icon: <DevicePhoneMobileIcon />,
          value: reg.t("common.download"),
          on_press: () => reg.handle_open_download(MOBILE_DOWNLOAD_URL),
        },
        {
          id: "desktop",
          label: reg.t("auth.mail_desktop"),
          description: reg.t("auth.mail_desktop_platforms"),
          icon: <ComputerDesktopIcon />,
          value: reg.t("common.download"),
          on_press: () => reg.handle_open_download(DESKTOP_DOWNLOAD_URL),
        },
      ]}
    />

    <p className="mt-3 px-1 text-[13px] leading-5 text-txt-muted">
      {reg.t("auth.download_apps_sync_note")}
    </p>

    <OnboardingButton
      className="mt-7"
      variant={reg.has_opened_download ? "primary" : "secondary"}
      onClick={reg.handle_download_apps_continue}
    >
      {reg.has_opened_download
        ? reg.t("common.continue")
        : reg.t("auth.skip_for_now")}
    </OnboardingButton>
  </StepShell>
);
