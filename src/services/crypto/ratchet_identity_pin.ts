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
  note_accepted_pin_in_lock,
  type AccountSignature,
  read_verification,
} from "./safety_number_record";
import {
  ACCEPTED_BUNDLE_PREFIX,
  FIRST_CONTACT_PREFIX,
  HANDSHAKE_DOWNGRADE_PREFIX,
  IDENTITY_CHANGE_PREFIX,
  IDENTITY_PIN_PREFIX,
  IDENTITY_UNTRUSTED_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  SENDER_HISTORY_PREFIX,
} from "./storage_key_names";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  dismiss_peer_identity_event,
  record_peer_identity_event,
} from "./ratchet_verification_status";
import {
  KeyPinUnavailableError,
  RecipientPinUnreadableError,
} from "./ratchet_types";
import {
  create_contact_entry,
  delete_contact_entry,
  is_shared_unreadable,
  mark_contact_reviewed,
  open_contact_as,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
  type ContactRead,
  type ContactSlot,
} from "./contact_entries";
import {
  ACCOUNT_BOUND_FLOORS_MAX,
  type AccountBoundFloors,
  bound_at_field,
  bound_floor_key,
  confirmed_field,
  highest_x3dh_seen,
  hosted_field,
  is_hosted_owner_pin,
  is_rolled_back_bundle,
  is_settled,
  is_signed_after_pin,
  is_signed_before_pin,
  is_stale_trust_offer,
  keys_digest_field,
  load_identity_pin,
  load_owner_pin,
  merge_bound_floors,
  readable_value,
  rooted_field,
  same_fingerprint,
  settled_identity_pin,
  settled_value,
  signed_at_field,
  signed_pq_field,
  type StoredIdentityPin,
  type StoredOwnerKeyPin,
  valid_bound_at,
  x3dh_field,
} from "./ratchet_pin_records";
import {
  contradicts_identity_pin,
  hold_back_earlier_owner_pin_in_lock,
  is_held_back_owner_pin,
  is_identity_pin_absent,
  is_user_confirmed_owner_pin,
  known_owner_pin_status,
  is_late_owner_pin,
  is_owner_pin_only_from_mail,
  settle_named_owner_in_lock,
  settle_owner_pin_order_in_lock,
  type OwnerPinOrigin,
  is_opening_origin,
  is_session_origin,
} from "./owner_pin_order";
import { first_owner_key_proof } from "./owner_key_evidence";
import { type SavedKeyLookup } from "./saved_key_lookup";
import {
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  lookup_saved_key,
  open_pin_contact,
  unconfirmed_pin_shadow,
  unpinned_history_refusal,
} from "./saved_pin_lookup";
import {
  entry_endorser_fingerprints,
  is_identity_break,
  is_retired_key,
  replaced_pin_field,
  retired_fingerprints,
  trust_refusal,
  with_change_history,
  type TrustRecipientKeysResult,
} from "./retired_identity_keys";
import { unopenable_entry_replacer } from "./session_opening_replacement";
import { invalidate_sender_lookups } from "./sender_lookup_cache";

import { load_openpgp } from "@/services/crypto/openpgp_loader";

export type { AccountBoundFloors } from "./ratchet_pin_records";

export type OwnerKeyPinStatus = "first" | "ok" | "changed" | "unknown";

export type RecipientPinHealth = "settled" | "conflict" | "unreadable";

export interface RecipientPinSnapshot {
  health: RecipientPinHealth;
  identity_fingerprint: string | null;
  owner_fingerprint: string | null;
  identity_unreviewed?: boolean;
  owner_unreviewed?: boolean;
  flagged: boolean;
  change: IdentityChangeRecord | null;
  retired?: string[];
  owner_retired?: string[];
  owner_unreadable?: boolean;
  compared?: boolean;
  known_from_mail?: boolean;
  awaits_account_review?: boolean;
}

interface StoredUntrustedFlag {
  flagged_at: number;
  version?: number;
}

const UNTRUSTED_FLAG_VERSION = 2;

function is_flag_raised(read: ContactRead<StoredUntrustedFlag>): boolean {
  return (
    read.state === "found" && read.value.version === UNTRUSTED_FLAG_VERSION
  );
}

interface StoredAcceptedBundle {
  fingerprint: string;
  accepted_at: number;
}

export interface RecipientBundleBinding {
  kem_identity_key: string;
  signed_prekey: string;
  signed_prekey_signature: string;
  pq_kem_public_key?: string | null;
}

type BundleKeys = Pick<
  RecipientBundleBinding,
  "signed_prekey" | "pq_kem_public_key"
> & { signed_prekey_signature?: string };

export type IdentityPinStatus =
  "first" | "ok" | "rotated" | "drift" | "unreadable" | "unknown";

export interface IdentityPinRecord {
  fingerprint: string;
  rotated: boolean;
  address_rooted: boolean;
  verified?: boolean;
  conflict?: boolean;
}

export type IdentityPinLookup = IdentityPinRecord | "unreadable" | null;

export type IdentityPinPresence =
  "absent" | "present" | "unreadable" | "unavailable";

export interface IdentityChangeRecord {
  previous_fingerprint: string;
  fingerprint: string;
  changed_at: number;
}

export const MAX_REMEMBERED_IDENTITIES = 12;

const open_pins = open_pin_contact;

function remembered_keys(stored: unknown): string[] {
  return Array.isArray(stored)
    ? stored.filter((value): value is string => typeof value === "string")
    : [];
}

