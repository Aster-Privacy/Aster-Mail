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
export type UnaskedWindow = "recovery" | "new_domain" | "special_offer";

let shown: UnaskedWindow | null = null;

export function can_show_unasked_window(kind: UnaskedWindow): boolean {
  return shown === null || shown === kind;
}

export function claim_unasked_window(kind: UnaskedWindow): boolean {
  if (!can_show_unasked_window(kind)) return false;
  shown = kind;

  return true;
}

export function reset_unasked_window(): void {
  shown = null;
}
