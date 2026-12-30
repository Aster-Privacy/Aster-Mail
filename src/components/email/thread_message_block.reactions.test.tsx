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

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/held_reactions", () => ({ hold_reaction: vi.fn() }));
vi.mock("@/services/reaction_actions", () => ({
  is_own_reaction_address: () => false,
}));
vi.mock("@/services/reaction_restrictions", () => ({
  max_own_reactions: 20,
  reaction_restriction: () => null,
  reaction_restriction_keys: {},
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({ user: { email: "me@example.com" } }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));
vi.mock("@/components/compose/lazy_emoji_picker", () => ({
  LazyEmojiPicker: () => null,
  preload_emoji_picker: vi.fn(),
}));
vi.mock("@/services/api/client", () => ({
  api_client: { get: vi.fn(async () => ({ error: "offline" })) },
}));

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: () => null,
}));
vi.mock("@/components/email/attachment_list", () => ({
  AttachmentList: () => null,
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
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "Oct 5, 2026",
    format_exact_datetime: () => "Oct 5, 2026",
  }),
}));

const { ThreadMessageBlock } = await import("./thread_message_block");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const message: DecryptedThreadMessage = {
  id: "m1",
  item_type: "received",
  sender_name: "Dana",
  sender_email: "dana@example.com",
  subject: "Hi",
  body: "Hello",
  timestamp: "2026-10-01T07:12:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: false,
  reactions: [
    {
      reaction_mail_item_id: "r1",
      emoji: "\u{1F44D}",
      reactor_email: "lee@example.com",
      source: "internal",
    },
  ] as never,
};

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

async function render_block(is_expanded: boolean) {
  await act(async () => {
    root.render(
      <ThreadMessageBlock
        is_expanded={is_expanded}
        is_last_displayed={false}
        is_last_in_thread={false}
        is_own_message={false}
        is_single_message={false}
        message={message}
        on_toggle={() => {}}
      />,
    );
  });
}

function chips() {
  return Array.from(container.querySelectorAll("button")).filter((button) =>
    button.textContent?.includes("\u{1F44D}"),
  );
}

describe("reactions on an earlier message in a conversation", () => {
  it("shows the reaction while the message is collapsed", async () => {
    await render_block(false);

    expect(chips()).toHaveLength(1);
  });

  it("shows the reaction while the message is expanded", async () => {
    await render_block(true);

    expect(chips()).toHaveLength(1);
  });
});
