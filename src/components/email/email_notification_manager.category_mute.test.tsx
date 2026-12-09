//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const show_notification = vi.fn();
let arrival_category: string | null = "promotions";
let arrival_provisional = false;
let folded_category: string | null = null;
let muted_notification_categories: string[] = [];

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ is_authenticated: true, current_account_id: "a1" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      desktop_notifications: false,
      low_network_mode: true,
      notify_new_email: true,
      muted_folder_tokens: [],
      muted_notification_categories,
    },
  }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/notification_service", () => ({
  request_notification_permission: vi.fn(),
  show_notification: (...args: unknown[]) => show_notification(...args),
}));

vi.mock("@/services/category_index", () => ({
  get_arrival_reply_state: () => false,
  get_arrival_category_state: () =>
    arrival_category === null
      ? null
      : { category: arrival_category, provisional: arrival_provisional },
  fold_to_active_tab: (category: string) => folded_category ?? category,
}));

vi.mock("@/services/push_subscription", () => ({
  subscribe_to_push: vi.fn(),
  mail_push_wanted: () => true,
  notification_permission_granted: () => false,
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

const { EmailNotificationManager } = await import(
  "./email_notification_manager"
);
const { MAIL_EVENTS } = await import("@/hooks/mail_events");

let container: HTMLDivElement;
let root: Root | null = null;

function mount(): void {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(createElement(EmailNotificationManager));
  });
}

async function receive_email(email_id: string): Promise<void> {
  await act(async () => {
    window.dispatchEvent(
      new CustomEvent(MAIL_EVENTS.EMAIL_RECEIVED, { detail: { email_id } }),
    );
    await Promise.resolve();
  });
}

async function wait_for_burst_window(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1600));
  });
}

describe("email notification manager category mute", () => {
  beforeEach(() => {
    show_notification.mockClear();
    arrival_category = "promotions";
    arrival_provisional = false;
    folded_category = null;
    muted_notification_categories = [];
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    root = null;
    container.remove();
  });

  it("notifies when the arriving category is not muted", async () => {
    mount();

    await receive_email("m-unmuted");
    await wait_for_burst_window();

    expect(show_notification).toHaveBeenCalledTimes(1);
  });

  it("stays silent when the arriving category is muted", async () => {
    muted_notification_categories = ["promotions"];
    mount();

    await receive_email("m-muted");
    await wait_for_burst_window();

    expect(show_notification).not.toHaveBeenCalled();
  });

  it("collapses a burst of arrivals into one notification", async () => {
    mount();

    await receive_email("m-burst-1");
    await receive_email("m-burst-2");
    await receive_email("m-burst-3");
    await wait_for_burst_window();

    expect(show_notification).toHaveBeenCalledTimes(1);
    expect(show_notification.mock.calls[0][1]).toMatchObject({
      tag: "email-burst",
      data: { email_id: "m-burst-3" },
    });
  });

  it("notifies when a different category is muted", async () => {
    muted_notification_categories = ["social"];
    mount();

    await receive_email("m-other");
    await wait_for_burst_window();

    expect(show_notification).toHaveBeenCalledTimes(1);
  });

  it("notifies silently when the category never resolves", async () => {
    muted_notification_categories = ["promotions"];
    arrival_category = null;
    mount();

    await receive_email("m-unknown");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1700));
    });
    await wait_for_burst_window();

    expect(show_notification).toHaveBeenCalledTimes(1);
    expect(show_notification.mock.calls[0][4]).toBe(true);
  });

  it("notifies silently while the category is provisional", async () => {
    muted_notification_categories = ["promotions"];
    arrival_category = "primary";
    arrival_provisional = true;
    mount();

    await receive_email("m-provisional");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1700));
    });
    await wait_for_burst_window();

    expect(show_notification).toHaveBeenCalledTimes(1);
    expect(show_notification.mock.calls[0][4]).toBe(true);
  });

  it("plays sound when no category is muted", async () => {
    mount();

    await receive_email("m-audible");
    await wait_for_burst_window();

    expect(show_notification).toHaveBeenCalledTimes(1);
    expect(show_notification.mock.calls[0][4]).toBe(false);
  });

  it("stays silent when the raw category is muted but folds elsewhere", async () => {
    muted_notification_categories = ["custom-deals"];
    arrival_category = "custom-deals";
    folded_category = "primary";
    mount();

    await receive_email("m-folded");
    await wait_for_burst_window();

    expect(show_notification).not.toHaveBeenCalled();
  });

  it("ignores an arrival without an id while categories are muted", async () => {
    muted_notification_categories = ["promotions"];
    mount();

    await receive_email("");
    await wait_for_burst_window();

    expect(show_notification).not.toHaveBeenCalled();
  });
});
