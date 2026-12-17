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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { use_inbox_navigation } from "@/components/email/inbox/use_inbox_navigation";

type Nav = ReturnType<typeof use_inbox_navigation>;

let host: HTMLDivElement;
let root: Root;
let nav: Nav;
const on_navigate_to = vi.fn();
const request_more = vi.fn();

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  on_navigate_to.mockReset();
  request_more.mockReset();
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

function rows(count: number) {
  return Array.from({ length: count }, (_, i) => ({ id: `m${i + 1}` }));
}

function Probe(props: {
  row_count: number;
  active: string;
  has_more_after?: boolean;
  view?: string;
}) {
  nav = use_inbox_navigation({
    current_view: props.view ?? "inbox",
    emails: [],
    scheduled_emails: [],
    pinned_emails: [],
    primary_emails: rows(props.row_count) as never,
    active_email_id: props.active,
    split_email_id: null,
    on_navigate_to,
    has_more_after: props.has_more_after,
    request_more,
  });

  return null;
}

function render(props: Parameters<typeof Probe>[0]): void {
  act(() => {
    root.render(
      <MemoryRouter>
        <Probe {...props} />
      </MemoryRouter>,
    );
  });
}

describe("next message across batches", () => {
  it("asks for the next batch at the last loaded row and opens its first row", () => {
    render({ row_count: 50, active: "m50", has_more_after: true });

    expect(nav.local_can_go_next).toBe(true);
    act(() => nav.handle_local_navigate_next());
    expect(request_more).toHaveBeenCalledTimes(1);
    expect(on_navigate_to).not.toHaveBeenCalled();

    render({ row_count: 100, active: "m50", has_more_after: true });
    expect(on_navigate_to).toHaveBeenCalledWith("m51");
    expect(on_navigate_to).toHaveBeenCalledTimes(1);

    render({ row_count: 150, active: "m50", has_more_after: true });
    expect(on_navigate_to).toHaveBeenCalledTimes(1);
  });

  it("cannot go next at the true end", () => {
    render({ row_count: 50, active: "m50", has_more_after: false });

    expect(nav.local_can_go_next).toBe(false);
    act(() => nav.handle_local_navigate_next());
    expect(request_more).not.toHaveBeenCalled();
  });

  it("drops a pending next when the list is switched", () => {
    render({ row_count: 50, active: "m50", has_more_after: true });
    act(() => nav.handle_local_navigate_next());
    render({
      row_count: 100,
      active: "m50",
      has_more_after: true,
      view: "archive",
    });

    expect(on_navigate_to).not.toHaveBeenCalled();
  });

  it("leaves previous and in-batch next alone", () => {
    render({ row_count: 50, active: "m10", has_more_after: true });
    act(() => nav.handle_local_navigate_next());
    act(() => nav.handle_local_navigate_prev());

    expect(on_navigate_to.mock.calls).toEqual([["m11"], ["m9"]]);
    expect(request_more).not.toHaveBeenCalled();
  });
});