export async function read_sender_history(
  slot: ContactSlot,
): Promise<ContactRead<string[]>> {
  const read = await read_contact_entry<string[]>(
    SENDER_HISTORY_PREFIX,
    slot,
    () => true,
    (left, right) =>
      [...new Set([...remembered_keys(left), ...remembered_keys(right)])].slice(
        0,
        MAX_REMEMBERED_IDENTITIES,
      ),
  );

  return read.state === "found"
    ? { ...read, value: remembered_keys(read.value) }
    : read;
}

export interface StoredFirstContact {
  pending: string[];
  confirmed: string[];
}

export function capped_keys(keys: string[]): string[] {
  return [...new Set(keys)].slice(-MAX_REMEMBERED_IDENTITIES);
}

function normalize_first_contact(stored: unknown): StoredFirstContact {
  const record =
    stored && typeof stored === "object"
      ? (stored as Record<string, unknown>)
      : {};

  return {
    pending: remembered_keys(record.pending),
    confirmed: remembered_keys(record.confirmed),
  };
}

function merge_first_contact(
  left: unknown,
  right: unknown,
): StoredFirstContact {
  const first = normalize_first_contact(left);
  const second = normalize_first_contact(right);

  return {
    pending: capped_keys([...first.pending, ...second.pending]),
    confirmed: capped_keys([...first.confirmed, ...second.confirmed]),
  };
}

export async function load_first_contact(
  slot: ContactSlot,
): Promise<ContactRead<StoredFirstContact>> {
  const read = await read_contact_entry<StoredFirstContact>(
    FIRST_CONTACT_PREFIX,
    slot,
    () => true,
    merge_first_contact,
  );

  return read.state === "found"
    ? { ...read, value: normalize_first_contact(read.value) }
    : read;
}

async function confirm_first_contact_in_lock(
  slot: ContactSlot,
  identity_key: string,
): Promise<void> {
  const read = await load_first_contact(slot).catch(() => null);
  const current = (read && settled_value(read)) ?? {
    pending: [],
    confirmed: [],
  };

  await write_contact_entry(FIRST_CONTACT_PREFIX, slot, {
    pending: current.pending.filter((key) => key !== identity_key),
    confirmed: capped_keys([
      ...current.confirmed.filter((key) => key !== identity_key),
      identity_key,
    ]),
  } satisfies StoredFirstContact);
}

export async function note_first_contact_identity(
  pin_id: string,
  identity_key: string,
  persist = true,
): Promise<boolean> {
  if (!pin_id || !identity_key) return false;

  try {
    const slot = await open_pins(pin_id);

    if (!slot) return false;

    return await with_contact_lock(slot, async () => {
      const read = await load_first_contact(slot);

      if (!is_settled(read)) return false;

      const current = settled_value(read) ?? { pending: [], confirmed: [] };

      if (
        current.pending.includes(identity_key) ||
        current.confirmed.includes(identity_key)
      ) {
        return true;
      }

      if (!persist) return true;

      await write_contact_entry(FIRST_CONTACT_PREFIX, slot, {
        pending: capped_keys([...current.pending, identity_key]),
        confirmed: current.confirmed,
      } satisfies StoredFirstContact);

      return true;
    });
  } catch {
    return false;
  }
}

export type FirstContactStanding =
  "confirmed" | "pending" | "absent" | "unreadable";

export async function first_contact_standing(
  pin_id: string,
  identity_key: string,
): Promise<FirstContactStanding> {
  if (!pin_id || !identity_key) return "unreadable";

  try {
    const slot = await open_pins(pin_id);

    if (!slot) return "unreadable";

    const read = await load_first_contact(slot);

    if (!is_settled(read)) return "unreadable";

    const record = settled_value(read);

    if (record?.confirmed.includes(identity_key)) return "confirmed";
    if (record?.pending.includes(identity_key)) return "pending";
    if ((record?.pending.length ?? 0) >= MAX_REMEMBERED_IDENTITIES) {
      return "unreadable";
    }

    return "absent";
  } catch {
    return "unreadable";
  }
}

export async function is_identity_confirmed_by_user(
  pin_id: string,
  identity_key: string,
): Promise<boolean> {
  return (await first_contact_standing(pin_id, identity_key)) === "confirmed";
}

function holds_only(keys: string[] | null | undefined, key: string): boolean {
  return !!keys && keys.length === 1 && keys[0] === key;
}

export async function is_only_first_contact(
  pin_id: string,
  identity_key: string,
): Promise<boolean> {
  if (!pin_id || !identity_key) return false;

  try {
    const slot = await open_pins(pin_id);

    if (!slot) return false;

    const [contact, history, change] = await Promise.all([
      load_first_contact(slot),
      read_sender_history(slot),
      load_identity_change(slot),
    ]);

    if (!is_settled(contact) || !is_settled(history) || !is_settled(change)) {
      return false;
    }

    const record = settled_value(contact);

    return (
      record?.confirmed.length === 0 &&
      holds_only(record.pending, identity_key) &&
      holds_only(settled_value(history), identity_key) &&
      !settled_value(change)
    );
  } catch {
    return false;
  }
}

export async function is_first_contact_unconfirmed(
  pin_id: string,
  identity_key: string,
): Promise<boolean> {
  return !(await is_identity_confirmed_by_user(pin_id, identity_key));
}

export function load_identity_change(
  slot: ContactSlot,
): Promise<ContactRead<IdentityChangeRecord>> {
  return read_contact_entry<IdentityChangeRecord>(
    IDENTITY_CHANGE_PREFIX,
    slot,
    (left, right) =>
      left.fingerprint === right.fingerprint &&
      left.previous_fingerprint === right.previous_fingerprint,
  );
}

function load_untrusted_flag(
  slot: ContactSlot,
): Promise<ContactRead<StoredUntrustedFlag>> {
  return read_contact_entry<StoredUntrustedFlag>(
    IDENTITY_UNTRUSTED_PREFIX,
    slot,
    () => true,
  );
}

