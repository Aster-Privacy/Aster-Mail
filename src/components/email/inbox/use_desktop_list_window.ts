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
import type { MobileListWindow } from "@/components/mobile/list_window";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  MOBILE_WINDOW_MIN_ROWS,
  average_measured_height,
  compute_mobile_list_window,
  full_list_window,
} from "@/components/mobile/list_window";

export const DESKTOP_WINDOW_MIN_ENTRIES = MOBILE_WINDOW_MIN_ROWS;

interface DesktopListWindowOptions {
  entries_count: number;
  scroller: HTMLElement | null;
  enabled: boolean;
  reset_key: string;
}

export interface DesktopListWindow {
  window: MobileListWindow;
  windowing: boolean;
  anchor_ref: (node: HTMLElement | null) => void;
  measure_ref: (index: number) => (node: HTMLElement | null) => void;
  offset_of: (index: number) => number;
  reveal: (index: number) => void;
}

function same_window(a: MobileListWindow, b: MobileListWindow): boolean {
  return (
    a.start === b.start &&
    a.end === b.end &&
    a.top_pad === b.top_pad &&
    a.bottom_pad === b.bottom_pad
  );
}

export function use_desktop_list_window({
  entries_count,
  scroller,
  enabled,
  reset_key,
}: DesktopListWindowOptions): DesktopListWindow {
  const windowing = enabled && entries_count > DESKTOP_WINDOW_MIN_ENTRIES;
  const heights_ref = useRef<number[]>([]);
  const anchor_node_ref = useRef<HTMLElement | null>(null);
  const measure_refs_ref = useRef(
    new Map<number, (node: HTMLElement | null) => void>(),
  );
  const observed_ref = useRef(new Map<number, HTMLElement>());
  const frame_ref = useRef<number | null>(null);
  const [list_window, set_list_window] = useState<MobileListWindow>(() =>
    full_list_window(entries_count),
  );
  const reset_key_ref = useRef(reset_key);

  if (reset_key_ref.current !== reset_key) {
    reset_key_ref.current = reset_key;
    heights_ref.current = [];
  }

  const list_offset = useCallback((): number => {
    const anchor = anchor_node_ref.current;

    if (!anchor || !scroller) return 0;

    let top = 0;
    let node: Element | null = anchor;

    while (node instanceof HTMLElement && node !== scroller) {
      top += node.offsetTop;
      node = node.offsetParent;
    }

    return top;
  }, [scroller]);

  const compute = useCallback((): MobileListWindow => {
    if (!windowing || !scroller) return full_list_window(entries_count);

    return compute_mobile_list_window({
      total: entries_count,
      scroll_top: scroller.scrollTop - list_offset(),
      viewport_height: scroller.clientHeight,
      average_height: average_measured_height(heights_ref.current),
      measured: heights_ref.current,
    });
  }, [windowing, scroller, entries_count, list_offset]);

  const recompute = useCallback(() => {
    const next = compute();

    set_list_window((prev) => (same_window(prev, next) ? prev : next));
  }, [compute]);

  const schedule = useCallback(() => {
    if (frame_ref.current !== null) return;
    frame_ref.current = requestAnimationFrame(() => {
      frame_ref.current = null;
      recompute();
    });
  }, [recompute]);

  useEffect(() => {
    recompute();
  }, [recompute, reset_key]);

  useEffect(() => {
    if (!windowing || !scroller) return;

    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [windowing, scroller, schedule]);

  useEffect(
    () => () => {
      if (frame_ref.current !== null) cancelAnimationFrame(frame_ref.current);
    },
    [],
  );

  const resize_observer_ref = useRef<ResizeObserver | null>(null);

  const record = useCallback((index: number, node: HTMLElement): boolean => {
    const height = node.offsetHeight;

    if (!height || heights_ref.current[index] === height) return false;
    heights_ref.current[index] = height;

    return true;
  }, []);

  useEffect(() => {
    if (!windowing || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      let changed = false;

      for (const [index, node] of observed_ref.current) {
        if (record(index, node)) changed = true;
      }
      if (changed) schedule();
    });

    resize_observer_ref.current = observer;
    for (const node of observed_ref.current.values()) observer.observe(node);

    return () => {
      observer.disconnect();
      resize_observer_ref.current = null;
    };
  }, [windowing, record, schedule]);

  const record_ref = useRef(record);
  const schedule_ref = useRef(schedule);

  record_ref.current = record;
  schedule_ref.current = schedule;

  const measure_ref = useCallback((index: number) => {
    const cached = measure_refs_ref.current.get(index);

    if (cached) return cached;

    const callback = (node: HTMLElement | null) => {
      const previous = observed_ref.current.get(index);

      if (previous && previous !== node) {
        resize_observer_ref.current?.unobserve(previous);
        observed_ref.current.delete(index);
      }
      if (!node) return;
      observed_ref.current.set(index, node);
      resize_observer_ref.current?.observe(node);
      if (record_ref.current(index, node)) schedule_ref.current();
    };

    measure_refs_ref.current.set(index, callback);

    return callback;
  }, []);

  const anchor_ref = useCallback((node: HTMLElement | null) => {
    anchor_node_ref.current = node;
  }, []);

  const offset_of = useCallback((index: number): number => {
    const heights = heights_ref.current;
    const fallback = average_measured_height(heights);
    let offset = 0;

    for (let i = 0; i < index; i++) {
      const height = heights[i];

      offset += height && height > 0 ? height : fallback;
    }

    return offset;
  }, []);

  const reveal = useCallback(
    (index: number) => {
      if (!windowing || !scroller) return;
      if (index >= list_window.start && index < list_window.end) return;

      const top = list_offset() + offset_of(index);

      scroller.scrollTop = Math.max(0, top - scroller.clientHeight / 3);
      recompute();
    },
    [windowing, scroller, list_window, list_offset, offset_of, recompute],
  );

  return {
    window: windowing ? list_window : full_list_window(entries_count),
    windowing,
    anchor_ref,
    measure_ref,
    offset_of,
    reveal,
  };
}
