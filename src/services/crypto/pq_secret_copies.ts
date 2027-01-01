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
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

import { array_to_base64, base64_to_array } from "./base64";
import { derive_pq_identity_from_seed } from "./ratchet_keys";

const SECRET_BYTES = 2400;
const PUBLIC_OFFSET = 1152;
const PUBLIC_BYTES = 1184;

export interface PqHolder {
  ratchet_pq_identity_key?: string;
  ratchet_pq_identity_public?: string;
  ratchet_pq_identity_seed?: string;
}

function secret_texts(holder: PqHolder): string[] {
  return [
    holder.ratchet_pq_identity_key,
    holder.ratchet_pq_identity_seed,
  ].filter((text): text is string => !!text);
}

function embedded_public(secret: string | undefined): string | null {
  if (!secret) return null;

  try {
    const bytes = base64_to_array(secret);

    return bytes.length === SECRET_BYTES
      ? array_to_base64(
          bytes.slice(PUBLIC_OFFSET, PUBLIC_OFFSET + PUBLIC_BYTES),
        )
      : null;
  } catch {
    return null;
  }
}

function opens_its_own_public(secret: string, public_key: string): boolean {
  let bytes: Uint8Array | null = null;

  try {
    bytes = base64_to_array(secret);

    const sealed = ml_kem768.encapsulate(base64_to_array(public_key));
    const opened = ml_kem768.decapsulate(sealed.cipherText, bytes);

    return opened.every((byte, index) => byte === sealed.sharedSecret[index]);
  } catch {
    return false;
  } finally {
    bytes?.fill(0);
  }
}

function named_publics(holder: PqHolder): string[] {
  const derived = holder.ratchet_pq_identity_seed
    ? derive_pq_identity_from_seed(holder.ratchet_pq_identity_seed)
    : null;

  return [
    holder.ratchet_pq_identity_public,
    embedded_public(holder.ratchet_pq_identity_key),
    derived?.pq_identity_public,
  ].filter((text): text is string => !!text);
}

export function valid_pq_secrets(holder: PqHolder): Map<string, string> {
  const valid = new Map<string, string>();
  const stored = holder.ratchet_pq_identity_key;
  const stored_public = embedded_public(stored);
  const derived = holder.ratchet_pq_identity_seed
    ? derive_pq_identity_from_seed(holder.ratchet_pq_identity_seed)
    : null;

  if (
    stored &&
    stored_public &&
    (stored === derived?.pq_identity_secret ||
      opens_its_own_public(stored, stored_public))
  ) {
    valid.set(stored, stored_public);
  }

  if (derived) {
    valid.set(derived.pq_identity_secret, derived.pq_identity_public);
  }

  return valid;
}

export function holds_valid_pq_secret(holder: PqHolder): boolean {
  const publics = [...valid_pq_secrets(holder).values()];
  const stated = holder.ratchet_pq_identity_public;

  return stated ? publics.includes(stated) : publics.length > 0;
}

export function pq_secret_is_held_by(
  entry: PqHolder,
  holders: PqHolder[],
): boolean {
  const stated = entry.ratchet_pq_identity_public;
  const held_texts = new Set(holders.flatMap(secret_texts));

  if (
    secret_texts(entry).every((text) => held_texts.has(text)) &&
    (!stated ||
      secret_texts(entry).length === 0 ||
      holders.some((holder) => named_publics(holder).includes(stated)))
  ) {
    return true;
  }

  const publics = new Set(named_publics(entry));
  const named_alike = holders.filter((holder) =>
    named_publics(holder).some((text) => publics.has(text)),
  );

  if (named_alike.length === 0) return false;

  const held = new Map(
    named_alike.flatMap((holder) => [...valid_pq_secrets(holder)]),
  );
  const own = [...valid_pq_secrets(entry).keys()];

  if (own.length > 0) return own.every((secret) => held.has(secret));

  return !!stated && [...held.values()].includes(stated);
}