async function note_identity_change_in_lock(
  slot: ContactSlot,
  previous_fingerprint: string,
  fingerprint: string,
): Promise<void> {
  await settle_owner_pin_order_in_lock(slot);
  await write_contact_entry(IDENTITY_CHANGE_PREFIX, slot, {
    previous_fingerprint,
    fingerprint,
    changed_at: Date.now(),
  } satisfies IdentityChangeRecord);
}

async function pin_identity_in_lock(
  slot: ContactSlot,
  pin_id: string,
  fingerprint: string,
  verified: boolean,
  advertises_pq: boolean,
  address_rooted: boolean,
  advertised_x3dh: number | null,
  signs_pq: boolean,
  signed_at: number | null,
  endorsed: boolean,
  keys_digest: string | null,
  endorsers: string[] = [],
  commit = true,
): Promise<IdentityPinStatus> {
  let read = await load_identity_pin(slot);

  if (read.state === "absent") {
    const history = await read_sender_history(slot);
    const refusal = await unpinned_history_refusal(
      history,
      fingerprint,
      endorsed || (verified && (await is_user_confirmed_owner_pin(slot))),
      endorsers,
    );

    if (refusal) return refusal;
    if (!commit) return "first";

    await hold_back_earlier_owner_pin_in_lock(slot, history);

    const created = await create_contact_entry(IDENTITY_PIN_PREFIX, slot, {
      fingerprint,
      verified,
      pinned_at: Date.now(),
      pq_seen: advertises_pq,
      ...signed_pq_field(signs_pq),
      x3dh_seen: highest_x3dh_seen(null, advertised_x3dh),
      ...rooted_field(address_rooted),
      ...signed_at_field(undefined, signed_at),
      ...keys_digest_field(null, keys_digest, signed_at),
    } satisfies StoredIdentityPin);

    if (created) return "first";

    read = await load_identity_pin(slot);
  }

  if (read.state !== "found") return "unreadable";
  if (read.conflict) return "drift";

  let existing = read.value;
  const pq_seen = Boolean(existing.pq_seen) || advertises_pq;
  const pq_signed_seen = Boolean(existing.pq_signed_seen) || signs_pq;
  const x3dh_seen = highest_x3dh_seen(existing.x3dh_seen, advertised_x3dh);
  const rooted = Boolean(existing.address_rooted) || address_rooted;

  if (existing.fingerprint !== fingerprint) {
    if (!endorsed && (!verified || (await is_held_back_owner_pin(slot)))) {
      return "drift";
    }

    const change = await load_identity_change(slot).catch(() => null);

    existing = with_change_history(existing, change && settled_value(change));

    if (
      is_identity_break(existing, fingerprint, address_rooted, endorsers) ||
      (endorsed
        ? is_signed_before_pin(existing.signed_at, signed_at)
        : !is_signed_after_pin(existing, signed_at))
    ) {
      return "drift";
    }

    if (!commit) return "rotated";

    await note_identity_change_in_lock(slot, existing.fingerprint, fingerprint);
    await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
      fingerprint,
      verified,
      pinned_at: Date.now(),
      pq_seen,
      ...signed_pq_field(pq_signed_seen),
      x3dh_seen,
      ...bound_at_field(existing.x3dh_bound_at),
      ...(existing.rotated || !endorsed ? { rotated: true } : {}),
      ...rooted_field(rooted),
      ...signed_at_field(existing.signed_at, signed_at),
      ...keys_digest_field(null, keys_digest, signed_at),
      ...replaced_pin_field(existing, fingerprint),
    } satisfies StoredIdentityPin);

    record_peer_identity_event(pin_id, "rotated");

    return "rotated";
  }

  if (is_rolled_back_bundle(existing, keys_digest, signed_at)) return "drift";
  if (!commit) return "ok";

  const latest_keys = keys_digest_field(existing, keys_digest, signed_at);

  if (
    (verified && !existing.verified) ||
    latest_keys.keys_digest !== existing.keys_digest ||
    pq_seen !== Boolean(existing.pq_seen) ||
    pq_signed_seen !== Boolean(existing.pq_signed_seen) ||
    x3dh_seen !== highest_x3dh_seen(existing.x3dh_seen, null) ||
    rooted !== Boolean(existing.address_rooted) ||
    signed_at_field(existing.signed_at, signed_at).signed_at !==
      existing.signed_at
  ) {
    await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
      ...existing,
      verified: existing.verified || verified,
      pq_seen,
      ...signed_pq_field(pq_signed_seen),
      x3dh_seen,
      ...rooted_field(rooted),
      ...signed_at_field(existing.signed_at, signed_at),
      ...latest_keys,
    } satisfies StoredIdentityPin);
  }

  return "ok";
}

export async function check_and_pin_identity(
  pin_id: string,
  kem_identity_key: string,
  verified: boolean = false,
  advertises_pq: boolean = false,
  address_rooted: boolean = false,
  advertised_x3dh: number | null = null,
  signs_pq: boolean = false,
  signed_at: number | null = null,
  endorsed: boolean = false,
  bundle_keys: BundleKeys | null = null,
  commit = true,
): Promise<IdentityPinStatus> {
  try {
    if (!pin_id || !kem_identity_key) {
      return "unknown";
    }

    const fingerprint = await compute_hash(base64_to_array(kem_identity_key));
    const keys_digest = bundle_keys
      ? await compute_hash(
          new TextEncoder().encode(
            `${bundle_keys.signed_prekey}|${bundle_keys.pq_kem_public_key ?? ""}`,
          ),
        )
      : null;
    const endorsers = await entry_endorser_fingerprints(
      pin_id,
      bundle_keys && { ...bundle_keys, kem_identity_key },
    );
    const slot = await open_pins(pin_id);

    if (!slot) return "unknown";

    return await with_contact_lock(slot, () =>
      pin_identity_in_lock(
        slot,
        pin_id,
        fingerprint,
        verified,
        advertises_pq,
        address_rooted,
        advertised_x3dh,
        signs_pq,
        signed_at,
        endorsed,
        keys_digest,
        endorsers,
        commit,
      ),
    );
  } catch {
    return "unknown";
  }
}

