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
import { MemoryRouter, useLocation } from "react-router-dom";

import { use_hash_preserving_search_params } from "./use_hash_preserving_search_params";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

interface Probe {
  location: ReturnType<typeof useLocation>;
  set: ReturnType<typeof use_hash_preserving_search_params>[1];
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function mount(initial: string): { current: Probe | null } {
  const probe: { current: Probe | null } = { current: null };

  function Harness() {
    const location = useLocation();
    const [, set] = use_hash_preserving_search_params();

    probe.current = { location, set };

    return null;
  }

  container = document.createElement("div");
  root = createRoot(container);
  act(() => {
    root!.render(
      createElement(
        MemoryRouter,
        { initialEntries: [initial] },
        createElement(Harness),
      ),
    );
  });

  return probe;
}

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  container = null;
});

describe("use_hash_preserving_search_params", () => {
  it("keeps the open message hash when the page param changes", () => {
    const probe = mount("/inbox?page=2#abc123");

    act(() => {
      probe.current!.set(
        (prev) => {
          const next = new URLSearchParams(prev);

          next.delete("page");

          return next;
        },
        { replace: true },
      );
    });

    expect(probe.current!.location.hash).toBe("#abc123");
    expect(probe.current!.location.search).toBe("");
    expect(probe.current!.location.pathname).toBe("/inbox");
  });

  it("does not navigate when nothing changes", () => {
    const probe = mount("/inbox#abc123");
    const before = probe.current!.location.key;

    act(() => {
      probe.current!.set((prev) => new URLSearchParams(prev), {
        replace: true,
      });
    });

    expect(probe.current!.location.key).toBe(before);
    expect(probe.current!.location.hash).toBe("#abc123");
  });
});
