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
export const PREFETCH_VIEWPORTS = 2.5;

export function should_prefetch_on_scroll(metrics: {
  scroll_top: number;
  scroll_height: number;
  client_height: number;
}): boolean {
  const { scroll_top, scroll_height, client_height } = metrics;

  if (scroll_top <= 0 || client_height <= 0) return false;

  const remaining = scroll_height - scroll_top - client_height;

  return remaining <= client_height * PREFETCH_VIEWPORTS;
}
