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
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { read_own_identity_keys } from "./own_identity_keys";
import {
  owner_key_fingerprint,
  read_recipient_pins,
  trust_recipient_keys,
  type OwnerKeyPinStatus,
} from "./ratchet_identity_pin";
import { type PrekeyBundle } from "./x3dh";

export type BundleVerification = Awaited<
  ReturnType<typeof verify_ratchet_prekey_bundle_detailed>
> & {
  owner_pin: OwnerKeyPinStatus;
  flagged_untrusted: boolean;
  accepted_by_user: boolean;
  owner_public_key: string | null;
  self_bound?: boolean;
};

function is_own_published_bundle(
  bundle: PrekeyBundle,
  vault: EncryptedVault,
): boolean {
  return (
    Boolean(vault.ratchet_identity_public) &&
    Boolean(vault.ratchet_signed_prekey_public) &&
    bundle.kem_identity_key === vault.ratchet_identity_public &&
    bundle.signed_prekey === vault.ratchet_signed_prekey_public &&
    (bundle.pq_kem_public_key ?? null) ===
      (vault.ratchet_pq_identity_public ?? null)
  );
}

async function refresh_own_identity_pins(
  pin_id: string,
  bundle: PrekeyBundle,
  verification: BundleVerification,
  vault: EncryptedVault,
  commit: boolean,
): Promise<BundleVerification> {
  const own = await read_own_identity_keys(vault);
  const served = verification.owner_public_key;

  if (!own.public_key) return verification;
  if (served && (await owner_key_fingerprint(served)) !== own.current)
    return verification;

  const pins = await read_recipient_pins(pin_id);

  if (
    pins.health !== "settled" ||
    !pins.owner_fingerprint ||
    !own.fingerprints.has(pins.owner_fingerprint)
  )
    return verification;

  if (commit)
    await trust_recipient_keys(
      pin_id,
      bundle.kem_identity_key,
      own.public_key,
      bundle,
    );

  return {
    ...verification,
    owner_pin: "ok",
    flagged_untrusted: false,
    accepted_by_user: verification.verdict === "tampered",
  };
}

export async function settle_own_bundle(
  pin_id: string,
  bundle: PrekeyBundle,
  verification: BundleVerification,
  vault: EncryptedVault | null,
  commit = true,
): Promise<BundleVerification> {
  if (!vault || !is_own_published_bundle(bundle, vault)) return verification;
  if (!is_bundle_untrusted(verification)) return verification;

  return refresh_own_identity_pins(
    pin_id,
    bundle,
    verification,
    vault,
    commit,
  ).catch(() => verification);
}

export function is_bundle_untrusted(verification: BundleVerification): boolean {
  return (
    (verification.verdict === "tampered" && !verification.accepted_by_user) ||
    verification.owner_pin === "changed" ||
    verification.flagged_untrusted
  );
}
