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

const h = vi.hoisted(() => ({
  t: (key: string) => key,
  unsubscribe: vi.fn(),
  mark_unsubscribed: vi.fn(),
  handle_external_link: vi.fn(),
  subscriptions: [
    {
      sender_email: "news@northwind.example",
      sender_name: "Northwind",
      domain: "northwind.example",
      email_count: 3,
      last_received: "2026-12-14T09:00:00Z",
      has_one_click: false,
      category: "newsletter",
      status: "active",
      list_unsubscribe_header:
        "<mailto:leave@northwind.example>, <https://northwind.example/leave>",
    },
  ],
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_subscriptions", () => ({
  use_subscriptions: () => ({
    subscriptions: h.subscriptions,
    is_loading: false,
    unsubscribe: h.unsubscribe,
    bulk_unsubscribe: vi.fn(),
    mark_unsubscribed: h.mark_unsubscribed,
    reactivate: vi.fn(),
    delete_senders: vi.fn(),
  }),
}));
vi.mock("@/hooks/use_background_subscription_scan", () => ({
  use_subscription_scan_in_flight: () => false,
}));
vi.mock("@/hooks/use_page_search", () => ({ use_page_search: () => "" }));
vi.mock("@/contexts/external_link_context", () => ({
  use_external_link: () => ({ handle_external_link: h.handle_external_link }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/settings/settings_tab_bar", () => ({
  SettingsTabBar: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));

const { SubscriptionsContent } = await import("./subscriptions_content");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

async function press(label: string) {
  const button = Array.from(document.querySelectorAll("button")).find(
    (node) => node.textContent?.trim() === label,
  );

  expect(button, label).toBeDefined();
  await act(async () => button!.click());
}

beforeEach(() => {
  vi.clearAllMocks();
  h.unsubscribe.mockResolvedValue("failed");
  h.mark_unsubscribed.mockResolvedValue(true);
  h.handle_external_link.mockImplementation(
    (_url: string, on_result?: (was_opened: boolean) => void) =>
      on_result?.(true),
  );
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

it("lets you mark a sender as done after you open its unsubscribe page", async () => {
  await act(async () =>
    root.render(<SubscriptionsContent on_mobile_menu_toggle={() => {}} />),
  );

  await press("mail.unsubscribe");
  await press("settings.open_unsubscribe_page");

  expect(document.querySelector('[role="alertdialog"]')).not.toBeNull();
  expect(h.handle_external_link).not.toHaveBeenCalled();

  await press("mail.open_page");
  expect(h.handle_external_link).toHaveBeenCalledTimes(1);

  await press("settings.bulk_unsubscribe_mark_done");
  expect(h.mark_unsubscribed).toHaveBeenCalledWith("news@northwind.example");
  expect(document.querySelector('[role="alertdialog"]')).toBeNull();
});
