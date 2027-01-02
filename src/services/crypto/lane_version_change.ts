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
import { get_vault_from_memory, get_vault_owner_id } from "./memory_key_store";

import { get_current_account } from "@/services/account_manager";

const REPORT_WAITS_MS = [5_000, 60_000, 600_000];

let is_running = false;
let has_new_change = false;

function pause(wait_ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, wait_ms));
}

async function signed_in_user(): Promise<string | null> {
  return (await get_current_account())?.user?.id ?? null;
}

async function holds_keys_of(user_id: string): Promise<boolean> {
  const owner = get_vault_owner_id();

  if (owner && owner !== user_id) return false;
  if (!get_vault_from_memory()?.ratchet_identity_key) return false;

  return (await signed_in_user()) === user_id;
}

async function send_change(): Promise<void> {
  const user_id = await signed_in_user();

  if (!user_id) return;

  for (const wait_ms of REPORT_WAITS_MS) {
    await pause(wait_ms);
    if (!(await holds_keys_of(user_id))) return;

    has_new_change = false;

    const { report_lane_version_if_changed } =
      await import("./envelope_capability");

    if (await report_lane_version_if_changed(user_id)) return;
  }
}

export async function report_lane_version_change(): Promise<void> {
  has_new_change = true;

  if (is_running) return;
  is_running = true;

  try {
    while (has_new_change) {
      has_new_change = false;
      await send_change();
    }
  } finally {
    is_running = false;
  }
}
