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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";

export const SINGLE_PANEL_BELOW_PX = 1280;
export const MIN_CONTENT_WIDTH_PX = 480;
export const SIDEBAR_WIDTH_PX = 256;
export const SIDEBAR_COLLAPSED_WIDTH_PX = 64;

const RAIL_WIDTH_PX = 44;
const PANEL_GAP_PX = 8;
const CONTENT_PADDING_PX = 16;

export type SidePanelKind = "quick_settings" | "rail" | "content";

export interface SidePanelEntry {
  kind: SidePanelKind;
  is_open: boolean;
  close: () => void;
}

interface SidePanelLayout {
  order: SidePanelKind[];
  viewport_width: number;
  sidebar_width: number;
}

function clamp(min: number, value: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}

export function side_panel_width(
  kind: SidePanelKind,
  viewport_width: number,
): number {
  if (kind === "quick_settings") {
    return clamp(272, viewport_width * 0.26, 352) + PANEL_GAP_PX;
  }
  if (kind === "rail") {
    return clamp(272, viewport_width * 0.23, 320) + PANEL_GAP_PX;
  }

  return Math.min(320, viewport_width * 0.78) + PANEL_GAP_PX;
}

export function opening_order(
  previous: SidePanelKind[],
  open: SidePanelKind[],
): SidePanelKind[] {
  return [
    ...previous.filter((kind) => open.includes(kind)),
    ...open.filter((kind) => !previous.includes(kind)),
  ];
}

function remaining_content_width({
  order,
  viewport_width,
  sidebar_width,
}: SidePanelLayout): number {
  return order.reduce(
    (width, kind) => width - side_panel_width(kind, viewport_width),
    viewport_width - sidebar_width - RAIL_WIDTH_PX - CONTENT_PADDING_PX,
  );
}

export function panels_to_close({
  order,
  viewport_width,
  sidebar_width,
}: SidePanelLayout): SidePanelKind[] {
  let first_kept = 0;

  while (
    order.length - first_kept > 1 &&
    (viewport_width < SINGLE_PANEL_BELOW_PX ||
      remaining_content_width({
        order: order.slice(first_kept),
        viewport_width,
        sidebar_width,
      }) < MIN_CONTENT_WIDTH_PX)
  ) {
    first_kept += 1;
  }

  return order.slice(0, first_kept);
}

export function use_side_panel_limit(
  entries: SidePanelEntry[],
  sidebar_width: number,
): void {
  const entries_ref = useRef(entries);
  const order_ref = useRef<SidePanelKind[]>([]);

  entries_ref.current = entries;

  const enforce = useCallback(() => {
    const open = entries_ref.current.filter((entry) => entry.is_open);

    order_ref.current = opening_order(
      order_ref.current,
      open.map((entry) => entry.kind),
    );

    const closing = panels_to_close({
      order: order_ref.current,
      viewport_width: window.innerWidth,
      sidebar_width,
    });

    for (const entry of open) {
      if (closing.includes(entry.kind)) entry.close();
    }
  }, [sidebar_width]);

  const open_key = entries
    .filter((entry) => entry.is_open)
    .map((entry) => entry.kind)
    .join(" ");

  useLayoutEffect(() => {
    enforce();
  }, [enforce, open_key]);

  useEffect(() => {
    window.addEventListener("resize", enforce);

    return () => window.removeEventListener("resize", enforce);
  }, [enforce]);
}
