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
import type { AccountSignature } from "./safety_number_record";

import { get_recipient_public_key } from "../api/keys";

import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  is_directory_trust_rejected,
  resolve_recipient_identity,
} from "./address_identity_directory";
import {
  is_recipient_bundle_accepted,
  owner_key_fingerprint,
  read_recipient_pins,
  trust_recipient_keys,
  type RecipientBundleBinding,
  type RecipientPinSnapshot,
} from "./ratchet_identity_pin";
import { known_account_signature } from "./known_account_signature";
import { names_other_owner } from "./owner_key_evidence";
import { KeyPinUnavailableError } from "./ratchet_types";
import { get_peer_identity_event } from "./ratchet_verification_status";
import { lookup_parts, owner_unconfirmed } from "./recipient_lookup_parts";
import {
  published_identity,
  published_owner_key,
} from "./published_recipient_keys";
import { is_offer_undated, published_signed_at } from "./published_signed_at";
import {
  is_offered_key_retired,
  type TrustRecipientKeysResult,
} from "./retired_identity_keys";
import {
  is_published_bundle_unverified,
  saved_keys_fail_signature,
} from "./published_bundle_signature";

import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";

export type RecipientIdentityStatus =
  "unchanged" | "rotated" | "untrusted" | "retired" | "unverifiable";

interface RecipientIdentitySnapshot {
  status: RecipientIdentityStatus;
  kem_identity_key: string | null;
  owner_public_key: string | null;
  published_bundle: RecipientBundleBinding | null;
}

async function snapshot_recipient_identity(
  email: string,
): Promise<RecipientIdentitySnapshot> {
  const { pin_id, username } = lookup_parts(email);
  const none: RecipientIdentitySnapshot = {
    status: "unchanged",
    kem_identity_key: null,
    owner_public_key: null,
    published_bundle: null,
  };

  if (!pin_id || !username) return none;

  try {
    const pins = await read_recipient_pins(pin_id);
    const pinned_kem = pins.identity_fingerprint;
    const pinned_owner = pins.owner_fingerprint;
    const pins_unsettled = pins.health !== "settled";
    const held_for_review =
      pins.awaits_account_review === true &&
      get_peer_identity_event(pin_id)?.event === "untrusted";
    const known =
      held_for_review ||
      pins_unsettled ||
      pinned_kem !== null ||
      pinned_owner !== null;
    const resolved = known
      ? await resolve_recipient_identity(username, pin_id)
      : null;
    const identity = resolved?.entry ?? null;
    const owner = known
      ? await get_recipient_public_key(username, pin_id)
      : null;
    const kem_identity_key = identity?.kem_identity_key ?? null;
    const owner_public_key = owner?.data?.public_key ?? null;
    const published_bundle: RecipientBundleBinding | null = identity
      ? {
          kem_identity_key: identity.kem_identity_key,
          signed_prekey: identity.signed_prekey,
          signed_prekey_signature: identity.signed_prekey_signature,
          pq_kem_public_key: identity.pq_kem_public_key ?? null,
        }
      : null;
    const directory_rejected =
      resolved !== null &&
      published_bundle !== null &&
      is_directory_trust_rejected(resolved.trust) &&
      !(
        resolved.trust === "invalid" &&
        (await is_recipient_bundle_accepted(pin_id, published_bundle))
      );

    const served_kem = kem_identity_key
      ? await compute_hash(base64_to_array(kem_identity_key))
      : null;
    const kem_changed =
      pinned_kem !== null && served_kem !== null && served_kem !== pinned_kem;
    const served_owner =
      owner_public_key && (pinned_owner || pins.owner_retired?.length)
        ? await owner_key_fingerprint(owner_public_key)
        : null;
    const owner_changed =
      pinned_owner !== null &&
      served_owner !== null &&
      served_owner !== pinned_owner;
    const served = { kem_identity_key, owner_public_key, published_bundle };

    if (is_offered_key_retired(pins, served_kem, served_owner)) {
      return { status: "retired", ...served };
    }

    if (
      !directory_rejected &&
      (await saved_keys_fail_signature(pin_id, pins, {
        binding: published_bundle,
        scoped: resolved?.scoped ?? false,
        owner_public_key,
      }))
    ) {
      return { status: "unverifiable", ...served };
    }

    if (
      pins_unsettled ||
      owner_changed ||
      owner_unconfirmed(owner, pinned_owner, kem_changed || !!pins.change) ||
      pins.flagged ||
      (held_for_review && !identity) ||
      directory_rejected ||
      (!resolved?.scoped &&
        (await is_published_bundle_unverified(
          pin_id,
          published_bundle,
          owner_public_key,
        )))
    ) {
      return { status: "untrusted", ...served };
    }

    if (kem_changed || pins.change) {
      return { ...none, status: "rotated" };
    }

    return none;
  } catch (error) {
    if (is_crypto_module_load_error(error)) throw error;

    return { ...none, status: "untrusted" };
  }
}

