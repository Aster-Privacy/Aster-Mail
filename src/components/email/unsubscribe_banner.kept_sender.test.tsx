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
import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { detect_unsubscribe_info } from "@/utils/unsubscribe_detector";

const h = vi.hoisted(() => ({
  kept: [] as string[],
  update_preference: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      undo_send_enabled: false,
      kept_unsubscribe_senders: h.kept,
    },
    update_preference: h.update_preference,
  }),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/services/lockdown_store", () => ({
  is_any_lockdown_active: () => false,
}));

vi.mock("@/utils/open_link", () => ({
  open_external: vi.fn(),
}));

vi.mock("@/services/api/subscriptions", () => ({
  track_subscription: vi.fn(),
  proxy_unsubscribe: vi.fn(),
}));

vi.mock("@/components/modals/unsubscribe_confirmation_modal", () => ({
  confirm_unsubscribe: vi.fn(async () => false),
}));

vi.mock("@/hooks/use_unsubscribed_senders", () => ({
  persist_unsubscribe: vi.fn(),
  use_unsubscribed_senders: () => ({
    is_unsubscribed: () => false,
    mark_unsubscribed: vi.fn(),
  }),
}));

vi.mock("@/services/send_queue", () => ({
  get_undo_send_delay_ms: () => 0,
}));

const { UnsubscribeBanner } = await import("./unsubscribe_banner");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

const BODY =
  '<p>Hi</p><a href="https://sender.example/u/secret-token">Unsubscribe</a>';

function render_banner(sender_email: string) {
  const info = detect_unsubscribe_info(BODY, "", {});

  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <UnsubscribeBanner
        delivery={{}}
        sender_email={sender_email}
        sender_name="News"
        unsubscribe_info={info}
      />,
    );
  });
}

describe("UnsubscribeBanner kept senders", () => {
  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    h.kept = [];
    h.update_preference.mockClear();
  });

  it("is hidden for a sender the user already kept", () => {
    h.kept = ["news@sender.example"];
    render_banner("News@Sender.example");

    expect(container!.textContent).toBe("");
  });

  it("is shown for a different sender", () => {
    h.kept = ["other@sender.example"];
    render_banner("news@sender.example");

    expect(container!.textContent).not.toBe("");
  });

  it("saves the sender from the labeled keep button", () => {
    render_banner("News@Sender.example");

    const keep = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "mail.keep_subscription",
    );

    expect(container!.querySelectorAll("button")).toHaveLength(2);
    act(() => {
      keep!.dispatchEvent(
        new MouseEvent("click", { bubbles: true }),
      );
    });

    expect(h.update_preference).toHaveBeenCalledWith(
      "kept_unsubscribe_senders",
      ["news@sender.example"],
      true,
    );
    expect(container!.textContent).toBe("");
  });
});
