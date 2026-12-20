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
import { act, createElement, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const stable_t = (k: string) => k;
  const i18n = { t: stable_t };

  return {
    use_i18n: () => i18n,
  };
});

import { SidebarNavSection } from "./sidebar_nav_section";

const STATS = {
  inbox: 4,
  unread: 12,
  drafts: 3,
  scheduled: 5,
  snoozed: 7,
  total_items: 20,
  archived: 3,
  spam: 5,
  trash: 7,
  contacts: 0,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render_nav(stats_loading: boolean) {
  act(() => {
    root!.render(
      createElement(SidebarNavSection, {
        is_collapsed: false,
        effective_selected: "inbox",
        stats: STATS,
        stats_loading,
        section_collapsed: true,
        on_toggle_section: () => {},
        handle_nav_click: (cb: () => void) => cb(),
        set_selected_item: () => {},
        navigate: () => {},
        inbox_ref: createRef(),
        sent_ref: createRef(),
        scheduled_ref: createRef(),
        snoozed_ref: createRef(),
        drafts_ref: createRef(),
        starred_ref: createRef(),
        all_mail_ref: createRef(),
        archive_ref: createRef(),
        spam_ref: createRef(),
        trash_ref: createRef(),
        contacts_ref: createRef(),
        subscriptions_ref: createRef(),
      } as unknown as Parameters<typeof SidebarNavSection>[0]),
    );
  });
}

function row_text(label: string): string {
  const button = Array.from(
    container!.querySelectorAll<HTMLButtonElement>("button.sidebar-nav-btn"),
  ).find((node) => (node.textContent ?? "").includes(label));

  return (button?.textContent ?? "").replace(label, "").trim();
}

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
  document.body.innerHTML = "";
});

describe("SidebarNavSection counts while stats load", () => {
  it("renders nothing in place of each count", () => {
    render_nav(true);

    expect(container!.querySelector(".animate-pulse")).toBeNull();
    expect(row_text("mail.inbox")).toBe("");
    expect(row_text("mail.scheduled")).toBe("");
    expect(row_text("mail.snoozed")).toBe("");
    expect(row_text("mail.drafts")).toBe("");
  });

  it("shows the numbers once they are known", () => {
    render_nav(false);

    expect(row_text("mail.inbox")).toBe("12");
    expect(row_text("mail.scheduled")).toBe("5");
    expect(row_text("mail.snoozed")).toBe("7");
    expect(row_text("mail.drafts")).toBe("3");
  });
});
