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
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { flushSync } from "react-dom";

export interface ToolbarFit {
  available_width: number;
  shown_width: number;
  button_width: number;
  gap: number;
  hidden_count: number;
  action_count: number;
}

export function count_hidden_actions({
  available_width,
  shown_width,
  button_width,
  gap,
  hidden_count,
  action_count,
}: ToolbarFit): number {
  if (available_width <= 0 || button_width <= 0) return 0;

  const step = button_width + gap;
  const missing = shown_width + hidden_count * step - available_width;

  if (missing <= 0.5) return 0;

  return Math.min(action_count, Math.ceil((missing - 0.5) / step));
}

function measure(
  bar: HTMLElement,
  button_width: number,
  hidden_count: number,
  action_count: number,
): number {
  const style = getComputedStyle(bar);
  const gap = parseFloat(style.columnGap) || 0;
  const padding =
    (parseFloat(style.paddingLeft) || 0) +
    (parseFloat(style.paddingRight) || 0);
  let shown_width = 0;
  let item_count = 0;

  for (const child of Array.from(bar.children) as HTMLElement[]) {
    const is_space = child.hasAttribute("data-toolbar-space");
    const width = is_space ? 0 : child.offsetWidth;

    if (!is_space && width === 0) continue;
    shown_width += width;
    item_count += 1;
  }

  return count_hidden_actions({
    available_width: bar.clientWidth - padding,
    shown_width: shown_width + Math.max(0, item_count - 1) * gap,
    button_width,
    gap,
    hidden_count,
    action_count,
  });
}

export function use_toolbar_fit(
  anchor_ref: RefObject<HTMLElement | null>,
  action_count: number,
  content_key: string,
): number {
  const [hidden_count, set_hidden_count] = useState(0);
  const hidden_ref = useRef(0);

  hidden_ref.current = Math.min(hidden_count, action_count);

  const next_count = useCallback((): number => {
    const anchor = anchor_ref.current;
    const bar = anchor?.parentElement;

    if (!anchor || !bar) return hidden_ref.current;

    return measure(bar, anchor.offsetWidth, hidden_ref.current, action_count);
  }, [anchor_ref, action_count]);

  useLayoutEffect(() => {
    set_hidden_count(next_count());
  }, [next_count, content_key]);

  useLayoutEffect(() => {
    const bar = anchor_ref.current?.parentElement;

    if (!bar || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      const count = next_count();

      if (count !== hidden_ref.current) {
        flushSync(() => set_hidden_count(count));
      }
    });

    observer.observe(bar);
    for (const child of Array.from(bar.children)) {
      if (!child.hasAttribute("data-toolbar-space")) observer.observe(child);
    }

    return () => observer.disconnect();
  }, [anchor_ref, next_count, content_key, hidden_count]);

  return hidden_ref.current;
}
