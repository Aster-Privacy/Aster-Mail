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
const PHONE_WIDTH_PX = 640;
const PHONE_PANEL_MARGIN_PX = 8;

interface PanelSpan {
  left: number;
  width: number;
}

export function search_panel_span(
  anchor: PanelSpan,
  viewport_width: number,
): PanelSpan {
  return viewport_width < PHONE_WIDTH_PX
    ? {
        left: PHONE_PANEL_MARGIN_PX,
        width: viewport_width - PHONE_PANEL_MARGIN_PX * 2,
      }
    : { left: anchor.left, width: anchor.width };
}
