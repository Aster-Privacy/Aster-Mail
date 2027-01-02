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
import type { EncryptedVault } from "./key_manager_core";

import { hkdf } from "@noble/hashes/hkdf.js";
import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64, base64_to_array } from "./base64";
import {
  get_derived_encryption_key,
  get_vault_from_memory,
  get_vault_owner_id,
} from "./memory_key_store";
import { derive_pq_identity_from_seed } from "./ratchet_keys";
import { zero_uint8_array } from "./secure_memory";

import { ignore_error } from "@/lib/ignore_error";

export const STORAGE_FALLBACK_SALT = "aster.storage.fallback.pq.v1";
export const STORAGE_FALLBACK_INFO_PREFIX = "storage-root:";

const ROOT_LENGTH = 32;
const ML_KEM_SECRET_LENGTH = 2400;
const ACCOUNT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

type PqSource = Pick<
  EncryptedVault,
  "ratchet_pq_identity_key" | "ratchet_pq_identity_seed"
>;

export type FallbackVault = PqSource &
  Pick<EncryptedVault, "ratchet_previous_keys">;

export interface FallbackStorageKey {
  raw: Uint8Array;
  aes: CryptoKey;
}

interface HeldKeys {
  sources: string[];
  keys: Promise<FallbackStorageKey[]>;
}

const held_keys = new WeakMap<object, HeldKeys>();

export function derive_fallback_storage_root(
  pq_identity_secret: Uint8Array,
  account_id: string,
): Uint8Array | null {
  const account = account_id.toLowerCase();

  if (
    pq_identity_secret.length !== ML_KEM_SECRET_LENGTH ||
    !ACCOUNT_ID_PATTERN.test(account)
  ) {
    return null;
  }

  const encoder = new TextEncoder();

  return hkdf(
    sha256,
    pq_identity_secret,
    encoder.encode(STORAGE_FALLBACK_SALT),
    encoder.encode(STORAGE_FALLBACK_INFO_PREFIX + account),
    ROOT_LENGTH,
  );
}

function pq_sources(vault: FallbackVault): PqSource[] {
  return [vault, ...(vault.ratchet_previous_keys ?? [])];
}

function* pq_secrets(vault: FallbackVault): Generator<string> {
  for (const source of pq_sources(vault)) {
    if (source.ratchet_pq_identity_key) yield source.ratchet_pq_identity_key;
    if (!source.ratchet_pq_identity_seed) continue;

    const expanded = derive_pq_identity_from_seed(
      source.ratchet_pq_identity_seed,
    );

    if (expanded) yield expanded.pq_identity_secret;
  }
}

function decode_secret(encoded: string): Uint8Array | null {
  try {
    return base64_to_array(encoded);
  } catch {
    return null;
  }
}

export function fallback_storage_roots(
  vault: FallbackVault,
  account_id: string | null,
): Uint8Array[] {
  if (!account_id) return [];

  const tried = new Set<string>();
  const roots: Uint8Array[] = [];

  for (const encoded of pq_secrets(vault)) {
    const secret = decode_secret(encoded);

    if (!secret) continue;

    const canonical = array_to_base64(secret);
    const root = tried.has(canonical)
      ? null
      : derive_fallback_storage_root(secret, account_id);

    tried.add(canonical);

    zero_uint8_array(secret);
    if (root) roots.push(root);
  }

  return roots;
}

async function import_root(raw: Uint8Array): Promise<FallbackStorageKey> {
  return {
    raw,
    aes: await crypto.subtle.importKey(
      "raw",
      raw,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"],
    ),
  };
}

function source_texts(vault: FallbackVault, account_id: string): string[] {
  return [
    account_id,
    ...pq_sources(vault).flatMap((source) => [
      source.ratchet_pq_identity_key ?? "",
      source.ratchet_pq_identity_seed ?? "",
    ]),
  ];
}

function same_texts(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((text, at) => text === b[at]);
}

function is_unlocked(): boolean {
  const session_key = get_derived_encryption_key();

  if (!session_key) return false;
  zero_uint8_array(session_key);

  return true;
}

export async function load_fallback_storage_keys(): Promise<
  FallbackStorageKey[]
> {
  try {
    if (!is_unlocked()) return [];

    const vault = get_vault_from_memory();
    const account_id = get_vault_owner_id();

    if (!vault || !account_id) return [];

    const sources = source_texts(vault, account_id);
    const held = held_keys.get(vault);

    if (held && same_texts(held.sources, sources)) return await held.keys;

    const keys = Promise.all(
      fallback_storage_roots(vault, account_id).map(import_root),
    );

    held_keys.set(vault, { sources, keys });

    return await keys;
  } catch (caught) {
    ignore_error(
      "services/crypto/stored_data_fallback:load_fallback_storage_keys",
      caught,
    );

    return [];
  }
}
