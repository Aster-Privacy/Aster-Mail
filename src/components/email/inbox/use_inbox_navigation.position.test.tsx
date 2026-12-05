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

type Position = { index: number; total: number };

let host: HTMLDivElement;
let root: Root;
let position: Position | undefined;

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  position = undefined;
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
  current_page: number;
  list_total: number;
}) {
  const nav = use_inbox_navigation({
    current_view: "inbox",
    emails: [],
    scheduled_emails: [],
    pinned_emails: [],
    primary_emails: rows(props.row_count) as never,
    active_email_id: props.active,
    split_email_id: null,
    current_page: props.current_page,
    page_size: 50,
    list_total: props.list_total,
  });

  position = (nav as unknown as { message_position?: Position })
    .message_position;

  return null;
}

function render_probe(props: Parameters<typeof Probe>[0]): void {
  act(() => {
    root.render(
      <MemoryRouter>
        <Probe {...props} />
      </MemoryRouter>,
    );
  });
}

describe("open message position in the list header", () => {
  it("counts against the whole list instead of the loaded page", () => {
    render_probe({
      row_count: 50,
      active: "m18",
      current_page: 0,
      list_total: 823,
    });

    expect(position).toEqual({ index: 17, total: 823 });
  });

  it("includes earlier pages in the position", () => {
    render_probe({
      row_count: 50,
      active: "m18",
      current_page: 2,
      list_total: 823,
    });

    expect(position).toEqual({ index: 117, total: 823 });
  });

  it("follows the total after deletes and new mail", () => {
    const props = { row_count: 50, active: "m18", current_page: 0 };

    render_probe({ ...props, list_total: 823 });
    render_probe({ ...props, list_total: 820 });
    expect(position).toEqual({ index: 17, total: 820 });
    render_probe({ ...props, list_total: 825 });
    expect(position).toEqual({ index: 17, total: 825 });
  });

  it("never reports a total below the rows already loaded", () => {
    render_probe({
      row_count: 50,
      active: "m18",
      current_page: 1,
      list_total: 60,
    });

    expect(position).toEqual({ index: 67, total: 100 });
  });

  it("omits the total while it is unknown", () => {
    render_probe({
      row_count: 50,
      active: "m18",
      current_page: 0,
      list_total: 0,
    });

    expect(position).toEqual({ index: 17, total: 0 });
  });

  it("reports no position for a message outside the list", () => {
    render_probe({
      row_count: 50,
      active: "other",
      current_page: 3,
      list_total: 823,
    });

    expect(position).toEqual({ index: -1, total: 823 });
  });
});
