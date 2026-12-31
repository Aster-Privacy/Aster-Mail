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
export const THREAD_MESSAGE_DECRYPT_DEADLINE_MS = 12_000;

export const REACTION_PAINT_WAIT_MS = 800;
export const VIEWER_LOAD_DEADLINE_MS = 15_000;
export const SLOW_OPEN_RETRY_MS = 6_000;
export const DEADLINE_TICK_MS = 250;
export const DEADLINE_TICK_GRACE_MS = 50;
export const DEADLINE_MAX_STRETCH = 4;
export const PRELOAD_CLAIM_WAIT_MS = 2_500;
export const VIEWER_AUTO_RETRY_DELAYS_MS = [1_000, 4_000];

export function settle_within<T>(
  work: Promise<T>,
  deadline_ms: number,
  on_late: () => T,
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<T>((resolve) => {
    timer = setTimeout(() => resolve(on_late()), deadline_ms);
  });

  return Promise.race([work, late]).finally(() => clearTimeout(timer));
}

export function arm_load_deadline(
  on_expired: () => void,
  deadline_ms: number = VIEWER_LOAD_DEADLINE_MS,
): () => void {
  const started_at = performance.now();
  const step_ms = Math.min(DEADLINE_TICK_MS, deadline_ms);
  let served_ms = 0;
  let timer: ReturnType<typeof setTimeout>;

  const wait_for_tick = (): void => {
    const tick_started_at = performance.now();

    timer = setTimeout(() => {
      const now = performance.now();
      const late_ms = Math.max(
        0,
        now - tick_started_at - step_ms - DEADLINE_TICK_GRACE_MS,
      );

      served_ms += Math.max(0, step_ms - late_ms);

      const is_over =
        served_ms >= deadline_ms ||
        now - started_at >= deadline_ms * DEADLINE_MAX_STRETCH;

      if (is_over) on_expired();
      else wait_for_tick();
    }, step_ms);
  };

  wait_for_tick();

  return () => clearTimeout(timer);
}

export function settle_within_served_time<T>(
  work: Promise<T>,
  deadline_ms: number,
  on_late: () => T,
): Promise<T> {
  let disarm = (): void => undefined;
  const late = new Promise<T>((resolve) => {
    disarm = arm_load_deadline(() => resolve(on_late()), deadline_ms);
  });

  return Promise.race([work, late]).finally(() => disarm());
}
