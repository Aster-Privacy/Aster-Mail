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
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({ get: vi.fn(), update: vi.fn() }));

vi.mock("@/services/api/aliases", () => ({
  get_alias_preferences: api.get,
  update_alias_preferences: api.update,
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false, limits: null }),
}));

import { AliasPreferencesPanel } from "./alias_preferences_panel";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const choices = async (saved: Record<string, unknown>) => {
  api.get.mockResolvedValue({ data: saved });
  await act(async () => {
    root.render(<AliasPreferencesPanel available_domains={["aster.me"]} />);
  });

  return [...container.querySelectorAll('[role="combobox"]')].map(
    (menu) => menu.textContent,
  );
};

it("shows a choice in every menu when nothing is saved yet", async () => {
  expect(await choices({ alias_delete_action: null })).toEqual([
    "aster.me",
    "settings.alias_pref_sender_via",
    "settings.alias_pref_unsubscribe_disable_alias",
    "settings.alias_pref_disabled_ignore",
    "settings.alias_pref_delete_trash",
  ]);
});

it("keeps the saved choices", async () => {
  const shown = await choices({
    alias_sender_format: "at",
    alias_delete_action: "immediate",
  });

  expect(shown[1]).toBe("settings.alias_pref_sender_at");
  expect(shown[4]).toBe("settings.alias_pref_delete_immediate");
});
