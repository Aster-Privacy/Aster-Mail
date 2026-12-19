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
import { useLayoutEffect, useState, useSyncExternalStore } from "react";

// Keep the oldest visible request until it finishes. List recovery controls
// take precedence over passive notices. Layout cleanup also runs on Suspense hide.
const requests = new Map<symbol, boolean>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function owner() {
  for (const [id, priority] of requests) if (priority) return id;
  return requests.keys().next().value;
}

export function use_loading_slot(active: boolean, priority = false) {
  const [id] = useState(() => Symbol());
  const current = useSyncExternalStore(subscribe, owner, () => undefined);

  useLayoutEffect(() => {
    if (!active) return;
    requests.set(id, priority);
    listeners.forEach((notify) => notify());
    return () => {
      requests.delete(id);
      listeners.forEach((notify) => notify());
    };
  }, [active, id, priority]);

  return active && current === id;
}
