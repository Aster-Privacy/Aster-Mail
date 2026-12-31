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
import type { DirectoryEntry } from "./address_identity_directory";

import { is_entry_signed_by_owner } from "./address_entry_owner_binding";
import { verify_address_entry } from "./address_identity_entry";
import { base64_to_array } from "./base64";
import { open_contact } from "./contact_entries";
import { received_key_fingerprints } from "./first_contact_comparison";
import { compute_hash } from "./key_manager_core";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import {
  lookup_identity_pin_record,
  owner_key_fingerprint,
} from "./ratchet_identity_pin";
import { fetch_ratchet_identity } from "./ratchet_prekey_bundle";

import {
  extract_username_from_email,
  get_recipient_public_key,
} from "@/services/api/keys";

async function identity_fingerprint(key: string): Promise<string> {
  return compute_hash(base64_to_array(key));
}

async function confirmed_owner_key(
  email: string,
  username: string,
  contact_fingerprint: string,
  unpinned_key: string | null,
): Promise<string | null> {
  const armored =
    unpinned_key ??
    (await get_recipient_public_key(username, email)).data?.public_key;

  if (!armored) return null;

  return (await owner_key_fingerprint(armored)) === contact_fingerprint
    ? armored
    : null;
}

async function is_entry_bound(
  email: string,
  username: string,
  owner_public_key: string,
  pinned_fingerprint: string,
): Promise<boolean> {
  const entry = (await fetch_ratchet_identity(
    username,
    email,
    true,
  )) as DirectoryEntry | null;

  if (!entry || entry.address_scoped !== true) return false;
  if (
    (await identity_fingerprint(entry.kem_identity_key)) !== pinned_fingerprint
  ) {
    return false;
  }

  return (
    verify_address_entry(email, entry).valid &&
    (await is_entry_signed_by_owner(email, entry, owner_public_key))
  );
}

async function is_account_identity_bound(
  email: string,
  username: string,
  owner_public_key: string,
  pinned_fingerprint: string,
): Promise<boolean> {
  const identity = await fetch_ratchet_identity(username, email, false);

  if (!identity || identity.address_scoped === true) return false;
  if (
    (await identity_fingerprint(identity.kem_identity_key)) !==
    pinned_fingerprint
  ) {
    return false;
  }

  const verification = await verify_ratchet_prekey_bundle_detailed(
    identity.signed_prekey_signature,
    identity.kem_identity_key,
    identity.signed_prekey,
    owner_public_key,
    identity.pq_kem_public_key ?? null,
  );

  return verification.verdict === "verified";
}

export type PinnedIdentityCheck =
  | { bound: false }
  | {
      bound: true;
      pin_fingerprint: string | null;
      received_fingerprint?: string;
    };

const NOT_BOUND: PinnedIdentityCheck = { bound: false };

async function received_fingerprints(email: string): Promise<string[]> {
  const slot = await open_contact(email);

  if (!slot) throw new Error("contact records are not available");

  return received_key_fingerprints(slot);
}

async function is_identity_bound(
  email: string,
  username: string,
  contact_fingerprint: string,
  unpinned_key: string | null,
  identity: string,
): Promise<boolean> {
  try {
    const owner_public_key = await confirmed_owner_key(
      email,
      username,
      contact_fingerprint,
      unpinned_key,
    );

    if (!owner_public_key) return false;

    const subject = [email, username, owner_public_key, identity] as const;

    return (
      (await is_entry_bound(...subject)) ||
      (await is_account_identity_bound(...subject))
    );
  } catch {
    return false;
  }
}

export async function check_pinned_identity(
  raw_email: string,
  contact_fingerprint: string,
  unpinned_key: string | null,
): Promise<PinnedIdentityCheck> {
  const email = raw_email.trim().toLowerCase();
  const username = extract_username_from_email(email);

  if (!username) return NOT_BOUND;

  const pin = await lookup_identity_pin_record(email).catch(
    () => "unreadable" as const,
  );

  if (pin === "unreadable") return NOT_BOUND;

  const is_bound = (identity: string) =>
    is_identity_bound(
      email,
      username,
      contact_fingerprint,
      unpinned_key,
      identity,
    );

  if (pin) {
    return (await is_bound(pin.fingerprint))
      ? { bound: true, pin_fingerprint: pin.fingerprint }
      : NOT_BOUND;
  }

  const received = await received_fingerprints(email);

  if (received.length === 0) return { bound: true, pin_fingerprint: null };
  if (received.length > 1 || !(await is_bound(received[0]))) return NOT_BOUND;

  return {
    bound: true,
    pin_fingerprint: null,
    received_fingerprint: received[0],
  };
}

export type IdentitySignature =
  "signed" | "unsigned" | "missing" | "superseded" | "unavailable";

export async function check_identity_signature(
  raw_email: string,
  contact_fingerprint: string,
  unpinned_key: string | null,
  pin_fingerprint: string,
): Promise<IdentitySignature> {
  const email = raw_email.trim().toLowerCase();
  const username = extract_username_from_email(email);

  if (!username) return "unavailable";

  let unfetched = false;
  const published = async (scoped: boolean) => {
    try {
      const identity = (await fetch_ratchet_identity(
        username,
        email,
        scoped,
      )) as DirectoryEntry | null;

      if (!identity || (identity.address_scoped === true) !== scoped) {
        return null;
      }

      return (await identity_fingerprint(identity.kem_identity_key)) ===
        pin_fingerprint
        ? identity
        : null;
    } catch {
      unfetched = true;

      return null;
    }
  };
  const entry = await published(true);
  const account = await published(false);

  if (!entry && !account) return unfetched ? "unavailable" : "superseded";
  if (entry && !entry.owner_signature && !account && !unfetched) {
    return "missing";
  }

  try {
    const owner_public_key = await confirmed_owner_key(
      email,
      username,
      contact_fingerprint,
      unpinned_key,
    );

    if (!owner_public_key) return "unavailable";

    if (
      entry &&
      verify_address_entry(email, entry).valid &&
      (await is_entry_signed_by_owner(email, entry, owner_public_key))
    ) {
      return "signed";
    }

    if (account) {
      const verification = await verify_ratchet_prekey_bundle_detailed(
        account.signed_prekey_signature,
        account.kem_identity_key,
        account.signed_prekey,
        owner_public_key,
        account.pq_kem_public_key ?? null,
      );

      if (verification.verdict === "verified") return "signed";
    }
  } catch {
    return "unavailable";
  }

  return unfetched ? "unavailable" : "unsigned";
}
