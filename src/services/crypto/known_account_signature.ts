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
import type { AccountSignature } from "./safety_number_record";

import { is_entry_signed_by_owner } from "./address_entry_owner_binding";
import { verify_address_entry } from "./address_identity_entry";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { owner_key_fingerprint } from "./ratchet_identity_pin";

interface OfferedKeys {
  entry: DirectoryEntry | null;
  scoped: boolean;
  account_key: string | null;
}

interface SavedKeys {
  identity_fingerprint: string | null;
  owner_fingerprint: string | null;
  owner_unreadable?: boolean;
  compared?: boolean;
}

async function is_signed_by(
  pin_id: string,
  entry: DirectoryEntry,
  scoped: boolean,
  account_key: string,
): Promise<boolean> {
  if (scoped) {
    return (
      verify_address_entry(pin_id, entry).valid &&
      (await is_entry_signed_by_owner(pin_id, entry, account_key))
    );
  }

  const { verdict } = await verify_ratchet_prekey_bundle_detailed(
    entry.signed_prekey_signature,
    entry.kem_identity_key,
    entry.signed_prekey,
    account_key,
    entry.pq_kem_public_key ?? null,
  );

  return verdict === "verified";
}

export async function known_account_signature(
  pin_id: string,
  { entry, scoped, account_key }: OfferedKeys,
  saved: SavedKeys,
): Promise<AccountSignature> {
  if (!saved.owner_fingerprint) {
    return saved.owner_unreadable && saved.compared ? "missing" : "known";
  }
  if (
    account_key &&
    (await owner_key_fingerprint(account_key)) !== saved.owner_fingerprint
  ) {
    return "missing";
  }
  if (!entry) return "known";
  if (account_key && (await is_signed_by(pin_id, entry, scoped, account_key))) {
    return "known";
  }

  const offered = await compute_hash(base64_to_array(entry.kem_identity_key));

  return offered === saved.identity_fingerprint
    ? "missing_on_saved"
    : "missing";
}
