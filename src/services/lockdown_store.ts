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
import { api_client } from "@/services/api/client";
import { get_lockdown_status } from "@/services/api/lockdown";
import {
  LOCKDOWN_CHANGED_EVENT,
  lockdown_change_count,
  lockdown_values as lockdown_state,
  note_lockdown_applied,
} from "@/services/lockdown_pending";
import { apply_desktop_content_protection } from "@/native/desktop_content_protection";
import {
  safe_local_get,
  safe_local_keys,
  safe_local_set,
} from "@/lib/safe_storage";

const LS_KEY_PREFIX = "aster:lockdown:";
const LS_KEY = (account_id: string) => `${LS_KEY_PREFIX}${account_id}`;

export { LOCKDOWN_CHANGED_EVENT };

export function is_lockdown_enabled(account_id: string): boolean {
  if (!account_id) return false;
  if (lockdown_state.has(account_id)) return lockdown_state.get(account_id)!;

  return safe_local_get(LS_KEY(account_id)) === "1";
}

function apply_lockdown_value(account_id: string, enabled: boolean): void {
  lockdown_state.set(account_id, enabled);
  window.dispatchEvent(
    new CustomEvent(LOCKDOWN_CHANGED_EVENT, {
      detail: { account_id, enabled },
    }),
  );
  void apply_desktop_content_protection(is_any_lockdown_active());
  note_lockdown_applied(account_id);
}

export function set_lockdown_enabled(
  account_id: string,
  enabled: boolean,
): void {
  safe_local_set(LS_KEY(account_id), enabled ? "1" : "0");
  apply_lockdown_value(account_id, enabled);
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (!event.key?.startsWith(LS_KEY_PREFIX)) return;
    if (event.newValue !== "1" && event.newValue !== "0") return;

    const account_id = event.key.slice(LS_KEY_PREFIX.length);
    const enabled = event.newValue === "1";

    if (!account_id || lockdown_state.get(account_id) === enabled) return;
    apply_lockdown_value(account_id, enabled);
  });
}

export function is_any_lockdown_active(): boolean {
  for (const [, enabled] of lockdown_state) {
    if (enabled) return true;
  }
  for (const key of safe_local_keys()) {
    if (key.startsWith(LS_KEY_PREFIX) && safe_local_get(key) === "1") {
      return true;
    }
  }

  return false;
}

export async function init_lockdown_from_server(
  account_id: string,
): Promise<boolean> {
  const session_user_id = api_client.get_expected_user_id();
  const changes_at_start = lockdown_change_count(account_id);
  const response = await get_lockdown_status();
  const same_session =
    api_client.get_expected_user_id() === session_user_id &&
    (session_user_id === null || session_user_id === account_id);

  if (
    response.data &&
    same_session &&
    lockdown_change_count(account_id) === changes_at_start
  ) {
    set_lockdown_enabled(account_id, response.data.enabled);
  }

  return is_lockdown_enabled(account_id);
}
