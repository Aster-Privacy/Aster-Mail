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

export type ComposeShellMode = "minimized" | "expanded" | "docked";

export const WINDOW_WIDTH = 700;
export const WINDOW_WIDTH_MINIMIZED = 320;
export const WINDOW_HEIGHT_NORMAL = 600;
export const WINDOW_EDGE_GAP = 48;
export const DOCKED_MIN_WIDTH = 640;

export function docked_size_limits(panel_inset: number): {
  maxWidth: string;
  maxHeight: string;
} {
  return {
    maxWidth: `calc(100vw - ${WINDOW_EDGE_GAP + panel_inset}px)`,
    maxHeight: "calc(100dvh - 16px)",
  };
}

export function compose_shell_mode(
  is_minimized: boolean,
  is_expanded: boolean,
): ComposeShellMode {
  if (is_minimized) {
    return "minimized";
  }

  if (is_expanded) {
    return "expanded";
  }

  return "docked";
}

export function shows_expanded_backdrop(
  is_minimized: boolean,
  is_expanded: boolean,
): boolean {
  return compose_shell_mode(is_minimized, is_expanded) === "expanded";
}
