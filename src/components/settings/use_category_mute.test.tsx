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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  update_preference: vi.fn(),
  show_action_toast: vi.fn(),
  preferences: { muted_notification_categories: ["social"] },
  t: (key: string, params?: { name?: string }) => `${key}:${params?.name}`,
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: mocks.t }) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => mocks,
}));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: mocks.show_action_toast,
}));

import { use_category_mute } from "./use_category_mute";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let toggle: ReturnType<typeof use_category_mute>;

function Probe() {
  toggle = use_category_mute();

  return null;
}

beforeEach(() => {
  vi.clearAllMocks();
  root = createRoot(document.createElement("div"));
  act(() => root.render(<Probe />));
});

afterEach(() => act(() => root.unmount()));

describe("use_category_mute", () => {
  it("says what was muted and undoes it", async () => {
    toggle("deals", "Deals");

    expect(mocks.update_preference).toHaveBeenLastCalledWith(
      "muted_notification_categories",
      ["social", "deals"],
      true,
    );
    const toast = mocks.show_action_toast.mock.calls[0][0];

    expect(toast.message).toBe("settings.category_muted_toast:Deals");
    await toast.on_undo();
    expect(mocks.update_preference).toHaveBeenLastCalledWith(
      "muted_notification_categories",
      ["social"],
      true,
    );
  });

  it("says when notifications are back on", () => {
    toggle("social", "Social");

    expect(mocks.update_preference).toHaveBeenLastCalledWith(
      "muted_notification_categories",
      [],
      true,
    );
    expect(mocks.show_action_toast.mock.calls[0][0].message).toBe(
      "settings.category_unmuted_toast:Social",
    );
  });
});
