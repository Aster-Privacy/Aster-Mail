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
import type { DecryptedTag } from "@/hooks/use_tags";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n, use_translation: () => i18n };
});

import { SidebarTags } from "./sidebar_tags";

import { set_expanded_tags } from "@/services/expanded_tags_store";

function tag(token: string, name: string, parent_token?: string): DecryptedTag {
  return {
    id: `id_${token}`,
    tag_token: token,
    name,
    color: "#112233",
    sort_order: 0,
    parent_token,
    item_count: 50,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

let root: Root;
let container: HTMLDivElement;

function render_tags(
  tag_unread_counts: Record<string, number> | undefined,
  {
    is_collapsed = false,
    tags = [tag("work", "Work"), tag("home", "Home")],
  } = {},
) {
  act(() => {
    root.render(
      createElement(SidebarTags, {
        account_id: "acct_labels",
        is_collapsed,
        effective_selected: null,
        tags,
        labels_expanded: false,
        set_labels_expanded: () => {},
        is_loading: false,
        handle_nav_click: (cb: () => void) => cb(),
        set_selected_item: () => {},
        navigate: () => {},
        set_is_create_tag_open: () => {},
        handle_tag_modal: () => {},
        tag_refs: { current: {} },
        tag_unread_counts,
      }),
    );
  });
}

function row(name: string): HTMLElement {
  const match = Array.from(
    container.querySelectorAll<HTMLElement>("button.sidebar-nav-btn"),
  ).find(
    (button) =>
      button.textContent?.includes(name) ||
      button.getAttribute("aria-label")?.includes(name) ||
      button.getAttribute("data-rail-tip")?.includes(name),
  );

  if (!match) throw new Error(`row ${name} not found: ${container.innerHTML}`);

  return match;
}

const digits = (name: string) => row(name).textContent!.replace(/\D/g, "");

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("SidebarTags unread counts", () => {
  it("shows no number when the setting is off", () => {
    render_tags(undefined);

    expect(digits("Work")).toBe("");
    expect(digits("Home")).toBe("");
  });

  it("shows the unread count and leaves zero and missing blank", () => {
    render_tags({ work: 12, home: 0 });

    expect(digits("Work")).toBe("12");
    expect(digits("Home")).toBe("");

    render_tags({ work: 12 });
    expect(digits("Home")).toBe("");
  });

  it("updates when the counts change", () => {
    render_tags({ work: 3 });
    render_tags({ work: 2 });

    expect(digits("Work")).toBe("2");
  });

  it("gives a parent its own count only", () => {
    set_expanded_tags("acct_labels", new Set(["work"]));
    render_tags(
      { work: 2, sub: 5 },
      { tags: [tag("work", "Work"), tag("sub", "Reports", "work")] },
    );

    expect(digits("Work")).toBe("2");
    expect(digits("Reports")).toBe("5");
  });

  it("marks labels with unread mail in the collapsed sidebar", () => {
    render_tags({ work: 6 }, { is_collapsed: true });
    const with_unread = container.innerHTML;

    render_tags(undefined, { is_collapsed: true });
    const without_unread = container.innerHTML;

    expect(with_unread).toMatch(/Work[^<]*6|6[^<]*Work/);
    expect(without_unread).not.toMatch(/Work[^<]*6|6[^<]*Work/);
  });
});
