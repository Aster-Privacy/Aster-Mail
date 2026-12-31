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
import { base64url_decode } from "./address_sender_identity";
import { get_vault_from_memory } from "./memory_key_store";

export const IDENTITY_ESCROW_KEY_PREFIX = "v4:";

const IDENTITY_ESCROW_AAD_PREFIX = "aster.escrow.v4\0";
const IDENTITY_ESCROW_SALT = "aster.escrow.identity.v1";
const IDENTITY_ESCROW_INFO = "plaintext_escrow_key";
const P256_SCALAR_LEN = 32;

export function identity_escrow_row_id(dedupe_key: string): string {
  return IDENTITY_ESCROW_KEY_PREFIX + dedupe_key;
}

export function identity_escrow_aad(dedupe_key: string): Uint8Array {
  return new TextEncoder().encode(IDENTITY_ESCROW_AAD_PREFIX + dedupe_key);
}

function pad_scalar(bytes: Uint8Array): Uint8Array | null {
  if (bytes.length === 0 || bytes.length > P256_SCALAR_LEN) return null;

  const padded = new Uint8Array(P256_SCALAR_LEN);

  padded.set(bytes, P256_SCALAR_LEN - bytes.length);
  bytes.fill(0);

  return padded;
}

async function identity_escrow_key(
  identity_jwk: string,
): Promise<CryptoKey | null> {
  let scalar: Uint8Array | null = null;

  try {
    scalar = pad_scalar(
      base64url_decode((JSON.parse(identity_jwk) as JsonWebKey).d ?? ""),
    );

    if (!scalar) return null;

    const base = await crypto.subtle.importKey("raw", scalar, "HKDF", false, [
      "deriveKey",
    ]);

    return await crypto.subtle.deriveKey(
      {
        name: "HKDF",
        hash: "SHA-256",
        salt: new TextEncoder().encode(IDENTITY_ESCROW_SALT),
        info: new TextEncoder().encode(IDENTITY_ESCROW_INFO),
      },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  } catch {
    return null;
  } finally {
    scalar?.fill(0);
  }
}

export interface IdentityEscrowKey {
  key: CryptoKey;
  retired: boolean;
}

export async function identity_escrow_keys(): Promise<IdentityEscrowKey[]> {
  const vault = get_vault_from_memory();

  if (!vault) return [];

  const identities = [
    vault.ratchet_identity_key,
    ...(vault.ratchet_previous_keys ?? []).map(
      (previous) => previous.ratchet_identity_key,
    ),
  ];
  const keys = await Promise.all(
    identities.map(async (identity, index) => {
      const key = identity ? await identity_escrow_key(identity) : null;

      return key ? { key, retired: index > 0 } : null;
    }),
  );

  return keys.filter((entry): entry is IdentityEscrowKey => entry !== null);
}
