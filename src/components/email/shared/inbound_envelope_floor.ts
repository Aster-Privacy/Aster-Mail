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
import { is_format_refused } from "@/services/format_retirement/record";

const FLOOR_CLASS = "inbound_pq_floor";
const BELOW_FLOOR_MARKERS: ReadonlySet<number> = new Set([
  0x02, 0x03, 0x04, 0x05,
]);

export function opened_below_floor(marker: number): boolean {
  return BELOW_FLOOR_MARKERS.has(marker) && is_format_refused(FLOOR_CLASS);
}

export function settle_inbound_floor(marker: number): void {
  if (opened_below_floor(marker) && import.meta.env.DEV) {
    console.warn("inbound envelope opened below the account floor", marker);
  }
}
