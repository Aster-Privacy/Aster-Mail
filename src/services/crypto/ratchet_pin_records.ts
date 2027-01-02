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
import { IDENTITY_PIN_PREFIX, OWNER_KEY_PIN_PREFIX } from "./storage_key_names";
import { canonical_address_form } from "./address_identity_entry";
import { compute_hash } from "./key_manager_core";
import { is_dated_key_entry_required } from "./crypto_enforcement_policy";
import {
  read_contact_entry,
  type ContactRead,
  type ContactSlot,
} from "./contact_entries";
import { retired_field, with_retired_of } from "./retired_identity_keys";

export interface StoredOwnerKeyPin {
  fingerprint: string;
  pinned_at: number;
  hosted?: boolean;
  missing_accepted_at?: number;
  saved_late?: boolean;
  from_mail?: true;
  held_back?: boolean;
  unreviewed?: true;
  returned?: true;
  noted?: true;
  used?: true;
  account_only?: true;
  confirmed?: boolean;
  settled_owner?: string;
  retired?: string[];
}

export interface StoredIdentityPin {
  fingerprint: string;
  verified: boolean;
  pinned_at: number;
  pq_seen?: boolean;
  pq_signed_seen?: boolean;
  x3dh_seen?: number;
  x3dh_bound_at?: AccountBoundFloors;
  rotated?: boolean;
  missing_accepted_at?: number;
  address_rooted?: boolean;
  signed_at?: number;
  keys_digest?: string;
  retired?: string[];
  confirmed?: true;
}

export function confirmed_field(confirmed: boolean): { confirmed?: true } {
  return confirmed ? { confirmed: true } : {};
}

export function rooted_field(address_rooted: boolean): {
  address_rooted?: true;
} {
  return address_rooted ? { address_rooted: true } : {};
}

const HIGHEST_REMEMBERED_X3DH = 5;

export function highest_x3dh_seen(
  stored: number | null | undefined,
  advertised: number | null | undefined,
): number {
  let highest = 1;

  for (const value of [stored, advertised]) {
    if (typeof value === "number" && Number.isFinite(value)) {
      highest = Math.max(highest, Math.floor(value));
    }
  }

  highest = Math.min(highest, HIGHEST_REMEMBERED_X3DH);

  return highest;
}

export function signed_pq_field(signed: boolean | undefined): {
  pq_signed_seen?: true;
} {
  return signed ? { pq_signed_seen: true } : {};
}

export function x3dh_field(x3dh_seen: number | undefined): {
  x3dh_seen?: number;
} {
  return x3dh_seen !== undefined && x3dh_seen > 1 ? { x3dh_seen } : {};
}

export type AccountBoundFloors = Readonly<Record<string, number>>;

export const ACCOUNT_BOUND_FLOORS_MAX = 64;

export function valid_bound_at(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : null;
}

export function bound_floor_key(our_address: string): string {
  return (
    canonical_address_form(our_address) || our_address.trim().toLowerCase()
  );
}

export function merge_bound_floors(
  ...sources: (AccountBoundFloors | null | undefined)[]
): Record<string, number> {
  const merged: Record<string, number> = {};

  for (const source of sources) {
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      continue;
    }

    for (const [address, value] of Object.entries(source)) {
      const key = bound_floor_key(address);
      const at = valid_bound_at(value);

      if (!key || at === null) continue;

      const previous = merged[key];

      merged[key] = previous === undefined ? at : Math.min(previous, at);
    }
  }

  return merged;
}

export function bound_at_field(
  ...sources: (AccountBoundFloors | null | undefined)[]
): { x3dh_bound_at?: AccountBoundFloors } {
  const merged = merge_bound_floors(...sources);

  return Object.keys(merged).length > 0 ? { x3dh_bound_at: merged } : {};
}

export function hosted_field(slot: ContactSlot): { hosted?: true } {
  return slot.contact.kind === "hosted" ? { hosted: true } : {};
}