export async function adopt_endorsed_identity_in_lock(
  slot: ContactSlot,
  identity_key: string,
): Promise<"first" | "ok" | "rotated" | null> {
  const fingerprint = await compute_hash(base64_to_array(identity_key));
  let read = await load_identity_pin(slot);

  if (read.state === "absent") {
    await hold_back_earlier_owner_pin_in_lock(
      slot,
      await read_sender_history(slot),
    );

    const created = await create_contact_entry(IDENTITY_PIN_PREFIX, slot, {
      fingerprint,
      verified: false,
      pinned_at: Date.now(),
      pq_seen: false,
      ...rooted_field(true),
    } satisfies StoredIdentityPin);

    if (created) return "first";

    read = await load_identity_pin(slot);
  }

  if (read.state !== "found" || read.conflict) return null;

  const pending = await load_identity_change(slot).catch(() => null);
  const existing = with_change_history(
    read.value,
    pending && settled_value(pending),
  );

  if (existing.rotated && existing.fingerprint !== fingerprint) return null;
  if (is_retired_key(existing, fingerprint)) return null;
  if (existing.fingerprint !== fingerprint) {
    await note_identity_change_in_lock(slot, existing.fingerprint, fingerprint);
  }

  await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
    fingerprint,
    verified: existing.verified,
    pinned_at:
      existing.fingerprint === fingerprint ? existing.pinned_at : Date.now(),
    pq_seen: existing.pq_seen,
    ...signed_pq_field(existing.pq_signed_seen),
    ...x3dh_field(existing.x3dh_seen),
    ...bound_at_field(existing.x3dh_bound_at),
    ...rooted_field(true),
    ...signed_at_field(existing.signed_at, null),
    ...(existing.fingerprint === fingerprint
      ? keys_digest_field(existing, null, null)
      : {}),
    ...replaced_pin_field(existing, fingerprint),
  } satisfies StoredIdentityPin);

  return existing.fingerprint === fingerprint ? "ok" : "rotated";
}

export async function flag_recipient_untrusted(pin_id: string): Promise<void> {
  try {
    const slot = await open_pins(pin_id);

    if (slot) {
      await write_contact_entry(IDENTITY_UNTRUSTED_PREFIX, slot, {
        flagged_at: Date.now(),
        version: UNTRUSTED_FLAG_VERSION,
      } satisfies StoredUntrustedFlag);
    }
  } catch {
    record_peer_identity_event(pin_id, "untrusted");

    return;
  }

  record_peer_identity_event(pin_id, "untrusted");
}

export async function is_recipient_flagged_untrusted(
  pin_id: string,
): Promise<boolean> {
  let slot: ContactSlot | null;
  let flag: ContactRead<StoredUntrustedFlag>;

  try {
    slot = await open_pins(pin_id);
    flag = slot ? await load_untrusted_flag(slot) : { state: "unknown" };
  } catch {
    throw new KeyPinUnavailableError(pin_id);
  }

  if (!slot) throw new KeyPinUnavailableError(pin_id);

  return is_flag_raised(flag);
}

async function bundle_binding_fingerprint(
  bundle: RecipientBundleBinding,
): Promise<string> {
  return compute_hash(
    new TextEncoder().encode(
      [
        bundle.kem_identity_key,
        bundle.signed_prekey,
        bundle.signed_prekey_signature,
        bundle.pq_kem_public_key ?? "",
      ].join("."),
    ),
  );
}

export async function is_recipient_bundle_accepted(
  pin_id: string,
  bundle: RecipientBundleBinding,
): Promise<boolean> {
  try {
    if (!pin_id) return false;

    const slot = await open_pins(pin_id);

    if (!slot) return false;

    const accepted = await read_contact_entry<StoredAcceptedBundle>(
      ACCEPTED_BUNDLE_PREFIX,
      slot,
      same_fingerprint,
    );

    if (accepted.state !== "found" || accepted.conflict) return false;

    return (
      accepted.value.fingerprint === (await bundle_binding_fingerprint(bundle))
    );
  } catch {
    return false;
  }
}

export async function owner_key_fingerprint(
  armored_public_key: string,
): Promise<string> {
  const openpgp = await load_openpgp();

  const key = await openpgp.readKey({ armoredKey: armored_public_key });

  return key.getFingerprint().toLowerCase();
}

