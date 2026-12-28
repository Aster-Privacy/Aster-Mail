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

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act, type Ref } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  order: "asc" as "asc" | "desc",
  heights: new Map<string, number>(),
  resize: new Set<() => void>(),
}));

vi.mock("@/components/email/thread_message_block", () => ({
  ThreadMessageBlock: ({
    message,
    island_ref,
    is_expanded,
    on_toggle,
  }: {
    message: DecryptedThreadMessage;
    island_ref?: Ref<HTMLDivElement>;
    is_expanded?: boolean;
    on_toggle: () => void;
  }) =>
    createElement("div", {
      ref: island_ref,
      onClick: on_toggle,
      "data-row": message.id,
      "data-expanded": String(!!is_expanded),
    }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, vars?: Record<string, unknown>) =>
      vars ? `${key}:${JSON.stringify(vars)}` : key,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      conversation_order: h.order,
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

let root: Root | null = null;
let scroller: HTMLDivElement;
let original_rect: typeof HTMLElement.prototype.getBoundingClientRect;

const PANE_HEIGHT = 500;
const CLOSED_HEIGHT = 200;

function rows(): HTMLElement[] {
  return Array.from(scroller.querySelectorAll<HTMLElement>("[data-row]"));
}

function height_of(row: HTMLElement): number {
  return h.heights.get(row.getAttribute("data-row")!) ?? CLOSED_HEIGHT;
}

function content_height(): number {
  return rows().reduce((sum, row) => sum + height_of(row), 0);
}

function box(top: number, height: number): DOMRect {
  return { top, height, bottom: top + height } as DOMRect;
}

function row(id: string): HTMLElement {
  return scroller.querySelector<HTMLElement>(`[data-row="${id}"]`)!;
}

function view_top(id: string): number {
  return row(id).getBoundingClientRect().top;
}

function resize_body(id: string, height: number) {
  h.heights.set(id, height);
  act(() => h.resize.forEach((notify) => notify()));
}

function scroll_by_hand(top: number) {
  act(() => {
    scroller.dispatchEvent(new Event("wheel"));
  });
  scroller.scrollTop = top;
}

function render_list(messages: DecryptedThreadMessage[], opened: string) {
  act(() => {
    root!.render(
      createElement(ThreadMessagesList, {
        hide_counter: true,
        current_user_email: "me@astermail.org",
        default_expanded_id: opened,
        main_email_id: opened,
        messages,
        subject: "Weekly update",
      }),
    );
  });
}

async function next_frame(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) =>
      requestAnimationFrame(() => setTimeout(resolve, 10)),
    );
  });
}

const thread = Array.from({ length: 24 }, (_, i) => message(i));
const newest = thread[23];
const sending = { ...message(24), is_sending: true };

describe("thread list when message bodies get their height late", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.order = "asc";
    h.heights.clear();
    h.resize.clear();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        notify: () => void;
        constructor(notify: () => void) {
          this.notify = notify;
        }
        observe() {
          h.resize.add(this.notify);
        }
        unobserve() {}
        disconnect() {
          h.resize.delete(this.notify);
        }
      },
    );
    scroller = document.createElement("div");
    scroller.style.overflowY = "auto";
    let scroll_top = 0;
    const max_top = () => Math.max(0, content_height() - PANE_HEIGHT);

    Object.defineProperty(scroller, "scrollTop", {
      configurable: true,
      get: () => scroll_top,
      set: (next: number) => {
        const content = scroller.firstElementChild as HTMLElement | null;
        const reserved = parseFloat(content?.style.minHeight ?? "") || 0;

        scroll_top = Math.min(
          Math.max(0, next),
          Math.max(max_top(), reserved - PANE_HEIGHT),
        );
      },
    });
    Object.defineProperty(scroller, "scrollHeight", {
      configurable: true,
      get: content_height,
    });
    Object.defineProperty(scroller, "clientHeight", {
      configurable: true,
      value: PANE_HEIGHT,
    });
    document.body.appendChild(scroller);
    original_rect = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this === scroller) return box(0, PANE_HEIGHT);
      let top = -scroller.scrollTop;

      for (const item of rows()) {
        if (item === this) return box(top, height_of(item));
        top += height_of(item);
      }

      return box(-scroller.scrollTop, content_height());
    };
    root = createRoot(scroller);
  });

  afterEach(() => {
    const mounted = root;

    root = null;
    if (mounted) act(() => mounted.unmount());
    HTMLElement.prototype.getBoundingClientRect = original_rect;
    scroller.remove();
    vi.unstubAllGlobals();
  });

  it("goes to the newest message once its body makes it fall below the fold", () => {
    h.heights.set(thread[0].id, 300);
    render_list(thread.slice(0, 2), thread[1].id);
    expect(scroller.scrollTop).toBe(0);

    resize_body(thread[1].id, 900);

    expect(view_top(thread[1].id)).toBe(0);
  });

  it("stays at the newest message while bodies above it grow", () => {
    render_list(thread, newest.id);
    const before = view_top(newest.id);

    resize_body(thread[21].id, 600);
    resize_body(thread[22].id, 400);

    expect(view_top(newest.id)).toBe(before);
  });

  it("leaves a reader who scrolled by hand where they are", () => {
    render_list(thread, newest.id);
    scroll_by_hand(100);

    resize_body(thread[21].id, 600);

    expect(scroller.scrollTop).toBe(100);
  });

  it("turns off browser scroll anchoring only while it holds the place", () => {
    render_list(thread, newest.id);
    expect(scroller.style.overflowAnchor).toBe("none");

    scroll_by_hand(100);

    expect(scroller.style.overflowAnchor).toBe("");
  });

  it("goes to the top for a sent message when the newest is first", async () => {
    h.order = "desc";
    render_list(thread, newest.id);
    await next_frame();
    scroller.scrollTop = 900;
    render_list([...thread, sending], newest.id);
    await next_frame();

    resize_body(sending.id, 700);

    expect(scroller.scrollTop).toBe(0);
  });

  it("keeps a sent message in view as it gets its height", async () => {
    render_list(thread, newest.id);
    await next_frame();
    render_list([...thread, sending], newest.id);
    await next_frame();

    resize_body(sending.id, 700);

    expect(scroller.scrollTop).toBe(content_height() - PANE_HEIGHT);
  });

  it("stays at the bottom when the sent copy replaces the sending one", async () => {
    render_list(thread, newest.id);
    await next_frame();
    render_list([...thread, sending], newest.id);
    await next_frame();
    render_list([...thread, message(25)], newest.id);

    resize_body("m25", 700);

    expect(scroller.scrollTop).toBe(content_height() - PANE_HEIGHT);
  });

  it("stays at the bottom after a send is undone", async () => {
    render_list(thread, newest.id);
    await next_frame();
    render_list([...thread, sending], newest.id);
    await next_frame();
    render_list(thread, newest.id);

    resize_body(newest.id, 700);

    expect(scroller.scrollTop).toBe(content_height() - PANE_HEIGHT);
  });
});