export async function get_recipient_identity_status(
  email: string,
): Promise<RecipientIdentityStatus> {
  return (await snapshot_recipient_identity(email)).status;
}

export type RecipientKeyKind = "account" | "identity";

export interface RecipientKeyFingerprint {
  kind: RecipientKeyKind;
  prior_fingerprint: string;
  new_fingerprint: string;
}

export interface RecipientKeySnapshot {
  pin_id: string;
  binding: RecipientBundleBinding | null;
  scoped: boolean;
  owner_public_key: string | null;
  signature?: AccountSignature;
  unsigned?: boolean;
  undated?: boolean;
}

export interface RecipientIdentityChange {
  email: string;
  prior_fingerprint: string;
  new_fingerprint: string;
  fingerprints: RecipientKeyFingerprint[];
  keys: RecipientKeySnapshot;
  retired?: boolean;
  undated?: boolean;
  unsigned?: boolean;
  unverifiable?: boolean;
  account_only?: boolean;
}

function base64_to_hex(value: string): string {
  return Array.from(base64_to_array(value))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function fetch_recipient_keys(
  pin_id: string,
  username: string,
  pins: RecipientPinSnapshot,
): Promise<RecipientKeySnapshot> {
  const published = await published_identity(username, pin_id);
  const account_key = await published_owner_key(username, pin_id);
  const signature = await known_account_signature(
    pin_id,
    {
      entry: published?.entry ?? null,
      scoped: published?.scoped ?? false,
      account_key,
    },
    pins,
  );

  return {
    pin_id,
    binding: published?.binding ?? null,
    scoped: published?.scoped ?? false,
    owner_public_key: account_key,
    ...(signature === "known" ? {} : { signature }),
    ...(signature === "missing" ? { unsigned: true } : {}),
  };
}

export async function describe_recipient_identity_change(
  email: string,
): Promise<RecipientIdentityChange> {
  const { pin_id, username } = lookup_parts(email);
  const pins = await read_recipient_pins(pin_id);
  const keys = await fetch_recipient_keys(pin_id, username, pins);
  const current_owner = keys.owner_public_key
    ? await owner_key_fingerprint(keys.owner_public_key).catch(() => null)
    : null;
  const current_kem = keys.binding
    ? await compute_hash(base64_to_array(keys.binding.kem_identity_key))
    : null;
  const fingerprints: RecipientKeyFingerprint[] = [];
  const retired = is_offered_key_retired(pins, current_kem, current_owner);
  const undated = await is_offer_undated(username, keys);
  const unverifiable = await saved_keys_fail_signature(pin_id, pins, keys);

  if (undated) keys.undated = true;

  if (
    current_owner &&
    (pins.owner_unreviewed ||
      pins.owner_fingerprint !== current_owner ||
      (current_kem &&
        (await names_other_owner(pin_id, current_kem, current_owner))))
  ) {
    fingerprints.push({
      kind: "account",
      prior_fingerprint:
        pins.owner_fingerprint === current_owner
          ? ""
          : (pins.owner_fingerprint ?? ""),
      new_fingerprint: current_owner,
    });
  }

  if (
    current_kem &&
    (pins.identity_unreviewed || pins.identity_fingerprint !== current_kem)
  ) {
    fingerprints.push({
      kind: "identity",
      prior_fingerprint:
        pins.identity_fingerprint && pins.identity_fingerprint !== current_kem
          ? base64_to_hex(pins.identity_fingerprint)
          : "",
      new_fingerprint: base64_to_hex(current_kem),
    });
  }

  const first =
    fingerprints.find((entry) => entry.prior_fingerprint) ?? fingerprints[0];

  if (first) {
    return {
      email: pin_id,
      prior_fingerprint: first.prior_fingerprint,
      new_fingerprint: first.new_fingerprint,
      fingerprints,
      keys,
      ...(retired ? { retired: true } : {}),
      ...(undated ? { undated: true } : {}),
      ...(keys.unsigned ? { unsigned: true } : {}),
      ...(unverifiable ? { unverifiable: true } : {}),
      ...(pins.awaits_account_review && !keys.binding
        ? { account_only: true }
        : {}),
    };
  }

  return {
    email: pin_id,
    prior_fingerprint: "",
    new_fingerprint:
      current_owner ?? (current_kem ? base64_to_hex(current_kem) : ""),
    fingerprints,
    keys,
    ...(keys.unsigned ? { unsigned: true } : {}),
    ...(unverifiable ? { unverifiable: true } : {}),
  };
}

export class RecipientKeysChangedError extends Error {
  constructor(pin_id: string) {
    super(`recipient keys changed after review for ${pin_id}`);
    this.name = "RecipientKeysChangedError";
  }
}

function same_published_keys(
  shown: RecipientKeySnapshot,
  fresh: RecipientKeySnapshot,
): boolean {
  return (
    (shown.binding?.kem_identity_key ?? null) ===
      (fresh.binding?.kem_identity_key ?? null) &&
    (shown.binding?.signed_prekey ?? null) ===
      (fresh.binding?.signed_prekey ?? null) &&
    (shown.binding?.signed_prekey_signature ?? null) ===
      (fresh.binding?.signed_prekey_signature ?? null) &&
    (shown.binding?.pq_kem_public_key ?? null) ===
      (fresh.binding?.pq_kem_public_key ?? null) &&
    shown.scoped === fresh.scoped &&
    shown.owner_public_key === fresh.owner_public_key &&
    (shown.unsigned === true || fresh.unsigned !== true)
  );
}

export async function trust_recipient_identity(
  email: string,
  shown: RecipientKeySnapshot | null | undefined,
): Promise<TrustRecipientKeysResult | null> {
  const { pin_id, username } = lookup_parts(email);

  if (!pin_id || !username) return null;

  if (!shown || shown.pin_id !== pin_id) {
    throw new RecipientKeysChangedError(pin_id);
  }

  const pins = await read_recipient_pins(pin_id);
  const fresh = await fetch_recipient_keys(pin_id, username, pins);

  if (!same_published_keys(shown, fresh)) {
    throw new RecipientKeysChangedError(pin_id);
  }

  const keys = shown;

  if (
    (!keys.binding && !keys.owner_public_key) ||
    (await saved_keys_fail_signature(pin_id, pins, keys))
  ) {
    throw new KeyPinUnavailableError(pin_id);
  }

  const signed_at = await published_signed_at(username, keys);

  if (!shown.undated && (await is_offer_undated(username, keys, signed_at))) {
    throw new RecipientKeysChangedError(pin_id);
  }

  return trust_recipient_keys(
    pin_id,
    keys.binding?.kem_identity_key ?? null,
    keys.owner_public_key,
    keys.binding,
    keys.scoped,
    true,
    signed_at,
    fresh.signature,
  );
}
