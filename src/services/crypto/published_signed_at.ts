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
import { base64_to_array, compute_hash } from "./key_manager_core";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { resolve_recipient_bundle } from "./address_identity_directory";
import {
  open_pin_contact,
  type RecipientBundleBinding,
} from "./ratchet_identity_pin";
import { load_identity_pin, settled_value } from "./ratchet_pin_records";

interface PublishedKeys {
  pin_id: string;
  binding: RecipientBundleBinding | null;
  scoped: boolean;
  owner_public_key: string | null;
}

async function scoped_entry_signed_at(
  username: string,
  keys: PublishedKeys,
): Promise<number | null> {
  const resolved = await resolve_recipient_bundle(
    username,
    keys.pin_id,
    undefined,
    true,
  ).catch(() => null);

  return resolved?.scoped &&
    resolved.entry.kem_identity_key === keys.binding?.kem_identity_key
    ? (resolved.signed_at ?? null)
    : null;
}

export async function published_signed_at(
  username: string,
  keys: PublishedKeys,
): Promise<number | null> {
  if (!keys.binding) return null;
  if (keys.scoped) return scoped_entry_signed_at(username, keys);

  const verification = await verify_ratchet_prekey_bundle_detailed(
    keys.binding.signed_prekey_signature,
    keys.binding.kem_identity_key,
    keys.binding.signed_prekey,
    keys.owner_public_key,
    keys.binding.pq_kem_public_key ?? null,
  ).catch(() => null);

  return verification?.verdict === "verified"
    ? (verification.signed_at ?? null)
    : null;
}

export async function is_offer_undated(
  username: string,
  keys: PublishedKeys,
  signed_at?: number | null,
): Promise<boolean> {
  if (!keys.binding) return false;

  try {
    const slot = await open_pin_contact(keys.pin_id);
    const pin = slot && settled_value(await load_identity_pin(slot));

    if (!pin?.signed_at) return false;

    const offered = await compute_hash(
      base64_to_array(keys.binding.kem_identity_key),
    );

    return (
      pin.fingerprint !== offered &&
      (signed_at === undefined
        ? await published_signed_at(username, keys)
        : signed_at) === null
    );
  } catch {
    return false;
  }
}
