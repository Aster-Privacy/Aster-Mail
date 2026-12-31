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
import { get_recipient_public_key } from "../api/keys";
import { type BootstrapData } from "./double_ratchet";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import {
  is_bundle_untrusted,
  type BundleVerification,
} from "./ratchet_own_bundle";
import {
  is_signed_ratchet_keys_required,
  is_strict_recipient_bundle_enforced,
} from "./crypto_enforcement_policy";
import { type DirectoryVerdict } from "./address_identity_directory";
import {
  check_owner_key_pin,
  is_recipient_bundle_accepted,
  is_recipient_flagged_untrusted,
} from "./ratchet_identity_pin";
import { type RecoveryLaneRecipientKeys } from "./ratchet_recovery_lane";
import { type PrekeyBundle } from "./x3dh";
import {
  account_binding_verdict,
  strip_account_binding,
} from "./handshake_keys/send_binding";
import { verify_address_entry_bundle } from "./address_entry_verification";

export async function verify_recipient_bundle(
  bundle: PrekeyBundle,
  recipient_username: string,
  recipient_email: string,
  directory: DirectoryVerdict = { trust: "account" },
): Promise<BundleVerification> {
  const { trust } = directory;

  if (trust !== "account" && trust !== "downgraded") {
    strip_account_binding(bundle);

    return verify_address_entry_bundle(
      bundle,
      (recipient_email ?? recipient_username).toLowerCase(),
      directory,
    );
  }

  const owner_key = await get_recipient_public_key(
    recipient_username,
    recipient_email,
  );
  const owner_public_key = owner_key.data?.public_key ?? null;
  const pin_id = (recipient_email ?? recipient_username).toLowerCase();
  const owner_pin = owner_public_key
    ? await check_owner_key_pin(
        pin_id,
        owner_public_key,
        bundle.kem_identity_key,
        false,
      )
    : "unknown";
  const flagged_untrusted = await is_recipient_flagged_untrusted(pin_id);

  const verification = await verify_ratchet_prekey_bundle_detailed(
    bundle.signed_prekey_signature,
    bundle.kem_identity_key,
    bundle.signed_prekey,
    owner_public_key,
    bundle.pq_kem_public_key ?? null,
  );

  if (
    trust === "downgraded" ||
    verification.verdict !== "verified" ||
    (await account_binding_verdict(bundle, owner_public_key)) !== "verified"
  ) {
    strip_account_binding(bundle);
  }

  const accepted_by_user =
    verification.verdict === "tampered" &&
    (await is_recipient_bundle_accepted(pin_id, bundle));

  return {
    ...verification,
    owner_pin: trust === "downgraded" ? "changed" : owner_pin,
    flagged_untrusted,
    accepted_by_user,
    owner_public_key,
  };
}

export function is_bundle_verification_rejected(
  verification: BundleVerification,
): boolean {
  return (
    is_bundle_untrusted(verification) ||
    verification.verdict === "tampered" ||
    (is_strict_recipient_bundle_enforced() &&
      verification.verdict !== "verified") ||
    (is_signed_ratchet_keys_required() &&
      !signature_covers_pq_identity(verification))
  );
}

export function signature_covers_pq_identity(
  verification: BundleVerification,
): boolean {
  return (
    verification.verdict === "verified" &&
    (verification.strict || verification.self_bound === true)
  );
}

export function resolve_recovery_lane_keys(
  bundle: PrekeyBundle | null,
  bootstrap: BootstrapData | null,
): RecoveryLaneRecipientKeys | null {
  const identity_public =
    bundle?.kem_identity_key ?? bootstrap?.recipient_identity_key ?? "";

  if (!identity_public) return null;

  const session_pq_identity_public =
    bootstrap?.recipient_identity_key === identity_public
      ? (bootstrap.recipient_pq_identity_key ?? "")
      : "";
  const pq_identity_public =
    bundle?.pq_kem_public_key || session_pq_identity_public;

  return { identity_public, pq_identity_public };
}
