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
export const DETAIL_ACTION_COOLDOWN_MS = 700;

export interface DetailActionGate {
  try_begin: () => boolean;
}

export function create_detail_action_gate(
  cooldown_ms: number = DETAIL_ACTION_COOLDOWN_MS,
  now: () => number = () => performance.now(),
): DetailActionGate {
  let last_accepted: number | null = null;

  return {
    try_begin: () => {
      const at = now();

      if (last_accepted !== null && at - last_accepted < cooldown_ms) {
        return false;
      }
      last_accepted = at;

      return true;
    },
  };
}

const shared_gate = create_detail_action_gate();

export function begin_detail_action(): boolean {
  return shared_gate.try_begin();
}
