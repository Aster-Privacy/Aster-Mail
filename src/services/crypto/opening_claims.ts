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
const MAX_UNDECIDED_OPENINGS = 2048;
const UNDECIDED_CLAIMS = new Set(["unknown", "disputed", "replayed"]);
const undecided = new Set<string>();

export function note_opening_claim(
  message_key: string,
  claim: string | null,
): void {
  if (!message_key || claim === null || !UNDECIDED_CLAIMS.has(claim)) return;

  undecided.delete(message_key);
  undecided.add(message_key);

  while (undecided.size > MAX_UNDECIDED_OPENINGS) {
    const oldest = undecided.values().next();

    if (oldest.done) return;

    undecided.delete(oldest.value);
  }
}

export function is_undecided_opening(message_key: string): boolean {
  return Boolean(message_key) && undecided.has(message_key);
}

export function clear_undecided_openings(): void {
  undecided.clear();
}
