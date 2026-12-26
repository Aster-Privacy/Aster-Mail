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
import type { InboxEmail } from "@/types/email";
import type { MailDateGroup, MailDateGroupKey } from "@/lib/mail_date_groups";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({ children }: { children?: unknown }) => (
    <button>{children as never}</button>
  ),
  Tooltip: ({ children }: { children?: unknown }) => children as never,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "user@example.com" } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: false } }),
}));

vi.mock("@/hooks/use_attachment_previews", () => ({
  use_attachment_previews: () => new Map(),
}));

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
  resolve_alias_delivery: () => null,
  subscribe_aliases: () => () => {},
}));

vi.mock("@/utils/email_crypto", () => ({
  RATCHET_UNDECRYPTABLE_SENTINEL: "ratchet-sentinel",
  PGP_UNDECRYPTABLE_SENTINEL: "pgp-sentinel",
}));

vi.mock("@/components/email/hooks/use_email_detail", () => ({
  preload_email_detail: async () => {},
}));

vi.mock("@/components/folders/folder_password_modal", () => ({
  FolderPasswordModal: () => null,
}));

vi.mock("@/components/email/email_context_menu", () => ({
  EmailContextMenuContent: () => null,
}));

vi.mock("@/components/ui/context_menu", () => ({
  ContextMenu: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ContextMenuTrigger: ({ children }: { children?: unknown }) =>
    children as never,
}));

const { EmailList } = await import("./inbox_email_list");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function make_email(id: string, overrides: Partial<InboxEmail> = {}) {
  return {
    id,
    sender_name: `Sender ${id}`,
    sender_email: `${id}@example.com`,
    subject: `Subject ${id}`,
    preview: "preview",
    timestamp: "10:00",
    is_read: true,
    is_starred: false,
    is_selected: false,
    has_attachment: false,
    folders: [{ folder_token: `folder-${id}`, name: `Folder ${id}` }],
    tags: [],
    ...overrides,
  } as unknown as InboxEmail;
}

const noop = () => {};
const async_noop = async () => {};

