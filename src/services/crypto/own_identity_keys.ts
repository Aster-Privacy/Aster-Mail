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
import { type EncryptedVault } from "./key_manager";
import { load_openpgp } from "./openpgp_loader";

const CREATION_CLOCK_TOLERANCE_MS = 5 * 60 * 1000;

type OwnKeySource = Pick<EncryptedVault, "identity_key" | "previous_keys">;

export interface OwnIdentityKeys {
  current: string | null;
  fingerprints: Set<string>;
  public_key: string | null;
}

export async function read_own_identity_keys(
  vault: OwnKeySource | null,
): Promise<OwnIdentityKeys> {
  const own: OwnIdentityKeys = {
    current: null,
    fingerprints: new Set(),
    public_key: null,
  };

  if (!vault?.identity_key) return own;

  const openpgp = await load_openpgp();
  const latest_accepted = Date.now() + CREATION_CLOCK_TOLERANCE_MS;
  let newest_created = 0;

  try {
    const key = await openpgp.readPrivateKey({
      armoredKey: vault.identity_key,
    });

    own.current = key.getFingerprint().toLowerCase();
    own.public_key = key.toPublic().armor();
    own.fingerprints.add(own.current);
    newest_created = key.getCreationTime().getTime();
  } catch {
    return own;
  }

  for (const armored of vault.previous_keys ?? []) {
    try {
      const key = await openpgp.readPrivateKey({ armoredKey: armored });
      const fingerprint = key.getFingerprint().toLowerCase();
      const created = key.getCreationTime().getTime();

      own.fingerprints.add(fingerprint);

      if (created > newest_created && created <= latest_accepted) {
        newest_created = created;
        own.current = fingerprint;
        own.public_key = key.toPublic().armor();
      }
    } catch {
      continue;
    }
  }

  return own;
}

export async function is_known_own_address(address: string): Promise<boolean> {
  try {
    const { own_address_standing } = await import("./own_address_lookup");

    return (await own_address_standing(address)) !== "other";
  } catch {
    return true;
  }
}

export async function is_repairable_own_address(
  address: string,
): Promise<boolean> {
  try {
    const { own_address_repairable } = await import("./own_address_lookup");

    return await own_address_repairable(address);
  } catch {
    return false;
  }
}
