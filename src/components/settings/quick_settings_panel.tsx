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
import type { SettingsSection } from "@/components/settings/settings_content";

import { useRef } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Button, Switch } from "@aster/ui";

import { InfoPopover } from "@/components/ui/info_popover";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { next_radio_index } from "@/lib/radiogroup_navigation";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { use_panel_transition } from "@/components/layout/use_panel_transition";
import { resolve_list_density } from "@/lib/list_density";
import { useTheme } from "@/contexts/theme_context";
import { use_preferences } from "@/contexts/preferences_context";
import {
  active_reading_pane,
  reading_pane_patch,
  type ReadingPanePosition,
} from "@/lib/reading_pane";
import {
  build_theme_fields_update,
  get_effective_theme_fields,
} from "@/lib/theme_sync";

interface QuickSettingsPanelProps {
  is_open: boolean;
  on_close: () => void;
  on_open_full_settings: (section?: SettingsSection) => void;
}

const THUMB_LINE = "var(--text-muted)";

function ThumbLines({ count, gap }: { count: number; gap: string }) {
  return (
    <span className={`flex h-full w-full flex-col justify-center ${gap} p-2`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="h-[2.5px] w-full rounded-full"
          style={{ backgroundColor: THUMB_LINE, opacity: 0.45 }}
        />
      ))}
    </span>
  );
}

function ThumbSplit() {
  return (
    <span className="flex h-full w-full gap-1.5 p-2">
      <span className="flex w-[42%] flex-col justify-center gap-1">
        {Array.from({ length: 3 }, (_, i) => (
          <span
            key={i}
            className="h-[2.5px] w-full rounded-full"
            style={{
              backgroundColor:
                i === 0 ? "var(--quick-link, #3b82f6)" : THUMB_LINE,
              opacity: i === 0 ? 1 : 0.45,
            }}
          />
        ))}
      </span>
      <span
        className="flex-1 rounded-sm"
        style={{
          border:
            "1px solid color-mix(in srgb, var(--text-primary) 22%, transparent)",
          backgroundColor: "var(--bg-primary)",
        }}
      />
    </span>
  );
}

function ThumbPaneBottom() {
  return (
    <span className="flex h-full w-full flex-col gap-1.5 p-2">
      <span className="flex flex-col gap-1">
        <span
          className="h-[2.5px] w-full rounded-full"
          style={{ backgroundColor: "var(--quick-link, #3b82f6)" }}
        />
        <span
          className="h-[2.5px] w-full rounded-full"
          style={{ backgroundColor: THUMB_LINE, opacity: 0.45 }}
        />
      </span>
      <span
        className="flex-1 rounded-sm"
        style={{
          border:
            "1px solid color-mix(in srgb, var(--text-primary) 22%, transparent)",
          backgroundColor: "var(--bg-primary)",
        }}
      />
    </span>
  );
}

function ThemeSystemMini() {
  return (
    <span className="flex h-full w-full">
      <span className="h-full w-1/2 overflow-hidden">
        <ThemeMini mode="light" />
      </span>
      <span className="h-full w-1/2 overflow-hidden">
        <ThemeMini mode="dark" />
      </span>
    </span>
  );
}

function ThemeMini({ mode }: { mode: "light" | "dark" }) {
  const is_light = mode === "light";

  return (
    <span className="flex h-full w-full">
      <span
        className="h-full w-[26%]"
        style={{ backgroundColor: is_light ? "#e8eaed" : "#2a2c30" }}
      />
      <span
        className="flex h-full flex-1 flex-col justify-center gap-[4px] p-2"
        style={{ backgroundColor: is_light ? "#ffffff" : "#17181b" }}
      >
        {Array.from({ length: 3 }, (_, i) => (
          <span
            key={i}
            className="h-[2.5px] w-full rounded-full"
            style={{
              backgroundColor:
                i === 0
                  ? "var(--quick-link, #3b82f6)"
                  : is_light
                    ? "#c9cdd3"
                    : "#43474d",
            }}
          />
        ))}
      </span>
    </span>
  );
}

function RadioMark({ checked }: { checked: boolean }) {
  return (
    <span
      className="relative grid h-[18px] w-[18px] flex-shrink-0 place-items-center rounded-full transition-colors duration-150"
      style={{
        boxShadow: checked
          ? "inset 0 0 0 2px var(--quick-link, #3b82f6)"
          : "inset 0 0 0 2px color-mix(in srgb, var(--text-primary) 34%, transparent)",
      }}
    >
      {checked && (
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: "var(--quick-link, #3b82f6)" }}
        />
      )}
    </span>
  );
}

interface QuickOption {
  value: string;
  label: string;
  thumbnail?: React.ReactNode;
}

interface QuickSectionProps {
  title: string;
  options?: QuickOption[];
  value?: string;
  on_change?: (value: string) => void;
  action?: React.ReactNode;
  children?: React.ReactNode;
}

