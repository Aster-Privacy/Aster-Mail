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
const HIGHLIGHT_ID = "settings-target-highlight";
const HIGHLIGHT_DURATION_MS = 1600;
const HIGHLIGHT_COLOR =
  "color-mix(in srgb, var(--accent-color, #3b82f6) 20%, var(--settings-surface, var(--bg-primary)))";

export function flash_settings_row(row: HTMLElement): void {
  if (typeof row.animate !== "function") return;

  if (typeof row.getAnimations === "function") {
    row
      .getAnimations()
      .filter((animation) => animation.id === HIGHLIGHT_ID)
      .forEach((animation) => animation.cancel());
  }

  if (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("reduce-motion")
  ) {
    return;
  }

  const animation = row.animate(
    [
      { backgroundColor: HIGHLIGHT_COLOR, offset: 0 },
      { backgroundColor: HIGHLIGHT_COLOR, offset: 0.5 },
      {
        backgroundColor: getComputedStyle(row).backgroundColor,
        offset: 1,
      },
    ],
    { duration: HIGHLIGHT_DURATION_MS, easing: "ease-out" },
  );

  if (animation) animation.id = HIGHLIGHT_ID;
}
