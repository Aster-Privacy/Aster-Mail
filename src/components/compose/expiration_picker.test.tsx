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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: null, is_feature_locked: () => false }),
}));

import { ExpirationPicker } from "./expiration_picker";

import { set_display_time_zone } from "@/utils/date_format";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-07T15:00:00Z"));
  set_display_time_zone("UTC");
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  document.body.innerHTML = "";
  set_display_time_zone(undefined);
  vi.useRealTimers();
});

function button_starting(text: string): HTMLButtonElement {
  const match = Array.from(document.querySelectorAll("button")).find((button) =>
    button.textContent?.startsWith(text),
  );

  if (!match) throw new Error(`button "${text}" not found`);

  return match;
}

async function open_custom_view(expires_at: Date) {
  await act(async () => {
    root.render(
      <ExpirationPicker
        expires_at={expires_at}
        password={null}
        on_expiration_change={() => {}}
        on_password_change={() => {}}
      />,
    );
  });
  await act(async () => {
    container.querySelector("button")!.click();
  });
  await act(async () => {
    button_starting("mail.pick_date_time").click();
  });
}

describe("ExpirationPicker custom time", () => {
  it("says why a time that has passed cannot be set", async () => {
    await open_custom_view(new Date("2026-10-07T12:00:00Z"));

    expect(button_starting("mail.set_expiration").disabled).toBe(true);
    expect(document.body.textContent).toContain(
      "mail_rules.snooze_needs_future",
    );
  });

  it("says nothing for a time in the future", async () => {
    await open_custom_view(new Date("2026-10-08T12:00:00Z"));

    expect(button_starting("mail.set_expiration").disabled).toBe(false);
    expect(document.body.textContent).not.toContain(
      "mail_rules.snooze_needs_future",
    );
  });
});