async function pin_owner_key_in_lock(
  slot: ContactSlot,
  pin_id: string,
  armored_public_key: string,
  identity_key: string | undefined,
  commit: boolean,
  origin: OwnerPinOrigin,
): Promise<OwnerKeyPinStatus> {
  let read: ContactRead<StoredOwnerKeyPin>;

  try {
    read = await load_owner_pin(slot);
  } catch {
    throw new KeyPinUnavailableError(pin_id);
  }

  if (!is_settled(read)) throw new RecipientPinUnreadableError(pin_id);
  if (read.state === "found" && read.conflict) return "changed";

  const existing = settled_value(read);
  let fingerprint: string;

  await load_openpgp();

  try {
    fingerprint = await owner_key_fingerprint(armored_public_key);
  } catch {
    return existing ? "changed" : "unknown";
  }

  if (existing) {
    if (existing.fingerprint !== fingerprint) return "changed";

    if (existing.confirmed !== true) {
      const shadow = await unconfirmed_pin_shadow(pin_id, slot, fingerprint);

      if (shadow) return shadow;
    }

    return known_owner_pin_status(slot, pin_id, existing, {
      identity_key,
      commit,
      origin,
    });
  }

  if (
    identity_key !== undefined &&
    (await contradicts_identity_pin(slot, pin_id, identity_key))
  ) {
    return "unknown";
  }

  const follows_identity = !(await is_identity_pin_absent(slot));

  if (follows_identity && origin === "mail") return "unknown";

  const shadow = await unconfirmed_pin_shadow(pin_id, slot, fingerprint);

  if (shadow) return shadow;

  const proof = await first_owner_key_proof(
    slot,
    await read_sender_history(slot),
    identity_key,
    fingerprint,
  );

  if (proof === "conflict" && origin !== "mail") return "changed";
  if (!commit) return "first";

  const undecided = proof === "unproven" || proof === "conflict";
  const held = undecided || (proof === "new" && is_session_origin(origin));
  let created: boolean;

  try {
    created = await create_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
      fingerprint,
      pinned_at: Date.now(),
      noted: true,
      ...hosted_field(slot),
      saved_late:
        follows_identity && !(identity_key && is_opening_origin(origin)),
      ...(origin === "mail" || (held && proof !== "new" && !follows_identity)
        ? { from_mail: true as const }
        : {}),
      ...(held ? { held_back: true } : {}),
      ...(undecided || origin === "mail" ? { unreviewed: true as const } : {}),
    } satisfies StoredOwnerKeyPin);
  } catch {
    throw new KeyPinUnavailableError(pin_id);
  }

  if (created) return "first";

  const raced = await load_owner_pin(slot).catch(() => null);

  if (!raced || raced.state !== "found") {
    throw new RecipientPinUnreadableError(pin_id);
  }

  return !raced.conflict && raced.value.fingerprint === fingerprint
    ? "ok"
    : "changed";
}

export async function check_owner_key_pin(
  pin_id: string,
  armored_public_key: string,
  identity_key?: string,
  commit = true,
  origin: OwnerPinOrigin = "later",
): Promise<OwnerKeyPinStatus> {
  if (!pin_id || !armored_public_key) return "unknown";

  let slot: ContactSlot | null;

  try {
    slot = await open_pins(pin_id);
  } catch {
    throw new KeyPinUnavailableError(pin_id);
  }

  if (!slot) throw new KeyPinUnavailableError(pin_id);

  const opened = slot;

  return with_contact_lock(opened, () =>
    pin_owner_key_in_lock(
      opened,
      pin_id,
      armored_public_key,
      identity_key,
      commit,
      origin,
    ),
  );
}

export type { SavedKeyLookup };
export {
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  lookup_saved_key,
  open_pin_contact,
};

export interface SavedRecipientKey {
  fingerprint: string;
  accepted_missing: boolean;
  unreadable: boolean;
}

interface SavedKeySources {
  sources: SavedKeySource[];
  unreadable: boolean;
  direct_readable: boolean;
}

interface SavedKeySource {
  prefix: string;
  slot: ContactSlot;
  value: StoredIdentityPin | StoredOwnerKeyPin;
}

async function saved_key_sources(email: string): Promise<SavedKeySources> {
  const sources: SavedKeySource[] = [];
  let unreadable = false;
  const direct = await open_contact_as(email, "external");
  const hosted = await open_contact_as(email, "hosted");
  const direct_owner = await load_owner_pin(direct);

  if (direct_owner.state === "unreadable") unreadable = true;

  if (direct_owner.state === "found") {
    sources.push({
      prefix: OWNER_KEY_PIN_PREFIX,
      slot: direct,
      value: direct_owner.value,
    });
  }

  const hosted_identity = await load_identity_pin(hosted);

  if (hosted_identity.state === "unreadable") unreadable = true;

  if (hosted_identity.state === "found") {
    sources.push({
      prefix: IDENTITY_PIN_PREFIX,
      slot: hosted,
      value: hosted_identity.value,
    });
  }

  if (hosted.contact.id !== direct.contact.id) {
    const hosted_owner = await load_owner_pin(hosted);

    if (hosted_owner.state === "unreadable") unreadable = true;

    if (
      hosted_owner.state === "found" &&
      is_hosted_owner_pin(hosted_owner, hosted_identity)
    ) {
      sources.push({
        prefix: OWNER_KEY_PIN_PREFIX,
        slot: hosted,
        value: hosted_owner.value,
      });
    }
  }

  return {
    sources,
    unreadable,
    direct_readable: direct_owner.state === "found",
  };
}

export async function find_saved_recipient_key(
  email: string,
): Promise<SavedRecipientKey | null> {
  const { sources, unreadable, direct_readable } =
    await saved_key_sources(email);

  if (sources.length === 0 && !unreadable) return null;

  const usable = direct_readable || !unreadable;

  return {
    fingerprint: sources[0]?.value.fingerprint ?? "",
    accepted_missing:
      usable &&
      sources.every(
        (source) => typeof source.value.missing_accepted_at === "number",
      ),
    unreadable: !usable,
  };
}

