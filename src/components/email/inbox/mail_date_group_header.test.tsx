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
import type { MailListGroupKey } from "@/lib/mail_date_groups";

import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

const {
  MailDateGroupHeader,
  MAIL_DATE_GROUP_CHEVRON_PX,
  MAIL_DATE_GROUP_HEADER_HEIGHT_PX,
} = await import("@/components/email/inbox/mail_date_group_header");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(
  props: Partial<Parameters<typeof MailDateGroupHeader>[0]> = {},
): HTMLButtonElement {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <MailDateGroupHeader
        collapsed={false}
        group="today"
        on_toggle={() => {}}
        {...props}
      />,
    );
  });

  return container.querySelector("button")!;
}

function classes(el: Element): string[] {
  return (el.getAttribute("class") ?? "").split(/\s+/);
}

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

describe("MailDateGroupHeader", () => {
  it("uses the shared row heights", () => {
    expect(MAIL_DATE_GROUP_HEADER_HEIGHT_PX).toEqual({
      desktop: 32,
      mobile: 36,
    });
    expect(MAIL_DATE_GROUP_CHEVRON_PX).toBe(14);
    expect(classes(render({ variant: "desktop" }))).toContain("h-8");
    act(() => root?.unmount());
    expect(classes(render({ variant: "mobile" }))).toContain("h-9");
  });

  it("sits on the read row surface with the row divider on desktop", () => {
    const header = render({ variant: "desktop" });

    expect(classes(header)).toContain("mail_date_group_header");
    expect(classes(header)).toContain("border-t");
    expect(classes(header)).toContain("border-edge-secondary");
    expect(classes(header)).not.toContain("bg-transparent");
  });

  it("drops the divider when it is the first row of the list", () => {
    const header = render({ variant: "desktop", is_first: true });

    expect(classes(header)).toContain("border-t-transparent");
  });

  it("switches to the unread row surface when its first row is unread", () => {
    expect(classes(render({ variant: "desktop" }))).not.toContain(
      "mail_date_group_header_unread",
    );
    expect(
      classes(render({ variant: "desktop", first_row_unread: true })),
    ).toContain("mail_date_group_header_unread");
    expect(
      classes(render({ variant: "mobile", first_row_unread: true })),
    ).not.toContain("mail_date_group_header_unread");
  });

  it("keeps the mobile header borderless on the list background", () => {
    const header = render({ variant: "mobile" });

    expect(classes(header).filter((c) => /^border/.test(c))).toEqual([]);
    expect(classes(header)).toContain("bg-transparent");
    expect(classes(header)).toContain("hover:bg-surf-hover");
  });

  it("puts the chevron in a slot as wide as the avatar column", () => {
    const header = render({ avatar_slot_px: 32 });
    const slot = header.querySelector<HTMLElement>("[data-date-group-slot]")!;

    expect(slot.style.width).toBe("32px");
    expect(classes(slot)).toEqual(
      expect.arrayContaining(["justify-center", "items-center", "shrink-0"]),
    );
    expect(slot.querySelector("svg")).not.toBeNull();
    expect(classes(header)).toEqual(
      expect.arrayContaining(["gap-2", "sm:gap-3"]),
    );
  });

  it("matches the mobile avatar gap", () => {
    const header = render({ variant: "mobile", avatar_slot_px: 40 });

    expect(classes(header)).toContain("gap-3");
    expect(classes(header)).toContain("px-4");
  });

  it("starts the chevron at the padding with an 8px gap when there are no avatars", () => {
    const header = render({ avatar_slot_px: null });

    expect(header.querySelector("[data-date-group-slot]")).toBeNull();
    expect(header.firstElementChild!.tagName.toLowerCase()).toBe("svg");
    expect(classes(header)).toContain("gap-2");
    expect(classes(header)).not.toContain("sm:gap-3");
  });

  it("draws a 14px chevron that turns toward the reading direction when collapsed", () => {
    const open = render({ collapsed: false });
    const open_chevron = open.querySelector("svg")!;

    expect(open_chevron.getAttribute("width")).toBe("14");
    expect(open_chevron.getAttribute("height")).toBe("14");
    expect(classes(open_chevron)).toEqual(
      expect.arrayContaining([
        "transition-transform",
        "duration-150",
        "motion-reduce:transition-none",
      ]),
    );
    expect(classes(open_chevron)).not.toContain("-rotate-90");
    act(() => root?.unmount());

    const shut = render({ collapsed: true }).querySelector("svg")!;

    expect(classes(shut)).toEqual(
      expect.arrayContaining(["-rotate-90", "rtl:rotate-90"]),
    );
  });

  it("styles the label as 13px semibold secondary text", () => {
    const header = render();
    const label = header.querySelector("span:last-child")!;

    expect(label.textContent).toBe("mail.date_group_today");
    expect(classes(label)).toEqual(
      expect.arrayContaining(["text-[13px]", "font-semibold", "truncate"]),
    );
    expect(classes(header)).toContain("text-txt-secondary");
  });

  it("is a native button that reports its state and toggles its group", () => {
    const toggled: MailListGroupKey[] = [];
    const header = render({
      collapsed: true,
      group: "last_week",
      on_toggle: (key) => toggled.push(key),
    });

    expect(header.getAttribute("type")).toBe("button");
    expect(header.getAttribute("aria-expanded")).toBe("false");
    expect(classes(header)).toContain("focus-visible:ring-2");
    act(() => header.click());
    expect(toggled).toEqual(["last_week"]);
  });
});

describe("MailDateGroupHeader for senders", () => {
  it("shows the sender's name", () => {
    const button = render({ group: "sender:ana silva", label: "Ana Silva" });

    expect(button.textContent).toBe("Ana Silva");
    expect(button.getAttribute("data-date-group")).toBe("sender:ana silva");
  });

  it("names mail without a sender", () => {
    expect(render({ group: "sender:", label: "" }).textContent).toBe(
      "mail.sender_group_unknown",
    );
  });

  it("still names date groups from their key", () => {
    expect(render({ group: "yesterday" }).textContent).toBe(
      "mail.date_group_yesterday",
    );
  });

  it("hands its own key to the toggle", () => {
    const seen: string[] = [];
    const button = render({
      group: "sender:bruno",
      label: "Bruno",
      on_toggle: (key) => seen.push(key),
    });

    act(() => button.click());
    expect(seen).toEqual(["sender:bruno"]);
  });
});
