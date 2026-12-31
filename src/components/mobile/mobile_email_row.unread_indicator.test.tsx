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

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: false } }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_email_list: () => "10:00" }),
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/native/haptic_feedback", () => ({
  haptic_impact: () => {},
  haptic_long_press: () => {},
}));

vi.mock("@/components/mobile/swipe_actions", () => ({
  SwipeActions: ({ children }: { children?: unknown }) => children as never,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children }: { children?: unknown }) => children as never,
}));

const { MobileEmailRow } = await import("@/components/mobile/mobile_email_row");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(overrides: Partial<InboxEmail>): HTMLElement {
  act(() => {
    root!.render(
      <MobileEmailRow
        current_view="inbox"
        email={
          {
            id: "a",
            item_type: "received",
            sender_name: "Sender",
            sender_email: "sender@example.com",
            subject: "Quarterly report",
            preview: "preview",
            timestamp: "2026-12-12T10:00:00Z",
            is_read: false,
            is_starred: false,
            has_attachment: false,
            folders: [],
            tags: [],
            ...overrides,
          } as unknown as InboxEmail
        }
        on_long_press={() => {}}
        on_press={() => {}}
        selection_mode={false}
      />,
    );
  });

  return container!.querySelector('[data-email-id="a"]') as HTMLElement;
}

function unread_dot(row: HTMLElement): HTMLElement | null {
  return row.querySelector<HTMLElement>(
    '[data-testid="mobile-row-unread-dot"]',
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

describe("MobileEmailRow unread indicator", () => {
  it("shows an accent dot on an unread single message", () => {
    const dot = unread_dot(render({ is_read: false }));

    expect(dot).not.toBeNull();
    expect(dot!.getAttribute("aria-hidden")).toBe("true");
    expect(dot!.className).toContain("var(--accent-color");
  });

  it("shows the dot on an unread thread whose newest message is the user's reply", () => {
    const row = render({
      is_read: false,
      thread_message_count: 2,
      grouped_email_ids: ["a", "b"],
    });

    expect(unread_dot(row)).not.toBeNull();
  });

  it("colors the time with the accent on unread rows only", () => {
    const unread_time = render({ is_read: false }).querySelector(
      '[data-testid="mobile-row-time"]',
    );

    expect(unread_time?.className).toContain("var(--accent-color");

    const read_time = render({ is_read: true }).querySelector(
      '[data-testid="mobile-row-time"]',
    );

    expect(read_time?.className).not.toContain("var(--accent-color");
  });

  it("shows no dot on a read row", () => {
    expect(unread_dot(render({ is_read: true }))).toBeNull();
  });

  it("keeps the spoken unread label for screen readers", () => {
    const row = render({ is_read: false });

    expect(row.querySelector(".sr-only")?.textContent).toBe("mail.unread");
  });
});

describe("MobileEmailRow forwarded via label", () => {
  it("lets the via label shrink before the sender name", () => {
    const row = render({
      sender_name: "Grace Hopper",
      sender_email: "alias+grace=example.com@customdomain.com",
      display_sender_name: "Grace Hopper",
      display_sender_email: "grace@example.com",
    } as Partial<InboxEmail>);
    const via = row.querySelector<HTMLElement>(
      '[data-testid="row-forwarded-via"]',
    );

    expect(via).not.toBeNull();
    expect(via!.classList.contains("shrink-0")).toBe(false);
    expect(via!.classList.contains("min-w-0")).toBe(true);
    expect(via!.classList.contains("shrink-[1000]")).toBe(true);
    expect(via!.classList.contains("truncate")).toBe(true);
  });

  it("shows up to three labels and the number that remain", () => {
    const row = render({
      tags: ["One", "Two", "Three", "Four"].map((name) => ({ id: name, name })),
    } as Partial<InboxEmail>);
    const chips = row.querySelector('[data-testid="mobile-label-chips"]')!;

    expect(chips.textContent).toContain("Three");
    expect(chips.textContent).not.toContain("Four");
    expect(chips.textContent).toContain("+1");
  });

  it("adds no label line to a message without labels", () => {
    const row = render({});

    expect(row.querySelector('[data-testid="mobile-label-chips"]')).toBeNull();
  });
});

describe("mobile draft row", () => {
  it.each([
    [{ legacy_unverified: true }, true],
    [{ other_field: 1 }, false],
  ])("marks a draft with %j as not confirmed: %s", (unknown_fields, shown) => {
    const row = render({
      item_type: "draft",
      unknown_fields,
    } as Partial<InboxEmail>);

    expect(row.textContent?.includes("common.draft_origin_label")).toBe(shown);
  });
});
