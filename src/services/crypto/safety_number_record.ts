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
  is_shared_unreadable,
  read_contact_entry,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import { SAFETY_NUMBER_VERIFIED_PREFIX } from "./storage_key_names";

export interface StoredVerification {
  own_fingerprint: string;
  contact_fingerprint: string;
  verified_at: number;
  pin_fingerprint?: string;
  signed_pin_fingerprint?: string;
  accepted_pin_fingerprint?: string;
  unsigned_pin_fingerprint?: string;
}

export type AccountSignature = "known" | "missing" | "missing_on_saved";

export function same_verification(
  left: StoredVerification,
  right: StoredVerification,
): boolean {
  return (
    left.own_fingerprint === right.own_fingerprint &&
    left.contact_fingerprint === right.contact_fingerprint
  );
}

export async function read_verification(
  slot: ContactSlot,
): Promise<StoredVerification | null | "unreadable"> {
  const read = await read_contact_entry<StoredVerification>(
    SAFETY_NUMBER_VERIFIED_PREFIX,
    slot,
    same_verification,
  );

  if (read.state === "absent" || is_shared_unreadable(read)) return null;

  if (read.state !== "found" || read.conflict) return "unreadable";

  return read.value;
}

export async function note_accepted_pin_in_lock(
  slot: ContactSlot,
  fingerprint: string | null,
  owner_fingerprint: string | null,
  signature: AccountSignature,
): Promise<void> {
  const record = await read_verification(slot);

  if (record === "unreadable" || !record) return;

  const settled = [
    record.signed_pin_fingerprint,
    record.accepted_pin_fingerprint,
  ];

  if (signature !== "missing" && fingerprint && settled.includes(fingerprint)) {
    return;
  }

  const owner_changed =
    owner_fingerprint !== null &&
    owner_fingerprint !== record.contact_fingerprint;
  const accepted = fingerprint ?? (owner_changed ? owner_fingerprint : null);

  if (!accepted) return;

  const {
    signed_pin_fingerprint: _signed,
    accepted_pin_fingerprint: _accepted,
    unsigned_pin_fingerprint: _unsigned,
    ...kept
  } = record;

  await write_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot, {
    ...kept,
    ...(signature !== "known" ||
    owner_changed ||
    record.unsigned_pin_fingerprint
      ? { unsigned_pin_fingerprint: accepted }
      : { accepted_pin_fingerprint: accepted }),
  } satisfies StoredVerification);
}
