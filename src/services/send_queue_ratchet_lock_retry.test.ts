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
import { afterEach, describe, expect, it, vi } from "vitest";

import { CrossTabLockTimeoutError } from "./crypto/ratchet_cross_tab_lock";
import { retry_on_ratchet_lock_timeout } from "./send_queue_ratchet_lock_retry";

describe("retry_on_ratchet_lock_timeout", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("waits before each new attempt", async () => {
    vi.useFakeTimers();
    const task = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new CrossTabLockTimeoutError())
      .mockResolvedValueOnce("sealed");
    const result = retry_on_ratchet_lock_timeout(task, [1000]);

    await vi.advanceTimersByTimeAsync(999);
    expect(task).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe("sealed");
    expect(task).toHaveBeenCalledTimes(2);
  });

  it("never retries any other error", async () => {
    const failure = new Error("refused");
    const task = vi.fn<() => Promise<string>>().mockRejectedValue(failure);

    await expect(retry_on_ratchet_lock_timeout(task, [0, 0])).rejects.toBe(
      failure,
    );
    expect(task).toHaveBeenCalledTimes(1);
  });

  it("gives up with the lock error once the delays run out", async () => {
    const task = vi
      .fn<() => Promise<string>>()
      .mockRejectedValue(new CrossTabLockTimeoutError());

    await expect(
      retry_on_ratchet_lock_timeout(task, [0, 0]),
    ).rejects.toBeInstanceOf(CrossTabLockTimeoutError);
    expect(task).toHaveBeenCalledTimes(3);
  });
});
