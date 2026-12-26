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
const PAGE_DEADLINE_MS = 30_000;

export function settle_page_rows<T>(
  tasks: Promise<T>[],
  on_slow: (index: number) => T,
  on_late: (index: number) => void,
  grace_ms: number | null = null,
): Promise<PromiseSettledResult<T>[]> {
  const quorum = Math.ceil(tasks.length / 2);

  return new Promise((resolve) => {
    const settled = new Map<number, PromiseSettledResult<T>>();
    let grace: ReturnType<typeof setTimeout> | null = null;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (grace) clearTimeout(grace);
      clearTimeout(deadline);
      resolve(
        tasks.map(
          (_, index) =>
            settled.get(index) ?? {
              status: "fulfilled",
              value: on_slow(index),
            },
        ),
      );
    };
    const deadline = setTimeout(finish, PAGE_DEADLINE_MS);
    const record = (index: number, result: PromiseSettledResult<T>) => {
      if (finished) {
        if (result.status === "fulfilled") on_late(index);

        return;
      }
      settled.set(index, result);
      if (settled.size === tasks.length) {
        finish();
      } else if (grace_ms !== null && settled.size >= quorum && !grace) {
        grace = setTimeout(finish, grace_ms);
      }
    };

    if (tasks.length === 0) finish();
    tasks.forEach((task, index) => {
      task.then(
        (value) => record(index, { status: "fulfilled", value }),
        (reason: unknown) => record(index, { status: "rejected", reason }),
      );
    });
  });
}
