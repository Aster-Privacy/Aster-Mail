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
import { base64_to_array } from "./base64";
import {
  open_contact,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import { compute_hash } from "./key_manager_core";
import {
  lookup_identity_pin_record,
  lookup_owner_key_pin,
} from "./ratchet_identity_pin";
import {
  check_identity_signature,
  type IdentitySignature,
} from "./safety_number_binding";
import {
  read_verification,
  same_verification,
  type StoredVerification,
} from "./safety_number_record";
import { SAFETY_NUMBER_VERIFIED_PREFIX } from "./storage_key_names";

export function compared_pin_fingerprint(
  record: StoredVerification | null,
): string | null {
  const stored: unknown = record?.pin_fingerprint;

  return typeof stored === "string" && stored ? stored : null;
}

export async function pinned_contact_fingerprint(
  email: string,
): Promise<string | null | "unreadable"> {
  const pin = await lookup_owner_key_pin(email);

  if (pin === "unreadable") return "unreadable";
  if (!pin) return null;

  return pin.conflict ? "unreadable" : pin.fingerprint;
}

function has_pin_mark(record: StoredVerification): boolean {
  return Boolean(
    record.signed_pin_fingerprint ||
    record.accepted_pin_fingerprint ||
    record.unsigned_pin_fingerprint,
  );
}

async function remember_pin_check(
  slot: ContactSlot,
  record: StoredVerification,
  mark: Pick<
    StoredVerification,
    "signed_pin_fingerprint" | "accepted_pin_fingerprint"
  >,
): Promise<void> {
  await with_contact_lock(slot, async () => {
    const latest = await read_verification(slot);

    if (latest === "unreadable" || !latest) return;
    if (!same_verification(latest, record)) return;
    if (mark.accepted_pin_fingerprint && has_pin_mark(latest)) return;

    await write_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot, {
      ...latest,
      ...mark,
    } satisfies StoredVerification);
  }).catch(() => undefined);
}

export async function settle_pin_signature(
  email: string,
  slot: ContactSlot,
  record: StoredVerification,
  pin_fingerprint: string,
  unpinned_key: string | null,
): Promise<IdentitySignature> {
  if (record.signed_pin_fingerprint === pin_fingerprint) return "signed";

  const signature = await check_identity_signature(
    email,
    record.contact_fingerprint,
    unpinned_key,
    pin_fingerprint,
  );

  if (signature === "signed") {
    await remember_pin_check(slot, record, {
      signed_pin_fingerprint: pin_fingerprint,
    });
  }

  return signature;
}

export async function unsigned_key_standing(
  email: string,
  record: StoredVerification,
  identity: string,
): Promise<"unchecked" | "stop" | "unreadable"> {
  const pin = await lookup_identity_pin_record(email);

  if (pin === "unreadable") return "unreadable";
  if (!pin || pin.conflict || pin.fingerprint !== identity) return "stop";
  if (has_pin_mark(record)) return "stop";

  return compared_pin_fingerprint(record) === identity ? "unchecked" : "stop";
}

async function unsigned_send_standing(
  email: string,
  identity: string,
): Promise<"unchecked" | "stop" | "unreadable"> {
  const pin = await lookup_identity_pin_record(email);

  if (pin === "unreadable") return "unreadable";

  return pin && !pin.conflict && pin.fingerprint === identity
    ? "unchecked"
    : "stop";
}

export type VerifiedSendStanding =
  "open" | "stop" | "unchecked" | "superseded" | "unavailable" | "unreadable";

export async function verified_send_standing(
  raw_email: string,
  used_identity_key?: string,
): Promise<VerifiedSendStanding> {
  return saved_verification_standing(raw_email, used_identity_key).catch(
    (error: unknown) =>
      error instanceof Error && error.name === "StorageNamesUnavailableError"
        ? "open"
        : "unavailable",
  );
}

async function saved_verification_standing(
  raw_email: string,
  used_identity_key?: string,
): Promise<VerifiedSendStanding> {
  const email = raw_email.trim().toLowerCase();
  const slot = await open_contact(email);

  if (!slot) return "open";

  const record = await read_verification(slot);

  if (record === "unreadable") return "unreadable";
  if (!record) return "open";

  const owner = await pinned_contact_fingerprint(email);

  if (owner === "unreadable") return "unreadable";

  let identity = used_identity_key
    ? await compute_hash(base64_to_array(used_identity_key))
    : null;

  if (!identity) {
    const pin = await lookup_identity_pin_record(email);

    if (pin === "unreadable") return "unreadable";
    if (!pin) return "open";
    identity = pin.fingerprint;
  }

  if (record.accepted_pin_fingerprint === identity) return "open";

  const accepted_unsigned = record.unsigned_pin_fingerprint === identity;

  if (owner !== record.contact_fingerprint) {
    const settled = owner
      ? record.signed_pin_fingerprint === identity
      : !accepted_unsigned;

    if (settled) return "open";

    const standing = await unsigned_send_standing(email, identity);

    if (standing !== "unchecked" || has_pin_mark(record)) return standing;

    await remember_pin_check(slot, record, {
      accepted_pin_fingerprint: identity,
    });

    return "open";
  }

  const signature = await settle_pin_signature(
    email,
    slot,
    record,
    identity,
    null,
  );

  if (signature === "signed") return "open";
  if (accepted_unsigned && ["missing", "unsigned"].includes(signature)) {
    return unsigned_send_standing(email, identity);
  }
  if (signature === "missing") {
    return unsigned_key_standing(email, record, identity);
  }

  return signature === "unsigned" ? "stop" : signature;
}

export async function read_unchecked_identity(
  raw_email: string,
): Promise<string | null> {
  const email = raw_email.trim().toLowerCase();

  if ((await verified_send_standing(email)) !== "unchecked") return null;

  const pin = await lookup_identity_pin_record(email).catch(() => null);

  return pin && pin !== "unreadable" ? pin.fingerprint : null;
}
