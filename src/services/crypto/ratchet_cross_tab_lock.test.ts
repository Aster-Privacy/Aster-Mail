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

import {
  CrossTabLockTimeoutError,
  with_cross_tab_lock,
} from "./ratchet_cross_tab_lock";
import { is_transient_decrypt_error } from "./decrypt_readiness";
import { run_serialized_for_conversation } from "./ratchet_conversation";

type Callback = () => Promise<unknown>;

function install_locks(
  request: (
    name: string,
    options: { signal?: AbortSignal },
    callback: Callback,
  ) => Promise<unknown>,
): void {
  Object.defineProperty(navigator, "locks", {
    value: { request },
    configurable: true,
  });
}

function serial_locks(): { names: string[] } {
  const held = new Map<string, Promise<unknown>>();
  const names: string[] = [];

  install_locks((name, options, callback) => {
    names.push(name);
    const previous = held.get(name) ?? Promise.resolve();
    const run = previous.then(
      () => {
        if (options.signal?.aborted) {
          throw new DOMException("aborted", "AbortError");
        }

        return callback();
      },
      () => callback(),
    );

    held.set(
      name,
      run.catch(() => undefined),
    );

    return run;
  });

  return { names };
}

afterEach(() => {
  Reflect.deleteProperty(navigator, "locks");
  vi.useRealTimers();
});

describe("cross tab ratchet lock", () => {
  it("runs the task directly when the browser has no locks", async () => {
    Reflect.deleteProperty(navigator, "locks");

    expect(await with_cross_tab_lock("c", async () => 7)).toBe(7);
  });

  it("runs work on one conversation one at a time", async () => {
    const { names } = serial_locks();
    const order: string[] = [];
    let release_first: () => void = () => undefined;
    const first_gate = new Promise<void>((resolve) => {
      release_first = resolve;
    });

    const first = with_cross_tab_lock("conv", async () => {
      order.push("first start");
      await first_gate;
      order.push("first end");
    });
    const second = with_cross_tab_lock("conv", async () => {
      order.push("second");
    });

    await Promise.resolve();
    release_first();
    await Promise.all([first, second]);

    expect(order).toEqual(["first start", "first end", "second"]);
    expect(new Set(names)).toEqual(
      new Set(["aster_ratchet_conversation:conv"]),
    );
  });

  it("passes on an error from the task", async () => {
    serial_locks();

    await expect(
      with_cross_tab_lock("conv", async () => {
        throw new Error("task failed");
      }),
    ).rejects.toThrow("task failed");
  });

  it("runs the task without the lock when locks are refused", async () => {
    install_locks(async () => {
      throw new DOMException("denied", "SecurityError");
    });

    expect(await with_cross_tab_lock("conv", async () => "ran")).toBe("ran");
  });

  it.each([
    new DOMException("unsupported", "NotSupportedError"),
    new DOMException("denied", "SecurityError"),
    Object.assign(new Error("denied"), { name: "SecurityError" }),
  ])("runs the task once when locks cannot be used: %s", async (failure) => {
    install_locks(async () => {
      throw failure;
    });
    const task = vi.fn(async () => "ran");

    expect(await with_cross_tab_lock("conv", task)).toBe("ran");
    expect(task).toHaveBeenCalledTimes(1);
  });

  it.each([
    new Error("request failed"),
    new DOMException("inactive", "InvalidStateError"),
  ])("never runs the task when the request fails: %s", async (failure) => {
    install_locks(async () => {
      throw failure;
    });
    const task = vi.fn(async () => "ran");

    const caught = await with_cross_tab_lock("conv", task).catch(
      (error: unknown) => error,
    );

    expect(caught).toBeInstanceOf(CrossTabLockTimeoutError);
    expect(is_transient_decrypt_error(caught)).toBe(true);
    expect(task).not.toHaveBeenCalled();
  });

  function held_lock(): void {
    install_locks(
      (_name, options) =>
        new Promise((_resolve, reject) => {
          options.signal?.addEventListener("abort", () =>
            reject(new DOMException("aborted", "AbortError")),
          );
        }),
    );
  }

  it("never runs the task unlocked after waiting too long", async () => {
    held_lock();
    const task = vi.fn(async () => "late");

    await expect(with_cross_tab_lock("conv", task, 5)).rejects.toBeInstanceOf(
      CrossTabLockTimeoutError,
    );
    expect(task).not.toHaveBeenCalled();
  });

  it("reports a lock wait timeout as a retryable decrypt failure", async () => {
    held_lock();

    const caught = await with_cross_tab_lock("conv", async () => 1, 5).catch(
      (error: unknown) => error,
    );

    expect(is_transient_decrypt_error(caught)).toBe(true);
  });

  it("lets a later task run once a timed out wait has failed", async () => {
    vi.useFakeTimers();
    held_lock();
    const task = vi.fn(async () => "first");
    const first = run_serialized_for_conversation("queued", task).catch(
      (error: unknown) => error,
    );

    await vi.advanceTimersByTimeAsync(10_000);

    expect(await first).toBeInstanceOf(CrossTabLockTimeoutError);
    expect(task).not.toHaveBeenCalled();

    serial_locks();

    expect(
      await run_serialized_for_conversation("queued", async () => "second"),
    ).toBe("second");
  });

  it("keeps a task that started under the lock running past the wait", async () => {
    vi.useFakeTimers();
    serial_locks();
    const done = with_cross_tab_lock(
      "conv",
      () =>
        new Promise<string>((resolve) => {
          setTimeout(() => resolve("slow"), 20);
        }),
      5,
    );

    await vi.advanceTimersByTimeAsync(30);

    expect(await done).toBe("slow");
  });

  it("runs the task only once", async () => {
    serial_locks();
    const task = vi.fn(async () => 1);

    await with_cross_tab_lock("conv", task);

    expect(task).toHaveBeenCalledTimes(1);
  });
});
