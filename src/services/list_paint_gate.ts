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
export const LIST_PAINT_MAX_WAIT_MS = 20_000;
export const LIST_PAINT_IDLE_TIMEOUT_MS = 5_000;

type IdleWindow = {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

let painted = false;
const waiters = new Set<() => void>();

export function mark_list_painted(): void {
  if (painted) return;
  painted = true;

  const pending = Array.from(waiters);

  waiters.clear();
  for (const resolve of pending) resolve();
}

export function is_list_painted(): boolean {
  return painted;
}

export function reset_list_paint_gate(): void {
  painted = false;
  waiters.clear();
}

export function after_list_painted(
  max_wait_ms: number = LIST_PAINT_MAX_WAIT_MS,
): Promise<void> {
  if (painted) return Promise.resolve();

  return new Promise((resolve) => {
    const done = () => {
      clearTimeout(timer);
      waiters.delete(done);
      resolve();
    };
    const timer = setTimeout(done, max_wait_ms);

    waiters.add(done);
  });
}

export function run_after_list_painted(
  task: () => void,
  max_wait_ms: number = LIST_PAINT_MAX_WAIT_MS,
): () => void {
  let canceled = false;
  let idle_id: number | null = null;
  let timeout_id: ReturnType<typeof setTimeout> | null = null;

  void after_list_painted(max_wait_ms).then(() => {
    if (canceled) return;

    const idle =
      typeof window !== "undefined"
        ? (window as unknown as IdleWindow).requestIdleCallback
        : undefined;
    const run = () => {
      if (!canceled) task();
    };

    if (idle) {
      idle_id = idle(run, { timeout: LIST_PAINT_IDLE_TIMEOUT_MS });
    } else {
      timeout_id = setTimeout(run, 0);
    }
  });

  return () => {
    canceled = true;

    const cancel_idle =
      typeof window !== "undefined"
        ? (window as unknown as IdleWindow).cancelIdleCallback
        : undefined;

    if (idle_id !== null && cancel_idle) cancel_idle(idle_id);
    if (timeout_id !== null) clearTimeout(timeout_id);
  };
}
