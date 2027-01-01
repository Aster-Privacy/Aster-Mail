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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_PREFERENCES } from "@/services/api/preferences";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  i18n: {
    t: (key: string) => key,
    language: "en",
    set_language: () => {},
  },
  plan_code: "free",
  update_preference: vi.fn(),
  update_preferences: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => h.i18n }));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({
    theme: "dark",
    theme_preference: "dark",
    set_theme_preference: () => {},
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  label_to_language_code: () => "en",
  use_preferences: () => ({
    preferences: DEFAULT_PREFERENCES,
    update_preference: h.update_preference,
    update_preferences: h.update_preferences,
  }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: { plan_code: h.plan_code },
    plan_code: h.plan_code,
    load_failed: false,
  }),
}));

vi.mock("@/components/settings/settings_save_indicator", () => ({
  SettingsSaveIndicatorInline: () => null,
}));

vi.mock("@/components/common/plan_locked", () => ({
  PlanLockedPanel: () => <div data-testid="plan_locked_panel" />,
}));

vi.mock("@/components/settings/appearance/time_zone_picker", () => ({
  TimeZonePicker: () => null,
}));

vi.mock("@/components/settings/appearance/color_swatch_picker", () => ({
  ColorSwatchPicker: ({ label }: { label: string }) => (
    <button aria-label={label} data-testid="color_swatch" type="button" />
  ),
}));

const { AppearanceSection } = await import("./appearance_section");

const FONT_ROWS = [
  "settings.font_choice_title",
  "settings.email_font_choice_title",
  "settings.writing_font_title",
];

let root: Root;
let container: HTMLDivElement;

async function render(plan_code: string) {
  h.plan_code = plan_code;
  await act(async () => root.render(<AppearanceSection />));
}

function section_titles(): string[] {
  return [...container.querySelectorAll(".aster_island_section_title")].map(
    (title) => title.textContent ?? "",
  );
}

function section(title: string): HTMLElement {
  const found = [
    ...container.querySelectorAll<HTMLElement>(".aster_island_section"),
  ].find(
    (entry) =>
      entry.querySelector(".aster_island_section_title")?.textContent === title,
  );

  if (!found) throw new Error(`No section titled ${title}`);

  return found;
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("appearance section titles", () => {
  it.each(["free", "star"])(
    "keeps the font rows under Fonts on the %s plan",
    async (plan_code) => {
      await render(plan_code);

      const fonts = section("settings.fonts_title").textContent;
      const custom_theme = section("settings.custom_theme_title").textContent;

      for (const row of FONT_ROWS) {
        expect(fonts).toContain(row);
        expect(custom_theme).not.toContain(row);
      }
    },
  );

  it("puts the custom theme right after the theme choices", async () => {
    await render("free");

    expect(section_titles().slice(0, 2)).toEqual([
      "settings.theme",
      "settings.custom_theme_title",
    ]);
  });

  it("shows only the lock in place of the custom theme on the free plan", async () => {
    await render("free");

    const custom_theme = section("settings.custom_theme_title");

    expect(
      custom_theme.querySelectorAll('[data-testid="color_swatch"]').length,
    ).toBe(0);
    expect(
      custom_theme.querySelector('[data-testid="plan_locked_panel"]'),
    ).not.toBeNull();
  });

  it("shows the custom theme colors without a lock on a paid plan", async () => {
    await render("star");

    const custom_theme = section("settings.custom_theme_title");

    expect(
      custom_theme.querySelectorAll('[data-testid="color_swatch"]').length,
    ).toBeGreaterThan(1);
    expect(
      custom_theme.querySelector('[data-testid="plan_locked_panel"]'),
    ).toBeNull();
    expect(custom_theme.querySelector("fieldset")).toBeNull();
  });

  it("groups the display rows under Display", async () => {
    await render("free");

    const display = section("settings_search.display").textContent;

    expect(display).toContain("settings.density");
    expect(display).toContain("settings.fill_all_icons");
    expect(section("settings.theme").textContent).not.toContain(
      "settings.fill_all_icons",
    );
    expect(section("settings.email_view_mode").textContent).not.toContain(
      "settings.density",
    );
  });

  it("offers one button for more themes", async () => {
    await render("free");

    const more_buttons = () =>
      [...section("settings.theme").querySelectorAll("button")].filter(
        (button) =>
          ["common.show_more", "common.show_less"].includes(
            button.textContent ?? "",
          ),
      );

    expect(more_buttons()).toHaveLength(1);
    await act(async () => more_buttons()[0].click());
    expect(more_buttons()).toHaveLength(1);
  });
});
