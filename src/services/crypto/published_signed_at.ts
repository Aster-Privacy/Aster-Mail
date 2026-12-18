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
import type { RecipientBundleBinding } from "./ratchet_identity_pin";

import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { resolve_recipient_bundle } from "./address_identity_directory";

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
  const resolved = await resolve_recipient_bundle(username, keys.pin_id).catch(
    () => null,
  );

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
