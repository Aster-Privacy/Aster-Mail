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
import type { InboxEmail } from "@/types/email";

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

const { row_renders } = vi.hoisted(() => ({ row_renders: { count: 0 } }));

vi.mock("@/components/mobile/mobile_email_row", () => ({
  MobileEmailRow: ({ email }: { email: InboxEmail }) => {
    row_renders.count++;

    return <div data-email-id={email.id}>{email.subject}</div>;
  },
}));

vi.mock("framer-motion", () => ({
  motion: { button: "button" },
  AnimatePresence: ({ children }: { children?: unknown }) => children as never,
}));

const { MobileEmailList } =
  await import("@/components/mobile/mobile_email_list");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function make_emails(count: number): InboxEmail[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `m${i}`,
    subject: `Subject ${i}`,
    sender_name: `Sender ${i}`,
    sender_email: `s${i}@example.com`,
    preview: "preview",
    timestamp: "10:00",
    is_read: true,
    is_starred: false,
    has_attachment: false,
  })) as unknown as InboxEmail[];
}

const noop = () => {};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(
  category: string,
  emails: InboxEmail[],
  is_loading = false,
): void {
  const key = `inbox:${category}:0`;

  act(() => {
    root!.render(
      <MobileEmailList
        key={key}
        current_view="inbox"
        emails={emails}
        has_more={false}
        is_loading={is_loading}
        on_email_press={noop}
        on_load_more={noop}
        on_long_press={noop}
        scroll_key={key}
      />,
    );
  });
}

function scroller(): HTMLElement {
  return container!.querySelector(".overflow-y-auto") as HTMLElement;
}

function scroll_to(top: number): void {
  const el = scroller();

  el.scrollTop = top;
  act(() => {
    el.dispatchEvent(new Event("scroll"));
  });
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

describe("MobileEmailList scroll per category", () => {
  it("opens a new category at the top", () => {
    render("primary_a", make_emails(40));
    scroll_to(1200);

    render("promotions_a", make_emails(40));

    expect(scroller().scrollTop).toBe(0);
  });

  it("returns each category to its own position", () => {
    render("primary_b", make_emails(40));
    scroll_to(1200);
    render("promotions_b", make_emails(40));
    scroll_to(300);

    render("primary_b", make_emails(40));
    expect(scroller().scrollTop).toBe(1200);

    render("promotions_b", make_emails(40));
    expect(scroller().scrollTop).toBe(300);
  });

  it("restores the position when a category paints after loading", () => {
    render("primary_c", make_emails(40));
    scroll_to(900);
    render("social_c", make_emails(40));

    render("primary_c", [], true);
    render("primary_c", make_emails(40), false);

    expect(scroller().scrollTop).toBe(900);
  });

  it("keeps the position when a row leaves the list", () => {
    render("primary_d", make_emails(40));
    scroll_to(800);

    render("primary_d", make_emails(40).slice(1));

    expect(scroller().scrollTop).toBe(800);
  });

  it("restores the position once the rows reach their full height", () => {
    const observers: Array<() => void> = [];
    const original = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "scrollTop",
    );
    const stored = new WeakMap<HTMLElement, number>();
    const limit = { value: Number.POSITIVE_INFINITY };

    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          observers.push(callback);
        }
        observe() {}
        disconnect() {}
      },
    );
    Object.defineProperty(HTMLElement.prototype, "scrollTop", {
      configurable: true,
      get(this: HTMLElement) {
        return stored.get(this) ?? 0;
      },
      set(this: HTMLElement, value: number) {
        stored.set(this, Math.max(0, Math.min(value, limit.value)));
      },
    });

    try {
      render("primary_e", make_emails(40));
      scroll_to(1500);
      render("social_e", make_emails(40));

      limit.value = 400;
      render("primary_e", make_emails(40));
      expect(scroller().scrollTop).toBe(400);

      limit.value = Number.POSITIVE_INFINITY;
      act(() => {
        for (const callback of observers) callback();
      });

      expect(scroller().scrollTop).toBe(1500);
    } finally {
      if (original) {
        Object.defineProperty(HTMLElement.prototype, "scrollTop", original);
      } else {
        delete (HTMLElement.prototype as { scrollTop?: number }).scrollTop;
      }
      vi.unstubAllGlobals();
    }
  });
});
