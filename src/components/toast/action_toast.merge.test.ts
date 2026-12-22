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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import {
  show_action_toast,
  hide_action_toast,
  subscribe_action_toast,
  type ActionToastState,
} from "./action_toast";

let seen: (ActionToastState | null)[];
let unsubscribe: () => void;

function latest(): ActionToastState | null {
  return seen[seen.length - 1] ?? null;
}

beforeEach(() => {
  vi.useFakeTimers();
  seen = [];
  unsubscribe = subscribe_action_toast((toast) => seen.push(toast));
});

afterEach(() => {
  unsubscribe();
  hide_action_toast();
  vi.useRealTimers();
});

describe("merged undo for rapid actions", () => {
  it("undoes every archive made while the toast was visible", async () => {
    const undo_a = vi.fn(async () => {});
    const undo_b = vi.fn(async () => {});
    const undo_c = vi.fn(async () => {});

    for (const [id, undo] of [
      ["a", undo_a],
      ["b", undo_b],
      ["c", undo_c],
    ] as const) {
      show_action_toast({
        message: id,
        action_type: "archive",
        email_ids: [id],
        on_undo: undo,
      });
    }

    const toast = latest();

    expect(toast?.merged_count).toBe(3);
    expect(toast?.email_ids).toEqual(["a", "b", "c"]);

    await toast?.on_undo?.();

    expect(undo_a).toHaveBeenCalledTimes(1);
    expect(undo_b).toHaveBeenCalledTimes(1);
    expect(undo_c).toHaveBeenCalledTimes(1);
  });

  it("does not merge different action types", () => {
    show_action_toast({
      message: "a",
      action_type: "archive",
      email_ids: ["a"],
      on_undo: async () => {},
    });
    show_action_toast({
      message: "b",
      action_type: "trash",
      email_ids: ["b"],
      on_undo: async () => {},
    });

    expect(latest()?.merged_count).toBeUndefined();
    expect(latest()?.email_ids).toEqual(["b"]);
  });

  it("starts fresh after the previous toast expired", () => {
    show_action_toast({
      message: "a",
      action_type: "archive",
      email_ids: ["a"],
      on_undo: async () => {},
    });
    vi.advanceTimersByTime(6000);
    show_action_toast({
      message: "b",
      action_type: "archive",
      email_ids: ["b"],
      on_undo: async () => {},
    });

    expect(latest()?.merged_count).toBeUndefined();
  });

  it("reports a failure when any merged undo fails", async () => {
    show_action_toast({
      message: "a",
      action_type: "archive",
      email_ids: ["a"],
      on_undo: async () => {
        throw new Error("boom");
      },
    });
    show_action_toast({
      message: "b",
      action_type: "archive",
      email_ids: ["b"],
      on_undo: async () => {},
    });

    await expect(latest()?.on_undo?.()).rejects.toThrow("boom");
  });
});
