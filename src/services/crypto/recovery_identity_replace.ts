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
import type { EncryptedVault } from "./key_manager_core";

import { keep_identity_derived_keks } from "./identity_derived_keks";
import {
  generate_identity_keypair,
  generate_signed_prekey,
  prepare_pgp_key_data,
} from "./key_manager_pgp_keygen";

export interface RecoveryFreshKeys {
  identity_key: string;
  signed_prekey: string;
  signed_prekey_signature: string;
  pgp_key: Awaited<ReturnType<typeof prepare_pgp_key_data>>;
}

export async function replace_locked_identity(
  vault: EncryptedVault,
  password: string,
  address: string,
): Promise<{ vault: EncryptedVault; fresh_keys: RecoveryFreshKeys }> {
  const locked_identity = vault.identity_key;
  const display_name = address.split("@")[0] || "User";
  const identity = await generate_identity_keypair(
    display_name,
    address,
    password,
  );
  const { keypair: prekey, signature } = await generate_signed_prekey(
    display_name,
    address,
    password,
    identity.secret_key,
  );

  return {
    vault: {
      ...vault,
      identity_key: identity.secret_key,
      previous_keys: [
        locked_identity,
        ...(vault.previous_keys ?? []).filter((key) => key !== locked_identity),
      ],
      signed_prekey: prekey.public_key,
      signed_prekey_private: prekey.secret_key,
      legacy_keks: await keep_identity_derived_keks(
        vault.legacy_keks,
        locked_identity,
      ),
    },
    fresh_keys: {
      identity_key: btoa(identity.public_key),
      signed_prekey: btoa(prekey.public_key),
      signed_prekey_signature: btoa(signature),
      pgp_key: await prepare_pgp_key_data(identity, password),
    },
  };
}
