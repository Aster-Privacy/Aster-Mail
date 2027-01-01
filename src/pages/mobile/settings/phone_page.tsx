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
import type { ReactNode } from "react";
import type { SettingsSection } from "./shared";
import type { TranslationKey } from "@/lib/i18n/types";

import { Suspense } from "react";

import { RelatedSettingsRows } from "./settings_page_rows";
import { SettingsHeader } from "./shared";

import { PhoneSettingsContext } from "@/components/settings/phone_settings_context";
import { SettingsPageBoundary } from "@/components/settings/settings_page_boundary";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { use_i18n } from "@/lib/i18n/context";

interface PhoneSettingsPageProps {
  section: SettingsSection;
  title: TranslationKey;
  on_back: () => void;
  on_close: () => void;
  children: ReactNode;
}

export function PhoneSettingsPage({
  section,
  title,
  on_back,
  on_close,
  children,
}: PhoneSettingsPageProps) {
  const { t } = use_i18n();

  return (
    <div className="flex h-full flex-col">
      <SettingsHeader on_back={on_back} on_close={on_close} title={t(title)} />
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-12 pt-2">
        <RelatedSettingsRows section={section} />
        <div className="space-y-7 px-4 pt-3" data-settings-page={section}>
          <PhoneSettingsContext.Provider value={true}>
            <Suspense fallback={<SettingsSkeleton variant="form" />}>
              <SettingsPageBoundary page={section}>
                {children}
              </SettingsPageBoundary>
            </Suspense>
          </PhoneSettingsContext.Provider>
        </div>
      </div>
    </div>
  );
}
