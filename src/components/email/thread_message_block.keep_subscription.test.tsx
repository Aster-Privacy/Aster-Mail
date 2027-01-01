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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: () => null,
}));

vi.mock("@/components/email/attachment_list", () => ({
  AttachmentList: () => null,
}));

vi.mock("@/components/email/thread_message_actions", () => ({
  ThreadMessageActions: () => null,
}));

vi.mock("@/components/email/banners/translation_banner", () => ({
  TranslationBanner: () => null,
}));

vi.mock("@/components/email/hooks/use_email_translation", () => ({
  use_email_translation: () => ({ on_document_ready: undefined }),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () => new Promise(() => {}),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/profile/sender_profile_trigger", () => ({
  SenderProfileTrigger: ({ children }: { children: ReactNode }) => (
    <>{children}</>
  ),
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "Oct 5, 2026",
    format_exact_datetime: () => "Oct 5, 2026",
  }),
}));

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
  update_preference: vi.fn(),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { ThreadMessageBlock } = await import("./thread_message_block");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const newsletter: DecryptedThreadMessage = {
  id: "msg_1",
  item_type: "received",
  sender_name: "Harbor Weekly",
  sender_email: "digest@harbor-weekly.example",
  subject: "This week",
  body: "Hello",
  html_content: "<p>Hello</p>",
  timestamp: "2026-10-01T07:12:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: true,
};

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  settings.preferences = { ...DEFAULT_PREFERENCES };
  settings.update_preference.mockReset();
  settings.update_preference.mockImplementation(
    (key: string, value: unknown) => {
      settings.preferences = { ...settings.preferences, [key]: value };
    },
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const by_id = (id: string) =>
  container.querySelector<HTMLButtonElement>(`[data-testid='${id}']`);

function render_block(
  message: DecryptedThreadMessage = newsletter,
  on_unsubscribe: () => Promise<"success" | "manual"> = async () => "success",
  has_page = true,
): void {
  act(() => {
    root.render(
      <ThreadMessageBlock
        key={message.id}
        is_expanded
        is_single_message
        is_own_message={false}
        message={message}
        on_toggle={() => {}}
        on_unsubscribe={on_unsubscribe}
        unsubscribe_sender="Digest@Harbor-Weekly.example"
        unsubscribe_url={
          has_page ? "https://harbor-weekly.example/leave" : undefined
        }
      />,
    );
  });
}

describe("ThreadMessageBlock keep subscription", () => {
  it("saves the sender and asks no more on this or later mail", () => {
    render_block();
    expect(by_id("message-unsubscribe")).not.toBe(null);

    act(() => by_id("message-keep-subscription")!.click());
    expect(settings.update_preference).toHaveBeenCalledWith(
      "kept_unsubscribe_senders",
      ["digest@harbor-weekly.example"],
      true,
    );

    render_block();
    expect(by_id("message-unsubscribe")).toBe(null);
    render_block({ ...newsletter, id: "msg_2" });
    expect(by_id("message-unsubscribe")).toBe(null);
    expect(by_id("message-keep-subscription")).toBe(null);
  });

  it("adds to the senders already kept", () => {
    settings.preferences.kept_unsubscribe_senders = ["other@example.com"];
    render_block();
    act(() => by_id("message-keep-subscription")!.click());

    expect(settings.update_preference).toHaveBeenCalledWith(
      "kept_unsubscribe_senders",
      ["other@example.com", "digest@harbor-weekly.example"],
      true,
    );
  });

  it("offers to unsubscribe again when it failed and there is no page", async () => {
    render_block(newsletter, async () => "manual", false);
    const label = by_id("message-unsubscribe")!.textContent;

    await act(async () => by_id("message-unsubscribe")!.click());

    expect(by_id("message-unsubscribe")?.textContent).toBe(label);
    expect(by_id("message-unsubscribe")?.disabled).toBe(false);
  });

  it("can keep the sender when only the unsubscribe page is left", async () => {
    render_block(newsletter, async () => "manual");
    await act(async () => by_id("message-unsubscribe")!.click());
    expect(by_id("message-unsubscribe")?.textContent).toBe(
      "mail.open_unsubscribe_page",
    );

    act(() => by_id("message-keep-subscription")!.click());
    render_block(newsletter, async () => "manual");
    expect(by_id("message-unsubscribe")).toBe(null);
  });
});
