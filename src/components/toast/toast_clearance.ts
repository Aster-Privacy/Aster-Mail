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
import type { ResolvedToastPosition } from "@aster/ui";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { resolve_toast_layout } from "@aster/ui";

export interface ClearRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export type ObstacleKind = "bar" | "field" | "card";

export interface ToastObstacle extends ClearRect {
  kind: ObstacleKind;
}

export interface ToastEdge {
  is_top: boolean;
  inset: number;
}

interface Size {
  width: number;
  height: number;
}

export const TOAST_RANK = 10;
export const UPDATE_CARD_RANK = 4;
export const SANDBOX_NOTICE_RANK = 3;

const CLEAR_GAP_PX = 8;
const TOP_INSET_PX = 12;
const BOTTOM_INSET_PX = 24;
const MAX_REACH = 0.6;
const FALLBACK_SIZE: Size = { width: 320, height: 44 };
const RECHECK_MS = 100;

const BAR_SELECTOR = [
  '[data-toast-clear="bar"]',
  ".aster_modal_actions",
  ".calendar_fab",
  ".calendar_form_body ~ div",
].join(",");

const CONTROL_ROW_SELECTOR = [
  '[data-toast-clear="controls"]',
  "[data-calendar-toolbar]",
  "[data-inbox-toolbar]",
  "[data-mobile-header-chrome]",
].join(",");

const CONTROL_SELECTOR =
  'button, a[href], input, [role="button"], [role="combobox"]';

const FIELD_SELECTOR = [
  "button",
  "input",
  "textarea",
  '[role="combobox"]',
  '[contenteditable="true"]',
]
  .map((control) => `[role="dialog"] ${control}`)
  .join(",");

const CARD_SELECTOR = [
  '[data-toast-clear="card"]',
  ".aster_popup_card",
  '[role="alertdialog"]',
  "[data-compose-root]:not([data-inline-reply-composer])",
  ".fixed.inset-x-0.bottom-0.rounded-t-2xl",
].join(",");

const TOAST_BOX_SELECTOR =
  '[data-toast-box], .aster_simple_toast_host > [role="status"]';

function base_inset(is_top: boolean): number {
  return is_top ? TOP_INSET_PX : BOTTOM_INSET_PX;
}

export function clear_inset(
  is_top: boolean,
  size: Size,
  obstacles: ClearRect[],
  viewport: Size,
): number | null {
  const left = (viewport.width - size.width) / 2;
  const right = left + size.width;
  const in_column = obstacles.filter(
    (rect) => rect.left < right && rect.right > left,
  );
  let inset = base_inset(is_top);

  for (let step = 0; step <= in_column.length; step += 1) {
    const near = inset - CLEAR_GAP_PX;
    const far = inset + size.height + CLEAR_GAP_PX;
    const hit = in_column.find((rect) => {
      const start = is_top ? rect.top : viewport.height - rect.bottom;
      const end = is_top ? rect.bottom : viewport.height - rect.top;

      return start < far && end > near;
    });

    if (!hit) {
      return inset + size.height <= viewport.height * MAX_REACH ? inset : null;
    }

    inset =
      Math.ceil(is_top ? hit.bottom : viewport.height - hit.top) + CLEAR_GAP_PX;
  }

  return null;
}

export function resolve_clear_edge(
  is_top: boolean,
  size: Size,
  obstacles: ToastObstacle[],
  viewport: Size,
): ToastEdge {
  const fields = obstacles.filter((obstacle) => obstacle.kind !== "card");
  const bars = fields.filter((obstacle) => obstacle.kind === "bar");

  for (const group of [obstacles, fields, bars]) {
    for (const edge of [is_top, !is_top]) {
      const inset = clear_inset(edge, size, group, viewport);

      if (inset !== null) return { is_top: edge, inset };
    }
  }

  return { is_top, inset: base_inset(is_top) };
}

function visible_rect(node: Element, viewport: Size): ClearRect | null {
  const rect = node.getBoundingClientRect();

  if (rect.width <= 0 || rect.height <= 0) return null;
  if (rect.bottom <= 0 || rect.top >= viewport.height) return null;
  if (rect.right <= 0 || rect.left >= viewport.width) return null;
  if (getComputedStyle(node).visibility === "hidden") return null;

  return {
    left: rect.left,
    right: rect.right,
    top: rect.top,
    bottom: rect.bottom,
  };
}

