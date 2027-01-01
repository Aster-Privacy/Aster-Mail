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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/hooks/use_platform", () => ({
  use_platform: () => ({ safe_area_insets: { bottom: 0 } }),
}));

vi.mock("@/native/haptic_feedback", () => ({
  haptic_impact: () => {},
}));

vi.mock("framer-motion", () => ({
  motion: { button: "button" },
  AnimatePresence: ({ children }: { children?: unknown }) => children as never,
}));

const { MobileEmailList } = await import(
  "@/components/mobile/mobile_email_list"
);

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const noop = () => {};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render_empty(view: string): void {
  act(() => {
    root!.render(
      <MobileEmailList
        current_view={view}
        emails={[]}
        has_more={false}
        is_loading={false}
        on_email_press={noop}
        on_load_more={noop}
        on_long_press={noop}
      />,
    );
  });
}

function centered_block(el: HTMLElement | null): void {
  expect(el).not.toBeNull();
  const classes = el!.className.split(/\s+/);

  expect(classes).toContain("text-balance");
  expect(classes).toContain("break-words");
  expect(el!.parentElement!.className.split(/\s+/)).toEqual(
    expect.arrayContaining(["flex", "flex-col", "items-center", "text-center"]),
  );
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("MobileEmailList load error", () => {
  it("names the problem and offers to try again", () => {
    const on_refresh = vi.fn();

    act(() => {
      root!.render(
        <MobileEmailList
          has_load_error
          current_view="inbox"
          emails={[]}
          has_more={false}
          is_loading={false}
          on_email_press={noop}
          on_load_more={noop}
          on_long_press={noop}
          on_refresh={on_refresh}
        />,
      );
    });

    const error = container!.querySelector("[data-testid='list-error-state']")!;

    expect(error.textContent).toContain("mail.list_load_failed_title");
    expect(error.textContent).toContain("errors.connection_failed");

    act(() => error.querySelector("button")!.click());
    expect(on_refresh).toHaveBeenCalledTimes(1);
  });
});

describe("MobileEmailList empty state", () => {
  it.each(["drafts", "inbox", "spam", "trash", "scheduled"])(
    "centers and balances the %s title and subtitle",
    (view) => {
      render_empty(view);

      const title = container!.querySelector<HTMLElement>(
        "[data-testid='mobile-empty-title']",
      );
      const subtitle = container!.querySelector<HTMLElement>(
        "[data-testid='mobile-empty-subtitle']",
      );

      centered_block(title);
      centered_block(subtitle);
    },
  );
});
