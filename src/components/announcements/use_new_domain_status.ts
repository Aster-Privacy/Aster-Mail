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
  needs_new_domain_check,
  type NewDomainStatus,
  type NewDomainSyncedSeen,
} from "./new_domain_state";

import { use_preferences_optional } from "@/contexts/preferences_context";
import { load_primary_address_eligibility } from "@/services/api/primary_address";

const empty_status: NewDomainStatus = {
  user_id: null,
  is_loaded: false,
  eligibility: null,
};

let current = empty_status;
const listeners = new Set<() => void>();

function publish(next: NewDomainStatus) {
  current = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function reset_new_domain_status(): void {
  publish(empty_status);
}

export async function load_new_domain_status(user_id: string): Promise<void> {
  if (current.user_id === user_id) return;

  const request: NewDomainStatus = {
    user_id,
    is_loaded: false,
    eligibility: null,
  };

  publish(request);

  const { data } = await load_primary_address_eligibility();

  if (current !== request) return;

  publish({ user_id, is_loaded: true, eligibility: data ?? null });
}

export function use_new_domain_status(user_id: string | null): NewDomainStatus {
  const status = useSyncExternalStore(
    subscribe,
    () => current,
    () => empty_status,
  );

  useEffect(() => {
    if (!user_id) {
      if (current.user_id) reset_new_domain_status();

      return;
    }
    if (needs_new_domain_check(user_id)) void load_new_domain_status(user_id);
  }, [user_id]);

  return status;
}

export function use_new_domain_synced_seen(): NewDomainSyncedSeen {
  const context = use_preferences_optional();

  return {
    is_loaded:
      context?.has_loaded_from_server === true ||
      context?.preferences_locked === true,
    seen: context?.preferences.new_domain_announcement_seen === true,
  };
}
