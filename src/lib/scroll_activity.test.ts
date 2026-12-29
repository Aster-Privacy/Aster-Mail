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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { SCROLL_IDLE_MS, install_scroll_activity } from "./scroll_activity";

const read = (path: string) =>
  readFileSync(resolve(__dirname, "..", path), "utf8");

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

describe("install_scroll_activity", () => {
  it("marks a scroller only while it is scrolling", () => {
    vi.useFakeTimers();
    const uninstall = install_scroll_activity();
    const scroller = document.createElement("div");

    document.body.appendChild(scroller);
    scroller.dispatchEvent(new Event("scroll"));

    expect(scroller.hasAttribute("data-scrolling")).toBe(true);
    vi.advanceTimersByTime(SCROLL_IDLE_MS);
    expect(scroller.hasAttribute("data-scrolling")).toBe(false);
    uninstall();
  });
});

describe("app scroll surfaces", () => {
  it("hides the thumb until hover or scroll", () => {
    const css = read("styles/scrollbars.css");

    expect(read("styles/globals.css")).toContain("./scrollbars.css");
    expect(css).toContain("[data-scrolling]");
    expect(css).toContain("forced-colors: active");
    expect(css).toContain("pointer: fine");
  });

  it("keeps equal space on both sides of the reading pane", () => {
    [
      "components/email/split_email_viewer.tsx",
      "components/email/full_email_viewer.tsx",
      "components/scheduled/split_scheduled_viewer.tsx",
    ].forEach((path) => {
      expect(read(path)).toContain("viewer_scroll");
      expect(read(path)).not.toContain("stable both-edges");
    });

    const css = read("styles/scrollbars.css");

    expect(css).toContain("width: 8px");
    expect(css).toContain("margin-inline-end: -8px");
    expect(read("components/settings/settings_shell_parts.ts")).toContain(
      "stable both-edges",
    );
  });

  it("gives the search field a theme color in dark themes", () => {
    expect(read("styles/globals.css")).toContain(
      ".dark .aster_search_field:not(.aster_search_open)",
    );
  });
});