function collect_obstacles(rank: number, viewport: Size): ToastObstacle[] {
  const found: ToastObstacle[] = [];
  const add = (node: Element, kind: ObstacleKind) => {
    const own_rank = Number(node.getAttribute("data-toast-rank") ?? 0);

    if (own_rank >= rank) return;
    const rect = visible_rect(node, viewport);

    if (rect) found.push({ ...rect, kind });
  };

  document.querySelectorAll(BAR_SELECTOR).forEach((node) => add(node, "bar"));
  document
    .querySelectorAll(CONTROL_ROW_SELECTOR)
    .forEach((row) =>
      row
        .querySelectorAll(CONTROL_SELECTOR)
        .forEach((node) => add(node, "bar")),
    );
  document
    .querySelectorAll(FIELD_SELECTOR)
    .forEach((node) => add(node, "field"));
  document.querySelectorAll(CARD_SELECTOR).forEach((node) => add(node, "card"));

  return found;
}

function measure_boxes(selector: string): Size {
  let width = 0;
  let height = 0;

  document.querySelectorAll<HTMLElement>(selector).forEach((node) => {
    if (node.offsetHeight <= 0) return;
    width = Math.max(width, node.offsetWidth);
    height += node.offsetHeight + (height > 0 ? CLEAR_GAP_PX : 0);
  });

  return width > 0 && height > 0 ? { width, height } : FALLBACK_SIZE;
}

function watch_layout(check: () => void): () => void {
  let timer: number | null = null;
  let last_check = 0;

  const run = () => {
    timer = null;
    last_check = performance.now();
    check();
  };
  const schedule = () => {
    if (timer !== null) return;
    const wait = RECHECK_MS - (performance.now() - last_check);

    timer = window.setTimeout(run, Math.max(0, wait));
  };
  const observer =
    typeof MutationObserver === "undefined"
      ? null
      : new MutationObserver(schedule);

  observer?.observe(document.body, {
    attributes: true,
    attributeFilter: ["class", "style", "data-state", "hidden"],
    childList: true,
    subtree: true,
  });
  window.addEventListener("resize", schedule);
  document.addEventListener("transitionend", schedule, true);
  document.addEventListener("animationend", schedule, true);

  return () => {
    if (timer !== null) window.clearTimeout(timer);
    observer?.disconnect();
    window.removeEventListener("resize", schedule);
    document.removeEventListener("transitionend", schedule, true);
    document.removeEventListener("animationend", schedule, true);
  };
}

export function use_clear_placement(
  placement: ResolvedToastPosition,
  active: boolean,
  rank = TOAST_RANK,
  box_selector = TOAST_BOX_SELECTOR,
): ResolvedToastPosition {
  const wants_top = placement.is_top;
  const [found, set_found] = useState<
    (ToastEdge & { for_top: boolean }) | null
  >(null);
  const check_ref = useRef<() => void>(() => undefined);

  check_ref.current = () => {
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const next = resolve_clear_edge(
      wants_top,
      measure_boxes(box_selector),
      collect_obstacles(rank, viewport),
      viewport,
    );

    set_found((current) =>
      current &&
      current.for_top === wants_top &&
      current.is_top === next.is_top &&
      current.inset === next.inset
        ? current
        : { ...next, for_top: wants_top },
    );
  };

  useLayoutEffect(() => {
    if (active) check_ref.current();
  }, [active, wants_top]);

  useEffect(() => {
    if (!active) return;

    return watch_layout(() => check_ref.current());
  }, [active]);

  if (!found || found.for_top !== wants_top) return placement;

  const is_moved =
    found.is_top !== wants_top || found.inset !== base_inset(found.is_top);

  if (!is_moved) return placement;

  const edge = resolve_toast_layout(found.is_top ? "top" : "bottom");

  return {
    ...edge,
    layout: {
      ...edge.layout,
      anchor: placement.layout.anchor,
      style:
        found.inset === base_inset(found.is_top)
          ? edge.layout.style
          : found.is_top
            ? { top: `${found.inset}px` }
            : { bottom: `${found.inset}px` },
    },
  };
}
