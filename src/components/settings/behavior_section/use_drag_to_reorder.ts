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
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";

const EDGE_SCROLL_ZONE_PX = 64;
const EDGE_SCROLL_STEP_PX = 12;
const DRAG_THRESHOLD_PX = 3;
const SETTLE_MS = 160;
const SETTLE_EASING = "cubic-bezier(0.2, 0, 0, 1)";

interface RowBox {
  row: HTMLElement;
  top: number;
  height: number;
}

interface UseDragToReorderOptions {
  order_key: string;
  should_animate: boolean;
  on_preview: (rows: HTMLElement[]) => void;
  on_drop: (from: number, to: number) => void;
}

function scroll_parent(element: HTMLElement | null): HTMLElement | null {
  let node = element?.parentElement ?? null;

  while (node) {
    if (
      node.scrollHeight > node.clientHeight &&
      /auto|scroll/.test(getComputedStyle(node).overflowY)
    ) {
      return node;
    }
    node = node.parentElement;
  }

  return null;
}

function ignore_next_click() {
  const swallow = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  window.addEventListener("click", swallow, { capture: true, once: true });
  window.setTimeout(
    () => window.removeEventListener("click", swallow, { capture: true }),
    0,
  );
}

function slide_from(row: HTMLElement, offset: number) {
  if (Math.abs(offset) < 1) return;
  row.animate?.(
    [{ transform: `translateY(${offset}px)` }, { transform: "none" }],
    { duration: SETTLE_MS, easing: SETTLE_EASING },
  );
}

function target_index(boxes: RowBox[], from: number, offset: number): number {
  const top = boxes[from].top + offset;
  const bottom = top + boxes[from].height;
  let to = from;

  while (to > 0 && top < boxes[to - 1].top + boxes[to - 1].height / 2) to -= 1;
  if (to !== from) return to;
  while (
    to < boxes.length - 1 &&
    bottom > boxes[to + 1].top + boxes[to + 1].height / 2
  )
    to += 1;

  return to;
}

export function use_drag_to_reorder({
  order_key,
  should_animate,
  on_preview,
  on_drop,
}: UseDragToReorderOptions) {
  const list_ref = useRef<HTMLDivElement>(null);
  const cancel_ref = useRef<(() => void) | null>(null);
  const tops_ref = useRef<Map<HTMLElement, number> | null>(null);
  const callbacks_ref = useRef({ on_preview, on_drop, should_animate });

  callbacks_ref.current = { on_preview, on_drop, should_animate };

  const remember_positions = useCallback((held?: HTMLElement, offset = 0) => {
    const rows = [...(list_ref.current?.children ?? [])] as HTMLElement[];

    tops_ref.current = new Map(
      held
        ? [[held, held.offsetTop + offset]]
        : rows.map((row) => [row, row.offsetTop]),
    );
  }, []);

  useLayoutEffect(() => {
    const tops = tops_ref.current;

    tops_ref.current = null;
    if (!tops) {
      cancel_ref.current?.();

      return;
    }
    if (!callbacks_ref.current.should_animate) return;
    tops.forEach((top, row) => slide_from(row, top - row.offsetTop));
  }, [order_key]);

  useEffect(() => () => cancel_ref.current?.(), []);

  const start_drag = useCallback(
    (index: number, start_y: number) => {
      const list = list_ref.current;

      if (!list || cancel_ref.current) return;
      const boxes: RowBox[] = ([...list.children] as HTMLElement[]).map(
        (row) => ({ row, top: row.offsetTop, height: row.offsetHeight }),
      );
      const held = boxes[index].row;
      const next = boxes[index + 1] ?? boxes[index];
      const previous = boxes[index + 1] ? boxes[index] : boxes[index - 1];
      const gap = previous
        ? Math.max(0, next.top - previous.top - previous.height)
        : 0;
      const shift = boxes[index].height + gap;
      const scroller = scroll_parent(list);
      const start_scroll = scroller?.scrollTop ?? 0;
      const highest = boxes[0].top - boxes[index].top;
      const last = boxes[boxes.length - 1];
      const lowest =
        last.top + last.height - boxes[index].top - boxes[index].height;
      let pointer_y = start_y;
      let offset = 0;
      let to = index;
      let has_moved = false;
      let frame = 0;

      const paint = () => {
        frame = requestAnimationFrame(paint);
        if (!has_moved) return;

        if (scroller) {
          const box = scroller.getBoundingClientRect();

          if (pointer_y < box.top + EDGE_SCROLL_ZONE_PX) {
            scroller.scrollTop -= EDGE_SCROLL_STEP_PX;
          } else if (pointer_y > box.bottom - EDGE_SCROLL_ZONE_PX) {
            scroller.scrollTop += EDGE_SCROLL_STEP_PX;
          }
        }

        const scrolled = (scroller?.scrollTop ?? 0) - start_scroll;
        const next_offset = Math.min(
          lowest,
          Math.max(highest, pointer_y - start_y + scrolled),
        );

        if (next_offset === offset) return;
        offset = next_offset;
        held.style.transform = `translateY(${offset}px)`;

        const next_to = target_index(boxes, index, offset);

        if (next_to === to) return;
        to = next_to;
        boxes.forEach(({ row }, position) => {
          if (position === index) return;
          const moves_up = position > index && position <= to;
          const moves_down = position < index && position >= to;

          row.style.transform = moves_up
            ? `translateY(${-shift}px)`
            : moves_down
              ? `translateY(${shift}px)`
              : "";
        });
        const preview = boxes.map(({ row }) => row);

        preview.splice(to, 0, ...preview.splice(index, 1));
        callbacks_ref.current.on_preview(preview);
      };

      const finish = (should_drop: boolean) => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", on_move);
        window.removeEventListener("pointerup", on_up);
        window.removeEventListener("pointercancel", on_cancel);
        window.removeEventListener("keydown", on_key, true);
        cancel_ref.current = null;
        delete list.dataset.dragging;
        delete held.dataset.dragging;
        if (should_drop && to !== index) remember_positions(held, offset);
        boxes.forEach(({ row }) => {
          row.style.transform = "";
        });

        if (should_drop && to !== index) {
          callbacks_ref.current.on_drop(index, to);

          return;
        }
        callbacks_ref.current.on_preview(boxes.map(({ row }) => row));
        if (callbacks_ref.current.should_animate) slide_from(held, offset);
      };
      const on_move = (event: PointerEvent) => {
        event.preventDefault();
        pointer_y = event.clientY;
        if (has_moved || Math.abs(pointer_y - start_y) < DRAG_THRESHOLD_PX)
          return;
        has_moved = true;
        list.dataset.dragging = "true";
        held.dataset.dragging = "true";
      };
      const on_up = () => {
        if (has_moved) ignore_next_click();
        finish(true);
      };
      const on_cancel = () => finish(false);
      const on_key = (event: KeyboardEvent) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        finish(false);
      };

      cancel_ref.current = on_cancel;
      frame = requestAnimationFrame(paint);
      window.addEventListener("pointermove", on_move, { passive: false });
      window.addEventListener("pointerup", on_up);
      window.addEventListener("pointercancel", on_cancel);
      window.addEventListener("keydown", on_key, true);
    },
    [remember_positions],
  );

  return { list_ref, start_drag, remember_positions };
}
