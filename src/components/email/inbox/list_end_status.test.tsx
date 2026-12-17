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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { ListEndStatus } from "./list_end_status";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

class FakeObserver {
  static instances: FakeObserver[] = [];
  options: IntersectionObserverInit | undefined;
  callback: IntersectionObserverCallback;
  target: Element | null = null;

  constructor(
    callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.callback = callback;
    this.options = options;
    FakeObserver.instances.push(this);
  }

  observe(target: Element) {
    this.target = target;
  }

  unobserve() {}

  disconnect() {
    this.target = null;
  }

  fire(is_intersecting: boolean) {
    this.callback(
      [{ isIntersecting: is_intersecting } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
}

function live(): FakeObserver {
  const observer = FakeObserver.instances
    .filter((instance) => instance.target)
    .at(-1);

  if (!observer) throw new Error("no observer");

  return observer;
}

let container: HTMLDivElement;
let root: Root;
const on_near_end = vi.fn();
const on_retry = vi.fn();

function render(status: "idle" | "loading" | "end" | "failed", row_count = 1) {
  act(() => {
    root.render(
      <ListEndStatus
        on_near_end={on_near_end}
        on_retry={on_retry}
        root={null}
        row_count={row_count}
        status={status}
      />,
    );
  });
}

beforeEach(() => {
  FakeObserver.instances = [];
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  on_near_end.mockReset();
  on_retry.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("ListEndStatus", () => {
  it("asks for more when the end comes near", () => {
    render("idle");

    expect(live().options?.rootMargin).toBe("0px 0px 600px 0px");
    act(() => live().fire(false));
    expect(on_near_end).not.toHaveBeenCalled();
    act(() => live().fire(true));
    expect(on_near_end).toHaveBeenCalledTimes(1);
  });

  it("shows a labelled spinner while loading", () => {
    render("loading");

    expect(
      container.querySelector('[role="status"]')?.getAttribute("aria-label"),
    ).toBe("common.loading_more");
  });

  it("shows nothing at the end and stops asking", () => {
    render("end");

    expect(container.textContent).toBe("");
    expect(container.querySelector('[role="status"]')).toBeNull();
    act(() => live().fire(true));
    expect(on_near_end).not.toHaveBeenCalled();
  });

  it("offers a retry when loading failed", () => {
    render("failed");

    expect(container.textContent).toContain("mail.list_load_more_failed");
    const button = container.querySelector("button");

    expect(button?.textContent).toBe("common.retry");
    act(() => button!.click());
    expect(on_retry).toHaveBeenCalledTimes(1);
  });

  it("asks again after a batch lands while the end is still in view", () => {
    render("idle");
    act(() => live().fire(true));
    render("loading");
    render("idle");

    expect(on_near_end).toHaveBeenCalledTimes(2);
  });

  it("asks once more after a failure while the end is in view", () => {
    render("idle");
    act(() => live().fire(true));
    render("loading");
    render("failed");

    expect(on_near_end).toHaveBeenCalledTimes(2);
  });

  it("stops asking by itself when batches keep adding no rows", () => {
    render("idle");
    act(() => live().fire(true));
    for (let round = 0; round < 60; round += 1) {
      render("loading");
      render("idle");
    }

    expect(on_near_end).toHaveBeenCalledTimes(20);
    const button = container.querySelector("button");

    expect(button?.textContent).toBe("common.load_more");
    act(() => button!.click());
    expect(on_near_end).toHaveBeenCalledTimes(21);
    expect(container.querySelector("button")).toBeNull();
  });

  it("keeps asking while batches add rows", () => {
    render("idle", 1);
    act(() => live().fire(true));
    for (let round = 2; round < 40; round += 1) {
      render("loading", round - 1);
      render("idle", round);
    }

    expect(on_near_end).toHaveBeenCalledTimes(39);
    expect(container.querySelector("button")).toBeNull();
  });

  it("uses the latest position when several arrive together", () => {
    render("idle");
    act(() =>
      live().callback(
        [
          { isIntersecting: true },
          { isIntersecting: false },
        ] as IntersectionObserverEntry[],
        live() as unknown as IntersectionObserver,
      ),
    );

    expect(on_near_end).not.toHaveBeenCalled();
  });

  it("does not ask again once the end has scrolled away", () => {
    render("idle");
    act(() => live().fire(true));
    act(() => live().fire(false));
    render("loading");
    render("idle");

    expect(on_near_end).toHaveBeenCalledTimes(1);
  });
});
