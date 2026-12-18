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
import type { EncryptedVault } from "../key_manager_core";

import {
  derive_public_keys_from_private,
  verify_ratchet_prekey_bundle_detailed,
} from "../key_manager_pgp";
import { is_handshake_v5_advertised } from "../crypto_enforcement_policy";

import {
  account_bound_published_at,
  owner_signing_key,
} from "./bundle_signing";

export const ACCOUNT_BOUND_REFRESH_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;
export const ACCOUNT_BOUND_RETRY_INTERVAL_MS = 10 * 60 * 1000;

const last_attempts = new Map<string, number>();

function is_within(since: number | null | undefined, period: number): boolean {
  const elapsed = Date.now() - (since ?? 0);

  return elapsed >= 0 && elapsed < period;
}

async function is_signed_by_own_key(
  vault: EncryptedVault,
  signed_prekey_signature: string,
): Promise<boolean> {
  const [owner_public] = await derive_public_keys_from_private([
    await owner_signing_key(vault),
  ]);

  if (!owner_public) return false;

  const held = await verify_ratchet_prekey_bundle_detailed(
    signed_prekey_signature,
    vault.ratchet_identity_public ?? "",
    vault.ratchet_signed_prekey_public ?? "",
    owner_public,
    vault.ratchet_pq_identity_public ?? null,
  );

  return held.verdict === "verified";
}

export async function is_account_bound_bundle_current(
  vault: EncryptedVault,
  signed_prekey_signature: string,
): Promise<boolean> {
  const identity_public = vault.ratchet_identity_public;

  if (
    !identity_public ||
    !is_handshake_v5_advertised() ||
    is_within(
      account_bound_published_at(identity_public),
      ACCOUNT_BOUND_REFRESH_INTERVAL_MS,
    ) ||
    is_within(
      last_attempts.get(identity_public),
      ACCOUNT_BOUND_RETRY_INTERVAL_MS,
    )
  ) {
    return true;
  }

  last_attempts.set(identity_public, Date.now());

  try {
    return !(await is_signed_by_own_key(vault, signed_prekey_signature));
  } catch {
    return true;
  }
}
