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
import { base64_to_array, compute_hash } from "./key_manager_core";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { owner_key_fingerprint } from "./ratchet_identity_pin";

interface OfferedKeys {
  entry: DirectoryEntry;
  scoped: boolean;
  account_keys: string[];
}

interface SavedKeys {
  identity_fingerprint: string | null;
  owner_fingerprint: string | null;
}

async function is_signed_by(
  pin_id: string,
  { entry, scoped }: OfferedKeys,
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

export async function lacks_known_account_signature(
  pin_id: string,
  offered: OfferedKeys,
  saved: SavedKeys,
): Promise<boolean> {
  const [published] = offered.account_keys;
  const known =
    saved.owner_fingerprint ??
    (published ? await owner_key_fingerprint(published) : null);

  if (!known) return false;

  const keeps_identity =
    saved.identity_fingerprint ===
    (await compute_hash(base64_to_array(offered.entry.kem_identity_key)));

  for (const account_key of offered.account_keys) {
    if (!(await is_signed_by(pin_id, offered, account_key))) continue;
    if (keeps_identity && account_key === published) return false;
    if ((await owner_key_fingerprint(account_key)) === known) return false;
  }

  return true;
}
