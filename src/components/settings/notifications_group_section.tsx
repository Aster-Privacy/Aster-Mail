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
import { NotificationsSection } from "@/components/settings/notifications_section";
import { SettingsTabBar } from "@/components/settings/settings_tab_bar";
import { SoundSection } from "@/components/settings/sound_section";
import { use_settings_tabs } from "@/components/settings/use_settings_tabs";
import { use_i18n } from "@/lib/i18n/context";

type NotificationsTab = "notifications" | "sound";

const TAB_KEYS: readonly NotificationsTab[] = ["notifications", "sound"];

export function NotificationsGroupSection() {
  const { t } = use_i18n();
  const { active_tab, handle_tab_change, render_tab } = use_settings_tabs(
    TAB_KEYS,
    "notifications",
  );

  return (
    <div className="space-y-6">
      <SettingsTabBar
        active={active_tab}
        layout_id="notifications-group"
        on_change={handle_tab_change}
        tabs={[
          { key: "notifications", label: t("settings.notifications") },
          { key: "sound", label: t("settings.sound") },
        ]}
      />

      {render_tab("notifications", <NotificationsSection />)}
      {render_tab("sound", <SoundSection />)}
    </div>
  );
}
