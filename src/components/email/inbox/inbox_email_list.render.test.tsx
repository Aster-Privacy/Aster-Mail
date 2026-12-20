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
import type { MailDateGroup, MailListGroupKey } from "@/lib/mail_date_groups";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const { avatar_renders } = vi.hoisted(() => ({
  avatar_renders: new Map<string, number>(),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: ({ email }: { email?: string }) => {
    const key = email ?? "";

    avatar_renders.set(key, (avatar_renders.get(key) ?? 0) + 1);

    return null;
  },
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

function render(emails: InboxEmail[]): void {
  act(() => {
    root!.render(<EmailList {...list_props(emails)} />);
  });
}

beforeEach(() => {
  avatar_renders.clear();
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

describe("EmailList row render churn", () => {
  it("re-renders only the rows whose email changed when selection changes", () => {
    const a = make_email("a");
    const b = make_email("b");
    const c = make_email("c");

    render([a, b, c]);

    expect(avatar_renders.get("a@example.com")).toBe(1);
    expect(avatar_renders.get("b@example.com")).toBe(1);
    expect(avatar_renders.get("c@example.com")).toBe(1);

    render([a, { ...b, is_selected: true } as InboxEmail, c]);

    expect(avatar_renders.get("a@example.com")).toBe(1);
    expect(avatar_renders.get("b@example.com")).toBe(2);
    expect(avatar_renders.get("c@example.com")).toBe(1);
  });

  it("keeps rows stable when an unrelated list re-render happens", () => {
    const emails = ["a", "b", "c"].map((id) => make_email(id));

    render(emails);
    render([...emails]);

    for (const id of ["a", "b", "c"]) {
      expect(avatar_renders.get(`${id}@example.com`)).toBe(1);
    }
  });
});

describe("EmailList drag payload", () => {
  function drag_row(index: number) {
    const rows = container!.querySelectorAll('div[role="button"][draggable]');
    const data: Record<string, string> = {};
    const event = new Event("dragstart", { bubbles: true });

    Object.defineProperty(event, "dataTransfer", {
      value: {
        setData: (type: string, value: string) => {
          data[type] = value;
        },
        setDragImage: () => {},
        effectAllowed: "",
      },
    });

    act(() => {
      rows[index].dispatchEvent(event);
    });

    return data;
  }

  it("drags the whole selection from a selected row", () => {
    const emails = [
      make_email("a", { is_selected: true }),
      make_email("b", { is_selected: true }),
      make_email("c"),
    ];

    render(emails);

    const data = drag_row(0);

    expect(JSON.parse(data["application/x-astermail-emails"])).toEqual([
      "a",
      "b",
    ]);
    expect(JSON.parse(data["application/x-astermail-folders"])).toEqual([]);
  });

  it("reports only the folders every selected row shares", () => {
    const emails = [
      make_email("a", {
        is_selected: true,
        folders: [
          { folder_token: "folder-shared", name: "Shared" },
          { folder_token: "folder-a", name: "Folder a" },
        ],
      } as Partial<InboxEmail>),
      make_email("b", {
        is_selected: true,
        folders: [
          { folder_token: "folder-shared", name: "Shared" },
          { folder_token: "folder-b", name: "Folder b" },
        ],
      } as Partial<InboxEmail>),
    ];

    render(emails);

    const data = drag_row(0);

    expect(JSON.parse(data["application/x-astermail-folders"])).toEqual([
      "folder-shared",
    ]);
  });

  it("drags only the row under the cursor when it is not selected", () => {
    const emails = [
      make_email("a", { is_selected: true }),
      make_email("b", { is_selected: true }),
      make_email("c"),
    ];

    render(emails);

    const data = drag_row(2);

    expect(JSON.parse(data["application/x-astermail-emails"])).toEqual(["c"]);
    expect(JSON.parse(data["application/x-astermail-folders"])).toEqual([
      "folder-c",
    ]);
  });

  it("expands grouped conversations for a single-row drag", () => {
    const emails = [
      make_email("a", {
        grouped_email_ids: ["a", "a2", "a3"],
      } as Partial<InboxEmail>),
    ];

    render(emails);

    const data = drag_row(0);

    expect(JSON.parse(data["application/x-astermail-emails"])).toEqual([
      "a",
      "a2",
      "a3",
    ]);
  });

  it("expands grouped conversations across a multi-row drag", () => {
    const emails = [
      make_email("a", {
        is_selected: true,
        grouped_email_ids: ["a", "a2"],
      } as Partial<InboxEmail>),
      make_email("b", { is_selected: true }),
    ];

    render(emails);

    const data = drag_row(0);

    expect(JSON.parse(data["application/x-astermail-emails"])).toEqual([
      "a",
      "a2",
      "b",
    ]);
  });

  it("sees a selection made after the last row render", () => {
    const a = make_email("a", { is_selected: true });
    const b = make_email("b");

    render([a, b]);
    render([a, { ...b, is_selected: true } as InboxEmail]);

    const data = drag_row(0);

    expect(JSON.parse(data["application/x-astermail-emails"])).toEqual([
      "a",
      "b",
    ]);
  });
});

describe("EmailList date headers", () => {
  const a = make_email("a");
  const b = make_email("b");
  const c = make_email("c");
  const groups: MailDateGroup<InboxEmail>[] = [
    { key: "today", items: [a, b] },
    { key: "older", items: [c] },
  ];

  function render_grouped(
    collapsed: MailListGroupKey[],
    on_toggle: (key: MailListGroupKey) => void = noop,
    shown: MailDateGroup<InboxEmail>[] = groups,
  ): void {
    act(() => {
      root!.render(
        <EmailList
          {...list_props([a, b, c])}
          collapsed_date_groups={new Set(collapsed)}
          date_groups={shown}
          on_toggle_date_group={on_toggle}
        />,
      );
    });
  }

  function sequence(): string[] {
    return Array.from(
      container!.querySelectorAll<HTMLElement>(
        "[data-date-group], [data-row-email-id]",
      ),
    ).map((node) => node.dataset.dateGroup ?? node.dataset.rowEmailId ?? "");
  }

  it("puts a header above each group of rows", () => {
    render_grouped([]);

    expect(sequence()).toEqual(["today", "a", "b", "older", "c"]);
    expect(
      container!.querySelector('[data-date-group="today"]')!.textContent,
    ).toBe("mail.date_group_today");
  });

  it("names each sender above their mail", () => {
    render_grouped([], noop, [
      { key: "sender:ana", label: "Ana", items: [a, b] },
      { key: "sender:", label: "", items: [c] },
    ]);

    expect(sequence()).toEqual(["sender:ana", "a", "b", "sender:", "c"]);
    expect(
      Array.from(
        container!.querySelectorAll<HTMLElement>("[data-date-group]"),
      ).map((node) => node.textContent),
    ).toEqual(["Ana", "mail.sender_group_unknown"]);
  });

  it("hides a collapsed group's rows and reports header clicks", () => {
    const toggled: MailListGroupKey[] = [];

    render_grouped(["today"], (key) => toggled.push(key));

    expect(sequence()).toEqual(["today", "older", "c"]);
    const today = container!.querySelector<HTMLButtonElement>(
      '[data-date-group="today"]',
    )!;

    expect(today.getAttribute("aria-expanded")).toBe("false");
    act(() => today.click());
    expect(toggled).toEqual(["today"]);
  });

  it("draws a row divider above and below every header but the first", () => {
    render_grouped([]);

    const row = (id: string) =>
      container!.querySelector<HTMLElement>(
        `[data-row-email-id="${id}"] .mail_row`,
      )!;
    const headers = Array.from(
      container!.querySelectorAll<HTMLElement>("[data-date-group]"),
    );

    expect(headers.length).toBeGreaterThan(1);
    expect(headers[0].className).toContain("border-t-transparent");
    for (const header of headers.slice(1)) {
      expect(header.className).toContain("border-edge-secondary");
      expect(header.className).not.toContain("border-t-transparent");
      expect(header.className).not.toMatch(/(^|\s)border-b(\s|$)/);
    }
    expect(row("a").className).not.toContain("border-t-transparent");
    expect(row("c").className).not.toContain("border-t-transparent");
    expect(row("b").className).not.toContain("border-t-transparent");
  });

  it("gives each header the surface of the first row below it", () => {
    act(() => {
      root!.render(
        <EmailList
          {...list_props([make_email("a", { is_read: false }), b, c])}
          collapsed_date_groups={new Set()}
          date_groups={[
            { key: "today", items: [make_email("a", { is_read: false }), b] },
            { key: "older", items: [c] },
          ]}
          on_toggle_date_group={noop}
        />,
      );
    });

    const header = (key: string) =>
      container!.querySelector<HTMLElement>(`[data-date-group="${key}"]`)!;

    expect(header("today").className).toContain(
      "mail_date_group_header_unread",
    );
    expect(header("older").className).not.toContain(
      "mail_date_group_header_unread",
    );
  });

  it("centers the chevron on the avatar column", () => {
    render_grouped([]);

    const slot = container!.querySelector<HTMLElement>(
      '[data-date-group="today"] [data-date-group-slot]',
    )!;

    expect(slot.style.width).toBe("32px");
  });

  it("keeps a right-click on a header away from the row menu", () => {
    render_grouped([]);
    let reached = 0;
    const count = () => {
      reached++;
    };

    document.body.addEventListener("contextmenu", count);
    container!
      .querySelector('[data-date-group="older"]')!
      .dispatchEvent(new MouseEvent("contextmenu", { bubbles: true }));
    expect(reached).toBe(0);
    container!
      .querySelector('[data-row-email-id="c"]')!
      .dispatchEvent(new MouseEvent("contextmenu", { bubbles: true }));
    expect(reached).toBe(1);
    document.body.removeEventListener("contextmenu", count);
  });
});
