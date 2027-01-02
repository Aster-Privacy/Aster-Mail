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
import type { EncryptedVault } from "./key_manager";

import { hkdf } from "@noble/hashes/hkdf.js";
import { sha256 } from "@noble/hashes/sha2.js";

import {
  derive_address_key_set,
  derive_address_pq_identity,
} from "./address_identity_entry";
import { array_to_base64 } from "./base64";
import { type RatchetKeySet } from "./key_manager_core";
import { parse_lane_key_record } from "./ratchet_lane_key";
import {
  derive_pq_identity_from_seed,
  embedded_pq_public,
  pq_identity_secret_works,
  resolve_pq_identity_secret,
} from "./ratchet_keys";

export const LANE_STORAGE_SEAL_LABEL =
  "aster.ratchet.lane-key.storage-seal.pq.v1";

const SEAL_KEY_LEN = 32;
const ML_KEM_SECRET_LEN = 2400;

type PqSource = Partial<RatchetKeySet>;

function lane_storage_sources(vault: EncryptedVault): PqSource[] {
  return [vault, ...(vault.ratchet_previous_keys ?? [])];
}

export function lane_storage_attempt_id(
  vault: EncryptedVault,
  identity_jwk: string,
  form: string | null,
  record: string,
  sealed_private: string,
): string {
  const material = JSON.stringify([
    identity_jwk,
    form,
    record,
    sealed_private,
    lane_storage_sources(vault).map((source) => [
      source.ratchet_pq_identity_key ?? null,
      source.ratchet_pq_identity_seed ?? null,
    ]),
  ]);

  return array_to_base64(sha256(new TextEncoder().encode(material)));
}

export function derive_lane_storage_seal_key(
  pq_identity_secret: Uint8Array,
  record: string,
): Uint8Array | null {
  const message = parse_lane_key_record(record)?.message;

  if (!message || pq_identity_secret.length !== ML_KEM_SECRET_LEN) return null;

  return hkdf(
    sha256,
    pq_identity_secret,
    sha256(new TextEncoder().encode(LANE_STORAGE_SEAL_LABEL)),
    sha256(message),
    SEAL_KEY_LEN,
  );
}

function derives_identity(
  source: PqSource,
  identity_public: string,
  form: string | null,
): boolean {
  if (source.ratchet_identity_public === identity_public) return true;
  if (!form || !source.ratchet_identity_key || !source.ratchet_signed_prekey) {
    return false;
  }

  try {
    return (
      derive_address_key_set(source as RatchetKeySet, form)
        ?.ratchet_identity_public === identity_public
    );
  } catch {
    return false;
  }
}

function* account_pq_secrets(sources: PqSource[]): Generator<string> {
  for (const source of sources) {
    if (source.ratchet_pq_identity_key) yield source.ratchet_pq_identity_key;
  }

  for (const source of sources) {
    if (!source.ratchet_pq_identity_seed) continue;

    const expanded = derive_pq_identity_from_seed(
      source.ratchet_pq_identity_seed,
    );

    if (expanded) yield expanded.pq_identity_secret;
  }
}

export interface PairedStorageSecret {
  account_identity: string;
  account_pq_public: string;
  secret: string;
}

export function working_pq_public(source: PqSource): string | null {
  const secret = resolve_pq_identity_secret(
    source.ratchet_pq_identity_key,
    source.ratchet_pq_identity_seed,
  );

  return secret && pq_identity_secret_works(secret)
    ? embedded_pq_public(secret)
    : null;
}

export function paired_storage_secrets(
  vault: EncryptedVault,
  identity_public: string,
  form: string | null,
): PairedStorageSecret[] {
  return lane_storage_sources(vault).flatMap((source) => {
    if (!source.ratchet_identity_public) return [];
    if (
      form
        ? source.ratchet_identity_public === identity_public
        : source.ratchet_identity_public !== identity_public
    ) {
      return [];
    }
    if (!derives_identity(source, identity_public, form)) return [];

    const account_pq_public = working_pq_public(source);
    const account_secret = resolve_pq_identity_secret(
      source.ratchet_pq_identity_key,
      source.ratchet_pq_identity_seed,
    );

    if (!account_pq_public || !account_secret) return [];

    const secret = form
      ? derive_address_pq_identity(account_secret, form)?.secret
      : account_secret;

    return secret
      ? [
          {
            account_identity: source.ratchet_identity_public,
            account_pq_public,
            secret,
          },
        ]
      : [];
  });
}

export function* lane_storage_pq_secrets(
  vault: EncryptedVault | null | undefined,
  identity_public: string,
  form: string | null,
): Generator<string> {
  if (!vault) return;

  const sources = lane_storage_sources(vault);
  const paired = sources.filter((source) =>
    derives_identity(source, identity_public, form),
  );
  const ordered = [
    ...paired,
    ...sources.filter((source) => !paired.includes(source)),
  ];
  const tried = new Set<string>();

  for (const account_secret of account_pq_secrets(ordered)) {
    if (tried.has(account_secret)) continue;

    tried.add(account_secret);

    if (!form) {
      yield account_secret;
      continue;
    }

    const derived = derive_address_pq_identity(account_secret, form);

    if (derived) yield derived.secret;
  }
}
