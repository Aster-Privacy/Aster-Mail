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
  kept_contact_keys_proven,
  note_kept_contact_keys,
} from "./kept_contact_key_marker";
import {
  bind_contact_key_owner,
  contact_key_owner_bound,
} from "./kept_contact_key_owner";
import {
  get_vault_from_memory,
  get_vault_owner_id,
  on_keys_ready,
  on_vault_cleared,
  re_trigger_keys_ready,
  wait_for_account_key_load,
} from "./memory_key_store";
import { settle_pending_contact_cleanup } from "./pending_contact_cleanup";
import { note_return_address } from "./return_address_note";
import {
  return_address_form,
  return_address_of,
} from "./returned_contact_review";
import {
  contact_key_state,
  delete_account_storage,
  name_key_created_here,
  type ContactKeyState,
} from "./storage_key_names";
import {
  apply_pending_recovery,
  can_start_over_contact_keys,
  confirm_vault_owner,
  vault_owner_proven,
} from "./vault_generation";
import { apply_held_vault_open_floor } from "./vault_open_floor_check";

import { ignore_error } from "@/lib/ignore_error";

const KEY_LOAD_WAIT_MS = 15_000;

const listeners = new Set<() => void>();
let vault_session = 0;
let is_waiting = false;
let is_dismissed = false;
let can_start_over = false;
let waiting_address: string | null = null;

function notify(): void {
  listeners.forEach((listener) => listener());
}

function set_waiting(
  next: boolean,
  uid?: string,
  owner_address?: string | null,
): void {
  const offer = next && !!uid && can_start_over_contact_keys(uid);
  const address = next ? (owner_address ?? waiting_address) : null;

  if (
    is_waiting === next &&
    can_start_over === offer &&
    waiting_address === address
  ) {
    return;
  }
  is_waiting = next;
  can_start_over = offer;
  waiting_address = address;
  notify();
}

export function are_kept_contact_keys_waiting(): boolean {
  return is_waiting;
}

export function kept_contact_keys_offer_start_over(): boolean {
  return is_waiting && can_start_over;
}

export function kept_contact_keys_owner_address(): string | null {
  return is_waiting ? waiting_address : null;
}

export function subscribe_kept_contact_keys(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

async function settled_state(uid: string): Promise<ContactKeyState> {
  const first = await contact_key_state(uid);

  if (first !== "unreadable") return first;
  await wait_for_account_key_load(KEY_LOAD_WAIT_MS);

  return contact_key_state(uid);
}

async function account_address(uid: string): Promise<string | null> {
  try {
    const { get_all_accounts } = await import("@/services/account_manager");
    const account = (await get_all_accounts()).find(
      (entry) => entry.id === uid,
    );

    return account?.user?.email?.trim() || null;
  } catch {
    return null;
  }
}

function note_proven_owner(uid: string): void {
  apply_held_vault_open_floor(uid);
  bind_contact_key_owner(uid, get_vault_from_memory());
  note_kept_contact_keys(uid, { unproven: false });
}

async function settle_ownership(
  uid: string,
  state: ContactKeyState,
): Promise<void> {
  if (
    state === "readable" &&
    !name_key_created_here(uid) &&
    kept_contact_keys_proven(uid) &&
    contact_key_owner_bound(uid, get_vault_from_memory())
  ) {
    if (!apply_pending_recovery(uid)) confirm_vault_owner(uid);
  }

  if (vault_owner_proven(uid) && state !== "unreadable") {
    note_proven_owner(uid);
  }
}

export function note_signed_in_address(uid: string, email: string): void {
  if (get_vault_owner_id() !== uid || !vault_owner_proven(uid)) return;
  note_return_address(uid, return_address_form(email));
}

async function check_kept_contact_keys(): Promise<void> {
  const uid = get_vault_owner_id();
  const session = vault_session;

  if (!uid) return;

  try {
    const state = await settled_state(uid);

    if (session !== vault_session) return;
    await settle_ownership(uid, state);
    if (session !== vault_session) return;
    if (vault_owner_proven(uid)) {
      const own_address = await return_address_of(uid).catch(() => null);

      if (session !== vault_session) return;
      if (own_address) note_return_address(uid, own_address);
    }
    if (state !== "unreadable") {
      set_waiting(false);
    } else if (!is_dismissed) {
      const address = await account_address(uid);

      if (session !== vault_session) return;
      set_waiting(true, uid, address);
    }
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
  const uid = get_vault_owner_id();

  if (uid) settle_pending_contact_cleanup(uid, true);
  is_dismissed = true;
  set_waiting(false);
}

export async function start_over_contact_keys(): Promise<boolean> {
  const uid = get_vault_owner_id();
  const session = vault_session;

  if (!uid || !is_waiting) return false;
  if (!can_start_over_contact_keys(uid)) {
    set_waiting(true, uid);

    return false;
  }

  try {
    const state = await contact_key_state(uid);

    if (session !== vault_session) return false;
    if (state === "unreadable") {
      await delete_account_storage(uid, { erase_contact_keys: true });
      if (!apply_pending_recovery(uid)) confirm_vault_owner(uid);
      apply_held_vault_open_floor(uid);
    }
  } catch (caught) {
    ignore_error("services/crypto/kept_contact_keys:start_over", caught);

    return false;
  }

  if (session !== vault_session) return false;

  set_waiting(false);
  re_trigger_keys_ready();

  return true;
}
