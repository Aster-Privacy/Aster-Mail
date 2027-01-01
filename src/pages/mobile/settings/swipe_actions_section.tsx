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
import type { SwipeActionId } from "@/components/mobile/swipe_action_registry";
import type { TranslationKey } from "@/lib/i18n/types";

import {
  ArrowsRightLeftIcon,
  DevicePhoneMobileIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/solid";
import { IslandSection, IslandSections, SettingToggleRow } from "@aster/ui";

import {
  SWIPE_ACTION_OPTIONS,
  get_swipe_action,
} from "@/components/mobile/swipe_action_registry";
import { SelectSetting } from "@/components/settings/behavior_section/shared";
import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";

const TOOLBAR_ACTIONS: { id: string; label: TranslationKey }[] = [
  { id: "star", label: "mail.star" },
  { id: "mark_read", label: "mail.mark_read" },
  { id: "print", label: "mail.print" },
  { id: "archive", label: "mail.archive_action" },
  { id: "spam", label: "mail.report_spam" },
  { id: "trash", label: "mail.move_to_trash" },
];

export function SwipeActionsSection() {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const toolbar = preferences.mobile_toolbar_actions ?? ["trash", "star"];
  const swipe_options = SWIPE_ACTION_OPTIONS.map((id) => {
    const action = get_swipe_action(id);

    return {
      value: id,
      label: action
        ? t(action.settings_label_key ?? action.label_key)
        : t("settings.swipe_none"),
    };
  });

  return (
    <IslandSections>
      <IslandSection
        icon={<ArrowsRightLeftIcon />}
        title={t("settings.swipe_actions")}
      >
        <SelectSetting
          description=""
          on_change={(value) =>
            update_preference("swipe_left_action", value as SwipeActionId, true)
          }
          options={swipe_options}
          title={t("settings.swipe_left")}
          value={preferences.swipe_left_action}
        />
        <SelectSetting
          description=""
          on_change={(value) =>
            update_preference(
              "swipe_right_action",
              value as SwipeActionId,
              true,
            )
          }
          options={swipe_options}
          title={t("settings.swipe_right")}
          value={preferences.swipe_right_action}
        />
      </IslandSection>

      <IslandSection
        description={t("settings.toolbar_dots_hint")}
        icon={<Squares2X2Icon />}
        title={t("settings.customize_toolbar")}
      >
        {TOOLBAR_ACTIONS.map((action) => {
          const is_on = toolbar.includes(action.id);

          return (
            <SettingToggleRow
              key={action.id}
              checked={is_on}
              disabled={is_on && toolbar.length <= 1}
              label={t(action.label)}
              on_change={(checked) =>
                update_preference(
                  "mobile_toolbar_actions",
                  checked
                    ? [...toolbar, action.id]
                    : toolbar.filter((id) => id !== action.id),
                  true,
                )
              }
            />
          );
        })}
      </IslandSection>

      <IslandSection
        icon={<DevicePhoneMobileIcon />}
        title={t("settings.haptic_feedback_title")}
      >
        <SettingToggleRow
          checked={preferences.haptic_enabled}
          label={t("settings.haptic_feedback_label")}
          on_change={(value) =>
            update_preference("haptic_enabled", value, true)
          }
        />
      </IslandSection>
    </IslandSections>
  );
}
