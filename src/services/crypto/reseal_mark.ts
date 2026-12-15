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
import { zero_uint8_array } from "./secure_memory";

export const RESEAL_MARK_INFO = "astermail-reseal-mark-v1";

const NONCE_LENGTH = 12;
const MARK_LENGTH = 6;

const registered_marks = new WeakMap<CryptoKey, CryptoKey>();

export async function derive_reseal_mark_key(
  raw: Uint8Array,
): Promise<CryptoKey> {
  const label = new TextEncoder().encode(RESEAL_MARK_INFO);
  const combined = new Uint8Array(raw.byteLength + label.length);

  combined.set(raw, 0);
  combined.set(label, raw.byteLength);

  try {
    return await crypto.subtle.importKey(
      "raw",
      await crypto.subtle.digest(HASH_ALG, combined),
      { name: "HMAC", hash: HASH_ALG },
      false,
      ["sign"],
    );
  } finally {
    zero_uint8_array(combined);
  }
}

async function signed_bytes(
  key: CryptoKey,
  parts: Uint8Array[],
): Promise<Uint8Array> {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const input = new Uint8Array(total);
  let at = 0;

  for (const part of parts) {
    input.set(part, at);
    at += part.length;
  }

  try {
    return new Uint8Array(await crypto.subtle.sign("HMAC", key, input));
  } finally {
    zero_uint8_array(input);
  }
}

function same_bytes(a: Uint8Array, b: Uint8Array, length: number): boolean {
  if (a.length < length || b.length < length) return false;

  let diff = 0;

  for (let i = 0; i < length; i++) diff |= a[i] ^ b[i];

  return diff === 0;
}

export async function marked_nonce(
  mark_key: CryptoKey,
  plaintext: Uint8Array,
): Promise<Uint8Array> {
  const salt = crypto.getRandomValues(
    new Uint8Array(NONCE_LENGTH - MARK_LENGTH),
  );
  const mark = await signed_bytes(mark_key, [salt, plaintext]);
  const nonce = new Uint8Array(NONCE_LENGTH);

  nonce.set(mark.subarray(0, MARK_LENGTH), 0);
  nonce.set(salt, MARK_LENGTH);

  return nonce;
}

export async function carries_reseal_mark(
  mark_key: CryptoKey,
  plaintext: Uint8Array,
  nonce: Uint8Array,
): Promise<boolean> {
  if (nonce.length !== NONCE_LENGTH) return false;

  const expected = await signed_bytes(mark_key, [
    nonce.slice(MARK_LENGTH),
    plaintext,
  ]);

  return same_bytes(expected, nonce, MARK_LENGTH);
}

export async function local_part_nonce(
  own_before: boolean,
  mark_key: CryptoKey,
  plaintext: Uint8Array,
): Promise<Uint8Array> {
  return own_before
    ? crypto.getRandomValues(new Uint8Array(NONCE_LENGTH))
    : marked_nonce(mark_key, plaintext);
}

export function register_reseal_mark(
  aes_key: CryptoKey,
  mark_key: CryptoKey,
): void {
  registered_marks.set(aes_key, mark_key);
}

export function reseal_mark_for(aes_key: CryptoKey): CryptoKey | undefined {
  return registered_marks.get(aes_key);
}

export async function reseal_nonce(
  aes_key: CryptoKey,
  plaintext: Uint8Array,
): Promise<Uint8Array> {
  const mark_key = registered_marks.get(aes_key);

  return mark_key
    ? marked_nonce(mark_key, plaintext)
    : crypto.getRandomValues(new Uint8Array(NONCE_LENGTH));
}

export async function held_own_address_check(): Promise<
  (address: string) => boolean
> {
  try {
    const [{ held_own_address_forms }, { own_address_form }] =
      await Promise.all([
        import("./own_address_lookup"),
        import("./own_address_form"),
      ]);
    const held = await held_own_address_forms();

    return (address) => {
      const form = own_address_form(address);

      return !!form && held.has(form);
    };
  } catch {
    return () => false;
  }
}
