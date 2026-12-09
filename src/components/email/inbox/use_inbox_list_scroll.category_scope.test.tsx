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
import type { use_split_pane } from "@/components/email/inbox/use_split_pane";

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

import { list_scroll_scope } from "@/components/email/inbox/list_scroll_scope";
import { use_inbox_list_scroll } from "@/components/email/inbox/use_inbox_list_scroll";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type HarnessProps = {
  scope: string;
  page?: number;
  rows_ready?: boolean;
  rows: number;
};

const noop = () => {};

function Harness({
  scope,
  page = 0,
  rows_ready = true,
  rows,
}: HarnessProps): React.ReactElement {
  const list_panel_ref = useRef<HTMLDivElement>(null);
  const split_pane = { list_panel_ref } as unknown as ReturnType<
    typeof use_split_pane
  >;
  const { handle_list_scroll } = use_inbox_list_scroll({
    show_full_email_viewer: false,
    split_pane,
    current_page: page,
    page_size: 50,
    is_page_cached: () => true,
    set_is_paginating: noop,
    set_current_page: noop,
    set_active_filter: noop,
    scroll_scope: scope,
    scope_page: page,
    scope_rows_ready: rows_ready,
  });

  return (
    <div ref={list_panel_ref} data-testid="list" onScroll={handle_list_scroll}>
      {Array.from({ length: rows }, (_, index) => (
        <div key={`${scope}-${index}`}>{index}</div>
      ))}
    </div>
  );
}

let root: Root;
let host: HTMLDivElement;

function render(props: HarnessProps): void {
  act(() => {
    root.render(<Harness {...props} />);
  });
}

function list(): HTMLElement {
  return host.querySelector('[data-testid="list"]') as HTMLElement;
}

function user_scroll(top: number): void {
  act(() => {
    list().scrollTop = top;
    list().dispatchEvent(new Event("scroll", { bubbles: true }));
  });
}

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("use_inbox_list_scroll per category", () => {
  it("opens a category it has not shown yet at the top", () => {
    render({ scope: "inbox|primary", rows: 50 });
    user_scroll(1800);

    render({ scope: "inbox|promotions", rows: 50 });

    expect(list().scrollTop).toBe(0);
  });

  it("returns each category to its own position", () => {
    render({ scope: "inbox|primary", rows: 50 });
    user_scroll(1800);
    render({ scope: "inbox|promotions", rows: 50 });
    user_scroll(600);

    render({ scope: "inbox|primary", rows: 50 });
    expect(list().scrollTop).toBe(1800);

    render({ scope: "inbox|promotions", rows: 50 });
    expect(list().scrollTop).toBe(600);
  });

  it("restores the position once a loading category has rows", () => {
    render({ scope: "inbox|primary", rows: 50 });
    user_scroll(1500);
    render({ scope: "inbox|social", rows: 50 });

    render({ scope: "inbox|primary", rows: 0, rows_ready: false });
    user_scroll(0);
    render({ scope: "inbox|primary", rows: 50, rows_ready: true });

    expect(list().scrollTop).toBe(1500);
  });

  it("starts at the top when the category reopens on another page", () => {
    render({ scope: "inbox|primary", page: 1, rows: 50 });
    user_scroll(1200);
    render({ scope: "inbox|social", rows: 50 });

    render({ scope: "inbox|primary", page: 0, rows: 50 });

    expect(list().scrollTop).toBe(0);
  });

  it("keeps the position when a row leaves the same category", () => {
    render({ scope: "inbox|primary", rows: 50 });
    user_scroll(1400);

    render({ scope: "inbox|primary", rows: 49 });
    render({ scope: "inbox|primary", rows: 49, rows_ready: false });
    render({ scope: "inbox|primary", rows: 48, rows_ready: true });

    expect(list().scrollTop).toBe(1400);
  });

  it("leaves views without categories alone", () => {
    render({ scope: "", rows: 50 });
    user_scroll(900);

    render({ scope: "", rows: 40 });

    expect(list().scrollTop).toBe(900);
  });

  it("opens another folder at the top after scrolling the Inbox", () => {
    render({ scope: list_scroll_scope("inbox", true, "primary"), rows: 50 });
    user_scroll(2000);

    render({ scope: list_scroll_scope("sent", false, "primary"), rows: 50 });
    expect(list().scrollTop).toBe(0);

    user_scroll(700);
    render({ scope: list_scroll_scope("archive", false, "primary"), rows: 50 });
    expect(list().scrollTop).toBe(0);
  });

  it("returns each folder to its own position", () => {
    render({ scope: list_scroll_scope("sent", false, "primary"), rows: 50 });
    user_scroll(800);
    render({ scope: list_scroll_scope("archive", false, "primary"), rows: 50 });

    render({ scope: list_scroll_scope("sent", false, "primary"), rows: 50 });
    expect(list().scrollTop).toBe(800);
  });

  it("gives every folder its own scope", () => {
    expect(list_scroll_scope("sent", false, "primary")).not.toBe(
      list_scroll_scope("archive", false, "primary"),
    );
    expect(list_scroll_scope("", true, "primary")).toBe(
      list_scroll_scope("inbox", true, "primary"),
    );
  });
});