async function mark_saved_recipient_key(
  email: string,
  accepted: boolean,
): Promise<void> {
  for (const source of (await saved_key_sources(email)).sources) {
    const marked = typeof source.value.missing_accepted_at === "number";

    if (marked === accepted) continue;

    await with_contact_lock(source.slot, async () => {
      const read = await read_contact_entry<
        StoredIdentityPin | StoredOwnerKeyPin
      >(source.prefix, source.slot, same_fingerprint);

      if (read.state !== "found" || read.conflict) return;
      if (read.value.fingerprint !== source.value.fingerprint) return;

      const kept = { ...read.value };

      delete kept.missing_accepted_at;

      await write_contact_entry(
        source.prefix,
        source.slot,
        accepted ? { ...kept, missing_accepted_at: Date.now() } : kept,
      );
    });
  }
}

export function accept_missing_recipient_key(email: string): Promise<void> {
  return mark_saved_recipient_key(email, true);
}

export function restore_missing_key_check(email: string): Promise<void> {
  return mark_saved_recipient_key(email, false);
}

export async function replace_owner_key_pin(
  pin_id: string,
  armored_public_key: string,
): Promise<TrustRecipientKeysResult> {
  const slot = await open_pins(pin_id);

  if (!slot) throw new KeyPinUnavailableError(pin_id);

  const fingerprint = await owner_key_fingerprint(armored_public_key);

  return with_contact_lock(slot, async () => {
    const read = await load_owner_pin(slot).catch(() => null);
    const existing = read && settled_value(read);
    const refusal = trust_refusal([], [[existing, fingerprint]]);

    if (refusal) return refusal;

    await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
      fingerprint,
      pinned_at: Date.now(),
      ...hosted_field(slot),
      saved_late: false,
      confirmed: true,
      ...replaced_pin_field(existing, fingerprint),
    } satisfies StoredOwnerKeyPin);
    await note_accepted_pin_in_lock(slot, null, fingerprint, "known");
    await mark_contact_reviewed(slot);

    return "trusted" as const;
  });
}

function worst_health(reads: ContactRead<unknown>[]): RecipientPinHealth {
  if (reads.some((read) => !is_settled(read))) return "unreadable";

  return reads.some((read) => read.state === "found" && read.conflict)
    ? "conflict"
    : "settled";
}

function is_reviewed_pin(read: ContactRead<{ confirmed?: boolean }>): boolean {
  return (
    read.state === "found" && !read.conflict && read.value.confirmed === true
  );
}

export async function read_recipient_pins(
  pin_id: string,
): Promise<RecipientPinSnapshot> {
  const unreadable: RecipientPinSnapshot = {
    health: "unreadable",
    identity_fingerprint: null,
    owner_fingerprint: null,
    flagged: true,
    change: null,
    owner_unreadable: true,
  };

  try {
    const slot = await open_pins(pin_id);

    if (!slot) return unreadable;

    const identity = await load_identity_pin(slot);
    const owner = await load_owner_pin(slot);
    const flag = await load_untrusted_flag(slot);
    const change = await load_identity_change(slot);
    const history = await read_sender_history(slot);
    const owner_pin = settled_value(owner);
    const known_from_mail =
      identity.state === "absent" &&
      (await unpinned_history_refusal(history, "", false, [])) === "drift";
    const owner_from_mail =
      known_from_mail && (await is_owner_pin_only_from_mail(slot));
    const owner_unreviewed =
      owner_from_mail ||
      !is_reviewed_pin(owner) ||
      (owner_pin !== null && (await is_late_owner_pin(slot, owner_pin)));

    return {
      health: worst_health([identity, owner, history]),
      identity_fingerprint: settled_value(identity)?.fingerprint ?? null,
      owner_fingerprint: owner_pin?.fingerprint ?? null,
      identity_unreviewed: !is_reviewed_pin(identity),
      owner_unreviewed,
      flagged:
        is_flag_raised(flag) ||
        (flag.state === "unreadable" && !is_shared_unreadable(flag)),
      change: settled_value(change),
      retired: retired_fingerprints(
        settled_value(identity),
        settled_value(change),
      ),
      owner_retired: owner_pin?.retired,
      owner_unreadable: !is_settled(owner),
      compared: (await read_verification(slot)) !== null,
      known_from_mail,
      awaits_account_review:
        known_from_mail && (owner.state === "absent" || owner_from_mail),
    };
  } catch {
    return { ...unreadable, compared: await has_compared_number(pin_id) };
  }
}

function pin_named_by_change(
  change: IdentityChangeRecord | null,
): StoredIdentityPin | null {
  return (
    change && {
      fingerprint: change.fingerprint,
      verified: false,
      pinned_at: change.changed_at,
    }
  );
}

