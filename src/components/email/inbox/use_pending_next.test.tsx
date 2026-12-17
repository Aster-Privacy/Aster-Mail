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

import {
  LIST_REQUEST_MORE_EVENT,
  request_more_rows,
  use_pending_next,
} from "./use_pending_next";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let defer: ReturnType<typeof use_pending_next>;

function Probe({ ids, reset_key }: { ids: string[]; reset_key: string }) {
  defer = use_pending_next(ids, reset_key);

  return null;
}

function render(ids: string[], reset_key = "inbox") {
  act(() => root.render(<Probe ids={ids} reset_key={reset_key} />));
}

const ids = (count: number) =>
  Array.from({ length: count }, (_, i) => `m${i + 1}`);

beforeEach(() => {
  root = createRoot(document.createElement("div"));
});

afterEach(() => {
  act(() => root.unmount());
});

describe("use_pending_next", () => {
  it("runs once with the row that arrives after the anchor", () => {
    const run = vi.fn();

    render(ids(3));
    act(() => defer("m3", run));
    render(["m0", ...ids(3)]);
    expect(run).not.toHaveBeenCalled();
    render(ids(5));
    expect(run).toHaveBeenCalledWith("m4");
    render(ids(8));
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("gives up when the anchor leaves the list or the list is switched", () => {
    const run = vi.fn();

    render(ids(3));
    act(() => defer("m3", run));
    render(["x1"]);
    render(["x1", "m3", "m4"]);
    act(() => defer("m4", run));
    render(["x1", "m3", "m4", "m5"], "archive");

    expect(run).not.toHaveBeenCalled();
  });

  it("reports whether a list took up the request for more rows", () => {
    expect(request_more_rows()).toBe(false);

    const accept = (event: Event) => {
      (event as CustomEvent<{ accepted: boolean }>).detail.accepted = true;
    };

    window.addEventListener(LIST_REQUEST_MORE_EVENT, accept);
    const accepted = request_more_rows();

    window.removeEventListener(LIST_REQUEST_MORE_EVENT, accept);

    expect(accepted).toBe(true);
  });
});
