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
import type { PrekeyBundle } from "../x3dh";

import {
  derive_public_keys_from_private,
  verify_ratchet_prekey_bundle_detailed,
} from "../key_manager_pgp";
import { is_handshake_v5_advertised } from "../crypto_enforcement_policy";

import {
  account_bound_signature_input,
  derive_bundle_signing_key,
  identity_marker,
  is_account_bound_published,
  mark_account_bound_published,
  owner_signing_key,
  type BundleSigningKey,
} from "./bundle_signing";

import { api_client } from "@/services/api/client";

type StoredBundleState = "current" | "outdated" | "unknown";

const session_states = new Map<string, StoredBundleState>();

export function reset_account_bound_bundle_checks(): void {
  session_states.clear();
}

async function fetch_stored_bundle(
  email: string,
): Promise<PrekeyBundle | null> {
  const username = email.split("@")[0];
  const response = await api_client.get<PrekeyBundle>(
    `/crypto/v1/ratchet/prekey-bundle/${encodeURIComponent(username)}?email=${encodeURIComponent(email)}`,
  );

  return response.error || !response.data ? null : response.data;
}

async function read_stored_bundle_state(
  vault: EncryptedVault,
  email: string,
  signed_prekey_signature: string,
  signing_key: BundleSigningKey,
): Promise<StoredBundleState> {
  const identity_public = vault.ratchet_identity_public ?? "";
  const signed_prekey = vault.ratchet_signed_prekey_public ?? "";
  const pq_public = vault.ratchet_pq_identity_public ?? null;
  const [owner_public] = await derive_public_keys_from_private([
    await owner_signing_key(vault),
  ]);

  if (!owner_public) return "unknown";

  const held = await verify_ratchet_prekey_bundle_detailed(
    signed_prekey_signature,
    identity_public,
    signed_prekey,
    owner_public,
    pq_public,
  );

  if (held.verdict !== "verified") return "unknown";

  const stored = await fetch_stored_bundle(email);

  if (
    !stored ||
    stored.kem_identity_key !== identity_public ||
    stored.signed_prekey !== signed_prekey ||
    (stored.pq_kem_public_key ?? null) !== pq_public
  ) {
    return "unknown";
  }

  if (
    !stored.account_signature ||
    stored.signing_public_key !== signing_key.public_key
  ) {
    return "outdated";
  }

  const bound = await verify_ratchet_prekey_bundle_detailed(
    stored.account_signature,
    identity_public,
    signed_prekey,
    owner_public,
    pq_public,
    account_bound_signature_input(signing_key),
  );

  return bound.verdict === "verified" ? "current" : "outdated";
}

export async function is_account_bound_bundle_current(
  vault: EncryptedVault,
  email: string,
  signed_prekey_signature: string,
): Promise<boolean> {
  try {
    const identity_public = vault.ratchet_identity_public;

    if (
      !identity_public ||
      !is_handshake_v5_advertised() ||
      (await is_account_bound_published())
    ) {
      return true;
    }

    const signing_key = derive_bundle_signing_key(vault.ratchet_identity_key);

    if (!signing_key) return true;

    const marker = identity_marker(identity_public);
    const state =
      session_states.get(marker) ??
      (await read_stored_bundle_state(
        vault,
        email,
        signed_prekey_signature,
        signing_key,
      ));

    session_states.set(marker, state);

    if (state === "current") mark_account_bound_published(identity_public);

    return state !== "outdated";
  } catch {
    return true;
  }
}
