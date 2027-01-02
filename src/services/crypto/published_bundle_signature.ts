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
import type { BundleVerification } from "./ratchet_own_bundle";

import { is_verdict_flagged } from "./crypto_enforcement_policy";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import {
  flag_recipient_untrusted,
  is_recipient_bundle_accepted,
  owner_key_fingerprint,
  read_recipient_pins,
  type RecipientBundleBinding,
  type RecipientPinSnapshot,
} from "./ratchet_identity_pin";

export async function is_published_bundle_unverified(
  pin_id: string,
  bundle: RecipientBundleBinding | null,
  owner_public_key: string | null,
): Promise<boolean> {
  if (!bundle) return false;

  const verification = await verify_ratchet_prekey_bundle_detailed(
    bundle.signed_prekey_signature,
    bundle.kem_identity_key,
    bundle.signed_prekey,
    owner_public_key,
    bundle.pq_kem_public_key ?? null,
  );

  if (!is_verdict_flagged(verification, owner_public_key)) return false;

  return !(await is_recipient_bundle_accepted(pin_id, bundle));
}

interface PublishedKeys {
  binding: RecipientBundleBinding | null;
  scoped: boolean;
  owner_public_key: string | null;
}

export async function saved_keys_fail_signature(
  pin_id: string,
  pins: RecipientPinSnapshot,
  { binding, scoped, owner_public_key }: PublishedKeys,
): Promise<boolean> {
  if (!binding || scoped || !owner_public_key) return false;
  if (pins.health !== "settled" || pins.change) return false;

  const served_kem = await compute_hash(
    base64_to_array(binding.kem_identity_key),
  );

  if (served_kem !== pins.identity_fingerprint) return false;

  const served_owner = await owner_key_fingerprint(owner_public_key).catch(
    () => null,
  );

  if (!served_owner || served_owner !== pins.owner_fingerprint) return false;

  const { verdict } = await verify_ratchet_prekey_bundle_detailed(
    binding.signed_prekey_signature,
    binding.kem_identity_key,
    binding.signed_prekey,
    owner_public_key,
    binding.pq_kem_public_key ?? null,
  );

  return (
    verdict === "tampered" &&
    !(await is_recipient_bundle_accepted(pin_id, binding))
  );
}

export async function flag_untrusted_bundle(
  pin_id: string,
  binding: RecipientBundleBinding,
  scoped: boolean,
  verification: BundleVerification,
): Promise<void> {
  const only_signature_fails =
    verification.verdict === "tampered" &&
    verification.owner_pin !== "changed" &&
    !verification.flagged_untrusted;

  if (
    only_signature_fails &&
    (await saved_keys_fail_signature(
      pin_id,
      await read_recipient_pins(pin_id),
      {
        binding,
        scoped,
        owner_public_key: verification.owner_public_key,
      },
    ))
  ) {
    return;
  }

  await flag_recipient_untrusted(pin_id);
}
