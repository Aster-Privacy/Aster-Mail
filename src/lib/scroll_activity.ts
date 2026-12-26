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
export const SCROLL_IDLE_MS = 800;

export function install_scroll_activity(target: Document = document) {
  const timers = new Map<Element, ReturnType<typeof setTimeout>>();

  const on_scroll = (event: Event) => {
    const element =
      event.target instanceof Element ? event.target : target.documentElement;

    clearTimeout(timers.get(element));
    element.setAttribute("data-scrolling", "");
    timers.set(
      element,
      setTimeout(() => {
        element.removeAttribute("data-scrolling");
        timers.delete(element);
      }, SCROLL_IDLE_MS),
    );
  };

  target.addEventListener("scroll", on_scroll, {
    capture: true,
    passive: true,
  });

  return () => {
    target.removeEventListener("scroll", on_scroll, { capture: true });
    timers.forEach((timer, element) => {
      clearTimeout(timer);
      element.removeAttribute("data-scrolling");
    });
    timers.clear();
  };
}
