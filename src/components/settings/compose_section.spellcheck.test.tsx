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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  i18n: { t: (key: string) => key },
  preferences: {
    compose_mode: "rich_text" as string,
    compose_font_size: "normal",
    compose_font_color: "",
    reply_include_quoted: true,
    reply_prefix_subject: true,
    compose_spellcheck: undefined as boolean | undefined,
  },
  update_preference: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => h.i18n }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: h.preferences,
    update_preference: h.update_preference,
  }),
}));

vi.mock("@/components/settings/sending_sections", () => ({
  SentMailSection: () => null,
  UndoSendSection: () => null,
}));

vi.mock("@/components/settings/settings_save_indicator", () => ({
  SettingsSaveIndicatorInline: () => null,
}));

vi.mock("@/components/settings/default_sender_setting", () => ({
  DefaultSenderSetting: () => null,
}));

vi.mock("@/components/settings/appearance/color_swatch_picker", () => ({
  ColorSwatchPicker: () => null,
}));

const { ComposeSection } = await import("./compose_section");

let root: Root;
let container: HTMLDivElement;
async function render() {
  await act(async () => root.render(<ComposeSection />));
}

function spellcheck_switch(): HTMLInputElement {
  return container.querySelector(
    '[aria-label="settings.compose_spellcheck"]',
  ) as HTMLInputElement;
}

beforeEach(() => {
  h.update_preference.mockReset();
  h.preferences.compose_spellcheck = undefined;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("check spelling setting", () => {
  it("is on when the preference was never set", async () => {
    await render();

    expect(spellcheck_switch().checked).toBe(true);
  });

  it("turns spell check off", async () => {
    h.preferences.compose_spellcheck = true;
    await render();
    await act(async () => spellcheck_switch().click());

    expect(h.update_preference).toHaveBeenCalledWith(
      "compose_spellcheck",
      false,
      true,
    );
  });

  it("turns spell check back on", async () => {
    h.preferences.compose_spellcheck = false;
    await render();

    expect(spellcheck_switch().checked).toBe(false);

    await act(async () => spellcheck_switch().click());

    expect(h.update_preference).toHaveBeenCalledWith(
      "compose_spellcheck",
      true,
      true,
    );
  });
});
