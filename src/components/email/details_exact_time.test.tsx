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
import type { ReactElement } from "react";

import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import { message_date_label } from "./message_header_date";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => undefined,
}));
vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_exact_datetime: () => "exact-time" }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ get_tag_by_token: () => undefined }),
}));
vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/common/safety_number/safety_number_notice", () => ({
  SafetyNumberNotice: () => null,
}));

const { PopupEmailHeader } = await import("./popup/popup_email_header");
const { ViewerEmailHeader } = await import("./viewer_shared/email_header");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string) => key;

const message = {
  id: "m1",
  item_type: "received",
  subject: "Subject",
  sender: "Sam",
  sender_name: "Sam",
  sender_email: "sam@example.com",
  to: [{ email: "me@example.com", name: "" }],
  cc: [],
  bcc: [],
  body: "",
  timestamp: "2026-12-27T14:49:12Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: false,
} as never;

const SURFACES: Record<string, ReactElement> = {
  "popup header": (
    <PopupEmailHeader
      email={message}
      is_fullscreen={false}
      is_hint_visible={() => true}
      label_tokens={[]}
      mail_item={message}
      on_close={() => {}}
      pending_thread_count={2}
      t={t}
      thread_messages={[]}
      timestamp_date={{ current: new Date("2026-12-27T14:49:12Z") }}
    />
  ),
  "viewer header": (
    <ViewerEmailHeader
      copy_to_clipboard={() => {}}
      email={message}
      format_email_detail={() => "short-time"}
      has_pq_protection={false}
      has_recipient_key={false}
      is_external={false}
      mail_item={message}
      thread_messages={[]}
    />
  ),
};

let root: Root | null = null;

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.innerHTML = "";
});

describe.each(Object.entries(SURFACES))("details in %s", (_, surface) => {
  it("shows the exact time", () => {
    const container = document.createElement("div");

    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root!.render(<MemoryRouter>{surface}</MemoryRouter>));

    for (const button of [...document.querySelectorAll("button")]) {
      if (document.body.textContent?.includes("common.date_label")) break;
      act(() => button.click());
    }

    expect(document.body.textContent).toContain("common.date_labelexact-time");
  });
});

describe("message details date label", () => {
  const label = (item_type: "sent" | "received" | "draft") =>
    message_date_label({ item_type }, (key, params) =>
      params ? `${key}: ${params.date}` : key,
    );

  it("says whether the message was sent or received", () => {
    expect(label("sent")).toBe("mail.exact_sent:");
    expect(label("received")).toBe("mail.exact_received:");
    expect(label("draft")).toBe("common.date_label");
  });
});
