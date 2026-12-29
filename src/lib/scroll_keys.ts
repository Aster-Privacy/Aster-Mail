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
const SCROLL_KEYS = new Set(["Home", "End", "PageUp", "PageDown"]);

const PAGE_FRACTION = 0.875;

const OWNS_KEYS_SELECTOR =
  'input, textarea, select, audio, video, [contenteditable="true"], [data-compose-root], [role="menu"], [role="menubar"], [role="listbox"], [role="slider"], [role="tablist"], [role="radiogroup"], [role="combobox"], [role="spinbutton"], [role="separator"]';

export function is_scroll_key(e: KeyboardEvent): boolean {
  return (
    SCROLL_KEYS.has(e.key) &&
    !e.defaultPrevented &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !e.shiftKey
  );
}

function is_scrollable(element: Element): boolean {
  if (element.scrollHeight <= element.clientHeight) return false;

  const overflow = getComputedStyle(element).overflowY;

  return overflow === "auto" || overflow === "scroll";
}

function scrollable_ancestor(origin: Element | null): Element | null {
  let current = origin;

  while (current && current !== document.body) {
    if (is_scrollable(current)) return current;
    current = current.parentElement;
  }

  return null;
}

function region_scroller(region: "list" | "message"): Element | null {
  const candidates = document.querySelectorAll(`[data-key-scroll="${region}"]`);

  return Array.from(candidates).find(is_scrollable) ?? null;
}

export function find_scroll_target(origin: Element | null): Element | null {
  const near = scrollable_ancestor(origin);

  if (near) return near;

  const in_message = !!origin?.closest("[data-reading-pane]");
  const first = in_message ? "message" : "list";
  const second = in_message ? "list" : "message";

  return region_scroller(first) ?? region_scroller(second);
}

export function scroll_with_key(
  e: KeyboardEvent,
  origin: Element | null,
): boolean {
  if (origin?.closest(OWNS_KEYS_SELECTOR)) return false;

  const target = find_scroll_target(origin);

  if (!target) return false;

  const page = Math.round(target.clientHeight * PAGE_FRACTION);
  const limit = target.scrollHeight;
  const next =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? limit
        : target.scrollTop + (e.key === "PageDown" ? page : -page);

  e.preventDefault();
  target.scrollTop = Math.max(0, Math.min(limit, next));

  return true;
}
