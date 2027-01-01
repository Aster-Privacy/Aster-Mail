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
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, it, expect } from "vitest";

const SHARED_SHA256 =
  "aa64721f974cd71066eda77545163e1a97719d7e732236eaa9868392f2540afe";

function read_source(path: string): string {
  return readFileSync(resolve(process.cwd(), path), "utf8").replace(
    /\r\n/g,
    "\n",
  );
}

describe("account chrome shared with every Aster web app", () => {
  it("keeps account_chrome.css identical in Mail and Calendar", () => {
    const digest = createHash("sha256")
      .update(read_source("src/styles/account_chrome.css"))
      .digest("hex");

    expect(digest).toBe(SHARED_SHA256);
  });

  it("sizes pictures without a ring to match ringed ones", () => {
    expect(read_source("src/styles/account_chrome.css")).toContain(
      ".account_menu_row > span:first-child:not(.plan_ring) > * {\n  width: 42px !important;\n  height: 42px !important;\n}",
    );
  });

  it("keeps the plan ring inside the 36px header button", () => {
    const css = read_source("src/styles/account_chrome.css");
    const ring = css.slice(css.indexOf(".account_avatar_ring.plan_ring > * {"));
    const picture = Number(ring.match(/width: (\d+)px !important/)?.[1]);
    const outer = Number(ring.match(/0 0 0 4px var\(--plan-ring-color/) && 4);

    expect(picture + outer * 2).toBe(36);
  });

  it("sizes the paid avatar so the utility classes cannot widen the ring", () => {
    const top_bar = read_source("src/components/layout/top_bar.tsx");

    expect(top_bar).toMatch(
      /is_paid_plan\s+\? "!h-7 !w-7 \[&>svg\]:size-full"\s+: "!h-9 !w-9/,
    );
  });

  it("centres the plan badge and the name on their capital letters", () => {
    const css = read_source("src/styles/account_chrome.css");
    const trimmed = css.slice(css.indexOf("@supports (text-box:"));

    expect(trimmed.match(/text-box: trim-both cap alphabetic;/g)).toHaveLength(
      2,
    );
    expect(trimmed).toContain(".plan_badge,");
    expect(trimmed).toContain(
      ".account_menu_card span:has(> .plan_badge) > span.flex-1 {",
    );
  });

  it("keeps the suspended account rows out of the picture sizing rule", () => {
    const gate = read_source(
      "src/components/common/suspended_account_gate.tsx",
    );

    expect(gate).not.toContain(
      '<span className="flex min-w-0 flex-1 flex-col gap-1">',
    );
  });

  it("loads the shared file right after the package styles", () => {
    expect(read_source("src/styles/globals.css")).toContain(
      '@import "@aster/ui/styles";\n@import "./account_chrome.css";\n',
    );
  });

  it("defines no account, ring, or plan badge rule anywhere else", () => {
    for (const file of ["globals.css", "mobile.css"]) {
      expect(read_source(`src/styles/${file}`)).not.toMatch(
        /\.(account_(avatar|menu)|plan_ring|plan_badge)/,
      );
    }
  });

  it("lays out the header account area the same way", () => {
    const top_bar = read_source("src/components/layout/top_bar.tsx");

    expect(top_bar).toContain("style={{ width: 36, height: 36 }}");
    expect(top_bar).toContain("!h-9 !w-9 [&>svg]:size-full");
    expect(top_bar).toContain(
      "flex items-center h-14 pe-2 flex-shrink-0 select-none",
    );
    expect(top_bar).toContain(
      '<div className="hidden sm:flex flex-shrink-0 items-center">',
    );
    expect(top_bar).toMatch(
      /ref=\{account_tip_anchor\}\s+className="relative ms-1 sm:ms-2"/,
    );
    expect(top_bar).toContain(
      'className={`account_avatar_ring inline-flex leading-none ${is_paid_plan ? "plan_ring" : ""}`}',
    );
  });
});
