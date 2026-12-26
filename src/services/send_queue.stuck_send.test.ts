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

const execute_send = vi.fn();

vi.mock("./send_queue_encryption", async (original) => ({
  ...(await original<object>()),
  execute_send: (...args: unknown[]) => execute_send(...args),
  check_send_readiness_internal: () => ({ ready: true }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

import { send_queue } from "./send_queue";

function queue_message() {
  const on_complete = vi.fn();
  const on_cancel = vi.fn();
  const on_error = vi.fn();
  const id = send_queue.queue(
    {
      to: ["someone@example.com"],
      subject: "subject",
      body: "body",
      on_complete,
      on_cancel,
      on_error,
    },
    60_000,
  ) as string;

  return { id, on_complete, on_cancel, on_error };
}

describe("send_queue behind a send that never finishes", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    execute_send.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("fails the waiting message without ever sending it", async () => {
    let finish_first: (value: string) => void = () => {};

    execute_send.mockImplementationOnce(
      () =>
        new Promise<string>((resolve) => {
          finish_first = resolve;
        }),
    );
    execute_send.mockResolvedValue("sent");

    const first = queue_message();
    const second = queue_message();

    void send_queue.send_now(first.id);
    void send_queue.send_now(second.id);
    await vi.advanceTimersByTimeAsync(10 * 60_000);

    expect(second.on_error).toHaveBeenCalledTimes(1);
    expect(second.on_cancel).toHaveBeenCalledTimes(1);
    expect(execute_send).toHaveBeenCalledTimes(1);

    const third = queue_message();

    void send_queue.send_now(third.id);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(execute_send).toHaveBeenCalledTimes(1);

    finish_first("first");
    await vi.advanceTimersByTimeAsync(1_000);
    expect(first.on_complete).toHaveBeenCalledWith("first");
    expect(third.on_complete).toHaveBeenCalledWith("sent");
    expect(execute_send).toHaveBeenCalledTimes(2);
  });
});
