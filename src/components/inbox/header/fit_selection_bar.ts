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
export const FIT_STEPS = 6;

export function fit_selection_bar(bar: HTMLElement): number {
  const label = bar.querySelector<HTMLElement>("[data-page-count]");

  if (label) {
    label.style.position = "";
    label.style.visibility = "";
  }

  for (let step = 0; step <= FIT_STEPS; step += 1) {
    bar.dataset.fit = Array.from({ length: step }, (_, index) =>
      String(index + 1),
    ).join(" ");

    if (bar.scrollWidth <= bar.clientWidth) return step;
  }

  return FIT_STEPS;
}
