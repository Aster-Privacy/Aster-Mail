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
import { describe, expect, it } from "vitest";

import { process_batches } from "./batch_processor";

function ids_of(count: number): string[] {
  return Array.from({ length: count }, (_, i) => `id-${i}`);
}

describe("process_batches large folder move", () => {
  it("reports exactly the ids of a batch the server keeps rejecting", async () => {
    const ids = ids_of(400);
    const rejected = new Set(ids.slice(100, 200));
    const applied: string[] = [];

    const result = await process_batches({
      ids,
      batch_size: 100,
      retry_base_delay_ms: 0,
      process_batch: async (batch) => {
        if (batch.some((id) => rejected.has(id))) {
          return { ok: false, retry_after_ms: 0 };
        }

        applied.push(...batch);

        return true;
      },
    });

    expect(result.succeeded).toBe(300);
    expect(result.failed).toBe(100);
    expect(new Set(result.failed_ids)).toEqual(rejected);
    expect(applied).toHaveLength(300);
  });

  it("applies all 400 ids when every batch succeeds", async () => {
    const result = await process_batches({
      ids: ids_of(400),
      batch_size: 100,
      retry_base_delay_ms: 0,
      process_batch: async () => true,
    });

    expect(result.succeeded).toBe(400);
    expect(result.failed_ids).toEqual([]);
  });
});
