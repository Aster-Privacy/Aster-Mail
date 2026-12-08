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
import { useSyncExternalStore } from "react";

const MINUTE_MS = 60_000;

const listeners = new Set<() => void>();

let current_minute = Math.floor(Date.now() / MINUTE_MS);

let timer: ReturnType<typeof setTimeout> | null = null;

function refresh_minute(): void {
  const next = Math.floor(Date.now() / MINUTE_MS);

  if (next === current_minute) return;
  current_minute = next;
  listeners.forEach((listener) => listener());
}

function schedule_next(): void {
  const delay = MINUTE_MS - (Date.now() % MINUTE_MS) + 50;

  timer = setTimeout(() => {
    refresh_minute();
    schedule_next();
  }, delay);
}

function on_visibility_change(): void {
  if (document.visibilityState === "visible") refresh_minute();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    refresh_minute();
    schedule_next();
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", on_visibility_change);
    }
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      if (timer) clearTimeout(timer);
      timer = null;
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", on_visibility_change);
      }
    }
  };
}

function subscribe_idle(): () => void {
  return () => {};
}

function read_minute(): number {
  return current_minute;
}

export function use_minute_clock(active: boolean): number {
  return useSyncExternalStore(
    active ? subscribe : subscribe_idle,
    read_minute,
    read_minute,
  );
}
