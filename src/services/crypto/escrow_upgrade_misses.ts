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
const MAX_ESCROW_UPGRADE_MISSES = 2048;
const escrow_upgrade_misses = new Set<string>();

export function has_escrow_upgrade_miss(dedupe_key: string): boolean {
  return escrow_upgrade_misses.has(dedupe_key);
}

export function note_escrow_upgrade_miss(dedupe_key: string): void {
  escrow_upgrade_misses.add(dedupe_key);

  while (escrow_upgrade_misses.size > MAX_ESCROW_UPGRADE_MISSES) {
    const oldest = escrow_upgrade_misses.values().next();

    if (oldest.done) return;

    escrow_upgrade_misses.delete(oldest.value);
  }
}
