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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";
import type { ReactNode } from "react";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

const composer = vi.hoisted(() => ({
  mounts: 0,
  props: null as null | Record<string, unknown>,
}));

vi.mock("@/components/email/inline_reply_composer", () => ({
  InlineReplyComposer: (props: Record<string, unknown>) => {
    const [text, set_text] = useState("");

    useState(() => {
      composer.mounts += 1;
    });
    composer.props = props;

    return (
      <textarea
        data-testid="reply_input"
        value={text}
        onChange={(event) => set_text(event.target.value)}
      />
    );
  },
}));

vi.mock("@/components/ui/dropdown_menu", () => {
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: () => null,
    DropdownMenuItem: () => null,
    DropdownMenuSeparator: () => null,
    DropdownMenuSub: Pass,
    DropdownMenuSubTrigger: Pass,
    DropdownMenuSubContent: Pass,
    DropdownMenuLabel: Pass,
  };
});

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: () => <div />,
}));

vi.mock("@/components/email/attachment_list", () => ({
  AttachmentList: () => null,
}));

vi.mock("@/components/email/thread_message_actions", () => ({
  ThreadMessageActions: () => null,
}));

vi.mock("@/components/email/pending_send_status", () => ({
  PendingSendStatus: () => null,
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
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/hooks/use_folders", () => ({ get_cached_folders: () => [] }));

vi.mock("@/services/api/mail", () => ({
  bulk_add_folder: async () => ({}),
  bulk_remove_folder: async () => ({}),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_starred: vi.fn(),
  adjust_stats_unread: vi.fn(),
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: vi.fn(),
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { ThreadMessagesList } =
  await import("@/components/email/thread_messages_list");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function message(
  id: string,
  minute: number,
  extra: Partial<DecryptedThreadMessage> = {},
): DecryptedThreadMessage {
  return {
    id,
    item_type: "received",
    sender_name: "Sender",
    sender_email: "sender@example.org",
    subject: "Weekly update",
    body: `Body of ${id}`,
    timestamp: new Date(Date.UTC(2026, 8, 1, 10, minute)).toISOString(),
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: false,
    ...extra,
  };
}

const sent = (id: string, minute: number) =>
  message(id, minute, {
    item_type: "sent",
    sender_email: "me@astermail.org",
  });

const sending = (id: string, minute: number) => ({
  ...sent(id, minute),
  is_sending: true,
  send_status: "pending_server" as const,
});

let root: Root | null = null;
let container: HTMLDivElement;

beforeEach(() => {
  settings.preferences = {
    ...DEFAULT_PREFERENCES,
    conversation_order: "asc",
    mark_as_read_delay: "never",
  };
  composer.mounts = 0;
  composer.props = null;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container.remove();
  root = null;
});

function render(
  messages: DecryptedThreadMessage[],
  target: DecryptedThreadMessage | null,
): void {
  act(() => {
    root!.render(
      <ThreadMessagesList
        hide_counter
        current_user_email="me@astermail.org"
        inline_reply_msg={target}
        main_email_id={messages[0].id}
        messages={messages}
        on_close_inline_reply={() => {}}
        subject="Weekly update"
      />,
    );
  });
}

function input(): HTMLTextAreaElement | null {
  return container.querySelector('[data-testid="reply_input"]');
}

function type(text: string): HTMLTextAreaElement {
  const el = input()!;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLTextAreaElement.prototype,
    "value",
  )!.set!;

  act(() => {
    el.focus();
    setter.call(el, text);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.setSelectionRange(3, 3);
  });

  return el;
}

function expect_untouched(el: HTMLTextAreaElement, text: string): void {
  expect(input()).toBe(el);
  expect(el.value).toBe(text);
  expect(document.activeElement).toBe(el);
  expect(el.selectionStart).toBe(3);
  expect(composer.mounts).toBe(1);
}

describe("open reply box while the thread changes", () => {
  const first = message("m0", 0);

  it("stays when the sent reply it answers gets its server copy", () => {
    const local = sending("local_a", 1);

    render([first, local], local);
    const el = type("second reply");

    render([first, sent("server_a", 1)], local);

    expect_untouched(el, "second reply");
    expect(composer.props?.original_email_id).toBe("local_a");
    expect(composer.props?.reply_target_id).toBe("server_a");
  });

  it("answers the last delivered message while the target is still sending", () => {
    const local = sending("local_a", 1);

    render([first, local], local);

    expect(composer.props?.reply_target_id).toBe("m0");
  });

  it("stays when the earlier send is undone", () => {
    const local = sending("local_a", 1);

    render([first, local], local);
    const el = type("second reply");

    render([first], local);

    expect_untouched(el, "second reply");
    expect(composer.props?.reply_target_id).toBe("m0");
    expect(composer.props?.original_body).toBe("");
  });

  it("stays when several queued sends settle one after another", () => {
    const a = sending("local_a", 1);
    const b = sending("local_b", 2);

    render([first, a, b], b);
    const el = type("third reply");

    render([first, sent("server_a", 1), b], b);
    render([first, sent("server_a", 1), sent("server_b", 2)], b);

    expect_untouched(el, "third reply");
    expect(composer.props?.reply_target_id).toBe("server_b");
  });

  it("stays when new mail pushes the answered message into the folded group", () => {
    const thread = [first, message("m1", 1)];

    render(thread, thread[1]);
    const el = type("my answer");

    render(
      [
        ...thread,
        message("m2", 2),
        message("m3", 3),
        message("m4", 4),
        message("m5", 5),
        message("m6", 6),
      ],
      thread[1],
    );

    expect_untouched(el, "my answer");
    expect(composer.props?.original_email_id).toBe("m1");
    expect(composer.props?.reply_target_id).toBe("m1");
  });

  it("does not open for a message this thread never showed", () => {
    render([first], message("elsewhere", 1));

    expect(input()).toBeNull();
  });

  it("closes when the reply target is cleared", () => {
    render([first], first);
    render([first], null);

    expect(input()).toBeNull();
  });
});