export function is_hosted_owner_pin(
  owner: ContactRead<StoredOwnerKeyPin>,
  identity: ContactRead<StoredIdentityPin>,
): boolean {
  return (
    owner.state === "found" &&
    (owner.value.hosted === true || identity.state === "found")
  );
}

export function same_fingerprint(
  left: { fingerprint: string },
  right: { fingerprint: string },
): boolean {
  return left.fingerprint === right.fingerprint;
}

export function merge_identity_pins(
  left: StoredIdentityPin,
  right: StoredIdentityPin,
): StoredIdentityPin {
  return {
    fingerprint: left.fingerprint,
    verified: left.verified || right.verified,
    pinned_at: Math.min(left.pinned_at, right.pinned_at),
    pq_seen: Boolean(left.pq_seen) || Boolean(right.pq_seen),
    ...signed_pq_field(
      Boolean(left.pq_signed_seen) || Boolean(right.pq_signed_seen),
    ),
    ...x3dh_field(highest_x3dh_seen(left.x3dh_seen, right.x3dh_seen)),
    ...bound_at_field(left.x3dh_bound_at, right.x3dh_bound_at),
    ...(left.rotated || right.rotated ? { rotated: true } : {}),
    ...rooted_field(
      Boolean(left.address_rooted) || Boolean(right.address_rooted),
    ),
    ...signed_at_field(left.signed_at, right.signed_at ?? null),
    ...keys_digest_field(
      left,
      right.keys_digest ?? null,
      right.signed_at ?? null,
    ),
    ...retired_field(left.fingerprint, left.retired, right.retired),
    ...confirmed_field(Boolean(left.confirmed) || Boolean(right.confirmed)),
    ...(left.missing_accepted_at && right.missing_accepted_at
      ? {
          missing_accepted_at: Math.max(
            left.missing_accepted_at,
            right.missing_accepted_at,
          ),
        }
      : {}),
  };
}

export function load_identity_pin(
  slot: ContactSlot,
): Promise<ContactRead<StoredIdentityPin>> {
  return read_contact_entry<StoredIdentityPin>(
    IDENTITY_PIN_PREFIX,
    slot,
    same_fingerprint,
    merge_identity_pins,
    with_retired_of,
  );
}

export function merge_owner_pins(
  left: StoredOwnerKeyPin,
  right: StoredOwnerKeyPin,
): StoredOwnerKeyPin {
  return {
    ...merge_owner_states(left, right),
    ...retired_field(left.fingerprint, left.retired, right.retired),
  };
}

function merge_owner_states(
  left: StoredOwnerKeyPin,
  right: StoredOwnerKeyPin,
): StoredOwnerKeyPin {
  const ordered = merge_owner_order(left, right);
  const used = left.used || right.used;
  const merged: StoredOwnerKeyPin = used
    ? { ...ordered, used: true }
    : left.from_mail || right.from_mail
      ? { ...ordered, from_mail: true }
      : ordered;

  if (used) delete merged.from_mail;
  if (left.unreviewed || right.unreviewed) merged.unreviewed = true;
  if (left.returned || right.returned) merged.returned = true;
  if (!left.noted || !right.noted) delete merged.noted;

  return left.held_back || right.held_back
    ? { ...merged, held_back: true }
    : merged;
}

function merge_owner_order(
  left: StoredOwnerKeyPin,
  right: StoredOwnerKeyPin,
): StoredOwnerKeyPin {
  const { saved_late: left_late, ...kept } = left;

  if (left_late || right.saved_late) return { ...kept, saved_late: true };
  if (left_late === false) return left;
  if (right.saved_late === false) return right;

  return { ...kept, pinned_at: Math.min(left.pinned_at, right.pinned_at) };
}

export function load_owner_pin(
  slot: ContactSlot,
): Promise<ContactRead<StoredOwnerKeyPin>> {
  return read_contact_entry<StoredOwnerKeyPin>(
    OWNER_KEY_PIN_PREFIX,
    slot,
    same_fingerprint,
    merge_owner_pins,
    with_retired_of,
  );
}

