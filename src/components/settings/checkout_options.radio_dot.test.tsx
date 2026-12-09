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
import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { CheckoutTermSelector } from "./checkout_options";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

const colors = {
  text_primary: "#fff",
  text_secondary: "#ccc",
  text_muted: "#999",
  bg_input: "#111",
  border_rest: "rgba(255, 255, 255, 0.1)",
  border_hover: "rgba(255, 255, 255, 0.18)",
  accent: "rgb(59, 130, 246)",
} as never;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render_selector() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <CheckoutTermSelector
        colors={colors}
        disabled={false}
        options={[
          {
            term: 12,
            label: "Yearly",
            monthly_display: "$4",
            total_display: "$48",
            savings_display: null,
          },
          {
            term: 1,
            label: "Monthly",
            monthly_display: "$5",
            total_display: "$5",
            savings_display: null,
          },
        ]}
        selected={12}
        on_select={() => {}}
      />,
    );
  });

  return container;
}

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

describe("checkout radio dot", () => {
  it("centers the selected dot on whole pixels with no border eating into the ring", () => {
    const el = render_selector();
    const radios = el.querySelectorAll('[role="radio"]');
    const selected_ring = radios[0].querySelector("span") as HTMLElement;
    const unselected_ring = radios[1].querySelector("span") as HTMLElement;

    expect(selected_ring.className).toContain("h-[18px]");
    expect(selected_ring.className).toContain("place-items-center");
    expect(selected_ring.style.border).toBe("");
    expect(selected_ring.style.backgroundColor).toBe("#fff");

    const dot = selected_ring.querySelector("span") as HTMLElement;
    expect(dot.className).toContain("h-2 w-2");

    expect(unselected_ring.style.border).toBe("");
    expect(unselected_ring.style.boxShadow).toContain("inset");
    expect(unselected_ring.querySelector("span")).toBeNull();
  });

  it("keeps the selected option free of the accent color", () => {
    const el = render_selector();
    const html = el.innerHTML;

    expect(html).not.toContain("59, 130, 246");
    expect(html).not.toContain("--accent");
  });
});
