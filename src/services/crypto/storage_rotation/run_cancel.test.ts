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
import type { ResealStep } from "./reseal_io";

import { describe, expect, it, vi } from "vitest";

import { memory_progress_store, request_with_backoff } from "./reseal_io";
import { run_reseal_steps } from "./run";

vi.mock("./reseal_keys", async (import_original) => ({
  ...(await import_original<typeof import("./reseal_keys")>()),
  build_reseal_keys: vi.fn(async () => ({
    key_id: "key-1",
    dispose: () => {},
  })),
}));

async function run_with(step: (cancel: () => void) => ResealStep) {
  let cancelled = false;
  const store = memory_progress_store();
  const save = vi.spyOn(store, "save");
  const finish = vi.fn(async () => "done" as const);
  const result = await run_reseal_steps({
    vault: { data_kek: "data-kek", data_kek_random: true },
    api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
    store,
    finish,
    is_cancelled: () => cancelled,
    steps: [step(() => (cancelled = true))],
  });

  return { result, save, finish };
}

describe("storage reseal cancellation", () => {
  it("does not retry when cancelled during the wait", async () => {
    let cancelled = false;
    const send = vi.fn(async () => ({ error: "busy", status: 503 }));

    await expect(
      request_with_backoff(
        {
          is_cancelled: () => cancelled,
          sleep: async () => {
            cancelled = true;
          },
        },
        send,
      ),
    ).rejects.toThrow("cancelled");
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("does not save progress once cancelled", async () => {
    const { result, save } = await run_with((cancel) => ({
      name: "step",
      run: async (ctx) => {
        cancel();
        ctx.persist();

        return "done";
      },
    }));

    expect(result.status).toBe("interrupted");
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("does not finish once cancelled", async () => {
    const { result, finish } = await run_with((cancel) => ({
      name: "step",
      run: async () => {
        cancel();

        return "done";
      },
    }));

    expect(result.status).toBe("interrupted");
    expect(finish).not.toHaveBeenCalled();
  });
});
