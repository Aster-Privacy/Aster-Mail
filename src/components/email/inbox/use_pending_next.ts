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
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

export const LIST_REQUEST_MORE_EVENT = "astermail:list-request-more";

let more_rows_flag = false;
const more_rows_listeners = new Set<() => void>();

export function more_rows_available(): boolean {
  return more_rows_flag;
}

export function set_more_rows_available(value: boolean): void {
  if (more_rows_flag === value) return;
  more_rows_flag = value;
  more_rows_listeners.forEach((listener) => listener());
}

function subscribe_more_rows(listener: () => void): () => void {
  more_rows_listeners.add(listener);

  return () => {
    more_rows_listeners.delete(listener);
  };
}

export function use_more_rows_available(): boolean {
  return useSyncExternalStore(
    subscribe_more_rows,
    more_rows_available,
    () => false,
  );
}

export interface ListRequestMoreDetail {
  accepted: boolean;
}

export function request_more_rows(): boolean {
  const event = new CustomEvent<ListRequestMoreDetail>(
    LIST_REQUEST_MORE_EVENT,
    { detail: { accepted: false } },
  );

  window.dispatchEvent(event);

  return event.detail.accepted;
}

interface PendingNext {
  after: string;
  reset_key: string;
  run: (next_id: string) => void;
}

export function use_pending_next(
  ids: readonly string[],
  reset_key: string,
): (after: string, run: (next_id: string) => void) => void {
  const pending_ref = useRef<PendingNext | null>(null);
  const reset_key_ref = useRef(reset_key);

  reset_key_ref.current = reset_key;

  useEffect(() => {
    const pending = pending_ref.current;

    if (!pending) return;
    if (pending.reset_key !== reset_key) {
      pending_ref.current = null;

      return;
    }

    const index = ids.indexOf(pending.after);

    if (index === -1) {
      pending_ref.current = null;
    } else if (index < ids.length - 1) {
      pending_ref.current = null;
      pending.run(ids[index + 1]);
    }
  }, [ids, reset_key]);

  return useCallback((after: string, run: (next_id: string) => void) => {
    pending_ref.current = { after, reset_key: reset_key_ref.current, run };
  }, []);
}
