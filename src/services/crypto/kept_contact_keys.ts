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
import { on_account_keys_added } from "./account_key_events";
import {
  get_vault_owner_id,
  on_keys_ready,
  on_vault_cleared,
  re_trigger_keys_ready,
  wait_for_account_key_load,
} from "./memory_key_store";
import {
  contact_keys_unreadable,
  delete_account_storage,
} from "./storage_key_names";

import { ignore_error } from "@/lib/ignore_error";

const KEY_LOAD_WAIT_MS = 15_000;

const listeners = new Set<() => void>();
let vault_session = 0;
let is_waiting = false;
let is_dismissed = false;

function set_waiting(next: boolean): void {
  if (is_waiting === next) return;
  is_waiting = next;
  listeners.forEach((listener) => listener());
}

export function are_kept_contact_keys_waiting(): boolean {
  return is_waiting;
}

export function subscribe_kept_contact_keys(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

async function stay_unreadable(uid: string): Promise<boolean> {
  if (!(await contact_keys_unreadable(uid))) return false;
  await wait_for_account_key_load(KEY_LOAD_WAIT_MS);

  return contact_keys_unreadable(uid);
}

async function check_kept_contact_keys(): Promise<void> {
  const uid = get_vault_owner_id();
  const session = vault_session;

  if (!uid || is_dismissed) return;

  try {
    const unreadable = await stay_unreadable(uid);

    if (session === vault_session && !is_dismissed) set_waiting(unreadable);
  } catch (caught) {
    ignore_error("services/crypto/kept_contact_keys:check", caught);
  }
}

export function watch_kept_contact_keys(): () => void {
  const stops = [
    on_vault_cleared(({ same_owner }) => {
      vault_session += 1;
      if (same_owner) return;
      is_dismissed = false;
      set_waiting(false);
    }),
    on_keys_ready(() => void check_kept_contact_keys()),
    on_account_keys_added(() => void check_kept_contact_keys()),
  ];

  return () => stops.forEach((stop) => stop());
}

export function keep_saved_contact_keys(): void {
  is_dismissed = true;
  set_waiting(false);
}

export async function start_over_contact_keys(): Promise<boolean> {
  const uid = get_vault_owner_id();
  const session = vault_session;

  if (!uid || !is_waiting) return false;

  try {
    const unreadable = await contact_keys_unreadable(uid);

    if (session !== vault_session) return false;
    if (unreadable) {
      await delete_account_storage(uid, { erase_contact_keys: true });
    }
  } catch (caught) {
    ignore_error("services/crypto/kept_contact_keys:start_over", caught);

    return false;
  }

  set_waiting(false);
  re_trigger_keys_ready();

  return true;
}
