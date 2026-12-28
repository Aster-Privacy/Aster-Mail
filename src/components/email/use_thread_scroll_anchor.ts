//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { useCallback, useLayoutEffect, useRef, type RefObject } from "react";

const USER_INPUT_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"];

type ScrollEdge = "top" | "bottom";

type ScrollAnchor = { pane: HTMLElement; scroll_top: number } & (
  | { kind: "message"; view_top: number }
  | { kind: ScrollEdge }
);

interface ThreadScrollAnchorParams {
  root_ref: RefObject<HTMLElement>;
  target_ref: RefObject<HTMLElement>;
  find_pane: (el: HTMLElement) => HTMLElement | null;
  place_at: (pane: HTMLElement, top: number) => void;
}

export function resolve_open_scroll_top(
  pane: HTMLElement,
  target: HTMLElement,
): number {
  const rect = target.getBoundingClientRect();
  const offset =
    pane.scrollTop + rect.top - pane.getBoundingClientRect().top;
  const fits = offset + rect.height <= pane.clientHeight;

  return fits || offset < pane.clientHeight / 2 ? 0 : offset;
}

function view_top_of(pane: HTMLElement, target: HTMLElement): number {
  return (
    target.getBoundingClientRect().top - pane.getBoundingClientRect().top
  );
}

function was_scrolled_by_reader(pane: HTMLElement, scroll_top: number): boolean {
  if (Math.abs(pane.scrollTop - scroll_top) <= 1) return false;

  const clamped =
    pane.scrollTop < scroll_top &&
    pane.scrollTop >= pane.scrollHeight - pane.clientHeight - 1;

  return !clamped;
}

export function use_thread_scroll_anchor({
  root_ref,
  target_ref,
  find_pane,
  place_at,
}: ThreadScrollAnchorParams) {
  const anchor_ref = useRef<ScrollAnchor | null>(null);

  const release_anchor = useCallback(() => {
    if (!anchor_ref.current) return;
    anchor_ref.current.pane.style.overflowAnchor = "";
    anchor_ref.current = null;
  }, []);

  const set_anchor = useCallback((anchor: ScrollAnchor) => {
    anchor.pane.style.overflowAnchor = "none";
    anchor_ref.current = anchor;
  }, []);

  const anchor_to_message = useCallback(
    (pane: HTMLElement, target: HTMLElement) => {
      set_anchor({
        kind: "message",
        pane,
        scroll_top: pane.scrollTop,
        view_top: view_top_of(pane, target),
      });
    },
    [set_anchor],
  );

  const anchor_to_edge = useCallback(
    (pane: HTMLElement, edge: ScrollEdge) => {
      pane.scrollTop = edge === "top" ? 0 : pane.scrollHeight;
      set_anchor({ kind: edge, pane, scroll_top: pane.scrollTop });
    },
    [set_anchor],
  );

  useLayoutEffect(() => {
    const root = root_ref.current;
    const pane = root ? find_pane(root) : null;

    if (!root || !pane || typeof ResizeObserver === "undefined") return;

    const hold = () => {
      const anchor = anchor_ref.current;

      if (!anchor) return;

      if (was_scrolled_by_reader(pane, anchor.scroll_top)) {
        release_anchor();

        return;
      }

      if (anchor.kind !== "message") {
        anchor_to_edge(pane, anchor.kind);

        return;
      }

      const target = target_ref.current;

      if (!target) return;

      const open_top = resolve_open_scroll_top(pane, target);
      const top =
        pane.scrollTop === 0 && open_top > 0
          ? open_top
          : pane.scrollTop + view_top_of(pane, target) - anchor.view_top;

      place_at(pane, Math.max(0, top));
      anchor_to_message(pane, target);
    };

    const observer = new ResizeObserver(hold);

    observer.observe(root);
    if (pane.firstElementChild && pane.firstElementChild !== root) {
      observer.observe(pane.firstElementChild);
    }
    USER_INPUT_EVENTS.forEach((name) =>
      pane.addEventListener(name, release_anchor, { passive: true }),
    );

    return () => {
      observer.disconnect();
      release_anchor();
      USER_INPUT_EVENTS.forEach((name) =>
        pane.removeEventListener(name, release_anchor),
      );
    };
  }, [
    root_ref,
    target_ref,
    find_pane,
    place_at,
    anchor_to_message,
    anchor_to_edge,
    release_anchor,
  ]);

  return { anchor_to_message, anchor_to_edge, release_anchor };
}
