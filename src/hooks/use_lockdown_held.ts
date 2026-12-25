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
import { useEffect, useSyncExternalStore } from "react";

import {
  LOCKDOWN_CHANGED_EVENT,
  cancel_lockdown_check,
  is_lockdown_held,
  subscribe_lockdown_hold,
} from "@/services/lockdown_pending";

export function use_lockdown_held(): boolean {
  return useSyncExternalStore(
    subscribe_lockdown_hold,
    is_lockdown_held,
    () => false,
  );
}

export function use_signed_out_lockdown_release(
  is_loading: boolean,
  is_authenticated: boolean,
): void {
  useEffect(() => {
    if (is_loading || is_authenticated) return;

    cancel_lockdown_check();
    window.dispatchEvent(
      new CustomEvent(LOCKDOWN_CHANGED_EVENT, { detail: { enabled: false } }),
    );
  }, [is_loading, is_authenticated]);
}
