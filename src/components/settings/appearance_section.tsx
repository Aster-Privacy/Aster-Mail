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
import { XMarkIcon } from "@heroicons/react/20/solid";
import type { LanguageCode, SettingsTranslations } from "@/lib/i18n/types";

import { useEffect, useMemo, useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/16/solid";
import { PiTextAaBold } from "react-icons/pi";
import {
  ComputerDesktopIcon,
  LanguageIcon,
  PaintBrushIcon,
  PencilSquareIcon,
  SwatchIcon,
  ViewColumnsIcon,
} from "@heroicons/react/24/solid";
import {
  Island,
  IslandSection,
  IslandSections,
  SettingToggleRow,
} from "@aster/ui";

import { useTheme } from "@/contexts/theme_context";
import {
  label_to_language_code,
  use_preferences,
} from "@/contexts/preferences_context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use_phone_settings } from "@/components/settings/phone_settings_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  get_native_label,
  get_supported_languages,
} from "@/lib/i18n/languages";
import { explicit_language_preference } from "@/services/api/preferences";
import { ThemeCard } from "@/components/settings/appearance/theme_card";
import { ViewModeCard } from "@/components/settings/appearance/view_mode_card";
import { ComposeModeCard } from "@/components/settings/appearance/compose_mode_card";
import { SettingRow } from "@/components/settings/appearance/setting_row";
import { InterfaceZoomRow } from "@/components/settings/appearance/interface_zoom_row";
import { ColorSwatchPicker } from "@/components/settings/appearance/color_swatch_picker";
import { TimeZonePicker } from "@/components/settings/appearance/time_zone_picker";
import { get_supported_time_zones } from "@/lib/time_zones";
import {
  normalize_week_start,
  week_start_label,
  WEEK_START_PREFERENCES,
  type WeekStartPreference,
} from "@/utils/week_start";
import { app_locale } from "@/utils/date_format";
import { resolve_list_density } from "@/lib/list_density";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { LockedFeature } from "@/components/settings/aliases/feature_lock";
import { can_hide_scrollbars } from "@/lib/scrollbar_preference";
import {
  FONT_OPTIONS,
  DEFAULT_FONT_ID,
  EMAIL_FONT_MATCH_APP_ID,
} from "@/lib/font_options";
import {
  is_valid_hex_color,
  compute_custom_theme_vars,
  CUSTOM_THEME_ROLE_KEYS,
  type MaterialThemeVars,
} from "@/lib/material_theme";
import {
  build_theme_fields_update,
  build_theme_sync_toggle_update,
  get_effective_theme_fields,
  is_theme_sync_enabled,
} from "@/lib/theme_sync";

const CUSTOM_THEME_ROLE_LABEL_KEYS: Record<string, keyof SettingsTranslations> =
  {
    "--accent-color": "custom_theme_role_accent",
    "--accent-color-hover": "custom_theme_role_accent_hover",
    "--bg-primary": "custom_theme_role_background",
    "--bg-secondary": "custom_theme_role_background_secondary",
    "--sidebar-bg": "custom_theme_role_sidebar",
    "--text-primary": "custom_theme_role_text",
    "--text-secondary": "custom_theme_role_text_secondary",
    "--border-primary": "custom_theme_role_border",
  };

const LANGUAGES = get_supported_languages();

