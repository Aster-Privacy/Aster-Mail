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
import { useLayoutEffect, useRef } from "react";

export interface HeldList<T> {
  value: T;
  is_held: boolean;
}

interface CommittedList<T> {
  scope_key: string;
  value: T;
}

export function use_held_list<T>(
  scope_key: string,
  live: T,
  is_ready: boolean,
  hold_same_scope = false,
): HeldList<T> {
  const committed_ref = useRef<CommittedList<T> | null>(null);

  useLayoutEffect(() => {
    if (is_ready) committed_ref.current = { scope_key, value: live };
  });

  const committed = committed_ref.current;

  if (
    is_ready ||
    !committed ||
    (committed.scope_key === scope_key && !hold_same_scope)
  ) {
    return { value: live, is_held: false };
  }

  return { value: committed.value, is_held: true };
}