export function is_settled<T>(
  read: ContactRead<T>,
): read is
  { state: "found"; value: T; conflict: boolean } | { state: "absent" } {
  return read.state === "found" || read.state === "absent";
}

export function settled_value<T>(read: ContactRead<T>): T | null {
  return read.state === "found" ? read.value : null;
}

export function readable_value<T>(read: ContactRead<T> | null): T | null {
  if (read?.state === "unreadable") return read.kept ?? null;

  return read && settled_value(read);
}

export function settled_identity_pin(
  read: ContactRead<StoredIdentityPin>,
): StoredIdentityPin | null {
  const pin = settled_value(read);

  if (!pin || read.state !== "found" || !read.conflict) return pin;

  const unreviewed = { ...pin, verified: false };

  delete unreviewed.confirmed;

  return unreviewed;
}

export const SIGNED_AT_SKEW_MS = 60 * 60 * 1000;

export function signed_at_field(
  previous: number | undefined,
  signed_at: number | null,
): { signed_at?: number } {
  const ceiling = Date.now() + SIGNED_AT_SKEW_MS;
  const latest = Math.min(Math.max(previous ?? 0, signed_at ?? 0), ceiling);

  return latest > 0 ? { signed_at: latest } : {};
}

export function keys_digest_field(
  previous: { keys_digest?: string; signed_at?: number } | null,
  keys_digest: string | null,
  signed_at: number | null,
): { keys_digest?: string } {
  const latest =
    keys_digest !== null && (signed_at ?? 0) >= (previous?.signed_at ?? 0)
      ? keys_digest
      : (previous?.keys_digest ?? keys_digest);

  return latest ? { keys_digest: latest } : {};
}

export function is_rolled_back_bundle(
  existing: StoredIdentityPin,
  keys_digest: string | null,
  signed_at: number | null,
): boolean {
  if (
    keys_digest === null ||
    existing.keys_digest === undefined ||
    existing.keys_digest === keys_digest
  ) {
    return false;
  }

  if (signed_at === null && is_dated_key_entry_required()) {
    return existing.signed_at !== undefined;
  }

  return is_signed_before_pin(existing.signed_at, signed_at);
}

export function is_signed_after_pin(
  existing: StoredIdentityPin,
  signed_at: number | null,
): boolean {
  const reference = existing.signed_at ?? existing.pinned_at;

  return (
    signed_at !== null &&
    typeof reference === "number" &&
    signed_at > Math.min(reference, Date.now())
  );
}

export function is_signed_before_pin(
  previous: number | undefined,
  signed_at: number | null,
): boolean {
  return (
    previous !== undefined &&
    signed_at !== null &&
    signed_at + SIGNED_AT_SKEW_MS < Math.min(previous, Date.now())
  );
}

interface EntryKeys {
  signed_prekey: string;
  pq_kem_public_key?: string | null;
}

export async function bundle_keys_digest(
  keys: EntryKeys | null,
): Promise<string | null> {
  if (!keys) return null;

  return compute_hash(
    new TextEncoder().encode(
      `${keys.signed_prekey}|${keys.pq_kem_public_key ?? ""}`,
    ),
  );
}

export async function kept_digest(
  pin: StoredIdentityPin | null | false,
  signed_at: number | null,
  accepted: EntryKeys | null,
): Promise<{ keys_digest?: string }> {
  const accepted_digest = await bundle_keys_digest(accepted);

  if (accepted_digest) return { keys_digest: accepted_digest };
  if (!pin || is_signed_before_pin(pin.signed_at, signed_at)) return {};

  return keys_digest_field(pin, null, null);
}

export function is_stale_trust_offer(
  identity: StoredIdentityPin | null,
  signed_at: number | null,
  fingerprint: string | null,
): boolean {
  return (
    !!identity &&
    fingerprint !== null &&
    identity.fingerprint !== fingerprint &&
    is_signed_before_pin(identity.signed_at, signed_at)
  );
}
