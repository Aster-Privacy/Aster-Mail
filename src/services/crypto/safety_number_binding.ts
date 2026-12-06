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

export async function is_pinned_identity_bound_to_owner(
  raw_email: string,
  contact_fingerprint: string,
  unpinned_key: string | null,
): Promise<boolean> {
  const email = raw_email.trim().toLowerCase();
  const username = extract_username_from_email(email);

  if (!username) return false;

  try {
    const pin = await lookup_identity_pin_record(email);

    if (pin === null) return true;
    if (pin === "unreadable") return false;

    const owner_public_key = await confirmed_owner_key(
      email,
      username,
      contact_fingerprint,
      unpinned_key,
    );

    if (!owner_public_key) return false;

    return (
      (await is_entry_bound(
        email,
        username,
        owner_public_key,
        pin.fingerprint,
      )) ||
      (await is_account_identity_bound(
        email,
        username,
        owner_public_key,
        pin.fingerprint,
      ))
    );
  } catch {
    return false;
  }
}
