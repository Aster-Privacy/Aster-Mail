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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const update_preference = vi.fn();
const update_preferences = vi.fn();

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => {},
}));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({
    theme_preference: "dark",
    set_theme_preference: () => {},
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      color_theme: "default",
      reading_pane_position: "right",
      conversation_grouping: true,
      show_profile_pictures: true,
      show_email_preview: true,
      show_date_headers: false,
      mail_list_density: "comfortable",
      inbox_categories_enabled: true,
    },
    update_preference,
    update_preferences,
  }),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Switch: ({
    checked,
    label_title,
    onCheckedChange,
  }: {
    checked: boolean;
    label_title: string;
    onCheckedChange: (next: boolean) => void;
  }) => (
    <button
      aria-checked={checked}
      aria-label={label_title}
      role="switch"
      type="button"
      onClick={() => onCheckedChange(!checked)}
    />
  ),
}));

const { QuickSettingsPanel } = await import("./quick_settings_panel");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  update_preference.mockClear();
  update_preferences.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <QuickSettingsPanel
        is_open
        on_close={() => {}}
        on_open_full_settings={() => {}}
      />,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function press_option(label: string) {
  const option = Array.from(
    container.querySelectorAll<HTMLButtonElement>("[role='radio']"),
  ).find((button) => button.textContent === label);

  expect(option, `no option labelled ${label}`).toBeTruthy();
  act(() => option!.click());
}

function press_switch(label: string) {
  const control = container.querySelector<HTMLButtonElement>(
    `[role='switch'][aria-label='${label}']`,
  );

  expect(control, `no switch labelled ${label}`).toBeTruthy();
  act(() => control!.click());
}

describe("QuickSettingsPanel saves to the account", () => {
  it("saves the density at once", () => {
    press_option("settings.density_compact");

    expect(update_preference).toHaveBeenCalledWith(
      "mail_list_density",
      "compact",
      true,
    );
  });

  it("saves the reading pane at once", () => {
    press_option("settings.bottom");

    expect(update_preferences).toHaveBeenCalledTimes(1);
    expect(update_preferences.mock.calls[0][0]).toMatchObject({
      reading_pane_position: "bottom",
    });
    expect(update_preferences.mock.calls[0][1]).toBe(true);
  });

  it.each([
    ["settings.conversation_grouping", "conversation_grouping", false],
    ["settings.quick_sender_pictures", "show_profile_pictures", false],
    ["settings.quick_preview_text", "show_email_preview", false],
    ["settings.date_headers", "show_date_headers", true],
  ])("saves %s at once", (label, key, next) => {
    press_switch(label);

    expect(update_preference).toHaveBeenCalledWith(key, next, true);
  });
});
