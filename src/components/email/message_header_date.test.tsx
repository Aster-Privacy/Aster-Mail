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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

import { MessageHeaderDate } from "./message_header_date";

import {
  format_exact_datetime,
  set_display_time_zone,
} from "@/utils/date_format";

const words: Record<string, string> = {
  "common.date_at_time": "{{date}} at {{time}}",
  "common.from_label": "From:",
  "common.to_label": "To:",
  "common.in_parentheses": "({{text}})",
  "mail.exact_sent": "Sent: {{date}}",
  "mail.exact_received": "Received: {{date}}",
};
const t = (key: string, params: Record<string, string | number> = {}) =>
  (words[key] ?? key).replace(/{{(\w+)}}/g, (_, name) => String(params[name]));
const options = {
  date_format: "MM/DD/YYYY" as const,
  time_format: "12h" as const,
  relative_dates: false,
};

vi.mock("@/lib/i18n", () => ({ use_i18n: () => ({ t }) }));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ options }),
}));
vi.mock("@aster/ui", () => ({
  Tooltip: ({ tip, children }: { tip: string; children: ReactNode }) => (
    <div data-tip={tip}>{children}</div>
  ),
}));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  set_display_time_zone("America/New_York");
  container = document.createElement("div");
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  set_display_time_zone(undefined);
});

function read(node: ReactNode) {
  act(() => root.render(node));

  return {
    tip: container
      .querySelector("[data-tip]")!
      .getAttribute("data-tip")!
      .replace(/\u202f/g, " "),
    label: container
      .querySelector("time")!
      .getAttribute("aria-label")!
      .replace(/\u202f/g, " "),
  };
}

describe("message time details", () => {
  it("tells apart two messages from the same minute", () => {
    const received = read(
      <MessageHeaderDate
        direction="received"
        from_address="sam@example.com"
        timestamp="2026-12-27T14:49:12Z"
        to_addresses={["me@example.com"]}
      />,
    );
    const sent = read(
      <MessageHeaderDate
        direction="sent"
        from_address="me@example.com"
        timestamp="2026-12-27T14:49:41Z"
        to_addresses={["sam@example.com"]}
      />,
    );

    expect(received.tip).toBe(
      "Received: Sunday, December 27, 2026 at 9:49:12 AM EST\nFrom: sam@example.com\nTo: me@example.com",
    );
    expect(sent.tip).toBe(
      "Sent: Sunday, December 27, 2026 at 9:49:41 AM EST\nFrom: me@example.com\nTo: sam@example.com",
    );
    expect(sent.label).toContain("9:49:41 AM EST");
    expect(sent.label).toContain("To: sam@example.com");
  });

  it("shortens a long recipient list", () => {
    const { tip } = read(
      <MessageHeaderDate
        timestamp="2026-12-27T14:49:12Z"
        to_addresses={Array.from({ length: 8 }, (_, i) => `p${i}@example.com`)}
      />,
    );

    expect(tip).toContain("p4@example.com +3");
    expect(tip).not.toContain("p5@example.com");
  });

  it("follows the 24 hour setting and the chosen time zone", () => {
    const exact = format_exact_datetime(
      new Date("2026-12-27T14:49:12Z"),
      { ...options, time_format: "24h" },
      t,
    );

    expect(exact).toBe("Sunday, December 27, 2026 at 09:49:12 EST");
  });
});
