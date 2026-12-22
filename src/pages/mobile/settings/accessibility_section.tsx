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
import { useState } from "react";
import { Switch } from "@aster/ui";

import { SettingsGroup, SettingsHeader, SettingsRow } from "./shared";

import {
  use_preferences,
  normalize_font_size_scale,
} from "@/contexts/preferences_context";
import { FontSizeControl } from "@/components/settings/font_size_control";
import { use_i18n } from "@/lib/i18n/context";
import { KeyboardShortcutsModal } from "@/components/modals/keyboard_shortcuts_modal";

export function AccessibilitySection({
  on_back,
  on_close,
}: {
  on_back: () => void;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();

  const font_size = normalize_font_size_scale(preferences.font_size_scale);
  const [shortcuts_modal_open, set_shortcuts_modal_open] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <SettingsHeader
        on_back={on_back}
        on_close={on_close}
        title={t("settings.accessibility")}
      />
      <div className="flex-1 overflow-y-auto pb-8">
        <SettingsGroup title={t("settings.font_size")}>
          <div className="px-4 py-4">
            <FontSizeControl
              value={font_size}
              on_change={(v, immediate) =>
                update_preference("font_size_scale", v, immediate)
              }
            />
          </div>
        </SettingsGroup>

        <SettingsGroup title={t("settings.vision")}>
          <SettingsRow
            label={t("settings.high_contrast")}
            trailing={
              <Switch
                checked={preferences.high_contrast}
                onCheckedChange={(v) =>
                  update_preference("high_contrast", v, true)
                }
              />
            }
          />
          <SettingsRow
            label={t("settings.reduce_transparency")}
            trailing={
              <Switch
                checked={preferences.reduce_transparency}
                onCheckedChange={(v) =>
                  update_preference("reduce_transparency", v, true)
                }
              />
            }
          />
          <SettingsRow
            label={t("settings.underline_links")}
            trailing={
              <Switch
                checked={preferences.link_underlines}
                onCheckedChange={(v) =>
                  update_preference("link_underlines", v, true)
                }
              />
            }
          />
        </SettingsGroup>

        <SettingsGroup title={t("settings.reading")}>
          <SettingsRow
            label={t("settings.dyslexia_friendly_font")}
            trailing={
              <Switch
                checked={preferences.dyslexia_font}
                onCheckedChange={(v) =>
                  update_preference("dyslexia_font", v, true)
                }
              />
            }
          />
          <SettingsRow
            label={t("settings.text_spacing")}
            trailing={
              <Switch
                checked={preferences.text_spacing}
                onCheckedChange={(v) =>
                  update_preference("text_spacing", v, true)
                }
              />
            }
          />
        </SettingsGroup>

        <SettingsGroup title={t("settings.motion_layout")}>
          <SettingsRow
            label={t("settings.reduce_motion")}
            trailing={
              <Switch
                checked={preferences.reduce_motion}
                onCheckedChange={(v) =>
                  update_preference("reduce_motion", v, true)
                }
              />
            }
          />
          <SettingsRow
            label={t("settings.compact_mode")}
            trailing={
              <Switch
                checked={preferences.compact_mode}
                onCheckedChange={(v) =>
                  update_preference("compact_mode", v, true)
                }
              />
            }
          />
        </SettingsGroup>

        <SettingsGroup title={t("settings.low_network_mode_section_title")}>
          <SettingsRow
            label={t("settings.low_network_mode_label")}
            trailing={
              <Switch
                checked={preferences.low_network_mode}
                onCheckedChange={(v) =>
                  update_preference("low_network_mode", v, true)
                }
              />
            }
          />
        </SettingsGroup>

        <SettingsGroup title={t("common.keyboard_shortcuts")}>
          <SettingsRow
            label={t("common.enable_shortcuts")}
            trailing={
              <Switch
                checked={preferences.keyboard_shortcuts_enabled}
                onCheckedChange={(v) =>
                  update_preference("keyboard_shortcuts_enabled", v, true)
                }
              />
            }
          />
          <SettingsRow
            label={t("mail.view_keyboard_shortcuts")}
            on_press={() => set_shortcuts_modal_open(true)}
          />
        </SettingsGroup>
      </div>

      <KeyboardShortcutsModal
        is_open={shortcuts_modal_open}
        on_close={() => set_shortcuts_modal_open(false)}
      />
    </div>
  );
}