function QuickSection({
  title,
  options,
  value,
  on_change,
  action,
  children,
}: QuickSectionProps) {
  const group_ref = useRef<HTMLDivElement>(null);
  const selected_index = options
    ? options.findIndex((option) => option.value === value)
    : -1;

  const handle_option_keydown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!options) return;

    const is_rtl =
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("dir") === "rtl";
    const next = next_radio_index(
      e["key"],
      selected_index,
      options.length,
      is_rtl,
    );

    if (next === null) return;

    e.preventDefault();
    on_change?.(options[next].value);
    group_ref.current
      ?.querySelectorAll<HTMLButtonElement>("[role='radio']")
      [next]?.focus();
  };

  return (
    <section
      className="px-4 py-3"
      style={{ borderTop: "1px solid var(--border-secondary)" }}
    >
      <header className="mb-1 flex min-h-[24px] items-center gap-2 px-1">
        <h3 className="flex-1 truncate text-[13px] font-medium text-txt-secondary">
          {title}
        </h3>
        {action}
      </header>

      {options && (
        <div
          ref={group_ref}
          aria-label={title}
          role="radiogroup"
          onKeyDown={handle_option_keydown}
        >
          {options.map((option, index) => {
            const is_selected = option.value === value;

            return (
              <button
                key={option.value}
                aria-checked={is_selected}
                className="quick_settings_row flex w-full items-center gap-3 rounded-md px-1 py-[5px] text-start"
                role="radio"
                tabIndex={
                  is_selected || (selected_index < 0 && index === 0) ? 0 : -1
                }
                type="button"
                onClick={() => on_change?.(option.value)}
              >
                <RadioMark checked={is_selected} />
                <span
                  className="min-w-0 flex-1 truncate text-[14px] leading-snug"
                  style={{
                    color: is_selected
                      ? "var(--text-primary)"
                      : "var(--text-secondary)",
                  }}
                >
                  {option.label}
                </span>
                {option.thumbnail && (
                  <span
                    className="block h-[40px] w-[72px] flex-shrink-0 overflow-hidden rounded-sm transition-shadow duration-150"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--text-primary) 5%, var(--bg-primary))",
                      boxShadow: is_selected
                        ? "0 0 0 2px var(--quick-link, #3b82f6)"
                        : "0 0 0 1px color-mix(in srgb, var(--text-primary) 16%, transparent)",
                    }}
                  >
                    {option.thumbnail}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {children}
    </section>
  );
}

function QuickToggle({
  label,
  checked,
  on_change,
}: {
  label: string;
  checked: boolean;
  on_change: (next: boolean) => void;
}) {
  return (
    <div className="quick_settings_row flex min-h-[38px] items-center rounded-md px-1">
      <Switch
        checked={checked}
        label_title={label}
        size="sm"
        onCheckedChange={on_change}
      />
    </div>
  );
}

function QuickCategoriesToggle() {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const is_enabled = preferences.inbox_categories_enabled !== false;
  const label = t("settings.quick_inbox_categories");

  const set_enabled = (next: boolean, with_undo: boolean) => {
    update_preference("inbox_categories_enabled", next, true);
    show_toast(
      next
        ? t("settings.quick_categories_turned_on")
        : t("settings.quick_categories_turned_off"),
      "success",
      undefined,
      with_undo
        ? {
            label: t("common.undo"),
            on_click: () => set_enabled(!next, false),
          }
        : undefined,
    );
  };

  return (
    <div className="quick_settings_row flex min-h-[38px] items-center rounded-md px-1">
      <div className="aster_switch_labeled">
        <span className="flex min-w-0 flex-1 items-center gap-1.5 self-stretch">
          <label
            className="aster_switch_labeled_title cursor-pointer truncate"
            htmlFor="quick_categories_switch"
            id="quick_categories_label"
          >
            {label}
          </label>
          <InfoPopover
            description={t("settings.inbox_categories_description")}
            icon_class="h-[15px] w-[15px]"
            title={label}
          />
          <label
            aria-hidden="true"
            className="flex-1 cursor-pointer self-stretch"
            htmlFor="quick_categories_switch"
          />
        </span>
        <Switch
          aria-labelledby="quick_categories_label"
          checked={is_enabled}
          id="quick_categories_switch"
          size="sm"
          onCheckedChange={(next) => set_enabled(next, true)}
        />
      </div>
    </div>
  );
}

export function QuickSettingsPanel({
  is_open,
  on_close,
  on_open_full_settings,
}: QuickSettingsPanelProps) {
  const { t } = use_i18n();
  const { theme_preference, set_theme_preference } = useTheme();
  const { preferences, update_preference, update_preferences } =
    use_preferences();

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

  const is_default_color =
    get_effective_theme_fields(preferences).color_theme === "default";

  const { is_visible, is_closing } = use_panel_transition(is_open);

  use_escape_layer(is_open, on_close, "quick_settings_panel", false);

  if (!is_visible) return null;

  return (
    <aside
      className={`quick_settings_panel ms-1 hidden h-full w-[clamp(272px,26vw,352px)] flex-shrink-0 flex-col overflow-hidden rounded-lg bg-surf-primary md:ms-2 md:rounded-xl lg:flex ${
        is_closing ? "quick_panel_closing" : ""
      }`}
    >
      <div className="flex min-h-[56px] flex-shrink-0 items-center gap-3 px-4">
        <h2 className="flex-1 truncate text-[16px] font-medium text-txt-primary">
          {t("settings.quick_settings")}
        </h2>
        <Button
          aria-label={t("common.close")}
          className="h-7 w-7 text-[var(--icon-muted)]"
          size="icon"
          variant="ghost"
          onClick={on_close}
        >
          <XMarkIcon className="h-4 w-4" />
        </Button>
      </div>

      <div className="aster_scrollbar_thin flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <div className="px-4 pb-3.5">
          <Button
            className="w-full"
            size="lg"
            type="button"
            variant="outline"
            onClick={() => on_open_full_settings()}
          >
            {t("settings.see_all_settings")}
          </Button>
        </div>

        <QuickSection
          on_change={(v) =>
            update_preferences(
              reading_pane_patch(preferences, v as ReadingPanePosition),
              true,
            )
          }
          options={[
            {
              value: "right",
              label: t("settings.right_side"),
              thumbnail: <ThumbSplit />,
            },
            {
              value: "bottom",
              label: t("settings.bottom"),
              thumbnail: <ThumbPaneBottom />,
            },
            {
              value: "hidden",
              label: t("settings.hidden_click_to_open"),
              thumbnail: <ThumbLines count={4} gap="gap-[3px]" />,
            },
          ]}
          title={t("settings.reading_pane_position")}
          value={active_reading_pane(preferences)}
        />

        <QuickSection title={t("settings.quick_inbox_list")}>
          <QuickToggle
            checked={preferences.conversation_grouping ?? true}
            label={t("settings.conversation_grouping")}
            on_change={(next) =>
              update_preference("conversation_grouping", next, true)
            }
          />
          <QuickToggle
            checked={preferences.show_profile_pictures ?? true}
            label={t("settings.quick_sender_pictures")}
            on_change={(next) =>
              update_preference("show_profile_pictures", next, true)
            }
          />
          <QuickToggle
            checked={preferences.show_email_preview !== false}
            label={t("settings.quick_preview_text")}
            on_change={(next) =>
              update_preference("show_email_preview", next, true)
            }
          />
          <QuickToggle
            checked={preferences.show_date_headers === true}
            label={t("settings.date_headers")}
            on_change={(next) =>
              update_preference("show_date_headers", next, true)
            }
          />
        </QuickSection>

        <QuickSection
          action={
            <button
              className="quick_settings_link flex-shrink-0 text-[13px]"
              style={{ color: "var(--quick-link, #3b82f6)" }}
              type="button"
              onClick={() => on_open_full_settings("categories")}
            >
              {t("settings.quick_manage_categories")}
            </button>
          }
          title={t("settings.categories_title")}
        >
          <QuickCategoriesToggle />
        </QuickSection>

        <QuickSection
          on_change={(v) => update_preference("mail_list_density", v, true)}
          options={[
            {
              value: "comfortable",
              label: t("settings.density_comfortable"),
              thumbnail: <ThumbLines count={3} gap="gap-[7px]" />,
            },
            {
              value: "compact",
              label: t("settings.density_compact"),
              thumbnail: <ThumbLines count={5} gap="gap-[3px]" />,
            },
          ]}
          title={t("settings.density")}
          value={resolve_list_density(preferences.mail_list_density)}
        />

        <QuickSection
          action={
            <button
              className="quick_settings_link flex-shrink-0 text-[13px]"
              style={{ color: "var(--quick-link, #3b82f6)" }}
              type="button"
              onClick={() => on_open_full_settings("appearance")}
            >
              {t("settings.quick_more_appearance")}
            </button>
          }
          on_change={(v) =>
            handle_theme_select(v as "light" | "dark" | "system")
          }
          options={[
            {
              value: "light",
              label: t("settings.theme_light"),
              thumbnail: <ThemeMini mode="light" />,
            },
            {
              value: "dark",
              label: t("settings.theme_dark"),
              thumbnail: <ThemeMini mode="dark" />,
            },
            {
              value: "system",
              label: t("settings.theme_system"),
              thumbnail: <ThemeSystemMini />,
            },
          ]}
          title={t("settings.theme")}
          value={is_default_color ? theme_preference : ""}
        />

        <div className="h-3 flex-shrink-0" />
      </div>
    </aside>
  );
}
