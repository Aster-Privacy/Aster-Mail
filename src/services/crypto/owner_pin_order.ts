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
  OWNER_KEY_PIN_PREFIX,
  SAFETY_NUMBER_VERIFIED_PREFIX,
} from "./storage_key_names";
import {
  read_contact_entry,
  write_contact_entry,
  type ContactRead,
  type ContactSlot,
} from "./contact_entries";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { is_owner_key_proven, named_owner_key } from "./owner_key_evidence";
import {
  is_settled,
  load_identity_pin,
  load_owner_pin,
  settled_value,
  type StoredIdentityPin,
  type StoredOwnerKeyPin,
} from "./ratchet_pin_records";
import { needs_return_review } from "./returned_contact_review";
import {
  KeyPinUnavailableError,
  RecipientPinUnreadableError,
} from "./ratchet_types";

export type OwnerPinOrigin =
  "later" | "first_contact" | "reused_session" | "renewed_session" | "mail";

export function is_session_origin(origin: OwnerPinOrigin): boolean {
  return origin === "reused_session" || origin === "renewed_session";
}

export function is_opening_origin(origin: OwnerPinOrigin): boolean {
  return origin === "first_contact" || origin === "renewed_session";
}

export interface OwnerPinRecord {
  fingerprint: string;
  conflict: boolean;
  late?: true;
  held?: true;
  unreviewed?: true;
  earlier?: true;
  account_only?: true;
  settled_owner?: string;
  retired?: string[];
}

interface OwnerPinUse {
  identity_key: string | undefined;
  commit: boolean;
  origin: OwnerPinOrigin;
}

const SAME_CONTACT_MS = 60_000;

async function is_owner_verified_by_hand(
  slot: ContactSlot,
  owner_fingerprint: string,
): Promise<boolean> {
  const read = await read_contact_entry<{ contact_fingerprint: string }>(
    SAFETY_NUMBER_VERIFIED_PREFIX,
    slot,
    (left, right) => left.contact_fingerprint === right.contact_fingerprint,
  ).catch(() => null);

  return (
    read?.state === "found" &&
    !read.conflict &&
    read.value.contact_fingerprint === owner_fingerprint
  );
}

export async function is_user_confirmed_owner_pin(
  slot: ContactSlot,
): Promise<boolean> {
  const owner = await load_owner_pin(slot).catch(() => null);

  if (owner?.state !== "found" || owner.conflict) return false;

  return (
    owner.value.confirmed === true ||
    is_owner_verified_by_hand(slot, owner.value.fingerprint)
  );
}

export async function is_owner_pin_only_from_mail(
  slot: ContactSlot,
): Promise<boolean> {
  const owner = await load_owner_pin(slot);

  if (owner.state !== "found" || !owner.value.from_mail) return false;

  return !(await is_user_confirmed_owner_pin(slot));
}

export async function note_owner_pin_used_in_lock(
  slot: ContactSlot,
  history: ContactRead<string[]>,
  fingerprint: string,
): Promise<void> {
  if (!is_settled(history) || settled_value(history)?.length) return;
  if (!(await is_identity_pin_absent(slot))) return;

  const owner = await load_owner_pin(slot);

  if (owner.state !== "found" || owner.conflict) return;
  if (!owner.value.from_mail) return;
  if (owner.value.fingerprint !== fingerprint) return;

  const used: StoredOwnerKeyPin = { ...owner.value, used: true };

  delete used.from_mail;
  await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, used);
}

export async function awaits_return_review(
  slot: ContactSlot,
  fingerprint: string,
): Promise<boolean> {
  const owner = await load_owner_pin(slot);

  if (owner.state === "absent") return needs_return_review(slot, fingerprint);

  return (
    owner.state === "found" &&
    owner.value.returned === true &&
    !(await is_user_confirmed_owner_pin(slot))
  );
}

export async function is_held_back_owner_pin(
  slot: ContactSlot,
): Promise<boolean> {
  const owner = await load_owner_pin(slot).catch(() => null);

  if (owner?.state !== "found" || !owner.value.held_back) return false;
  if (await is_user_confirmed_owner_pin(slot)) return false;
  if (owner.value.returned) return true;

  return !(await is_owner_key_proven(slot, owner.value.fingerprint));
}

async function is_owner_pin_never_sent_to(
  slot: ContactSlot,
  owner: StoredOwnerKeyPin,
): Promise<boolean> {
  if (owner.noted || owner.used) return false;

  const identity = await load_identity_pin(slot).catch(() => null);

  return identity?.state !== "found";
}

export async function hold_back_earlier_owner_pin_in_lock(
  slot: ContactSlot,
  history: ContactRead<string[]>,
): Promise<void> {
  if (!is_settled(history)) return;

  const owner = await load_owner_pin(slot);

  if (owner.state !== "found" || owner.conflict) return;

  const is_known = Boolean(settled_value(history)?.length);
  const is_unreviewed = await is_owner_pin_never_sent_to(slot, owner.value);

  if (!is_known && !is_unreviewed) return;
  if (await is_user_confirmed_owner_pin(slot)) return;

  await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
    ...owner.value,
    ...(is_known ? { held_back: true } : {}),
    ...(is_unreviewed ? { unreviewed: true as const } : {}),
  } satisfies StoredOwnerKeyPin);
}

export async function is_identity_pin_absent(
  slot: ContactSlot,
): Promise<boolean> {
  const identity = await load_identity_pin(slot).catch(() => null);

  return identity?.state === "absent";
}

