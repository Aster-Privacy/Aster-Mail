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
const OPEN_SURFACE_SELECTOR = [
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[role="alertdialog"]',
  ".aster_popup_card",
  "[data-radix-popper-content-wrapper]",
].join(",");

const GAP_PX = 6;
const EDGE_PX = 8;

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface Size {
  width: number;
  height: number;
}

export interface TipPlace {
  left: number;
  top: number;
}

function clamp(value: number, max: number): number {
  return Math.max(EDGE_PX, Math.min(value, max));
}

export function place_tip(
  anchor: Box,
  tip: Size,
  viewport: Size,
  menu: Box | null = null,
): TipPlace {
  const max_left = viewport.width - tip.width - EDGE_PX;
  const max_top = viewport.height - tip.height - EDGE_PX;
  const middle = clamp((anchor.top + anchor.bottom - tip.height) / 2, max_top);
  const sides = menu ?? anchor;
  const right = sides.right + GAP_PX;
  const left = sides.left - GAP_PX - tip.width;

  if (menu) {
    if (right <= max_left) return { left: right, top: middle };
    if (left >= EDGE_PX) return { left, top: middle };
  }

  const center = clamp((anchor.left + anchor.right - tip.width) / 2, max_left);
  const below = anchor.bottom + GAP_PX;
  const above = anchor.top - GAP_PX - tip.height;

  if (below <= max_top) return { left: center, top: below };
  if (above >= EDGE_PX) return { left: center, top: above };
  if (right <= max_left) return { left: right, top: middle };
  if (left >= EDGE_PX) return { left, top: middle };

  return { left: center, top: max_top };
}

export function enclosing_menu(target: Element): Box | null {
  return (
    target
      .closest('[role="menu"], [role="listbox"]')
      ?.getBoundingClientRect() ?? null
  );
}

export function has_own_popup_open(target: Element): boolean {
  return (
    target.getAttribute("aria-haspopup") !== null &&
    (target.getAttribute("aria-expanded") === "true" ||
      target.getAttribute("data-state") === "open")
  );
}

export function tip_covers_open_surface(
  target: Element,
  place: TipPlace,
  tip: Size,
): boolean {
  return [...document.querySelectorAll(OPEN_SURFACE_SELECTOR)].some(
    (surface) => {
      if (surface.contains(target)) return false;
      const rect = surface.getBoundingClientRect();

      return (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.left < place.left + tip.width &&
        rect.right > place.left &&
        rect.top < place.top + tip.height &&
        rect.bottom > place.top
      );
    },
  );
}

export function top_when_cut_off_above(
  anchor: Box,
  height: number,
  viewport_height: number,
): number | null {
  if (anchor.top - GAP_PX - height >= EDGE_PX) return null;

  return clamp(anchor.bottom + GAP_PX, viewport_height - height - EDGE_PX);
}

export function top_below_or_above(
  anchor: Box,
  height: number,
  viewport_height: number,
): number {
  const below = anchor.bottom + GAP_PX;
  const above = anchor.top - GAP_PX - height;
  const max_top = viewport_height - height - EDGE_PX;

  if (below <= max_top) return below;

  return above >= EDGE_PX ? above : clamp(below, max_top);
}
