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
import { get_user_info } from "@/services/api/auth";
import {
  is_lockdown_enabled,
  set_lockdown_enabled,
} from "@/services/lockdown_store";
import {
  cancel_lockdown_check,
  is_lockdown_held,
  lockdown_change_count,
  lockdown_values,
  read_noted_lockdown,
  release_lockdown_hold,
  start_lockdown_hold,
} from "@/services/lockdown_pending";
import { safe_local_get } from "@/lib/safe_storage";

export const LOCKDOWN_RETRY_DELAYS_MS = [
  1_000, 2_000, 4_000, 8_000, 15_000, 30_000, 60_000, 120_000, 300_000,
];

export const LOCKDOWN_HELD_RETRY_MAX_MS = 30_000;

let latest_run = 0;
let active_run: number | null = null;

function has_stored_setting(account_id: string): boolean {
  return (
    lockdown_values.has(account_id) ||
    safe_local_get(`aster:lockdown:${account_id}`) !== null
  );
}

function is_current(account_id: string, run: number): boolean {
  return run === latest_run && api_client.get_expected_user_id() === account_id;
}

function wait_for_retry(attempt: number): Promise<void> {
  const delay_ms =
    LOCKDOWN_RETRY_DELAYS_MS[
      Math.min(attempt, LOCKDOWN_RETRY_DELAYS_MS.length - 1)
    ];

  return new Promise((resolve) => {
    const finish = () => {
      window.removeEventListener("online", finish);
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(
      finish,
      is_lockdown_held()
        ? Math.min(delay_ms, LOCKDOWN_HELD_RETRY_MAX_MS)
        : delay_ms,
    );

    window.addEventListener("online", finish);
  });
}

async function run_check(account_id: string, run: number): Promise<void> {
  const changes_at_start = lockdown_change_count(account_id);

  for (let attempt = 0; is_current(account_id, run); attempt += 1) {
    const info = await get_user_info()
      .then((response) => response?.data)
      .catch(() => undefined);

    if (!is_current(account_id, run)) return;
    if (lockdown_change_count(account_id) !== changes_at_start) return;

    if (info?.user_id === account_id) {
      const enabled = info.lockdown_mode_enabled;

      if (typeof enabled !== "boolean") return;

      if (
        !has_stored_setting(account_id) ||
        is_lockdown_enabled(account_id) !== enabled
      ) {
        set_lockdown_enabled(account_id, enabled);
      }

      return;
    }

    await wait_for_retry(attempt);
    if (lockdown_change_count(account_id) !== changes_at_start) return;
  }
}

export function hold_unknown_lockdown(account_id: string): void {
  latest_run += 1;
  active_run = null;
  if (!has_stored_setting(account_id)) start_lockdown_hold(account_id);
}

export function begin_lockdown_check(account_id: string): void {
  latest_run += 1;

  const run = latest_run;
  const changes_at_start = lockdown_change_count(account_id);
  const noted = read_noted_lockdown(account_id);

  active_run = null;

  if (noted !== null) {
    set_lockdown_enabled(account_id, noted);
    release_lockdown_hold();

    return;
  }

  if (has_stored_setting(account_id)) {
    release_lockdown_hold();
  } else {
    start_lockdown_hold(account_id);
  }

  active_run = run;
  void run_check(account_id, run)
    .catch(() => undefined)
    .finally(() => {
      if (run !== latest_run) return;
      active_run = null;
      if (lockdown_change_count(account_id) !== changes_at_start) return;
      release_lockdown_hold(account_id);
    });
}

export function settle_interrupted_lockdown_hold(): void {
  if (!is_lockdown_held() || active_run !== null) return;

  const account_id = api_client.get_expected_user_id();

  if (account_id !== null && api_client.is_authenticated()) {
    begin_lockdown_check(account_id);
  } else {
    cancel_lockdown_check();
  }
}
