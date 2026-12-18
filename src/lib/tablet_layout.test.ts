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
import { afterEach, describe, expect, it, vi } from "vitest";

import { is_tablet_layout } from "@/lib/tablet_layout";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

vi.mock("@/lib/tauri_runtime", () => ({ has_tauri_runtime: vi.fn() }));

describe("is_tablet_layout", () => {
  afterEach(() => vi.mocked(has_tauri_runtime).mockReset());

  it("keeps the full sidebar in a narrow desktop app window", () => {
    vi.mocked(has_tauri_runtime).mockReturnValue(true);

    expect(is_tablet_layout(900)).toBe(false);
    expect(is_tablet_layout(1017)).toBe(false);
  });

  it("uses the tablet layout in a browser between 768 and 1023", () => {
    vi.mocked(has_tauri_runtime).mockReturnValue(false);

    expect(is_tablet_layout(768)).toBe(true);
    expect(is_tablet_layout(1023)).toBe(true);
    expect(is_tablet_layout(767)).toBe(false);
    expect(is_tablet_layout(1024)).toBe(false);
  });
});
