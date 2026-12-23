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
import { useLayoutEffect, useState } from "react";

export interface LoadingToastAction {
  id: string;
  label: string;
  run: () => void;
}

export interface LoadingToastContent {
  kind: "page" | "list";
  label: string;
  spinner: boolean;
  stage?: string;
  actions?: LoadingToastAction[];
}

export interface LoadingToastRequest {
  due: boolean;
  priority?: boolean;
  content: LoadingToastContent;
}

const requests = new Map<symbol, LoadingToastRequest>();
const listeners = new Set<() => void>();
let snapshot: LoadingToastRequest[] = [];

function publish(): void {
  snapshot = Array.from(requests.values());
  listeners.forEach((notify) => notify());
}

export function subscribe_loading_toast(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function get_loading_toast_requests(): LoadingToastRequest[] {
  return snapshot;
}

export function use_loading_toast(request: LoadingToastRequest | null): void {
  const [id] = useState(() => Symbol());

  useLayoutEffect(() => {
    if (request) {
      requests.set(id, request);
      publish();
    } else if (requests.delete(id)) {
      publish();
    }
  });

  useLayoutEffect(
    () => () => {
      if (requests.delete(id)) publish();
    },
    [id],
  );
}
