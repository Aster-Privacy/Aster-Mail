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
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";

import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
  type Mock,
} from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const blocks = vi.hoisted(() => ({
  props: new Map<
    string,
    { on_toggle: () => void; on_toggle_read: () => void }
  >(),
}));

vi.mock("@/components/email/thread_message_block", () => ({
  ThreadMessageBlock: ({
    message,
    is_read,
    is_expanded,
    on_toggle,
    on_toggle_read,
  }: {
    message: DecryptedThreadMessage;
    is_read?: boolean;
    is_expanded?: boolean;
    on_toggle: () => void;
    on_toggle_read: () => void;
  }) => {
    blocks.props.set(message.id, { on_toggle, on_toggle_read });

    return createElement("div", {
      "data-row": message.id,
      "data-read": String(!!is_read),
      "data-expanded": String(!!is_expanded),
    });
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      conversation_order: "asc",
      conversation_grouping: true,
      mark_as_read_delay: "never",
    },
  }),
}));

vi.mock("@/components/email/use_email_dark_mode", () => ({
  use_email_dark_mode: () => ({
    is_dark_mode_message: () => false,
    is_dark_mode_opted_out: () => false,
    toggle_dark_mode: () => {},
    set_all_dark_mode: () => {},
  }),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/hooks/use_folders", () => ({ get_cached_folders: () => [] }));

vi.mock("@/services/api/mail", () => ({
  bulk_add_folder: async () => ({}),
  bulk_remove_folder: async () => ({}),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_starred: vi.fn(),
  adjust_stats_unread: vi.fn(),
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: vi.fn(),
}));

const { ThreadMessagesList } =
  await import("@/components/email/thread_messages_list");

function message(index: number): DecryptedThreadMessage {
  return {
    id: `m${index}`,
    item_type: "received",
    sender_name: "Sender",
    sender_email: "sender@example.org",
    subject: "Weekly update",
    body: `Message number ${index}`,
    timestamp: new Date(Date.UTC(2026, 8, 1) + index * 60_000).toISOString(),
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: false,
  };
}

const thread = [message(1), message(2), message(3)];

let root: Root | null = null;
let host: HTMLDivElement;
let on_toggle_message_read: Mock<
  (message_id: string, next_read: boolean) => void
>;

function render_list() {
  act(() => {
    root!.render(
      createElement(ThreadMessagesList, {
        hide_counter: true,
        current_user_email: "me@astermail.org",
        default_expanded_id: "m3",
        main_email_id: "m3",
        messages: thread,
        subject: "Weekly update",
        on_toggle_message_read,
      }),
    );
  });
}

function row(id: string, attribute: "data-read" | "data-expanded") {
  return (
    host.querySelector(`[data-row="${id}"]`)?.getAttribute(attribute) ?? null
  );
}

function press(id: string, action: "on_toggle" | "on_toggle_read") {
  act(() => blocks.props.get(id)![action]());
}

describe("marking one message of an open conversation unread", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    blocks.props.clear();
    on_toggle_message_read = vi.fn();
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(() => {
    const mounted = root;

    root = null;
    if (mounted) act(() => mounted.unmount());
    host.remove();
    vi.useRealTimers();
  });

  it("collapses an older message and shows it unread", () => {
    render_list();
    press("m1", "on_toggle");
    expect(row("m1", "data-expanded")).toBe("true");

    press("m1", "on_toggle_read");

    expect(row("m1", "data-read")).toBe("false");
    expect(row("m1", "data-expanded")).toBe("false");
    expect(on_toggle_message_read).toHaveBeenCalledWith("m1", false);

    act(() => {
      vi.advanceTimersByTime(5_000);
    });

    expect(row("m1", "data-read")).toBe("false");
    expect(on_toggle_message_read).toHaveBeenCalledTimes(1);
  });

  it("keeps the newest message in place and shows it unread", () => {
    render_list();

    press("m3", "on_toggle_read");

    expect(row("m3", "data-read")).toBe("false");
    expect(row("m3", "data-expanded")).toBe("true");
    expect(on_toggle_message_read).toHaveBeenCalledWith("m3", false);

    act(() => {
      vi.advanceTimersByTime(5_000);
    });

    expect(row("m3", "data-read")).toBe("false");
    expect(on_toggle_message_read).toHaveBeenCalledTimes(1);
  });
});
