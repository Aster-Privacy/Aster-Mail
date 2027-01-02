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
import type {
  IdentityPinLookup,
  IdentityPinStatus,
} from "./ratchet_identity_pin";

import {
  create_contact_entry,
  open_contact,
  open_contact_as,
  type ContactRead,
  type ContactSlot,
} from "./contact_entries";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  awaits_return_review,
  owner_pin_record,
  type OwnerPinRecord,
} from "./owner_pin_order";
import {
  hosted_field,
  is_settled,
  load_identity_pin,
  load_owner_pin,
  settled_value,
  type StoredOwnerKeyPin,
} from "./ratchet_pin_records";
import { KeyPinUnavailableError } from "./ratchet_types";
import { note_peer_alias } from "./ratchet_verification_status";
import {
  saved_counterpart,
  saved_key_shadow,
  type SavedKeyLookup,
} from "./saved_key_lookup";
import { OWNER_KEY_PIN_PREFIX } from "./storage_key_names";

export async function open_pin_contact(
  pin_id: string,
): Promise<ContactSlot | null> {
  const slot = await open_contact(pin_id);

  if (slot) note_peer_alias(pin_id, slot.contact.id);

  return slot;
}

export async function unpinned_history_refusal(
  history: ContactRead<string[]>,
  fingerprint: string,
  vouched: boolean,
  endorsers: string[],
  slot?: ContactSlot,
): Promise<Extract<IdentityPinStatus, "unreadable" | "drift"> | null> {
  if (!is_settled(history)) return "unreadable";
  if (slot && (await awaits_return_review(slot, fingerprint))) return "drift";

  const keys = settled_value(history) ?? [];

  if (keys.length === 0 || vouched) return null;

  for (const key of keys) {
    const known = await compute_hash(base64_to_array(key));

    if (known === fingerprint || endorsers.includes(known)) return null;
  }

  return "drift";
}

async function hold_for_return_review(
  pin_id: string,
  slot: ContactSlot,
  fingerprint: string,
): Promise<boolean> {
  if (!(await awaits_return_review(slot, fingerprint))) return false;

  try {
    if ((await load_owner_pin(slot)).state === "absent") {
      await create_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
        fingerprint,
        pinned_at: Date.now(),
        noted: true,
        ...hosted_field(slot),
        saved_late: false,
        held_back: true,
        unreviewed: true,
        returned: true,
      } satisfies StoredOwnerKeyPin);
    }
  } catch {
    throw new KeyPinUnavailableError(pin_id);
  }

  return true;
}

export async function is_return_review_open(
  pin_id: string,
  fingerprint: string,
): Promise<boolean> {
  const slot = await open_pin_contact(pin_id);

  return slot !== null && awaits_return_review(slot, fingerprint);
}

export async function unconfirmed_pin_shadow(
  pin_id: string,
  slot: ContactSlot,
  fingerprint: string,
): Promise<"unknown" | "changed" | null> {
  if (await hold_for_return_review(pin_id, slot, fingerprint)) return "changed";

  const counterpart = await saved_counterpart(pin_id, slot).catch(
    () => "unreadable" as const,
  );

  return saved_key_shadow(counterpart, fingerprint);
}

export async function lookup_owner_key_pin(
  pin_id: string,
): Promise<OwnerPinRecord | "unreadable" | null> {
  try {
    const slot = await open_pin_contact(pin_id);

    if (!slot) return "unreadable";

    const read = await load_owner_pin(slot);

    if (!is_settled(read)) return "unreadable";

    if (read.state === "absent") return null;

    const record = await owner_pin_record(slot, read.value, read.conflict);

    if (read.value.confirmed === true) return record;

    const counterpart = await saved_counterpart(pin_id, slot);

    if (counterpart === "unreadable") return "unreadable";

    return saved_key_shadow(counterpart, record.fingerprint) === "changed"
      ? { ...record, conflict: true }
      : record;
  } catch {
    return "unreadable";
  }
}

export async function lookup_saved_key(email: string): Promise<SavedKeyLookup> {
  try {
    const direct = await open_pin_contact(email);

    if (!direct) return "unreadable";

    const direct_owner = await load_owner_pin(direct);

    if (!is_settled(direct_owner)) return "unreadable";

    const counterpart = await saved_counterpart(email, direct);

    if (direct_owner.state !== "found") return counterpart;

    const saved = {
      fingerprint: direct_owner.value.fingerprint,
      conflict: direct_owner.conflict,
      owner: true,
    };

    if (direct_owner.value.confirmed === true) return saved;

    const shadow = saved_key_shadow(counterpart, saved.fingerprint);

    if (!shadow) return saved;
    if (counterpart === "unreadable") return "unreadable";
    if (shadow === "unknown") return counterpart;

    return { ...saved, conflict: true };
  } catch {
    return "unreadable";
  }
}

async function load_saved_identity_pin(pin_id: string, slot: ContactSlot) {
  const direct = await load_identity_pin(slot);

  if (direct.state !== "absent" || slot.contact.kind === "hosted") {
    return direct;
  }

  const counterpart = await saved_counterpart(pin_id, slot);

  if (counterpart === null) return direct;

  return load_identity_pin(await open_contact_as(pin_id, "hosted"));
}

export async function lookup_identity_pin_record(
  pin_id: string,
): Promise<IdentityPinLookup> {
  try {
    const slot = await open_pin_contact(pin_id);

    if (!slot) return "unreadable";

    const read = await load_saved_identity_pin(pin_id, slot);

    if (!is_settled(read)) return "unreadable";
    if (read.state === "absent") return null;

    return {
      fingerprint: read.value.fingerprint,
      rotated: read.value.rotated === true || read.conflict,
      address_rooted: read.value.address_rooted === true,
      verified: read.value.verified === true && !read.conflict,
      conflict: read.conflict,
    };
  } catch {
    return "unreadable";
  }
}
