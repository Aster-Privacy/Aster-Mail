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
import { open_contact_as, type ContactSlot } from "./contact_entries";
import {
  is_hosted_owner_pin,
  is_settled,
  load_identity_pin,
  load_owner_pin,
} from "./ratchet_pin_records";

export type SavedKeyLookup =
  | { fingerprint: string; conflict: boolean; owner: boolean }
  | "unreadable"
  | null;

async function exact_address_counterpart(
  email: string,
  slot: ContactSlot,
): Promise<SavedKeyLookup> {
  const exact = await open_contact_as(email, "external");

  if (exact.contact.id === slot.contact.id) return null;

  const exact_owner = await load_owner_pin(exact);

  if (!is_settled(exact_owner)) return "unreadable";
  if (exact_owner.state !== "found") return null;

  return {
    fingerprint: exact_owner.value.fingerprint,
    conflict: exact_owner.conflict,
    owner: true,
  };
}

export async function saved_counterpart(
  email: string,
  slot: ContactSlot,
): Promise<SavedKeyLookup> {
  if (slot.contact.kind === "hosted") {
    return exact_address_counterpart(email, slot);
  }

  const hosted = await open_contact_as(email, "hosted");

  if (hosted.contact.id === slot.contact.id) return null;

  const hosted_owner = await load_owner_pin(hosted);
  const hosted_identity = await load_identity_pin(hosted);

  if (!is_settled(hosted_owner) || !is_settled(hosted_identity)) {
    return "unreadable";
  }

  if (
    hosted_owner.state === "found" &&
    is_hosted_owner_pin(hosted_owner, hosted_identity)
  ) {
    return {
      fingerprint: hosted_owner.value.fingerprint,
      conflict: hosted_owner.conflict,
      owner: true,
    };
  }

  if (hosted_identity.state === "found") {
    return {
      fingerprint: hosted_identity.value.fingerprint,
      conflict: hosted_identity.conflict,
      owner: false,
    };
  }

  return null;
}

export function saved_key_shadow(
  counterpart: SavedKeyLookup,
  fingerprint: string,
): "unknown" | "changed" | null {
  if (counterpart === null) return null;
  if (counterpart === "unreadable" || !counterpart.owner) return "unknown";

  return counterpart.conflict || counterpart.fingerprint !== fingerprint
    ? "changed"
    : null;
}