export function AppearanceSection() {
  const { theme, theme_preference, set_theme_preference } = useTheme();
  const { preferences, update_preference, update_preferences } =
    use_preferences();
  const { t, set_language } = use_i18n();
  const is_phone = use_phone_settings();
  const [show_more_themes, set_show_more_themes] = useState(false);
  const {
    limits,
    plan_code,
    load_failed: plan_load_failed,
  } = use_plan_limits();
  const is_paid_plan = limits
    ? limits.plan_code !== "free"
    : plan_code
      ? plan_code !== "free"
      : plan_load_failed;
  const is_custom_theme_locked = !is_paid_plan && Boolean(limits || plan_code);
  const effective_theme_fields = get_effective_theme_fields(preferences);
  const theme_sync_enabled = is_theme_sync_enabled(preferences);
  const reading_pane_hidden = preferences.reading_pane_position === "hidden";
  const opens_in_popup =
    preferences.email_view_mode === "popup" ||
    (preferences.email_view_mode === "split" && reading_pane_hidden);

  const select_split_view = () => {
    if (reading_pane_hidden) {
      update_preferences(
        { email_view_mode: "split", reading_pane_position: "right" },
        true,
      );

      return;
    }
    update_preference("email_view_mode", "split", true);
  };

  useEffect(() => {
    if (!limits || is_paid_plan) return;
    if (effective_theme_fields.color_theme !== "custom") return;

    update_preferences(
      build_theme_fields_update(preferences, { color_theme: "default" }),
      true,
    );
  }, [limits, is_paid_plan, effective_theme_fields.color_theme]);

  const handle_theme_select = (mode: "light" | "dark" | "system") => {
    set_theme_preference(mode);
    update_preferences(
      build_theme_fields_update(preferences, {
        theme: mode,
        color_theme: "default",
      }),
      true,
    );
  };

  const handle_theme_sync_change = (enabled: boolean) => {
    update_preferences(
      build_theme_sync_toggle_update(preferences, enabled),
      true,
    );

    if (enabled) {
      set_theme_preference(preferences.theme);
    }
  };

  const handle_color_theme_select = (
    value:
      | "purple"
      | "green"
      | "rose"
      | "orange"
      | "teal"
      | "indigo"
      | "amber"
      | "cyan"
      | "slate"
      | "aster-blue"
      | "lime"
      | "fuchsia"
      | "emerald"
      | "pink"
      | "black",
  ) => {
    set_theme_preference("dark");
    update_preferences(
      build_theme_fields_update(preferences, {
        theme: "dark",
        color_theme: value,
      }),
      true,
    );
  };

  const is_default_color = effective_theme_fields.color_theme === "default";

  const handle_custom_color_change = (hex: string, immediate: boolean) => {
    if (!is_valid_hex_color(hex)) return;

    update_preferences(
      build_theme_fields_update(preferences, {
        custom_theme_seed: hex,
        color_theme: "custom",
      }),
      immediate,
    );
  };

  const handle_font_change = (value: string) => {
    update_preference("font_choice", value, true);
  };

  const handle_writing_font_change = (value: string) => {
    update_preference("writing_font_choice", value, true);
  };

  const handle_email_font_change = (value: string) => {
    update_preference("email_font_choice", value, true);
  };

  const custom_theme_base = compute_custom_theme_vars(
    is_valid_hex_color(effective_theme_fields.custom_theme_seed)
      ? effective_theme_fields.custom_theme_seed
      : "#3b82f6",
    theme === "dark",
    preferences.custom_theme_overrides,
  );

  const handle_role_override_change = (
    key: keyof MaterialThemeVars,
    hex: string,
    immediate: boolean,
  ) => {
    if (!is_valid_hex_color(hex)) return;

    update_preferences(
      {
        custom_theme_overrides: {
          ...preferences.custom_theme_overrides,
          [key]: hex,
        },
        ...build_theme_fields_update(preferences, { color_theme: "custom" }),
      },
      immediate,
    );
  };

  const handle_role_override_reset = (key: keyof MaterialThemeVars) => {
    const next = { ...preferences.custom_theme_overrides };

    delete next[key];
    update_preference("custom_theme_overrides", next, true);
  };

  const handle_reset_all_overrides = () => {
    update_preference("custom_theme_overrides", {}, true);
  };

  const handle_language_change = (code: string) => {
    update_preferences(
      explicit_language_preference(code as LanguageCode),
      true,
    );
    set_language(code as LanguageCode);
  };

  const current_language_code =
    label_to_language_code(preferences.language ?? "") ?? "en";

  const handle_date_format_change = (value: string) => {
    update_preference("date_format", value, true);
  };

  const week_start_value = normalize_week_start(
    preferences.calendar_week_starts_on,
  );

  const handle_week_start_change = (value: string) => {
    update_preference(
      "calendar_week_starts_on",
      normalize_week_start(value),
      true,
    );
  };

  const handle_time_format_change = (value: string) => {
    update_preference("time_format", value as "12h" | "24h", true);
  };

  const time_format_display =
    preferences.time_format === "24h"
      ? t("settings.time_format_24h")
      : t("settings.time_format_12h");

  const available_time_zones = useMemo<string[]>(() => {
    const zones = get_supported_time_zones();
    const saved = preferences.time_zone;

    if (saved && saved !== "auto" && !zones.includes(saved)) {
      return [saved, ...zones];
    }

    return zones;
  }, [preferences.time_zone]);

  const time_zone_value =
    preferences.time_zone &&
    available_time_zones.includes(preferences.time_zone)
      ? preferences.time_zone
      : "auto";

  const handle_time_zone_change = (value: string) => {
    update_preference("time_zone", value, true);
  };

  return (
    <IslandSections>
      <IslandSection
        bare
        description={t("settings.change_appearance")}
        icon={<PaintBrushIcon />}
        title={t("settings.theme")}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <ThemeCard
            is_selected={theme_preference === "system" && is_default_color}
            label={t("settings.theme_system")}
            mode="system"
            on_select={() => handle_theme_select("system")}
          />
          <ThemeCard
            is_selected={theme_preference === "light" && is_default_color}
            label={t("settings.theme_light")}
            mode="light"
            on_select={() => handle_theme_select("light")}
          />
          <ThemeCard
            is_selected={theme_preference === "dark" && is_default_color}
            label={t("settings.theme_dark")}
            mode="dark"
            on_select={() => handle_theme_select("dark")}
          />
          <ThemeCard
            is_selected={effective_theme_fields.color_theme === "aster-blue"}
            label={t("settings.color_theme_aster_blue")}
            mode="aster-blue"
            on_select={() => handle_color_theme_select("aster-blue")}
          />
          {show_more_themes && (
            <>
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "purple"}
                label={t("settings.color_theme_purple")}
                mode="purple"
                on_select={() => handle_color_theme_select("purple")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "green"}
                label={t("settings.color_theme_green")}
                mode="green"
                on_select={() => handle_color_theme_select("green")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "rose"}
                label={t("settings.color_theme_rose")}
                mode="rose"
                on_select={() => handle_color_theme_select("rose")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "orange"}
                label={t("settings.color_theme_orange")}
                mode="orange"
                on_select={() => handle_color_theme_select("orange")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "teal"}
                label={t("settings.color_theme_teal")}
                mode="teal"
                on_select={() => handle_color_theme_select("teal")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "indigo"}
                label={t("settings.color_theme_indigo")}
                mode="indigo"
                on_select={() => handle_color_theme_select("indigo")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "amber"}
                label={t("settings.color_theme_amber")}
                mode="amber"
                on_select={() => handle_color_theme_select("amber")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "cyan"}
                label={t("settings.color_theme_cyan")}
                mode="cyan"
                on_select={() => handle_color_theme_select("cyan")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "slate"}
                label={t("settings.color_theme_slate")}
                mode="slate"
                on_select={() => handle_color_theme_select("slate")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "lime"}
                label={t("settings.color_theme_lime")}
                mode="lime"
                on_select={() => handle_color_theme_select("lime")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "fuchsia"}
                label={t("settings.color_theme_fuchsia")}
                mode="fuchsia"
                on_select={() => handle_color_theme_select("fuchsia")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "black"}
                label={t("settings.color_theme_black")}
                mode="black"
                on_select={() => handle_color_theme_select("black")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "emerald"}
                label={t("settings.color_theme_emerald")}
                mode="emerald"
                on_select={() => handle_color_theme_select("emerald")}
              />
              <ThemeCard
                is_selected={effective_theme_fields.color_theme === "pink"}
                label={t("settings.color_theme_pink")}
                mode="pink"
                on_select={() => handle_color_theme_select("pink")}
              />
            </>
          )}
        </div>
        <div className="flex items-center gap-4 px-1 pb-2 pt-1">
          <button
            className="flex items-center gap-1 text-sm font-medium text-txt-secondary hover:text-txt-primary transition-colors cursor-pointer"
            type="button"
            onClick={() => set_show_more_themes((prev) => !prev)}
          >
            {show_more_themes ? (
              <>
                {t("common.show_less")}
                <ChevronUpIcon className="w-4 h-4" />
              </>
            ) : (
              <>
                {t("common.show_more")}
                <ChevronDownIcon className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
        <Island>
          <SettingToggleRow
            checked={theme_sync_enabled}
            description={t("settings.theme_sync_across_devices_description")}
            label={t("settings.theme_sync_across_devices")}
            on_change={handle_theme_sync_change}
          />
        </Island>
      </IslandSection>

      <IslandSection
        bare
        description={t("settings.custom_theme_description")}
        icon={<SwatchIcon />}
        title={t("settings.custom_theme_title")}
      >
        <LockedFeature
          hide_preview
          feature="star"
          locked={is_custom_theme_locked}
          message={t("settings.feature_requires_upgrade")}
        >
          <Island padding="md">
            <p className="text-sm font-semibold text-txt-primary mb-4">
              {t("settings.custom_theme_colors_title")}
            </p>

            <div className="flex items-center gap-3 mb-4">
              <ColorSwatchPicker
                label={t("settings.custom_theme_color_label")}
                value={
                  is_valid_hex_color(effective_theme_fields.custom_theme_seed)
                    ? effective_theme_fields.custom_theme_seed
                    : "#3b82f6"
                }
                onChange={(hex) => handle_custom_color_change(hex, false)}
                onCommit={(hex) => handle_custom_color_change(hex, true)}
              />
              <div className="flex-1">
                <p className="text-sm text-txt-primary">
                  {t("settings.custom_theme_color_label")}
                </p>
                <p className="text-xs text-txt-muted">
                  {effective_theme_fields.color_theme === "custom"
                    ? t("settings.custom_theme_active")
                    : t("settings.custom_theme_inactive")}
                </p>
              </div>
              {Object.keys(preferences.custom_theme_overrides ?? {}).length >
                0 && (
                <button
                  className="text-xs text-txt-muted hover:text-txt-primary flex-shrink-0"
                  type="button"
                  onClick={handle_reset_all_overrides}
                >
                  {t("settings.custom_theme_reset_all")}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CUSTOM_THEME_ROLE_KEYS.map((key) => {
                const override = preferences.custom_theme_overrides?.[key];
                const value = override ?? custom_theme_base[key];

                const role_label = t(
                  `settings.${CUSTOM_THEME_ROLE_LABEL_KEYS[key]}`,
                );

                return (
                  <div key={key} className="flex items-center gap-2">
                    <ColorSwatchPicker
                      label={role_label}
                      size="sm"
                      value={value}
                      onChange={(hex) =>
                        handle_role_override_change(key, hex, false)
                      }
                      onCommit={(hex) =>
                        handle_role_override_change(key, hex, true)
                      }
                    />
                    <span className="text-xs text-txt-secondary flex-1 truncate">
                      {role_label}
                    </span>
                    {override && (
                      <button
                        aria-label={t("settings.custom_theme_reset_role")}
                        className="text-txt-muted hover:text-txt-primary flex-shrink-0 text-xs"
                        title={t("settings.custom_theme_reset_role")}
                        type="button"
                        onClick={() => handle_role_override_reset(key)}
                      >
                        <XMarkIcon aria-hidden="true" className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </Island>
        </LockedFeature>
      </IslandSection>

      {!is_phone && (
        <IslandSection
          icon={<ComputerDesktopIcon />}
          title={t("settings_search.display")}
        >
          <InterfaceZoomRow />
          <SettingRow
            description={t("settings.density_description")}
            label={t("settings.density")}
          >
            <Select
              value={resolve_list_density(preferences.mail_list_density)}
              onValueChange={(value) =>
                update_preference("mail_list_density", value, true)
              }
            >
              <SelectTrigger
                aria-label={t("settings.density")}
                className="w-[200px]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="comfortable">
                  {t("settings.density_comfortable")}
                </SelectItem>
                <SelectItem value="compact">
                  {t("settings.density_compact")}
                </SelectItem>
              </SelectContent>
            </Select>
          </SettingRow>
          <SettingToggleRow
            checked={preferences.fill_all_icons === true}
            description={t("settings.fill_all_icons_description")}
            label={t("settings.fill_all_icons")}
            on_change={(checked) =>
              update_preference("fill_all_icons", checked, true)
            }
          />
          {can_hide_scrollbars() && (
            <SettingToggleRow
              checked={preferences.hide_scrollbars === true}
              description={t("settings.hide_scrollbars_description")}
              label={t("settings.hide_scrollbars")}
              on_change={(checked) =>
                update_preference("hide_scrollbars", checked, true)
              }
            />
          )}
        </IslandSection>
      )}

      <IslandSection
        description={t("settings.fonts_description")}
        icon={<PiTextAaBold />}
        title={t("settings.fonts_title")}
      >
        <SettingRow
          description={t("settings.font_choice_description")}
          label={t("settings.font_choice_title")}
        >
          <Select
            value={preferences.font_choice ?? DEFAULT_FONT_ID}
            onValueChange={handle_font_change}
          >
            <SelectTrigger
              aria-label={t("settings.font_choice_title")}
              className="w-[200px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_OPTIONS.map((font) => (
                <SelectItem key={font.id} value={font.id}>
                  {font.id === "default"
                    ? t("settings.font_option_default")
                    : font.id === "system"
                      ? t("settings.font_option_system")
                      : font.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>

        <SettingRow
          description={t("settings.email_font_choice_description")}
          label={t("settings.email_font_choice_title")}
        >
          <Select
            value={preferences.email_font_choice ?? EMAIL_FONT_MATCH_APP_ID}
            onValueChange={handle_email_font_change}
          >
            <SelectTrigger
              aria-label={t("settings.email_font_choice_title")}
              className="w-[200px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={EMAIL_FONT_MATCH_APP_ID}>
                {t("settings.email_font_option_match_app")}
              </SelectItem>
              {FONT_OPTIONS.map((font) => (
                <SelectItem key={font.id} value={font.id}>
                  {font.id === "default"
                    ? t("settings.font_option_default")
                    : font.id === "system"
                      ? t("settings.font_option_system")
                      : font.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>

        <SettingRow
          description={t("settings.writing_font_description")}
          label={t("settings.writing_font_title")}
        >
          <Select
            value={preferences.writing_font_choice ?? EMAIL_FONT_MATCH_APP_ID}
            onValueChange={handle_writing_font_change}
          >
            <SelectTrigger
              aria-label={t("settings.writing_font_title")}
              className="w-[200px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={EMAIL_FONT_MATCH_APP_ID}>
                {t("settings.email_font_option_match_app")}
              </SelectItem>
              {FONT_OPTIONS.map((font) => (
                <SelectItem key={font.id} value={font.id}>
                  {font.id === "default"
                    ? t("settings.font_option_default")
                    : font.id === "system"
                      ? t("settings.font_option_system")
                      : font.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>
      </IslandSection>

      <IslandSection
        icon={<LanguageIcon />}
        title={t("settings.language_format_title")}
      >
        <SettingRow
          description={t("settings.language_description")}
          label={t("settings.language")}
        >
          <Select
            value={current_language_code}
            onValueChange={handle_language_change}
          >
            <SelectTrigger
              aria-label={t("settings.language")}
              className="w-[200px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {get_native_label(lang.code as LanguageCode)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>

        <SettingRow
          description={t("settings.time_format_description")}
          label={t("settings.time_format")}
        >
          <Select
            value={preferences.time_format}
            onValueChange={handle_time_format_change}
          >
            <SelectTrigger
              aria-label={t("settings.time_format")}
              className="w-[200px]"
            >
              <SelectValue>{time_format_display}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12h">
                {t("settings.time_format_12h")}
              </SelectItem>
              <SelectItem value="24h">
                {t("settings.time_format_24h")}
              </SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>

        <SettingRow
          description={t("settings.date_format_description")}
          label={t("settings.date_format")}
        >
          <Select
            value={preferences.date_format}
            onValueChange={handle_date_format_change}
          >
            <SelectTrigger
              aria-label={t("settings.date_format")}
              className="w-[200px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
              <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
              <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>

        <SettingRow
          description={t("settings.week_starts_on_description")}
          label={t("settings.week_starts_on")}
        >
          <Select
            value={week_start_value}
            onValueChange={handle_week_start_change}
          >
            <SelectTrigger
              aria-label={t("settings.week_starts_on")}
              className="w-[200px]"
            >
              <SelectValue>
                {week_start_label(week_start_value, app_locale())}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {WEEK_START_PREFERENCES.map((day: WeekStartPreference) => (
                <SelectItem key={day} value={day}>
                  {week_start_label(day, app_locale())}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>

        <SettingRow
          description={t("settings.time_zone_description")}
          label={t("settings.time_zone")}
        >
          <TimeZonePicker
            on_change={handle_time_zone_change}
            use_24h={preferences.time_format === "24h"}
            value={time_zone_value}
          />
        </SettingRow>
      </IslandSection>

      {!is_phone && (
        <IslandSection
          bare
          description={t("settings.email_view_description")}
          icon={<ViewColumnsIcon />}
          title={t("settings.email_view_mode")}
        >
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <ViewModeCard
              is_selected={opens_in_popup}
              label={t("settings.popup")}
              mode="popup"
              on_select={() =>
                update_preference("email_view_mode", "popup", true)
              }
            />
            <ViewModeCard
              is_selected={
                preferences.email_view_mode === "split" && !reading_pane_hidden
              }
              label={t("settings.split_view")}
              mode="split"
              on_select={select_split_view}
            />
            <ViewModeCard
              is_selected={preferences.email_view_mode === "fullpage"}
              label={t("settings.full_page")}
              mode="fullpage"
              on_select={() =>
                update_preference("email_view_mode", "fullpage", true)
              }
            />
          </div>

          <Island>
            <SettingToggleRow
              checked={preferences.close_popup_on_outside_click === true}
              description={t(
                "settings.close_popup_on_outside_click_description",
              )}
              label={t("settings.close_popup_on_outside_click")}
              on_change={(checked) =>
                update_preference("close_popup_on_outside_click", checked, true)
              }
            />
            <SettingToggleRow
              checked={preferences.open_popup_maximized === true}
              description={t("settings.open_popup_maximized_description")}
              label={t("settings.open_popup_maximized")}
              on_change={(checked) =>
                update_preference("open_popup_maximized", checked, true)
              }
            />
          </Island>
        </IslandSection>
      )}

      {!is_phone && (
        <IslandSection
          bare
          description={t("settings.compose_window_mode_description")}
          icon={<PencilSquareIcon />}
          title={t("settings.compose_window_mode")}
        >
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <ComposeModeCard
              is_selected={
                (preferences.compose_window_mode ?? "default") === "default"
              }
              label={t("settings.compose_mode_default")}
              mode="default"
              on_select={() =>
                update_preference("compose_window_mode", "default", true)
              }
            />
            <ComposeModeCard
              is_selected={
                (preferences.compose_window_mode ?? "default") === "fullscreen"
              }
              label={t("settings.compose_mode_fullscreen")}
              mode="fullscreen"
              on_select={() =>
                update_preference("compose_window_mode", "fullscreen", true)
              }
            />
            <ComposeModeCard
              is_selected={
                (preferences.compose_window_mode ?? "default") === "minimized"
              }
              label={t("settings.compose_mode_minimized")}
              mode="minimized"
              on_select={() =>
                update_preference("compose_window_mode", "minimized", true)
              }
            />
          </div>
        </IslandSection>
      )}
    </IslandSections>
  );
}
