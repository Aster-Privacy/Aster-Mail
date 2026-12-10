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
const PLATE_LOGO_SHARE = 0.76;

export function sender_logo_box_px(avatar_px: number, tile: boolean): number {
  return tile ? avatar_px : avatar_px * PLATE_LOGO_SHARE;
}

export function crisp_logo_px(
  natural_px: number,
  box_px: number,
  device_pixel_ratio: number,
): number | null {
  if (!(natural_px > 0) || !(box_px > 0)) return null;

  const ratio = device_pixel_ratio > 0 ? device_pixel_ratio : 1;
  const box_device_px = box_px * ratio;

  if (natural_px >= box_device_px) return null;

  const scale = Math.floor(box_device_px / natural_px);

  return (natural_px * scale) / ratio;
}
