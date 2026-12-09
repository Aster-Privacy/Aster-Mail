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
  LIST_PAINT_MAX_WAIT_MS,
  after_list_painted,
  is_list_painted,
  mark_list_painted,
  reset_list_paint_gate,
  run_after_list_painted,
} from "./list_paint_gate";

beforeEach(() => {
  vi.useFakeTimers();
  reset_list_paint_gate();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("list_paint_gate", () => {
  it("holds background work until the list has painted", async () => {
    const task = vi.fn();

    run_after_list_painted(task);
    await vi.advanceTimersByTimeAsync(5_000);
    expect(task).not.toHaveBeenCalled();

    mark_list_painted();
    await vi.advanceTimersByTimeAsync(1);
    expect(task).toHaveBeenCalledTimes(1);
    expect(is_list_painted()).toBe(true);
  });

  it("runs at once when the list already painted", async () => {
    mark_list_painted();
    const task = vi.fn();

    run_after_list_painted(task);
    await vi.advanceTimersByTimeAsync(1);
    expect(task).toHaveBeenCalledTimes(1);
  });

  it("stops waiting after the cap so a stuck list never blocks work", async () => {
    const task = vi.fn();

    run_after_list_painted(task);
    await vi.advanceTimersByTimeAsync(LIST_PAINT_MAX_WAIT_MS - 1);
    expect(task).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(2);
    expect(task).toHaveBeenCalledTimes(1);
  });

  it("drops a canceled task", async () => {
    const task = vi.fn();
    const cancel = run_after_list_painted(task);

    cancel();
    mark_list_painted();
    await vi.advanceTimersByTimeAsync(LIST_PAINT_MAX_WAIT_MS);
    expect(task).not.toHaveBeenCalled();
  });

  it("resolves every waiter once", async () => {
    const order: number[] = [];

    void after_list_painted().then(() => order.push(1));
    void after_list_painted().then(() => order.push(2));
    mark_list_painted();
    mark_list_painted();
    await vi.advanceTimersByTimeAsync(LIST_PAINT_MAX_WAIT_MS);
    expect(order).toEqual([1, 2]);
  });
});
