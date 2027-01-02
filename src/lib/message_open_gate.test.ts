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
  begin_message_open,
  is_message_opening,
  MESSAGE_OPEN_MAX_HOLD_MS,
} from "@/lib/message_open_gate";
import { create_background_slicer } from "@/lib/background_yield";
import {
  create_index_pacer,
  reset_index_pacing,
} from "@/hooks/use_search/index_pacing";

const LONG_BUDGET_MS = 60_000;

async function run_steps(
  checkpoint: () => Promise<void>,
  done: number[],
): Promise<void> {
  for (let index = 0; index < 5; index++) {
    await checkpoint();
    done.push(index);
  }
}

function slicer_checkpoint(): () => Promise<void> {
  const slicer = create_background_slicer(LONG_BUDGET_MS);

  return async () => {
    if (slicer.should_yield()) await slicer.yield();
  };
}

function pacer_checkpoint(): () => Promise<void> {
  const pacer = create_index_pacer(LONG_BUDGET_MS);

  return () => pacer.checkpoint();
}

describe("background work while a message opens", () => {
  let end_open: () => void = () => undefined;

  beforeEach(() => {
    vi.useFakeTimers();
    reset_index_pacing();
  });

  afterEach(() => {
    end_open();
    vi.useRealTimers();
  });

  for (const [name, create] of [
    ["mailbox passes", slicer_checkpoint],
    ["the search index", pacer_checkpoint],
  ] as const) {
    it(`pauses ${name} and finishes once the message is open`, async () => {
      const done: number[] = [];

      end_open = begin_message_open();
      const work = run_steps(create(), done);

      await vi.advanceTimersByTimeAsync(10_000);
      expect(done).toEqual([]);

      end_open();
      await vi.advanceTimersByTimeAsync(1_000);
      await work;
      expect(done).toEqual([0, 1, 2, 3, 4]);
    });

    it(`lets ${name} finish when an open never settles`, async () => {
      const done: number[] = [];

      end_open = begin_message_open();
      const work = run_steps(create(), done);

      await vi.advanceTimersByTimeAsync(MESSAGE_OPEN_MAX_HOLD_MS - 1_000);
      expect(done).toEqual([]);
      await vi.advanceTimersByTimeAsync(2_000);
      await work;
      expect(done).toHaveLength(5);
    });
  }

  it("stays held until every open message has settled", () => {
    const end_first = begin_message_open();

    end_open = begin_message_open();
    end_first();
    end_first();
    expect(is_message_opening()).toBe(true);
    end_open();
    expect(is_message_opening()).toBe(false);
  });
});
