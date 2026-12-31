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

import {
  arm_load_deadline,
  DEADLINE_MAX_STRETCH,
  VIEWER_LOAD_DEADLINE_MS,
} from "@/services/load_deadline";

describe("the load deadline", () => {
  let wall_ms = 0;
  let busy_factor = 1;

  const pass = async (timer_ms: number): Promise<void> => {
    for (let elapsed = 0; elapsed < timer_ms; elapsed += 250) {
      wall_ms += 250 * busy_factor;
      await vi.advanceTimersByTimeAsync(250);
    }
  };

  beforeEach(() => {
    wall_ms = 0;
    busy_factor = 1;
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    vi.spyOn(performance, "now").mockImplementation(() => wall_ms);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("expires on time on a responsive page", async () => {
    const on_expired = vi.fn();

    arm_load_deadline(on_expired);
    await pass(VIEWER_LOAD_DEADLINE_MS - 250);
    expect(on_expired).not.toHaveBeenCalled();
    await pass(250);
    expect(on_expired).toHaveBeenCalledTimes(1);
  });

  it("returns to the normal limit once the page stops being busy", async () => {
    const on_expired = vi.fn();

    arm_load_deadline(on_expired);
    busy_factor = 4;
    await pass(5_000);
    expect(wall_ms).toBe(20_000);
    expect(on_expired).not.toHaveBeenCalled();

    busy_factor = 1;
    await pass(VIEWER_LOAD_DEADLINE_MS);
    expect(on_expired).toHaveBeenCalledTimes(1);
    expect(wall_ms).toBeLessThan(
      VIEWER_LOAD_DEADLINE_MS * DEADLINE_MAX_STRETCH,
    );
  });

  it("expires at the upper limit on a page that stays busy", async () => {
    const on_expired = vi.fn();

    arm_load_deadline(on_expired);
    busy_factor = 4;
    await pass(VIEWER_LOAD_DEADLINE_MS - 250);
    expect(on_expired).not.toHaveBeenCalled();
    await pass(250);
    expect(on_expired).toHaveBeenCalledTimes(1);
    expect(wall_ms).toBe(VIEWER_LOAD_DEADLINE_MS * DEADLINE_MAX_STRETCH);
  });
});
