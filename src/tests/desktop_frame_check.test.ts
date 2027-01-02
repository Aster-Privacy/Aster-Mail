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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

const source = readFileSync(
  resolve(process.cwd(), "src-tauri/src/boot_guard.rs"),
  "utf8",
);
const script = source.match(
  /const REPORT_EARLIER_FRAME_JS: &str = "(.+)";/,
)?.[1];

function run(frames: unknown[]): ReturnType<typeof vi.fn> {
  const invoke = vi.fn(() => Promise.resolve());

  new Function("window", "performance", script ?? "")(
    { __TAURI_INTERNALS__: { invoke } },
    { getEntriesByName: () => frames },
  );

  return invoke;
}

describe("desktop frame check", () => {
  afterEach(() => vi.restoreAllMocks());

  it("reports a page that already drew", () => {
    expect(run([{}])).toHaveBeenCalledWith("frontend_painted");
  });

  it("says nothing for a page that never drew", () => {
    expect(run([])).not.toHaveBeenCalled();
  });
});