export async function trust_recipient_keys(
  pin_id: string,
  kem_identity_key: string | null,
  armored_public_key: string | null,
  accepted_bundle: RecipientBundleBinding | null = null,
  address_rooted: boolean = false,
  confirmed_by_user: boolean = false,
  signed_at: number | null = null,
  signature: AccountSignature = "known",
): Promise<TrustRecipientKeysResult> {
  const slot = await open_pins(pin_id);

  if (!slot) throw new KeyPinUnavailableError(pin_id);

  const result = await with_contact_lock(slot, async () => {
    const replace_unopenable =
      confirmed_by_user && unopenable_entry_replacer(slot);
    const known = await load_identity_pin(slot).catch(() => null);
    const change = await load_identity_change(slot).catch(() => null);
    const owner = await load_owner_pin(slot).catch(() => null);
    const fingerprint = kem_identity_key
      ? await compute_hash(base64_to_array(kem_identity_key))
      : null;
    const owner_fingerprint = armored_public_key
      ? await owner_key_fingerprint(armored_public_key)
      : null;
    const owner_pin = readable_value(owner);
    const known_change = readable_value(change);
    const readable_pin = readable_value(known);
    const known_pin = with_change_history(
      known?.state === "unreadable"
        ? (readable_pin ?? pin_named_by_change(known_change))
        : known && settled_identity_pin(known),
      known_change,
    );
    const pq_seen = Boolean(readable_pin?.pq_seen);
    const pq_signed_seen = Boolean(readable_pin?.pq_signed_seen);
    const x3dh_seen = readable_pin?.x3dh_seen;
    const replaces_unreadable = confirmed_by_user && fingerprint !== null;
    const accepts_owner_read = confirmed_by_user
      ? owner !== null
      : armored_public_key !== null || is_shared_unreadable(owner);
    const refusal = trust_refusal(
      [
        ...[known, change].filter(
          (read) => !replaces_unreadable || read?.state !== "unreadable",
        ),
        ...(accepts_owner_read ? [] : [owner]),
      ],
      [
        [known_pin, fingerprint],
        [owner_pin, owner_fingerprint],
      ],
    );

    if (refusal) {
      return [known, change].some((read) => read?.state === "unreadable")
        ? "unreadable"
        : refusal;
    }
    if (is_stale_trust_offer(known_pin, signed_at, fingerprint)) {
      return "retired";
    }

    const same_key = known_pin?.fingerprint === fingerprint;
    const is_undated_offer = accepted_bundle !== null && signed_at === null;
    const identity_pin: StoredIdentityPin | null = fingerprint
      ? {
          fingerprint,
          verified: false,
          pinned_at: Date.now(),
          pq_seen,
          ...signed_pq_field(pq_signed_seen),
          ...x3dh_field(x3dh_seen),
          ...bound_at_field(known_pin?.x3dh_bound_at),
          ...rooted_field(
            address_rooted || (same_key && known_pin?.address_rooted === true),
          ),
          ...signed_at_field(known_pin?.signed_at, signed_at),
          ...(same_key &&
          !is_undated_offer &&
          !is_signed_before_pin(known_pin?.signed_at, signed_at)
            ? keys_digest_field(known_pin, null, null)
            : {}),
          ...replaced_pin_field(known_pin, fingerprint),
          ...confirmed_field(
            confirmed_by_user || (same_key && known_pin?.confirmed === true),
          ),
        }
      : null;
    const accepted_owner_pin: StoredOwnerKeyPin | null = owner_fingerprint
      ? {
          fingerprint: owner_fingerprint,
          pinned_at: Date.now(),
          ...hosted_field(slot),
          saved_late: false,
          ...confirmed_field(confirmed_by_user),
          ...(confirmed_by_user && !fingerprint && known_pin
            ? { account_only: true as const }
            : {}),
          ...replaced_pin_field(owner_pin, owner_fingerprint),
        }
      : null;

    if (replace_unopenable) {
      const accepted_change = fingerprint && {
        previous_fingerprint: known_pin?.fingerprint ?? fingerprint,
        fingerprint,
        changed_at: Date.now(),
      };

      for (const [prefix, read, value] of [
        [IDENTITY_CHANGE_PREFIX, change, accepted_change],
        [IDENTITY_PIN_PREFIX, known, identity_pin],
        [OWNER_KEY_PIN_PREFIX, owner, accepted_owner_pin],
      ] as const) {
        if (read?.state !== "unreadable" || read.shared) continue;
        const replacement = read.kept ? null : value;

        if (!(await replace_unopenable(prefix, replacement))) {
          return "unreadable";
        }
      }
    }

    if (!armored_public_key) {
      await settle_owner_pin_order_in_lock(slot);
    }

    if (accepted_bundle) {
      await write_contact_entry(ACCEPTED_BUNDLE_PREFIX, slot, {
        fingerprint: await bundle_binding_fingerprint(accepted_bundle),
        accepted_at: Date.now(),
      } satisfies StoredAcceptedBundle);
    } else {
      await delete_contact_entry(ACCEPTED_BUNDLE_PREFIX, slot);
    }

    if (identity_pin) {
      await write_contact_entry(IDENTITY_PIN_PREFIX, slot, identity_pin);
    } else if (known?.state === "found" && known.conflict && known_pin) {
      await write_contact_entry(IDENTITY_PIN_PREFIX, slot, known_pin);
    }

    if (accepted_owner_pin) {
      await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, accepted_owner_pin);
    } else if (owner?.state === "found" && owner.conflict && owner_pin) {
      await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
        ...owner_pin,
        confirmed: false,
        saved_late: true,
      } satisfies StoredOwnerKeyPin);
    }

    const history = await read_sender_history(slot).catch(() => null);

    if (!history || !is_settled(history)) {
      await write_contact_entry(
        SENDER_HISTORY_PREFIX,
        slot,
        kem_identity_key ? [kem_identity_key] : [],
      );
    }

    if (confirmed_by_user) {
      if (kem_identity_key) {
        await confirm_first_contact_in_lock(slot, kem_identity_key);
      }
      await settle_named_owner_in_lock(slot, history, owner_fingerprint);
      await note_accepted_pin_in_lock(
        slot,
        fingerprint,
        owner_fingerprint ?? owner_pin?.fingerprint ?? null,
        signature,
      );
    }

    if (kem_identity_key) {
      await delete_contact_entry(IDENTITY_CHANGE_PREFIX, slot);
    }
    await delete_contact_entry(IDENTITY_UNTRUSTED_PREFIX, slot);
    await mark_contact_reviewed(slot);

    return "trusted" as const;
  });

  if (result === "trusted") {
    invalidate_sender_lookups();
    dismiss_peer_identity_event(pin_id);
  }

  return result;
}

export interface PeerDowngradeFloor {
  x3dh_version: number;
  bound_at: AccountBoundFloors;
  pq_seen: boolean;
  pq_signed_seen: boolean;
}

