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
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { OnboardingTour } from "@/components/common/onboarding_tour";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const tour = vi.hoisted(() => ({
  state: { current_step: 0 },
  advance_to_step: vi.fn(async () => {}),
  skip_onboarding: vi.fn(async () => {}),
  complete_onboarding: vi.fn(async () => {}),
}));

vi.mock("framer-motion", async (import_original) => {
  const { forwardRef } = await import("react");
  const motion_props = new Set(["animate", "exit", "initial", "transition"]);
  const PlainDiv = forwardRef<HTMLDivElement, Record<string, unknown>>(
    (props, ref) => {
      const dom_props = Object.fromEntries(
        Object.entries(props).filter(([name]) => !motion_props.has(name)),
      );

      return <div ref={ref} {...dom_props} />;
    },
  );

  PlainDiv.displayName = "PlainDiv";

  return {
    ...(await import_original<object>()),
    AnimatePresence: ({ children }: { children?: ReactNode }) => (
      <>{children}</>
    ),
    motion: { div: PlainDiv },
  };
});
vi.mock("@/hooks/use_onboarding", () => ({
  use_onboarding: () => ({ ...tour, should_show_onboarding: true }),
}));
vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));
vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button {...props}>{children}</button>
  ),
}));

const CARD_HEIGHT = 420;
const WINDOW_HEIGHT = 700;

let container: HTMLDivElement;
let target: HTMLDivElement;
let root: Root;

function start(current_step: number) {
  tour.state = { current_step };
  act(() => root.render(<OnboardingTour />));
}

function click(element: Element) {
  return act(async () => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

function expect_open() {
  expect(tour.skip_onboarding).not.toHaveBeenCalled();
  expect(tour.complete_onboarding).not.toHaveBeenCalled();
  expect(container.querySelector("h2")).not.toBeNull();
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("innerHeight", WINDOW_HEIGHT);
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
    CARD_HEIGHT,
  );
  target = document.createElement("div");
  target.dataset.onboarding = "compose-button";
  target.getBoundingClientRect = () =>
    ({
      top: 640,
      bottom: 680,
      left: 20,
      right: 180,
      width: 160,
      height: 40,
    }) as DOMRect;
  container = document.createElement("div");
  document.body.append(target, container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  target.remove();
  container.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("onboarding tour backdrop", () => {
  it("keeps the tour open after a click beside the welcome card", async () => {
    start(0);
    await click(container.querySelector(".fixed .absolute.inset-0")!);

    expect_open();
  });

  it("keeps the tour open after a click beside a highlighted button", async () => {
    start(1);
    await click(container.querySelector("mask")!.closest("svg")!);

    expect_open();
  });

  it("ends the tour from the close button and from Skip tour", async () => {
    start(0);
    await click(container.querySelector('[aria-label="common.skip_tour"]')!);
    expect(tour.skip_onboarding).toHaveBeenCalledTimes(1);

    const skip = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === "common.skip_tour",
    )!;

    await click(skip);
    expect(tour.skip_onboarding).toHaveBeenCalledTimes(2);
  });
});

describe("onboarding tour card", () => {
  it("stays fully inside a low window", () => {
    start(1);
    const card = container
      .querySelector("h2")!
      .closest<HTMLElement>(".pointer-events-auto")!;
    const top = parseFloat(card.style.top);

    expect(top).toBeGreaterThanOrEqual(16);
    expect(top + CARD_HEIGHT).toBeLessThanOrEqual(WINDOW_HEIGHT - 16);
  });
});
