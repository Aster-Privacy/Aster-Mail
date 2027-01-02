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
import { HASH_ALG } from "@/services/crypto/constants";
import type {} from "../key_manager";
import { api_client } from "@/services/api/client";

import type {} from "@/services/api/signatures";
import type {} from "@/services/api/templates";
import type {} from "@/services/api/blocked_senders";
import type {} from "@/services/api/allowed_senders";
import { base64_to_array } from "../base64";
import { re_encrypt_field_with_candidates } from "../reencrypt_shared";
import { open_resealed_or_legacy, register_reseal_mark } from "../reseal_mark";

export async function import_aes_key(
  raw: Uint8Array,
  usages: KeyUsage[],
): Promise<CryptoKey> {
  const key = await crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    usages,
  );

  if (usages.includes("encrypt")) {
    await register_reseal_mark(key, raw);
  }

  return key;
}

export async function derive_hmac_key(
  raw: Uint8Array,
  info: string,
): Promise<CryptoKey> {
  const info_bytes = new TextEncoder().encode(info);
  const combined = new Uint8Array(raw.byteLength + info_bytes.length);

  combined.set(raw, 0);
  combined.set(info_bytes, raw.byteLength);

  const hash = await crypto.subtle.digest(HASH_ALG, combined);

  return crypto.subtle.importKey(
    "raw",
    hash,
    { name: "HMAC", hash: HASH_ALG },
    false,
    ["sign"],
  );
}

export async function re_encrypt_field(
  enc_b64: string,
  nonce_b64: string,
  old_key: CryptoKey,
  new_key: CryptoKey,
): Promise<{ encrypted: string; nonce: string }> {
  return re_encrypt_field_with_candidates(
    enc_b64,
    nonce_b64,
    [old_key],
    new_key,
  );
}

export type FieldMove =
  | { state: "moved"; encrypted: string; nonce: string }
  | { state: "current" }
  | { state: "unreadable" };

export async function move_field(
  enc_b64: string,
  nonce_b64: string,
  old_key: CryptoKey,
  new_key: CryptoKey,
): Promise<FieldMove> {
  try {
    await open_resealed_or_legacy(
      new_key,
      base64_to_array(nonce_b64),
      base64_to_array(enc_b64),
    );

    return { state: "current" };
  } catch {
    try {
      const moved = await re_encrypt_field(
        enc_b64,
        nonce_b64,
        old_key,
        new_key,
      );

      return { state: "moved", ...moved };
    } catch {
      return { state: "unreadable" };
    }
  }
}

export async function move_item_fields<T>(
  item: T,
  fields: FieldPair[],
  old_key: CryptoKey,
  new_key: CryptoKey,
): Promise<Record<string, string>> {
  const source = item as Record<string, string | null | undefined>;
  const patch: Record<string, string> = {};

  for (const [encrypted_field, nonce_field] of fields) {
    const encrypted_value = source[encrypted_field];
    const nonce_value = source[nonce_field];

    if (!encrypted_value || !nonce_value) continue;

    const moved = await move_field(
      encrypted_value,
      nonce_value,
      old_key,
      new_key,
    );

    if (moved.state !== "moved") continue;

    patch[encrypted_field] = moved.encrypted;
    patch[nonce_field] = moved.nonce;
  }

  return patch;
}

export type FieldPair = [encrypted_field: string, nonce_field: string];

export async function re_encrypt_collection<T>(
  items: T[],
  fields: FieldPair[],
  old_aes: CryptoKey,
  new_aes: CryptoKey,
  update: (item: T, patch: Record<string, string>) => Promise<unknown>,
): Promise<boolean> {
  let ok = true;

  for (const item of items) {
    try {
      const source = item as Record<string, string>;
      const patch: Record<string, string> = {};
      const states = await Promise.all(
        fields.map(async ([encrypted_field, nonce_field]) => {
          if (!source[encrypted_field] || !source[nonce_field]) return "absent";

          const moved = await move_field(
            source[encrypted_field],
            source[nonce_field],
            old_aes,
            new_aes,
          );

          patch[encrypted_field] =
            moved.state === "moved" ? moved.encrypted : source[encrypted_field];
          patch[nonce_field] =
            moved.state === "moved" ? moved.nonce : source[nonce_field];

          return moved.state;
        }),
      );

      if (states.includes("unreadable")) {
        ok = false;
        continue;
      }
      if (!states.includes("moved")) continue;

      const saved = await update(item, patch);

      if ((saved as { error?: string } | undefined)?.error) ok = false;
    } catch {
      ok = false;
      continue;
    }
  }

  return ok;
}

export async function identity_scoped_key_pair(
  old_identity_key: string,
  new_identity_key: string,
  suffix: string,
): Promise<{ old_key: CryptoKey; new_key: CryptoKey }> {
  const digest = (identity_key: string) =>
    crypto.subtle.digest(
      HASH_ALG,
      new TextEncoder().encode(identity_key + suffix),
    );

  const [old_raw_hash, new_raw_hash] = await Promise.all([
    digest(old_identity_key),
    digest(new_identity_key),
  ]);

  const [old_key, new_key] = await Promise.all([
    crypto.subtle.importKey(
      "raw",
      old_raw_hash,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"],
    ),
    crypto.subtle.importKey(
      "raw",
      new_raw_hash,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    ),
  ]);

  return { old_key, new_key };
}

export async function re_encrypt_identity_scoped_setting(
  endpoint: string,
  suffix: string,
  [encrypted_field, nonce_field]: FieldPair,
  old_identity_key: string,
  new_identity_key: string,
): Promise<boolean> {
  if (old_identity_key === new_identity_key) return true;

  const resp = await api_client.get<Record<string, string | null>>(endpoint, {
    skip_cache: true,
  });

  if (resp.error) return false;
  if (!resp.data) return true;

  const encrypted_value = resp.data[encrypted_field];
  const nonce_value = resp.data[nonce_field];

  if (!encrypted_value || !nonce_value) return true;

  const { old_key, new_key } = await identity_scoped_key_pair(
    old_identity_key,
    new_identity_key,
    suffix,
  );

  const moved = await move_field(
    encrypted_value,
    nonce_value,
    old_key,
    new_key,
  );

  if (moved.state !== "moved") return true;

  const saved = await api_client.put(endpoint, {
    [encrypted_field]: moved.encrypted,
    [nonce_field]: moved.nonce,
  });

  return !saved.error;
}
