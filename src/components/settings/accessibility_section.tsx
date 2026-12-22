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
import {
  IslandRow,
  IslandSection,
  IslandSections,
  SettingToggleRow,
} from "@aster/ui";
import {
  AdjustmentsHorizontalIcon,
  EyeIcon,
  DocumentTextIcon,
  Square2StackIcon,
  CommandLineIcon,
  QuestionMarkCircleIcon,
  WifiIcon,
} from "@heroicons/react/24/solid";

import { InfoPopover } from "@/components/ui/info_popover";
import { FontSizeControl } from "@/components/settings/font_size_control";
import { Skeleton } from "@/components/ui/skeleton";
import { KeyboardShortcutsModal } from "@/components/modals/keyboard_shortcuts_modal";
import {
  use_preferences,
  normalize_font_size_scale,
} from "@/contexts/preferences_context";
import { get_cached_preferences } from "@/services/api/preferences";
import { use_i18n } from "@/lib/i18n/context";
import { is_interface_zoom_supported } from "@/native/desktop_interface_zoom";

export function AccessibilitySection() {
  const { t } = use_i18n();
  const { preferences, update_preference, is_loading, has_loaded_from_server } =
    use_preferences();
  const [has_cached_preferences] = useState(
    () => get_cached_preferences() !== null,
  );
  const font_size_ready =
    has_loaded_from_server || !is_loading || has_cached_preferences;

  const font_size = normalize_font_size_scale(preferences.font_size_scale);
  const [shortcuts_modal_open, set_shortcuts_modal_open] = useState(false);

  return (
    <IslandSections>
      <IslandSection
        description={
          is_interface_zoom_supported()
            ? t("settings.font_size_description_desktop")
            : t("settings.font_size_description")
        }
        icon={<AdjustmentsHorizontalIcon />}
        padding="md"
        title={t("settings.font_size")}
      >
        {!font_size_ready && (
          <div
            aria-busy="true"
            className="flex items-center gap-4 pt-4"
            data-testid="font_size_loading"
          >
            <Skeleton className="h-1.5 flex-1 rounded-full" />
            <Skeleton className="h-9 w-16 rounded-[var(--aster-radius-control)]" />
          </div>
        )}
        {font_size_ready && (
          <div className="pt-4">
            <FontSizeControl
              value={font_size}
              on_change={(v, immediate) =>
                update_preference("font_size_scale", v, immediate)
              }
            />
          </div>
        )}
      </IslandSection>

      <IslandSection
        description={t("settings.vision_description")}
        icon={<EyeIcon />}
        title={t("settings.vision")}
      >
        <SettingToggleRow
          checked={preferences.high_contrast}
          description={t("settings.high_contrast_description")}
          label={t("settings.high_contrast")}
          on_change={(v) => update_preference("high_contrast", v, true)}
        />
        <SettingToggleRow
          checked={preferences.reduce_transparency}
          description={t("settings.reduce_transparency_description")}
          label={t("settings.reduce_transparency")}
          on_change={(v) => update_preference("reduce_transparency", v, true)}
        />
        <SettingToggleRow
          checked={preferences.link_underlines}
          description={t("settings.underline_links_description")}
          label={t("settings.underline_links")}
          on_change={(v) => update_preference("link_underlines", v, true)}
        />
      </IslandSection>

      <IslandSection
        description={t("settings.reading_description")}
        icon={<DocumentTextIcon />}
        title={t("settings.reading")}
      >
        <SettingToggleRow
          checked={preferences.dyslexia_font}
          description={t("settings.dyslexia_friendly_font_description")}
          label={t("settings.dyslexia_friendly_font")}
          on_change={(v) => update_preference("dyslexia_font", v, true)}
        />
        <SettingToggleRow
          checked={preferences.text_spacing}
          description={t("settings.text_spacing_description")}
          label={t("settings.text_spacing")}
          on_change={(v) => update_preference("text_spacing", v, true)}
        />
      </IslandSection>

      <IslandSection
        description={t("settings.motion_layout_description")}
        icon={<Square2StackIcon />}
        title={t("settings.motion_layout")}
      >
        <SettingToggleRow
          checked={preferences.reduce_motion}
          description={t("settings.reduce_motion_description")}
          label={t("settings.reduce_motion")}
          on_change={(v) => update_preference("reduce_motion", v, true)}
        />
        <SettingToggleRow
          checked={preferences.compact_mode}
          description={t("settings.compact_mode_description")}
          label={t("settings.compact_mode")}
          on_change={(v) => update_preference("compact_mode", v, true)}
        />
      </IslandSection>

      <IslandSection
        description={t("settings.keyboard_shortcuts_description")}
        icon={<CommandLineIcon />}
        title={t("common.keyboard_shortcuts")}
      >
        <IslandRow
          description={t("settings.enable_shortcuts_description")}
          label={t("common.enable_shortcuts")}
          toggle={{
            checked: preferences.keyboard_shortcuts_enabled,
            on_change: (v) =>
              update_preference("keyboard_shortcuts_enabled", v, true),
            size: "lg",
            aria_label: t("common.enable_shortcuts"),
          }}
          trailing={
            <button
              aria-label={t("mail.view_keyboard_shortcuts")}
              className="inline-flex size-7 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-[var(--bg-hover)] hover:text-txt-primary focus-visible:ring-2 focus-visible:ring-brand"
              title={t("mail.view_keyboard_shortcuts")}
              type="button"
              onClick={() => set_shortcuts_modal_open(true)}
            >
              <QuestionMarkCircleIcon aria-hidden="true" className="size-4" />
            </button>
          }
        />
      </IslandSection>

      <IslandSection
        icon={<WifiIcon />}
        title={t("settings.low_network_mode_section_title")}
      >
        <SettingToggleRow
          checked={preferences.low_network_mode}
          description={t("settings.low_network_mode_description")}
          info={
            <InfoPopover
              description={t("settings.info_low_network_mode_description")}
              title={t("settings.info_low_network_mode_title")}
            />
          }
          label={t("settings.low_network_mode_label")}
          on_change={(v) => update_preference("low_network_mode", v, true)}
        />
      </IslandSection>

      <KeyboardShortcutsModal
        is_open={shortcuts_modal_open}
        on_close={() => set_shortcuts_modal_open(false)}
      />
    </IslandSections>
  );
}
