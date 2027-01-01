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
import { open_contact, type ContactSlot } from "./contact_entries";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  lookup_identity_pin_record,
  lookup_owner_key_pin,
} from "./ratchet_identity_pin";
import { is_saved_owner_address_key } from "./owner_address_key";
import { is_identity_bound_by_current_bundle } from "./ratchet_encrypt";
import {
  is_admitted_history_key,
  note_owner_pinned_key,
} from "./sender_history_source";
import type { SenderKeyStanding } from "./sender_key_retirement";

async function is_locally_known_identity(
  address: string,
  slot: ContactSlot | null,
  identity_key: string | null,
): Promise<boolean> {
  const pinned = await lookup_identity_pin_record(address);

  if (pinned === null) return true;
  if (pinned === "unreadable" || !identity_key) return false;
  if (
    (await compute_hash(base64_to_array(identity_key))) === pinned.fingerprint
  ) {
    return true;
  }

  const contact = slot ?? (await open_contact(address).catch(() => null));

  return (
    contact !== null && is_admitted_history_key(address, contact, identity_key)
  );
}

export async function is_owner_pin_satisfied(
  peer_email: string,
  identity_key: string | null,
): Promise<boolean> {
  const address = peer_email.trim().toLowerCase();
  const pin = await lookup_owner_key_pin(address);

  if (pin === null) {
    return is_locally_known_identity(address, null, identity_key);
  }
  if (pin === "unreadable" || pin.conflict || !identity_key) return false;
  if (
    (pin.late || pin.held) &&
    !(await is_locally_known_identity(address, null, identity_key))
  ) {
    return false;
  }

  return is_identity_bound_by_current_bundle(peer_email, identity_key);
}

export async function owner_pin_keeps(
  { address: peer_email, slot }: { address: string; slot: ContactSlot | null },
  identity_key: string,
): Promise<boolean> {
  const address = peer_email.trim().toLowerCase();
  const pin = await lookup_owner_key_pin(address);

  if (pin === null) {
    return is_locally_known_identity(address, slot, identity_key);
  }
  if (pin === "unreadable" || pin.conflict || !slot) return false;

  return is_admitted_history_key(address, slot, identity_key);
}

export async function owner_pin_admits(
  { address: peer_email, slot }: { address: string; slot: ContactSlot | null },
  identity_key: string,
  standing: SenderKeyStanding,
): Promise<boolean> {
  const address = peer_email.trim().toLowerCase();
  const pin = await lookup_owner_key_pin(address);

  if (pin === null) {
    return is_locally_known_identity(address, slot, identity_key);
  }
  if (pin === "unreadable" || pin.conflict || !identity_key) return false;
  if (
    (pin.late || pin.held) &&
    !(await is_locally_known_identity(address, slot, identity_key))
  ) {
    return false;
  }

  if (
    (await is_identity_bound_by_current_bundle(peer_email, identity_key)) ||
    (await is_saved_owner_address_key(address, identity_key))
  ) {
    if (slot) await note_owner_pinned_key(slot, identity_key);

    return true;
  }

  if (standing !== "in_window" || !slot) return false;

  return is_admitted_history_key(address, slot, identity_key);
}
