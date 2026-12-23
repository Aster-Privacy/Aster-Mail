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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { ScheduledFailureBanner } from "./scheduled_failure_banner";

import { I18nProvider } from "@/lib/i18n/context";
import {
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

async function render(status: string, failure_reason: string | null) {
  await act(async () => {
    root.render(
      <I18nProvider default_language="en">
        <ScheduledFailureBanner scheduled={{ status, failure_reason }} />
      </I18nProvider>,
    );
  });

  return container.querySelector<HTMLElement>(
    "[data-testid='scheduled_failure_banner']",
  );
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  reset_sending_state();
});

describe("scheduled failure banner", () => {
  it("shows the limit and its explanation in a solid banner", async () => {
    await act(async () => apply_sending_status({ sending_limited: true }));
    const banner = await render("failed", "SENDING_LIMITED");

    expect(banner?.getAttribute("data-status-alert")).toBe("error");
    expect(banner?.className).toContain("text-white");
    expect(banner?.className).not.toMatch(/\bborder\b/);
    expect(banner?.textContent).toContain("Sending is limited");
    expect(banner?.textContent).toContain(
      "You can still read, search and export all of your mail.",
    );
  });

  it("drops the explanation once sending is back on", async () => {
    const banner = await render("failed", "SENDING_LIMITED");

    expect(banner?.textContent).toBe("Sending is limited");
  });

  it("uses the same banner for other failures", async () => {
    await act(async () => apply_sending_status({ sending_limited: true }));
    const banner = await render("failed", null);

    expect(banner?.getAttribute("data-status-alert")).toBe("error");
    expect(banner?.className).toContain("text-white");
    expect(banner?.className).not.toMatch(/\bborder\b/);
    expect(banner?.textContent).not.toContain("Sending is limited");
  });

  it("stays hidden for messages that have not failed", async () => {
    expect(await render("pending", null)).toBeNull();
  });
});
