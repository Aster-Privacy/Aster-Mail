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
import {
  IDENTITY_CHANGE_PREFIX,
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
} from "./storage_key_names";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  delete_contact_entry,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import {
  is_settled,
  load_identity_pin,
  load_owner_pin,
  settled_value,
} from "./ratchet_pin_records";
import {
  load_identity_change,
  open_pin_contact,
  owner_key_fingerprint,
  read_recipient_pins,
} from "./ratchet_identity_pin";
import { dismiss_peer_identity_event } from "./ratchet_verification_status";
import {
  get_recipient_identity_status,
  snapshot_recipient_keys,
} from "./recipient_identity_check";
import { lookup_parts } from "./recipient_lookup_parts";
import { retired_field, with_change_history } from "./retired_identity_keys";
import { read_safety_number_state } from "./safety_number_status";

export type ReplacedKeyRecovery = "allowed" | "unverified" | "failed";

function without_retired<T extends { fingerprint: string; retired?: string[] }>(
  pin: T,
  allowed: string | null,
): T {
  const { retired, ...rest } = pin;

  return {
    ...rest,
    ...retired_field(
      pin.fingerprint,
      retired?.filter((value) => value !== allowed),
    ),
  } as T;
}

async function allow_in_lock(
  slot: ContactSlot,
  allowed_kem: string | null,
  allowed_owner: string | null,
): Promise<boolean> {
  const identity = await load_identity_pin(slot).catch(() => null);
  const change = await load_identity_change(slot).catch(() => null);
  const owner = await load_owner_pin(slot).catch(() => null);
  const pin = identity && settled_value(identity);
  const owner_pin = owner && settled_value(owner);

  if (pin) {
    const folded = with_change_history(pin, change && settled_value(change));

    await write_contact_entry(
      IDENTITY_PIN_PREFIX,
      slot,
      without_retired(folded, allowed_kem),
    );
  } else if (allowed_kem && (!identity || !is_settled(identity))) {
    await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
      fingerprint: allowed_kem,
      verified: false,
      pinned_at: Date.now(),
    });
  } else if (!identity || !is_settled(identity)) {
    await delete_contact_entry(IDENTITY_PIN_PREFIX, slot);
  }

  if (pin || !change || !is_settled(change)) {
    await delete_contact_entry(IDENTITY_CHANGE_PREFIX, slot);
  }

  if (owner_pin) {
    await write_contact_entry(
      OWNER_KEY_PIN_PREFIX,
      slot,
      without_retired(owner_pin, allowed_owner),
    );
  } else if (!owner || !is_settled(owner)) {
    await delete_contact_entry(OWNER_KEY_PIN_PREFIX, slot);
  }

  return (
    is_settled(await load_identity_pin(slot)) &&
    is_settled(await load_identity_change(slot))
  );
}

export async function needs_replaced_key_recovery(
  email: string,
): Promise<boolean> {
  const { pin_id } = lookup_parts(email);

  if (!pin_id) return false;

  try {
    if ((await read_recipient_pins(pin_id)).health === "unreadable") {
      return true;
    }

    return (await get_recipient_identity_status(pin_id)) === "retired";
  } catch {
    return false;
  }
}

export async function allow_replaced_contact_keys(
  email: string,
): Promise<ReplacedKeyRecovery> {
  const { pin_id } = lookup_parts(email);

  if ((await read_safety_number_state(pin_id)) !== "verified") {
    return "unverified";
  }

  try {
    const keys = await snapshot_recipient_keys(pin_id);
    const slot = await open_pin_contact(pin_id);

    if (!keys || !slot) return "failed";

    const allowed_kem = keys.binding
      ? await compute_hash(base64_to_array(keys.binding.kem_identity_key))
      : null;
    const allowed_owner = keys.owner_public_key
      ? await owner_key_fingerprint(keys.owner_public_key)
      : null;

    const settled = await with_contact_lock(slot, () =>
      allow_in_lock(slot, allowed_kem, allowed_owner),
    );

    if (!settled) return "failed";
  } catch {
    return "failed";
  }

  dismiss_peer_identity_event(pin_id);

  return "allowed";
}
