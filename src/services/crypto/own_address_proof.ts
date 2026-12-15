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
import { HASH_ALG } from "./constants";
import { carries_reseal_mark, derive_reseal_mark_key } from "./reseal_mark";
import { zero_uint8_array } from "./secure_memory";
import { load_verifying_storage_key_bytes } from "./storage_write_key";

export interface OwnAddressProofKeys {
  alias: CryptoKey;
  domain_address: CryptoKey;
  sealing: CryptoKey;
  reseal_mark: CryptoKey;
}

export interface SealedLocalPart {
  encrypted_local_part?: string;
  local_part_nonce?: string;
}

const ALIAS_PROOF_INFO = "astermail-alias-hmac-v1";
const DOMAIN_ADDRESS_PROOF_INFO = "astermail-domain-address-hmac-v1";

async function proof_key(raw: Uint8Array, info: string): Promise<CryptoKey> {
  const label = new TextEncoder().encode(info);
  const combined = new Uint8Array(raw.byteLength + label.length);

  combined.set(raw, 0);
  combined.set(label, raw.byteLength);

  try {
    return await crypto.subtle.importKey(
      "raw",
      await crypto.subtle.digest(HASH_ALG, combined),
      { name: "HMAC", hash: HASH_ALG },
      false,
      ["verify"],
    );
  } finally {
    zero_uint8_array(combined);
  }
}

export async function load_own_address_proof_keys(): Promise<OwnAddressProofKeys | null> {
  const raw = await load_verifying_storage_key_bytes();

  if (!raw) return null;

  try {
    return {
      alias: await proof_key(raw, ALIAS_PROOF_INFO),
      domain_address: await proof_key(raw, DOMAIN_ADDRESS_PROOF_INFO),
      sealing: await crypto.subtle.importKey(
        "raw",
        raw,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"],
      ),
      reseal_mark: await derive_reseal_mark_key(raw),
    };
  } finally {
    zero_uint8_array(raw);
  }
}

function decoded_tag(tag: string | undefined): Uint8Array | null {
  if (!tag) return null;

  try {
    const binary = atob(tag);

    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  } catch {
    return null;
  }
}

function folded_local_part(local_part: string): string {
  return local_part.toLowerCase().replace(/\./g, "");
}

async function verifies(
  key: CryptoKey,
  tag: string | undefined,
  input: string,
): Promise<boolean> {
  const bytes = decoded_tag(tag);

  if (!bytes || !input) return false;

  return crypto.subtle
    .verify("HMAC", key, bytes, new TextEncoder().encode(input))
    .catch(() => false);
}

export function proves_own_alias(
  keys: OwnAddressProofKeys,
  local_part: string,
  domain: string,
  tag: string | undefined,
): Promise<boolean> {
  return verifies(
    keys.alias,
    tag,
    `${folded_local_part(local_part)}@${domain}`,
  );
}

export function proves_own_domain_address(
  keys: OwnAddressProofKeys,
  local_part: string,
  domain_name: string,
  tag: string | undefined,
): Promise<boolean> {
  return verifies(
    keys.domain_address,
    tag,
    `${folded_local_part(local_part)}@${domain_name.toLowerCase()}`,
  );
}

export async function opens_sealed_local_part(
  keys: OwnAddressProofKeys,
  sealed: SealedLocalPart | undefined,
  local_part: string,
): Promise<boolean> {
  const ciphertext = decoded_tag(sealed?.encrypted_local_part);
  const iv = decoded_tag(sealed?.local_part_nonce);

  if (!ciphertext || !iv || iv.length === 0 || !local_part) return false;

  try {
    const opened = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      keys.sealing,
      ciphertext,
    );

    const plaintext = new Uint8Array(opened);

    return (
      new TextDecoder().decode(plaintext) === local_part &&
      !(await carries_reseal_mark(keys.reseal_mark, plaintext, iv))
    );
  } catch {
    return false;
  }
}
