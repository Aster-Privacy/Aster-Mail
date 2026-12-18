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
import type { MailDateGroup, MailListGroupKey } from "@/lib/mail_date_groups";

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

vi.mock("@/components/mobile/mobile_email_row", () => ({
  MobileEmailRow: ({ email }: { email: InboxEmail }) => (
    <div data-email-id={email.id}>{email.subject}</div>
  ),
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

function make_email(id: string): InboxEmail {
  return {
    id,
    subject: `Subject ${id}`,
    sender_name: `Sender ${id}`,
    sender_email: `${id}@example.com`,
    preview: "preview",
    timestamp: "2026-12-16T10:00:00Z",
    is_read: true,
    is_starred: false,
    has_attachment: false,
  } as unknown as InboxEmail;
}

const noop = () => {};
const a = make_email("a");
const b = make_email("b");
const c = make_email("c");
const groups: MailDateGroup<InboxEmail>[] = [
  { key: "today", items: [a, b] },
  { key: "older", items: [c] },
];

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(
  collapsed: MailListGroupKey[],
  on_toggle: (key: MailListGroupKey) => void = noop,
  shown: MailDateGroup<InboxEmail>[] = groups,
): void {
  act(() => {
    root!.render(
      <MobileEmailList
        collapsed_date_groups={new Set(collapsed)}
        current_view="inbox"
        date_groups={shown}
        emails={[a, b, c]}
        has_initial_load
        has_more={false}
        is_loading={false}
        on_email_press={noop}
        on_load_more={noop}
        on_long_press={noop}
        on_toggle_date_group={on_toggle}
      />,
    );
  });
}

function sequence(): string[] {
  return Array.from(
    container!.querySelectorAll<HTMLElement>(
      "[data-date-group], [data-email-id]",
    ),
  ).map((node) => node.dataset.dateGroup ?? node.dataset.emailId ?? "");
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

describe("MobileEmailList date headers", () => {
  it("puts each header above the first row of its group", () => {
    render([]);

    expect(sequence()).toEqual(["today", "a", "b", "older", "c"]);
    const header = container!.querySelector('[data-date-group="today"]');

    expect(header!.closest("[data-row-index]")).toBe(
      container!
        .querySelector('[data-email-id="a"]')!
        .closest("[data-row-index]"),
    );
  });

  it("keeps a collapsed group's header and drops its rows", () => {
    const toggled: MailListGroupKey[] = [];

    render(["older"], (key) => toggled.push(key));

    expect(sequence()).toEqual(["today", "a", "b", "older"]);
    const older = container!.querySelector<HTMLButtonElement>(
      '[data-date-group="older"]',
    )!;

    expect(older.getAttribute("aria-expanded")).toBe("false");
    act(() => older.click());
    expect(toggled).toEqual(["older"]);
  });

  it("still shows the headers when every group is collapsed", () => {
    render(["today", "older"]);

    expect(sequence()).toEqual(["today", "older"]);
  });

  it("stops loading more when new rows land in a collapsed group", async () => {
    let loads = 0;
    const on_load_more = () => {
      loads++;
    };
    const older: InboxEmail[] = [c];

    for (let round = 0; round < 12; round++) {
      older.push(make_email(`old${round}`));
      act(() => {
        root!.render(
          <MobileEmailList
            collapsed_date_groups={new Set<MailListGroupKey>(["older"])}
            current_view="inbox"
            date_groups={[
              { key: "today", items: [a, b] },
              { key: "older", items: [...older] },
            ]}
            emails={[a, b, ...older]}
            has_initial_load
            has_more
            is_loading={false}
            on_email_press={noop}
            on_load_more={on_load_more}
            on_long_press={noop}
            on_toggle_date_group={noop}
          />,
        );
      });
      await act(
        () =>
          new Promise((resolve) => requestAnimationFrame(() => resolve(null))),
      );
    }

    expect(loads).toBeLessThan(6);
  });
});

describe("MobileEmailList sender headers", () => {
  const senders: MailDateGroup<InboxEmail>[] = [
    { key: "sender:ana", label: "Ana", items: [a, b] },
    { key: "sender:", label: "", items: [c] },
  ];

  function header_texts(): string[] {
    return Array.from(
      container!.querySelectorAll<HTMLElement>("[data-date-group]"),
    ).map((node) => node.textContent ?? "");
  }

  it("names each sender above their mail", () => {
    render([], noop, senders);

    expect(sequence()).toEqual(["sender:ana", "a", "b", "sender:", "c"]);
    expect(header_texts()).toEqual(["Ana", "mail.sender_group_unknown"]);
  });

  it("keeps the name on a collapsed sender", () => {
    render(["sender:ana"], noop, senders);

    expect(sequence()).toEqual(["sender:ana", "sender:", "c"]);
    expect(header_texts()[0]).toBe("Ana");
  });
});
