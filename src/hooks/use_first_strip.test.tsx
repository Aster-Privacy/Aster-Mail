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
import { act, useEffect, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { use_first_strip } from "./use_first_strip";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const STRIPS = ["survey", "found_us", "two_factor"] as const;

type StripName = (typeof STRIPS)[number];

function Strip({
  name,
  is_ready,
  is_suppressed,
  on_visibility_change,
}: {
  name: StripName;
  is_ready: boolean;
  is_suppressed: boolean;
  on_visibility_change: (is_visible: boolean) => void;
}) {
  const [is_closed, set_is_closed] = useState(false);
  const is_visible = is_ready && !is_closed && !is_suppressed;

  useEffect(() => {
    on_visibility_change(is_visible);
  }, [is_visible, on_visibility_change]);

  return is_visible ? (
    <button type="button" onClick={() => set_is_closed(true)}>
      {name}
    </button>
  ) : null;
}

function Page({ ready }: { ready: StripName[] }) {
  const { is_held, reporters } = use_first_strip(STRIPS);

  return (
    <>
      {STRIPS.map((name) => (
        <Strip
          key={name}
          is_ready={ready.includes(name)}
          is_suppressed={is_held(name)}
          name={name}
          on_visibility_change={reporters[name]}
        />
      ))}
    </>
  );
}

function render(ready: StripName[]) {
  act(() => root.render(<Page ready={ready} />));
}

function shown(): (string | null)[] {
  return Array.from(container.querySelectorAll("button")).map(
    (button) => button.textContent,
  );
}

describe("use_first_strip", () => {
  it("shows one strip when several are ready", () => {
    render(["survey", "found_us", "two_factor"]);

    expect(shown()).toEqual(["survey"]);
  });

  it("does not bring up the next strip when the first is closed", () => {
    render(["survey", "found_us", "two_factor"]);
    act(() => container.querySelector("button")?.click());

    expect(shown()).toEqual([]);
  });

  it("keeps the strip that is showing when another one loads late", () => {
    render(["two_factor"]);
    render(["survey", "two_factor"]);

    expect(shown()).toEqual(["two_factor"]);
  });
});