export async function is_late_owner_pin(
  slot: ContactSlot,
  owner: StoredOwnerKeyPin,
): Promise<boolean> {
  if (typeof owner.saved_late === "boolean") {
    return (
      owner.saved_late && !(await is_owner_key_proven(slot, owner.fingerprint))
    );
  }

  const identity = await load_identity_pin(slot).catch(() => null);

  if (identity?.state === "absent") return false;
  if (
    identity?.state === "found" &&
    Math.abs(owner.pinned_at - identity.value.pinned_at) <= SAME_CONTACT_MS
  ) {
    return false;
  }

  return !(await is_owner_verified_by_hand(slot, owner.fingerprint));
}

async function write_owner_pin_order(
  slot: ContactSlot,
  owner: StoredOwnerKeyPin,
  saved_late: boolean,
): Promise<void> {
  await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
    ...owner,
    saved_late,
  } satisfies StoredOwnerKeyPin);
}

export async function settle_owner_pin_order_in_lock(
  slot: ContactSlot,
): Promise<void> {
  const owner = await load_owner_pin(slot);

  if (owner.state !== "found" || owner.conflict) return;
  if (typeof owner.value.saved_late === "boolean") return;

  await write_owner_pin_order(
    slot,
    owner.value,
    await is_late_owner_pin(slot, owner.value),
  );
}

export async function vouch_owner_pin_in_lock(
  slot: ContactSlot,
  fingerprint: string,
): Promise<void> {
  const owner = await load_owner_pin(slot);

  if (owner.state !== "found" || owner.conflict) return;
  if (owner.value.fingerprint !== fingerprint) return;
  if (owner.value.saved_late === false) return;

  await write_owner_pin_order(slot, owner.value, false);
}

export async function settle_named_owner_in_lock(
  slot: ContactSlot,
  history: ContactRead<string[]> | null,
  accepted: string | null,
): Promise<void> {
  const owner = await load_owner_pin(slot);

  if (owner.state !== "found" || owner.conflict) return;
  if (owner.value.fingerprint.toLowerCase() !== accepted?.toLowerCase()) return;

  const named = await named_owner_key(slot, history);

  if (!named || named === owner.value.settled_owner) return;

  await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
    ...owner.value,
    settled_owner: named,
  } satisfies StoredOwnerKeyPin);
}

async function join_first_contact_in_lock(
  slot: ContactSlot,
  owner: StoredOwnerKeyPin,
): Promise<boolean> {
  const identity = await load_identity_pin(slot);

  if (identity.state !== "found" || identity.conflict) return false;
  if (owner.pinned_at < identity.value.pinned_at) return false;

  await write_owner_pin_order(slot, owner, false);

  return true;
}

export async function owner_pin_record(
  slot: ContactSlot,
  owner: StoredOwnerKeyPin,
  conflict: boolean,
): Promise<OwnerPinRecord> {
  const record = {
    fingerprint: owner.fingerprint,
    conflict,
    ...(owner.retired ? { retired: owner.retired } : {}),
    ...(owner.account_only ? { account_only: true as const } : {}),
    ...(owner.settled_owner ? { settled_owner: owner.settled_owner } : {}),
    ...((owner.unreviewed || (await is_owner_pin_never_sent_to(slot, owner))) &&
    !(await is_user_confirmed_owner_pin(slot))
      ? {
          unreviewed: true as const,
          ...(owner.noted ? {} : { earlier: true as const }),
        }
      : {}),
  };

  const held = (await is_held_back_owner_pin(slot))
    ? { ...record, held: true as const }
    : record;

  return (await is_late_owner_pin(slot, owner))
    ? { ...held, late: true }
    : held;
}

export async function contradicts_identity_pin(
  slot: ContactSlot,
  pin_id: string,
  identity_key: string,
): Promise<boolean> {
  let read: ContactRead<StoredIdentityPin>;

  try {
    read = await load_identity_pin(slot);
  } catch {
    throw new KeyPinUnavailableError(pin_id);
  }

  if (!is_settled(read)) throw new RecipientPinUnreadableError(pin_id);
  if (read.state === "absent") return false;
  if (read.conflict) return true;

  return (
    read.value.fingerprint !==
    (await compute_hash(base64_to_array(identity_key)))
  );
}

async function clear_account_only_in_lock(slot: ContactSlot): Promise<void> {
  const owner = await load_owner_pin(slot).catch(() => null);

  if (owner?.state !== "found" || owner.conflict) return;

  const kept = { ...owner.value };

  delete kept.account_only;
  await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, kept).catch(
    () => undefined,
  );
}

export async function known_owner_pin_status(
  slot: ContactSlot,
  pin_id: string,
  owner: StoredOwnerKeyPin,
  { identity_key, commit, origin }: OwnerPinUse,
): Promise<"first" | "ok" | "unknown"> {
  if (await is_late_owner_pin(slot, owner)) {
    if (origin === "mail") return "unknown";
    if (
      identity_key !== undefined &&
      (await contradicts_identity_pin(slot, pin_id, identity_key))
    ) {
      return "unknown";
    }
    if (!commit || !identity_key || origin !== "first_contact") return "first";
    if (!(await join_first_contact_in_lock(slot, owner))) return "first";
  }

  if (commit && slot.contact.kind === "hosted" && owner.hosted !== true) {
    await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
      ...owner,
      hosted: true,
      saved_late: false,
    } satisfies StoredOwnerKeyPin).catch(() => undefined);
  }

  if (commit && identity_key && owner.account_only) {
    await clear_account_only_in_lock(slot);
  }

  return "ok";
}
