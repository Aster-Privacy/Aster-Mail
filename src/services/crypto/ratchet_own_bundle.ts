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
import { get_vault_from_memory } from "./memory_key_store";
import { read_own_identity_keys } from "./own_identity_keys";
import { refresh_own_keys_once } from "./own_key_refresh";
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

async function is_known_own_address(pin_id: string): Promise<boolean> {
  try {
    const [{ canonical_address_form }, { own_address_forms }] =
      await Promise.all([
        import("./address_identity_entry"),
        import("@/services/send_private_bcc"),
      ]);
    const form = canonical_address_form(pin_id);

    return form !== "" && (await own_address_forms("")).has(form);
  } catch {
    return false;
  }
}

async function refresh_own_identity_pins(
  pin_id: string,
  bundle: PrekeyBundle,
  verification: BundleVerification,
  vault: EncryptedVault,
  commit: boolean,
): Promise<BundleVerification> {
  const served = verification.owner_public_key
    ? await owner_key_fingerprint(verification.owner_public_key)
    : null;
  const pins = await read_recipient_pins(pin_id);
  const pinned = pins.owner_fingerprint;
  let own = await read_own_identity_keys(vault);

  if (pins.health !== "settled" || !own.public_key) return verification;
  if (pinned && !own.fingerprints.has(pinned)) return verification;

  if (served && served !== own.current) {
    if (!pinned || !(await refresh_own_keys_once(served))) return verification;

    const renewed = get_vault_from_memory();

    if (!renewed || !is_own_published_bundle(bundle, renewed))
      return verification;

    own = await read_own_identity_keys(renewed);

    if (
      served !== own.current ||
      !own.public_key ||
      !own.fingerprints.has(pinned)
    )
      return verification;
  }

  if (!pinned && (!served || pins.identity_fingerprint)) return verification;
  if (!pinned && !(await is_known_own_address(pin_id))) return verification;

  if (pinned && commit)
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
