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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  preferences: {
    desktop_notifications: false,
    notification_banner_dismissed: false,
  },
  update_preference: vi.fn(),
}));

vi.mock("@aster/ui", () => ({
  StatusBanner: ({
    is_visible,
    actions,
  }: {
    is_visible: boolean;
    actions: { label: string; on_click: () => void }[];
  }) =>
    is_visible ? (
      <div data-testid="banner">
        {actions.map((action) => (
          <button key={action.label} type="button" onClick={action.on_click}>
            {action.label}
          </button>
        ))}
      </div>
    ) : null,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: h.preferences,
    update_preference: h.update_preference,
    is_loading: false,
    has_loaded_from_server: true,
  }),
}));

vi.mock("@/hooks/use_accent_contrast_text", () => ({
  use_accent_contrast_text: () => "#fff",
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

import { NotificationBanner } from "./notification_banner";

let host: HTMLDivElement;
let root: Root;
const request_permission = vi.fn();

function render() {
  act(() => {
    root.render(<NotificationBanner />);
  });
}

beforeEach(() => {
  localStorage.clear();
  h.update_preference.mockReset();
  request_permission.mockReset();
  h.preferences = {
    desktop_notifications: true,
    notification_banner_dismissed: true,
  };
  vi.stubGlobal(
    "Notification",
    Object.assign(function Notification() {}, {
      permission: "default",
      requestPermission: request_permission,
    }),
  );
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

describe("NotificationBanner on a browser that has not been asked", () => {
  it("offers the prompt when notifications are on but this browser has no permission yet", () => {
    render();

    expect(host.querySelector("[data-testid=banner]")).not.toBeNull();
    expect(request_permission).not.toHaveBeenCalled();
  });

  it("asks for permission only after the allow button is pressed", async () => {
    request_permission.mockResolvedValue("granted");
    render();

    const allow = Array.from(host.querySelectorAll("button")).find(
      (b) => b.textContent === "common.notification_banner_allow",
    );

    await act(async () => {
      allow?.click();
    });

    expect(request_permission).toHaveBeenCalledTimes(1);
  });

  it("remembers a dismissal on this device without changing the account setting", () => {
    render();

    const dismiss = Array.from(host.querySelectorAll("button")).find(
      (b) => b.textContent === "common.notification_banner_no_thanks",
    );

    act(() => {
      dismiss?.click();
    });

    expect(host.querySelector("[data-testid=banner]")).toBeNull();
    expect(h.update_preference).not.toHaveBeenCalled();
  });

  it("stays hidden when this browser blocked notifications", () => {
    vi.stubGlobal(
      "Notification",
      Object.assign(function Notification() {}, {
        permission: "denied",
        requestPermission: request_permission,
      }),
    );
    h.preferences = {
      desktop_notifications: false,
      notification_banner_dismissed: false,
    };
    render();

    expect(host.querySelector("[data-testid=banner]")).toBeNull();
  });

  it("stays hidden when notifications are off and the banner was dismissed", () => {
    h.preferences = {
      desktop_notifications: false,
      notification_banner_dismissed: true,
    };
    render();

    expect(host.querySelector("[data-testid=banner]")).toBeNull();
  });
});

describe("NotificationBanner next to other strips", () => {
  it("stays hidden while another strip has the space", () => {
    const on_visibility_change = vi.fn();

    act(() => {
      root.render(
        <NotificationBanner
          is_suppressed
          on_visibility_change={on_visibility_change}
        />,
      );
    });

    expect(host.querySelector("[data-testid=banner]")).toBeNull();
    expect(on_visibility_change).not.toHaveBeenCalledWith(true);
  });

  it("reports when it shows", () => {
    const on_visibility_change = vi.fn();

    act(() => {
      root.render(
        <NotificationBanner on_visibility_change={on_visibility_change} />,
      );
    });

    expect(on_visibility_change).toHaveBeenLastCalledWith(true);
  });
});

describe("preferences loading", () => {
  it("never asks for notification permission without a tap", () => {
    const source = readFileSync(
      resolve("src/contexts/preferences_context/use_preferences_provider.ts"),
      "utf8",
    );

    expect(source).not.toMatch(
      /requestPermission|request_notification_permission/,
    );
  });
});
