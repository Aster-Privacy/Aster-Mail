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

const probe = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
  update_preference: vi.fn(),
  subscribe_to_push: vi.fn(async () => true),
  show_toast: vi.fn(),
  show_notification: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: probe.preferences,
    update_preference: probe.update_preference,
  }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: {},
    is_loading: false,
    is_feature_locked: () => false,
    load_failed: false,
  }),
}));
vi.mock("@/services/push_subscription", () => ({
  is_push_supported: () => true,
  subscribe_to_push: probe.subscribe_to_push,
  pause_mail_push: vi.fn(async () => true),
}));
vi.mock("@/services/notification_service", () => ({
  show_notification: probe.show_notification,
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: probe.show_toast,
}));
vi.mock("@/services/api/product_updates", () => ({
  get_product_updates_subscription: async () => null,
  set_product_updates_subscription: vi.fn(),
  peek_product_updates_subscription: () => ({ value: null }),
}));
vi.mock("@/hooks/use_offer_preferences", () => ({
  use_offer_preferences: () => ({
    enabled: null,
    loaded: true,
    busy: false,
    toggle: vi.fn(),
  }),
}));
vi.mock("@/hooks/use_source_notify", () => ({
  use_source_notify: () => ({ loaded: true }),
}));
vi.mock("@/components/settings/use_category_mute", () => ({
  use_category_mute: () => vi.fn(),
}));
vi.mock("@/components/common/upgrade_gate", () => ({
  UpgradeGate: () => null,
}));
vi.mock("./source_notify_setting", () => ({
  SourceNotifySetting: () => null,
}));

import { NotificationsSection } from "./notifications_section";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

const set_permission = (
  current: NotificationPermission,
  answer: NotificationPermission = current,
) => {
  vi.stubGlobal("Notification", {
    permission: current,
    requestPermission: vi.fn(async () => answer),
  });
};

const render_section = async () => {
  await act(async () => root.render(<NotificationsSection />));
};

const push_switch = () =>
  container.querySelector<HTMLInputElement>(
    "input[aria-label='settings.push']",
  )!;

beforeEach(() => {
  probe.preferences = {
    desktop_notifications: false,
    push_notifications: true,
    inbox_categories_enabled: false,
    toast_duration_ms: 2000,
  };
  probe.update_preference.mockReset();
  probe.update_preference.mockImplementation((key: string, value: unknown) => {
    probe.preferences = { ...probe.preferences, [key]: value };
  });
  probe.subscribe_to_push.mockReset();
  probe.subscribe_to_push.mockResolvedValue(true);
  probe.show_toast.mockReset();
  probe.show_notification.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("push switch", () => {
  it("is off while no notification can arrive", async () => {
    set_permission("default");
    await render_section();

    expect(push_switch().checked).toBe(false);
  });

  it("turns on everything push needs", async () => {
    set_permission("default", "granted");
    await render_section();
    await act(async () => push_switch().click());
    await render_section();

    expect(probe.preferences.desktop_notifications).toBe(true);
    expect(probe.preferences.push_notifications).toBe(true);
    expect(probe.subscribe_to_push).toHaveBeenCalledTimes(1);
    expect(push_switch().checked).toBe(true);
  });

  it("stays off when the browser says no", async () => {
    set_permission("default", "denied");
    await render_section();
    await act(async () => push_switch().click());
    await render_section();

    expect(probe.update_preference).not.toHaveBeenCalled();
    expect(probe.show_toast).toHaveBeenCalledWith(
      "settings.notifications_denied_help",
      "warning",
      6000,
    );
    expect(push_switch().checked).toBe(false);
  });

  it("stays quiet when the browser prompt is closed without a choice", async () => {
    set_permission("default", "default");
    await render_section();
    await act(async () => push_switch().click());
    await render_section();

    expect(probe.show_toast).not.toHaveBeenCalled();
    expect(probe.update_preference).not.toHaveBeenCalled();
    expect(push_switch().checked).toBe(false);
  });

  it("goes back to off when push can't start", async () => {
    set_permission("granted");
    probe.subscribe_to_push.mockResolvedValue(false);
    await render_section();
    await act(async () => push_switch().click());
    await render_section();

    expect(probe.preferences.push_notifications).toBe(false);
    expect(push_switch().checked).toBe(false);
  });
});

describe("browser permission", () => {
  it("stops saying blocked after the person allows it and comes back", async () => {
    set_permission("denied");
    await render_section();

    expect(container.textContent).toContain("settings.blocked_by_browser");

    set_permission("granted");
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });

    expect(container.textContent).not.toContain("settings.blocked_by_browser");
  });
});

describe("test notification", () => {
  const send_test = async () => {
    set_permission("granted");
    probe.preferences = { ...probe.preferences, desktop_notifications: true };
    await render_section();

    const button = Array.from(container.querySelectorAll("button")).find(
      (node) => node.textContent === "common.test",
    );

    await act(async () => button!.click());
  };

  it("says so when no notification could be shown", async () => {
    probe.show_notification.mockResolvedValue("not_shown");
    await send_test();

    expect(probe.show_toast.mock.calls).toEqual([
      ["settings.test_notification_blocked", "warning"],
    ]);
  });

  it("adds no message when the notification is shown", async () => {
    probe.show_notification.mockResolvedValue("shown");
    await send_test();

    expect(probe.show_notification).toHaveBeenCalledTimes(1);
    expect(probe.show_toast).not.toHaveBeenCalled();
  });
});
