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
import type { PeerDowngradeFloor } from "../ratchet_identity_pin";

import { verify_ratchet_prekey_bundle_detailed } from "../key_manager_pgp";
import {
  bundle_advertises_account_binding,
  X3DH_VERSION_ACCOUNT_BOUND,
  X3DH_VERSION_ONE_TIME_BOUND,
  type HandshakeBinding,
  type PrekeyBundle,
} from "../x3dh";
import { lowest_accepted_handshake } from "../handshake_version_memory";
import { is_handshake_v5_advertised } from "../crypto_enforcement_policy";

import {
  fingerprint_to_hex,
  own_owner_fingerprint,
  owner_fingerprint_bytes,
} from "./bundle_signing";

export function strip_account_binding(bundle: PrekeyBundle): void {
  if (bundle_advertises_account_binding(bundle)) {
    bundle.x3dh_max_version = X3DH_VERSION_ONE_TIME_BOUND;
  }

  if (bundle.signing_public_key) bundle.signing_public_key = null;
}

export async function account_binding_verdict(
  bundle: PrekeyBundle,
  owner_public_key: string | null,
): Promise<string | null> {
  if (
    !owner_public_key ||
    !bundle.account_signature ||
    !bundle.signing_public_key
  ) {
    return null;
  }

  try {
    const verification = await verify_ratchet_prekey_bundle_detailed(
      bundle.account_signature,
      bundle.kem_identity_key,
      bundle.signed_prekey,
      owner_public_key,
      bundle.pq_kem_public_key ?? null,
      {
        signing_public_key: bundle.signing_public_key,
        x3dh_max_version: X3DH_VERSION_ACCOUNT_BOUND,
      },
    );

    return verification.verdict;
  } catch {
    return null;
  }
}

export async function account_handshake_binding(
  bundle: PrekeyBundle,
  owner_public_key: string | null,
  vault: EncryptedVault,
): Promise<HandshakeBinding | null> {
  if (!owner_public_key || !bundle_advertises_account_binding(bundle)) {
    return null;
  }

  return {
    initiator_fingerprint: await own_owner_fingerprint(vault),
    responder_fingerprint: await owner_fingerprint_bytes(owner_public_key),
  };
}

export function bound_initiator_fields(
  session_binding: Uint8Array | null | undefined,
  binding: HandshakeBinding | null,
): { initiator_fingerprint?: string } {
  return session_binding && binding
    ? {
        initiator_fingerprint: fingerprint_to_hex(
          binding.initiator_fingerprint,
        ),
      }
    : {};
}

export function bound_recipient_fields(
  x3dh_version: number | undefined,
  initiator_fingerprint: string | undefined,
): { ifp?: string } {
  return (x3dh_version ?? 0) >= X3DH_VERSION_ACCOUNT_BOUND &&
    initiator_fingerprint
    ? { ifp: initiator_fingerprint }
    : {};
}

export function same_published_bundle(
  first: PrekeyBundle,
  fresh: PrekeyBundle,
): boolean {
  if (!first.signing_public_key) strip_account_binding(fresh);

  return (
    first.kem_identity_key === fresh.kem_identity_key &&
    first.signed_prekey === fresh.signed_prekey &&
    first.pq_kem_public_key === fresh.pq_kem_public_key &&
    (first.signing_public_key ?? null) === (fresh.signing_public_key ?? null) &&
    (first.account_signature ?? null) === (fresh.account_signature ?? null) &&
    first.x3dh_max_version === fresh.x3dh_max_version
  );
}

export function send_handshake_minimum(
  peer: string,
  floor: PeerDowngradeFloor,
  bundle: PrekeyBundle,
  verified_by_pin: boolean,
): Promise<number> {
  return lowest_accepted_handshake(
    peer,
    floor.x3dh_version,
    bundle,
    verified_by_pin,
    !is_handshake_v5_advertised(),
  );
}

export {
  note_handshake_downgrade,
  note_stripped_lane_pq,
  refuse_classical_fallback,
  settle_rejected_bundle,
  started_without_one_time_prekey,
  remembered_x3dh_from_bundle,
  enforce_started_handshake_floor,
  reused_session_below_floor,
  account_binding_stripped,
} from "../handshake_version_memory";
