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
import { use_i18n } from "@/lib/i18n/context";
import { SettingsTabBar } from "@/components/settings/settings_tab_bar";
import { use_settings_tabs } from "@/components/settings/use_settings_tabs";
import { MailRulesSection } from "@/components/settings/mail_rules_section";
import { AutoForwardSection } from "@/components/settings/auto_forward_section";
import { VacationReplySection } from "@/components/settings/vacation_reply_section";
import { BehaviorSection } from "@/components/settings/behavior_section";

type RulesTab =
  "rules" | "auto_forward" | "vacation_reply" | "protected_folders";

const TAB_KEYS: readonly RulesTab[] = [
  "rules",
  "auto_forward",
  "vacation_reply",
  "protected_folders",
];

export function RulesGroupSection() {
  const { t } = use_i18n();
  const { active_tab, handle_tab_change, render_tab } = use_settings_tabs(
    TAB_KEYS,
    "rules",
  );

  return (
    <div className="space-y-6">
      <SettingsTabBar
        active={active_tab}
        layout_id="rules-group"
        on_change={handle_tab_change}
        tabs={[
          { key: "rules", label: t("mail_rules.title") },
          { key: "auto_forward", label: t("settings.auto_forward_tab_label") },
          {
            key: "vacation_reply",
            label: t("settings.vacation_reply_tab_label"),
          },
          { key: "protected_folders", label: t("settings.protected_folders") },
        ]}
      />

      {render_tab(
        "rules",
        <MailRulesSection usage_active={active_tab === "rules"} />,
      )}
      {render_tab("auto_forward", <AutoForwardSection />)}
      {render_tab("vacation_reply", <VacationReplySection />)}
      {render_tab(
        "protected_folders",
        <BehaviorSection part="protected_folders" />,
      )}
    </div>
  );
}
