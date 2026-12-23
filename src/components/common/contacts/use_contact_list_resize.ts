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
import type { KeyboardEvent, PointerEvent, RefObject } from "react";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const STORAGE_KEY = "aster_contact_list_width";
export const MIN_CONTACT_LIST_WIDTH = 340;
export const MIN_CONTACT_DETAIL_WIDTH = 380;
export const DEFAULT_CONTACT_LIST_WIDTH = 520;
const KEYBOARD_STEP = 24;

export function clamp_contact_list_width(
  width: number,
  container_width: number,
): number {
  const max_allowed = Math.max(
    MIN_CONTACT_LIST_WIDTH,
    container_width - MIN_CONTACT_DETAIL_WIDTH,
  );

  return Math.round(
    Math.max(MIN_CONTACT_LIST_WIDTH, Math.min(width, max_allowed)),
  );
}

function read_saved_width(): number {
  try {
    const raw = Number(localStorage.getItem(STORAGE_KEY));

    return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_CONTACT_LIST_WIDTH;
  } catch {
    return DEFAULT_CONTACT_LIST_WIDTH;
  }
}

function save_width(width: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(width));
  } catch {
    return;
  }
}

export function use_contact_list_resize(
  container_ref: RefObject<HTMLDivElement | null>,
) {
  const [preferred, set_preferred] = useState(read_saved_width);
  const [container_width, set_container_width] = useState(0);
  const stop_drag_ref = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const el = container_ref.current;

    if (!el) return;
    set_container_width(el.clientWidth);
    const observer = new ResizeObserver(() =>
      set_container_width(el.clientWidth),
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [container_ref]);

  const width =
    container_width > 0
      ? clamp_contact_list_width(preferred, container_width)
      : preferred;

  const is_rtl = useCallback(() => {
    const el = container_ref.current;

    return !!el && getComputedStyle(el).direction === "rtl";
  }, [container_ref]);

  const handle_pointer_down = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const el = container_ref.current;

      if (!el || event.button !== 0) return;
      event.preventDefault();
      stop_drag_ref.current?.();
      const handle = event.currentTarget;
      const pane = el.querySelector<HTMLElement>(".contact_list_pane");
      const rect = el.getBoundingClientRect();
      const available_width = el.clientWidth;
      const rtl = is_rtl();
      let latest = width;
      let has_moved = false;
      let frame = 0;

      const apply_width = () => {
        frame = 0;
        if (pane) pane.style.width = `${latest}px`;
      };
      const on_move = (move: globalThis.PointerEvent) => {
        const raw = rtl ? rect.right - move.clientX : move.clientX - rect.left;

        latest = clamp_contact_list_width(raw, available_width);
        has_moved = true;
        if (!frame) frame = requestAnimationFrame(apply_width);
      };
      const stop_drag = () => {
        stop_drag_ref.current = null;
        cancelAnimationFrame(frame);
        handle.removeEventListener("pointermove", on_move);
        handle.removeEventListener("pointerup", on_up);
        handle.removeEventListener("pointercancel", on_up);
        delete handle.dataset.dragging;
        document.body.style.removeProperty("cursor");
        document.body.style.removeProperty("user-select");
      };
      const on_up = () => {
        stop_drag();
        if (!has_moved) return;
        el.style.setProperty("--contact_list_width", `${latest}px`);
        pane?.style.removeProperty("width");
        set_preferred(latest);
        save_width(latest);
      };

      stop_drag_ref.current = stop_drag;
      handle.setPointerCapture(event.pointerId);
      handle.dataset.dragging = "true";
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      handle.addEventListener("pointermove", on_move);
      handle.addEventListener("pointerup", on_up);
      handle.addEventListener("pointercancel", on_up);
    },
    [container_ref, is_rtl, width],
  );

  const handle_key_down = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const grow = (event.key === "ArrowRight") !== is_rtl();
      const next = clamp_contact_list_width(
        width + (grow ? KEYBOARD_STEP : -KEYBOARD_STEP),
        container_width || width + MIN_CONTACT_DETAIL_WIDTH,
      );

      set_preferred(next);
      save_width(next);
    },
    [container_width, is_rtl, width],
  );

  const handle_reset = useCallback(() => {
    set_preferred(DEFAULT_CONTACT_LIST_WIDTH);
    save_width(DEFAULT_CONTACT_LIST_WIDTH);
  }, []);

  useEffect(() => () => stop_drag_ref.current?.(), []);

  return {
    width,
    handle_pointer_down,
    handle_key_down,
    handle_reset,
  };
}
