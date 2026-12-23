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
import { useCallback, useEffect, useRef } from "react";

const HOVER_REST_MS = 90;
const SIBLING_REST_MS = 120;

interface SubTriggerPointerProps {
  onPointerMove?: (event: React.PointerEvent<HTMLDivElement>) => void;
  onPointerLeave?: (event: React.PointerEvent<HTMLDivElement>) => void;
}

function is_submenu_open(trigger: HTMLElement): boolean {
  return trigger.getAttribute("aria-expanded") === "true";
}

function watch_sibling_rest(trigger: HTMLElement): () => void {
  const menu = trigger.closest<HTMLElement>("[role='menu']");

  if (!menu || !is_submenu_open(trigger)) return () => {};

  let timer: number | undefined;

  const cancel = () => window.clearTimeout(timer);

  const stop = () => {
    cancel();
    menu.removeEventListener("pointermove", handle_move);
    menu.removeEventListener("pointerleave", cancel);
  };

  const handle_move = (event: PointerEvent) => {
    cancel();
    if (!is_submenu_open(trigger)) {
      stop();

      return;
    }

    const item = (event.target as Element).closest<HTMLElement>(
      "[role^='menuitem']",
    );

    if (!item || item === trigger) return;

    timer = window.setTimeout(() => {
      stop();
      if (!is_submenu_open(trigger)) return;
      const target = item.hasAttribute("data-disabled") ? menu : item;

      target.focus({ preventScroll: true });
    }, SIBLING_REST_MS);
  };

  menu.addEventListener("pointermove", handle_move);
  menu.addEventListener("pointerleave", cancel);

  return stop;
}

export function use_submenu_hover_intent({
  onPointerMove,
  onPointerLeave,
}: SubTriggerPointerProps) {
  const timer = useRef<number | null>(null);
  const stop_watching = useRef<(() => void) | null>(null);

  const clear = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    stop_watching.current?.();
    stop_watching.current = null;
  }, []);

  useEffect(() => clear, [clear]);

  return {
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event);
      if (event.pointerType !== "mouse") return;
      const trigger = event.currentTarget;

      clear();
      timer.current = window.setTimeout(() => {
        if (is_submenu_open(trigger)) return;
        if (trigger.hasAttribute("data-disabled")) return;
        trigger.click();
      }, HOVER_REST_MS);
    },
    onPointerLeave: (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(event);
      clear();
      if (event.pointerType !== "mouse") return;
      stop_watching.current = watch_sibling_rest(event.currentTarget);
    },
  };
}
