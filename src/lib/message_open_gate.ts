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
export const MESSAGE_OPEN_MAX_HOLD_MS = 60_000;

const held_opens = new Set<symbol>();
const idle_waiters = new Set<() => void>();

function release_waiters(): void {
  const pending = Array.from(idle_waiters);

  idle_waiters.clear();
  for (const resolve of pending) resolve();
}

export function begin_message_open(
  max_hold_ms: number = MESSAGE_OPEN_MAX_HOLD_MS,
): () => void {
  const hold = Symbol("message_open");

  const end = (): void => {
    clearTimeout(timer);
    if (!held_opens.delete(hold)) return;
    if (held_opens.size === 0) release_waiters();
  };
  const timer = setTimeout(end, max_hold_ms);

  held_opens.add(hold);

  return end;
}

export function is_message_opening(): boolean {
  return held_opens.size > 0;
}

export function wait_for_message_open(max_wait_ms: number): Promise<void> {
  if (held_opens.size === 0 || max_wait_ms <= 0) return Promise.resolve();

  return new Promise<void>((resolve) => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finish = (): void => {
      clearTimeout(timer);
      idle_waiters.delete(finish);
      resolve();
    };

    if (Number.isFinite(max_wait_ms)) timer = setTimeout(finish, max_wait_ms);
    idle_waiters.add(finish);
  });
}
