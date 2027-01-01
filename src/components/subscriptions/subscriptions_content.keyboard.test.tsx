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
    },
  ],
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/hooks/use_subscriptions", () => ({
  use_subscriptions: () => ({
    subscriptions: h.subscriptions,
    is_loading: false,
    unsubscribe: vi.fn(),
    bulk_unsubscribe: vi.fn(),
    mark_unsubscribed: vi.fn(),
    reactivate: vi.fn(),
    delete_senders: vi.fn(),
  }),
}));
vi.mock("@/hooks/use_background_subscription_scan", () => ({
  use_subscription_scan_in_flight: () => false,
}));
vi.mock("@/hooks/use_page_search", () => ({ use_page_search: () => "" }));
vi.mock("@/contexts/external_link_context", () => ({
  use_external_link: () => ({ handle_external_link: vi.fn() }),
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

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

it("opens a sender once from a button that the keyboard can reach", () => {
  const on_sender_search = vi.fn();

  act(() =>
    root.render(
      <SubscriptionsContent
        on_mobile_menu_toggle={() => {}}
        on_sender_search={on_sender_search}
      />,
    ),
  );
  const sender = Array.from(container.querySelectorAll("button")).find(
    (node) => node.textContent === "Northwind",
  );

  expect(sender).toBeTruthy();
  act(() => sender!.click());

  expect(on_sender_search).toHaveBeenCalledTimes(1);
  expect(on_sender_search.mock.calls[0][0]).toBe("from:news@northwind.example");
});
