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

import { describe, expect, it } from "vitest";

import { foreground_compose_id } from "@/components/compose/compose_foreground";

const open = (id: string) => ({ id, is_minimized: false });
const minimized = (id: string) => ({ id, is_minimized: true });

describe("foreground_compose_id", () => {
  it("treats a single open compose as in front", () => {
    expect(foreground_compose_id([open("a")], null)).toBe("a");
    expect(foreground_compose_id([minimized("a"), open("b")], "a")).toBe("b");
  });

  it("puts the last opened compose in front until another is used", () => {
    expect(foreground_compose_id([open("a"), open("b")], null)).toBe("b");
    expect(foreground_compose_id([open("a"), open("b")], "a")).toBe("a");
  });

  it("puts no minimized compose in front", () => {
    expect(foreground_compose_id([minimized("a")], "a")).toBeNull();
    expect(foreground_compose_id([], null)).toBeNull();
  });

  it("is provided to each compose window by the compose manager", () => {
    const manager = readFileSync(
      "src/components/compose/compose_manager.tsx",
      "utf8",
    );

    expect(manager).toMatch(
      /<ComposeForegroundContext\.Provider\s+value=\{instance\.id === foreground_id\}\s*>\s*<ComposeWindow/,
    );
    expect(manager).toContain(
      "onFocusCapture={() => set_active_id(instance.id)}",
    );
  });
});
