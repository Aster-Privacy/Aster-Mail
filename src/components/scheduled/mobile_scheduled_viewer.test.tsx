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
import type { ScheduledListItem } from "@/hooks/use_scheduled_emails";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/hooks/use_platform", () => ({
  use_platform: () => ({ safe_area_insets: { top: 0, bottom: 0 } }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/components/scheduled/scheduled_failure_banner", () => ({
  ScheduledFailureBanner: () => null,
}));
vi.mock("@/components/email/sandboxed_email_renderer", () => ({
  SandboxedEmailRenderer: (props: { sanitized_html: string }) => (
    <article>{props.sanitized_html}</article>
  ),
}));

import { MobileScheduledViewer } from "./mobile_scheduled_viewer";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;
const on_close = vi.fn();
const on_menu = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() =>
    root.render(
      <MobileScheduledViewer
        on_close={on_close}
        on_menu={on_menu}
        scheduled={
          {
            id: "s1",
            subject: "Notes from Thursday",
            to_recipients: ["sam@example.test"],
            cc_recipients: [],
            bcc_recipients: [],
            scheduled_at: "2027-01-05T09:00:00Z",
            full_body: "Here are my notes",
          } as unknown as ScheduledListItem
        }
      />,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

it("shows the message, who gets it, and when it sends", () => {
  const headings = Array.from(host.querySelectorAll("h1")).map(
    (heading) => heading.textContent,
  );

  expect(headings).toContain("Notes from Thursday");
  expect(host.querySelector("article")?.textContent).toContain(
    "Here are my notes",
  );
  expect(host.textContent).toContain("sam@example.test");
  expect(host.textContent).toContain("common.send_at_label");
  expect(host.textContent).not.toContain("common.cc_label");
});

it("opens the menu and goes back", () => {
  act(() =>
    host
      .querySelector<HTMLElement>('[aria-label="common.more_actions"]')!
      .click(),
  );
  expect(on_menu).toHaveBeenCalledOnce();
  act(() =>
    host.querySelector<HTMLElement>('[aria-label="common.back"]')!.click(),
  );
  expect(on_close).toHaveBeenCalledOnce();
});