function list_props(emails: InboxEmail[]) {
  return {
    pinned_emails: [] as InboxEmail[],
    primary_emails: emails,
    density: "Default",
    show_profile_pictures: true,
    show_email_preview: true,
    on_toggle_select: noop,
    on_email_click: noop,
    current_view: "inbox",
    folders: [],
    tags: [],
    on_reply: noop,
    on_forward: noop,
    on_toggle_read: noop,
    on_toggle_star: noop,
    on_toggle_pin: noop,
    on_snooze: async_noop,
    on_custom_snooze: noop,
    on_unsnooze: async_noop,
    on_archive: noop,
    on_spam: noop,
    on_delete: noop,
    on_folder_toggle: noop,
    on_tag_toggle: noop,
    on_restore: noop,
    on_mark_not_spam: noop,
    on_move_to_inbox: noop,
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

const ESTIMATE = 76;

let scroller: HTMLDivElement;

function many(count: number, prefix = "m"): InboxEmail[] {
  return Array.from({ length: count }, (_, i) => make_email(`${prefix}${i}`));
}

function rendered_ids(): string[] {
  return Array.from(
    container!.querySelectorAll<HTMLElement>("[data-row-email-id]"),
  ).map((node) => node.dataset.rowEmailId ?? "");
}

function spacer_total(): number {
  return Array.from(
    container!.querySelectorAll<HTMLElement>("[data-list-spacer]"),
  ).reduce((sum, node) => sum + parseFloat(node.style.height || "0"), 0);
}

function render_windowed(
  emails: InboxEmail[],
  extra: Record<string, unknown> = {},
): void {
  act(() => {
    root!.render(
      <EmailList
        {...list_props(emails)}
        windowed
        scroller={scroller}
        {...extra}
      />,
    );
  });
}

function scroll_to(top: number): void {
  act(() => {
    scroller.scrollTop = top;
    scroller.dispatchEvent(new Event("scroll"));
  });
}

describe("EmailList windowing", () => {
  beforeEach(() => {
    vi.stubGlobal("requestAnimationFrame", (run: FrameRequestCallback) => {
      run(0);

      return 0;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    scroller = document.createElement("div");
    Object.defineProperty(scroller, "clientHeight", { value: 800 });
    document.body.appendChild(scroller);
  });

  afterEach(() => {
    scroller.remove();
    vi.unstubAllGlobals();
  });

  it("renders a window of a long list and pads the rest", () => {
    render_windowed(many(1000));
    const ids = rendered_ids();

    expect(ids[0]).toBe("m0");
    expect(ids.length).toBeLessThan(100);
    expect(spacer_total()).toBe((1000 - ids.length) * ESTIMATE);
  });

  it("moves the window as the list scrolls", () => {
    render_windowed(many(1000));
    scroll_to(600 * ESTIMATE);

    expect(rendered_ids()).toContain("m600");
    expect(rendered_ids()).not.toContain("m0");
  });

  it("renders every row when short or not windowed", () => {
    render_windowed(many(200));
    expect(rendered_ids()).toHaveLength(200);
    expect(container!.querySelector("[data-list-spacer]")).toBeNull();

    act(() => {
      root!.render(<EmailList {...list_props(many(1000))} />);
    });
    expect(rendered_ids()).toHaveLength(1000);
    expect(container!.querySelector("[data-list-spacer]")).toBeNull();
  });

  it("keeps date headers and collapsed groups in place", () => {
    const today = many(150, "t");
    const older = many(150, "o");
    const groups: MailDateGroup<InboxEmail>[] = [
      { key: "today", items: today },
      { key: "yesterday", items: many(150, "y") },
      { key: "older", items: older },
    ];

    render_windowed([...today, ...older], {
      collapsed_date_groups: new Set<MailDateGroupKey>(["yesterday"]),
      date_groups: groups,
      on_toggle_date_group: noop,
    });

    expect(
      container!.querySelector('[data-date-group="today"]'),
    ).not.toBeNull();
    scroll_to(150 * ESTIMATE);
    const order = Array.from(
      container!.querySelectorAll<HTMLElement>(
        "[data-date-group], [data-row-email-id]",
      ),
    ).map((node) => node.dataset.dateGroup ?? node.dataset.rowEmailId);

    expect(order.indexOf("t149")).toBeLessThan(order.indexOf("yesterday"));
    expect(order.indexOf("yesterday") + 1).toBe(order.indexOf("older"));
    expect(order.indexOf("older") + 1).toBe(order.indexOf("o0"));
    expect(order).not.toContain("y0");
  });

  it("scrolls to an open message that is not rendered", () => {
    render_windowed(many(1000));
    render_windowed(many(1000), { selected_email_id: "m800" });

    expect(scroller.scrollTop).toBeGreaterThan(700 * ESTIMATE);
    expect(rendered_ids()).toContain("m800");
  });

  it("keeps the clicked message in view when keyboard focus still points to an older row", () => {
    const emails = many(1000);

    render_windowed(emails, { focused_email_id: "m20" });
    scroll_to(600 * ESTIMATE);
    render_windowed(emails, {
      focused_email_id: "m20",
      selected_email_id: "m602",
    });

    expect(scroller.scrollTop).toBe(600 * ESTIMATE);
    expect(rendered_ids()).toContain("m602");
  });

  it("scrolls to a keyboard-focused row that is not rendered", () => {
    render_windowed(many(1000));
    render_windowed(many(1000), { focused_email_id: "m500" });

    expect(rendered_ids()).toContain("m500");
  });

  it("follows a new keyboard focus while the same message stays open", () => {
    const emails = many(1000);

    render_windowed(emails, { selected_email_id: "m20" });
    render_windowed(emails, {
      selected_email_id: "m20",
      focused_email_id: "m500",
    });

    expect(rendered_ids()).toContain("m500");
  });

  it("keeps the first and last row borders on the true ends", () => {
    render_windowed(many(1000));
    const first = container!.querySelector('[data-row-email-id="m0"] > *');

    expect(first?.className).toContain("border-t-transparent");

    scroll_to(1000 * ESTIMATE);
    const last = container!.querySelector('[data-row-email-id="m999"] > *');

    expect(last?.className).toContain("border-b");
  });
});