export async function read_peer_downgrade_floor(
  pin_id: string,
): Promise<PeerDowngradeFloor | "unreadable"> {
  if (!pin_id) return "unreadable";

  try {
    const slot = await open_pins(pin_id);

    if (!slot) return "unreadable";

    const read = await load_identity_pin(slot);

    if (!is_settled(read)) return "unreadable";

    const pin = settled_value(read);

    return {
      x3dh_version: highest_x3dh_seen(pin?.x3dh_seen, null),
      bound_at: merge_bound_floors(pin?.x3dh_bound_at),
      pq_seen: pin?.pq_seen === true,
      pq_signed_seen: pin?.pq_signed_seen === true,
    };
  } catch {
    return "unreadable";
  }
}

const LOWERED_HANDSHAKE_VERSION = 4;

export async function lower_remembered_handshake(
  pin_id: string,
  accepts: (marker: ContactRead<unknown>) => boolean = () => true,
): Promise<boolean> {
  const slot = pin_id ? await open_pins(pin_id) : null;

  if (!slot) throw new KeyPinUnavailableError(pin_id);

  return with_contact_lock(slot, async () => {
    const read = await load_identity_pin(slot);

    if (read.state !== "found" || read.conflict) {
      throw new KeyPinUnavailableError(pin_id);
    }

    const marker = await read_contact_entry<unknown>(
      HANDSHAKE_DOWNGRADE_PREFIX,
      slot,
      () => true,
    ).catch((): ContactRead<unknown> => ({ state: "unreadable" }));

    if (!accepts(marker)) return false;

    const lowered: StoredIdentityPin = { ...read.value };

    delete lowered.x3dh_seen;
    delete lowered.x3dh_bound_at;

    await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
      ...lowered,
      ...x3dh_field(
        Math.min(
          highest_x3dh_seen(read.value.x3dh_seen, null),
          LOWERED_HANDSHAKE_VERSION,
        ),
      ),
    } satisfies StoredIdentityPin);
    await delete_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot);

    return true;
  });
}

export type BoundOpeningOutcome = "recorded" | "covered" | "refused" | "retry";

export async function note_account_bound_opening(
  pin_id: string,
  our_address: string,
  kem_identity_key: string,
  sent_at: number | undefined,
): Promise<boolean> {
  return (
    (await settle_account_bound_opening(
      pin_id,
      our_address,
      kem_identity_key,
      sent_at,
    )) === "recorded"
  );
}

export async function settle_account_bound_opening(
  pin_id: string,
  our_address: string,
  kem_identity_key: string,
  sent_at: number | undefined,
): Promise<BoundOpeningOutcome> {
  try {
    const opened_at = valid_bound_at(sent_at);
    const key = bound_floor_key(our_address);

    if (!pin_id || !key || !kem_identity_key || opened_at === null) {
      return "refused";
    }

    const slot = await open_pins(pin_id);

    if (!slot) return "retry";

    const fingerprint = await compute_hash(base64_to_array(kem_identity_key));

    return await with_contact_lock(slot, async () => {
      const read = await load_identity_pin(slot);

      if (read.state !== "found" || read.conflict) return "retry";

      const existing = read.value;

      if (existing.fingerprint !== fingerprint) return "refused";

      const floors = merge_bound_floors(existing.x3dh_bound_at);
      const previous = floors[key];

      if (previous !== undefined && previous <= opened_at) return "covered";

      floors[key] = opened_at;

      while (Object.keys(floors).length > ACCOUNT_BOUND_FLOORS_MAX) {
        const [latest] = Object.entries(floors)
          .filter(([address]) => address !== key)
          .reduce((a, b) => (b[1] > a[1] ? b : a));

        delete floors[latest];
      }

      await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
        ...existing,
        x3dh_bound_at: floors,
      } satisfies StoredIdentityPin);

      return "recorded";
    });
  } catch {
    return "retry";
  }
}

export async function identity_pin_presence(
  pin_id: string,
): Promise<IdentityPinPresence> {
  const slot = pin_id ? await open_pins(pin_id).catch(() => null) : null;

  if (!slot) return "unavailable";

  try {
    const read = await load_identity_pin(slot);

    if (read.state === "found") return "present";
    if (read.state === "absent") return "absent";

    return read.state === "unreadable" ? "unreadable" : "unavailable";
  } catch {
    return "unreadable";
  }
}

async function has_compared_number(pin_id: string): Promise<boolean> {
  try {
    const slot = await open_pins(pin_id);

    return slot !== null && (await read_verification(slot)) !== null;
  } catch {
    return false;
  }
}

export async function acknowledge_identity_change(
  pin_id: string,
  shown?: string | null,
): Promise<void> {
  if (!pin_id) return;

  const slot = await open_pins(pin_id);

  if (!slot) throw new KeyPinUnavailableError(pin_id);

  const settled = await with_contact_lock(slot, async () => {
    const loaded = await load_identity_change(slot).catch(() => null);
    const change = loaded && settled_value(loaded);
    const read = await load_identity_pin(slot).catch(() => null);

    if (!read || !is_settled(read)) return false;

    const pinned = settled_value(read)?.fingerprint ?? null;

    if (shown !== undefined && pinned !== shown) return false;
    if (
      read.state === "found" &&
      !read.conflict &&
      (read.value.rotated || change)
    ) {
      const acknowledged = { ...with_change_history(read.value, change) };

      delete acknowledged.rotated;
      await write_contact_entry(IDENTITY_PIN_PREFIX, slot, acknowledged);
    }

    return delete_contact_entry(IDENTITY_CHANGE_PREFIX, slot).then(() => true);
  });

  if (settled) dismiss_peer_identity_event(pin_id);
}
