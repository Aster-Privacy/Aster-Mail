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
export type UndecryptableReason =
  | "unparseable_envelope"
  | "no_vault"
  | "no_matching_key"
  | "send_coverage_gap";

const counts = new Map<UndecryptableReason, number>();

export function note_undecryptable_signal(reason: UndecryptableReason): void {
  counts.set(reason, (counts.get(reason) ?? 0) + 1);
}

export function read_undecryptable_signals(): Record<string, number> {
  return Object.fromEntries(counts);
}

export function reset_undecryptable_signals(): void {
  counts.clear();
}
