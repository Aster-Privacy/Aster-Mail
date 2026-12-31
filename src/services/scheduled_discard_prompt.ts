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
type DiscardHandler = (subject?: string) => Promise<boolean>;

export const SCHEDULED_KEPT = "KEPT_SCHEDULED";

let handler: DiscardHandler | null = null;
let queue: Promise<unknown> = Promise.resolve();

export function set_scheduled_discard_handler(
  next: DiscardHandler,
): () => void {
  handler = next;

  return () => {
    if (handler === next) handler = null;
  };
}

export function confirm_scheduled_discard(subject?: string): Promise<boolean> {
  const answer = queue.then(() => (handler ? handler(subject) : false));

  queue = answer.catch(() => false);

  return answer;
}
