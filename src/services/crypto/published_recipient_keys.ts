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
import type { RecipientBundleBinding } from "./ratchet_identity_pin";

import { get_recipient_public_key } from "../api/keys";

import {
  resolve_recipient_bundle,
  resolve_recipient_identity,
} from "./address_identity_directory";
import { null_unless_unavailable } from "./ratchet_lookup_outcome";
import { KeyPinUnavailableError } from "./ratchet_types";
import { owner_lookup_failed } from "./recipient_lookup_parts";

interface PublishedIdentity {
  binding: RecipientBundleBinding;
  entry: DirectoryEntry;
  scoped: boolean;
}

export async function published_identity(
  username: string,
  pin_id: string,
): Promise<PublishedIdentity | null> {
  const resolved = await resolve_recipient_bundle(username, pin_id).catch(
    () => null,
  );

  if (resolved?.entry) {
    return {
      binding: resolved.entry,
      entry: resolved.entry,
      scoped: resolved.scoped,
    };
  }

  const identity = await resolve_recipient_identity(username, pin_id).catch(
    null_unless_unavailable,
  );

  return identity
    ? {
        binding: {
          kem_identity_key: identity.entry.kem_identity_key,
          signed_prekey: identity.entry.signed_prekey,
          signed_prekey_signature: identity.entry.signed_prekey_signature,
          pq_kem_public_key: identity.entry.pq_kem_public_key ?? null,
        },
        entry: identity.entry,
        scoped: identity.scoped,
      }
    : null;
}

export async function published_owner_keys(
  username: string,
  pin_id: string,
): Promise<string[]> {
  const owner = await get_recipient_public_key(username, pin_id).catch(
    () => null,
  );

  if (owner_lookup_failed(owner)) throw new KeyPinUnavailableError(pin_id);

  const current = owner?.data?.public_key;

  return current ? [current, ...(owner.data?.previous_public_keys ?? [])] : [];
}
