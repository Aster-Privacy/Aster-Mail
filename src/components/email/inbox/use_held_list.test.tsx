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
import { describe, it, expect, afterEach } from "vitest";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";

import { use_held_list } from "@/components/email/inbox/use_held_list";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let seen: { value: string; is_held: boolean } | null = null;

function Probe(props: {
  scope: string;
  live: string;
  ready: boolean;
  hold_same_scope?: boolean;
}): null {
  seen = use_held_list(
    props.scope,
    props.live,
    props.ready,
    props.hold_same_scope,
  );

  return null;
}

let root: Root | null = null;

function render(
  scope: string,
  live: string,
  ready: boolean,
  hold_same_scope?: boolean,
): void {
  if (!root) root = createRoot(document.createElement("div"));
  act(() =>
    root!.render(createElement(Probe, { scope, live, ready, hold_same_scope })),
  );
}

describe("use_held_list", () => {
  afterEach(() => {
    act(() => root?.unmount());
    root = null;
    seen = null;
  });

  it("returns the live value when nothing was committed", () => {
    render("a", "rows-a", false);
    expect(seen).toEqual({ value: "rows-a", is_held: false });
  });

  it("holds the last ready value while another scope loads", () => {
    render("a", "rows-a", true);
    render("b", "", false);
    expect(seen).toEqual({ value: "rows-a", is_held: true });
  });

  it("swaps to the new scope the moment it is ready", () => {
    render("a", "rows-a", true);
    render("b", "", false);
    render("b", "rows-b", true);
    expect(seen).toEqual({ value: "rows-b", is_held: false });
  });

  it("skips scopes that never became ready", () => {
    render("a", "rows-a", true);
    render("b", "", false);
    render("c", "", false);
    expect(seen).toEqual({ value: "rows-a", is_held: true });
    render("c", "rows-c", true);
    expect(seen).toEqual({ value: "rows-c", is_held: false });
    render("b", "", false);
    expect(seen).toEqual({ value: "rows-c", is_held: true });
  });

  it("does not hold a scope against itself", () => {
    render("a", "rows-a", true);
    render("a", "rows-a2", false);
    expect(seen).toEqual({ value: "rows-a2", is_held: false });
  });

  it("holds a scope against itself when asked to", () => {
    render("a", "rows-a", true);
    render("a", "", false, true);
    expect(seen).toEqual({ value: "rows-a", is_held: true });
    render("a", "rows-a2", true);
    expect(seen).toEqual({ value: "rows-a2", is_held: false });
  });
});
