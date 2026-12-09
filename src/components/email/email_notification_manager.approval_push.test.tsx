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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const subscribe_to_push = vi.fn(async (_mail: boolean) => true);
const state = {
  granted: true,
  preferences: {
    desktop_notifications: false,
    push_notifications: true,
    low_network_mode: false,
    notify_new_email: true,
    muted_folder_tokens: [] as string[],
    muted_notification_categories: [] as string[],
  },
};

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ is_authenticated: true, current_account_id: "a1" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: state.preferences }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/notification_service", () => ({
  request_notification_permission: vi.fn(),
  show_notification: vi.fn(),
}));

vi.mock("@/services/category_index", () => ({
  get_arrival_reply_state: () => false,
  get_arrival_category_state: () => ({
    category: "primary",
    provisional: false,
  }),
  fold_to_active_tab: (category: string) => category,
}));

vi.mock("@/services/push_subscription", () => ({
  subscribe_to_push: (mail: boolean) => subscribe_to_push(mail),
  mail_push_wanted: (p: {
    desktop_notifications: boolean;
    push_notifications: boolean;
  }) => p.desktop_notifications && p.push_notifications,
  notification_permission_granted: () => state.granted,
}));

vi.mock("@/services/lockdown_store", () => ({
  is_lockdown_enabled: () => false,
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item_folders: async () => ({ data: { labels: [] }, error: null }),
  list_mail_items: async () => ({
    data: { items: [], total: 0, has_more: false },
    error: null,
  }),
}));

vi.mock("@/services/locked_folders", () => ({
  get_locked_folder_tokens: () => new Set<string>(),
  has_protected_folders: () => false,
}));

const { EmailNotificationManager } =
  await import("./email_notification_manager");

let container: HTMLDivElement;
let root: Root | null = null;

async function mount(): Promise<void> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root?.render(createElement(EmailNotificationManager));
    await Promise.resolve();
  });
}

describe("email notification manager approval push", () => {
  beforeEach(() => {
    subscribe_to_push.mockClear();
    state.granted = true;
    state.preferences.desktop_notifications = false;
    state.preferences.push_notifications = true;
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    root = null;
    container.remove();
  });

  it("keeps the push subscription with mail push off when desktop alerts are off", async () => {
    await mount();

    expect(subscribe_to_push).toHaveBeenCalledTimes(1);
    expect(subscribe_to_push).toHaveBeenCalledWith(false);
  });

  it("asks for mail push when desktop and push alerts are on", async () => {
    state.preferences.desktop_notifications = true;
    await mount();

    expect(subscribe_to_push).toHaveBeenCalledWith(true);
  });

  it("does not subscribe without notification permission when alerts are off", async () => {
    state.granted = false;
    await mount();

    expect(subscribe_to_push).not.toHaveBeenCalled();
  });
});
