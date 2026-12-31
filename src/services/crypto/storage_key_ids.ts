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

import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64 } from "./base64";
import { zero_uint8_array } from "./secure_memory";
import { collect_storage_lookup_keys } from "./storage_write_key";

const STORAGE_KEY_ID_DOMAIN = "aster-storage-key-id-v1";
const STORAGE_KEY_IDS_VERSION = 2;

export const STORAGE_KEY_RETENTION_CODE = "STORAGE_KEY_RETENTION_REQUIRED";

export interface StorageKeyIds {
  current: string;
  retained: string[];
}

export function storage_key_id(raw: Uint8Array): string {
  const domain = new TextEncoder().encode(STORAGE_KEY_ID_DOMAIN);
  const input = new Uint8Array(domain.length + 1 + raw.length);

  input.set(domain, 0);
  input.set(raw, domain.length + 1);

  try {
    return array_to_base64(sha256(input));
  } finally {
    zero_uint8_array(input);
  }
}

type StorageKeyVault = Pick<EncryptedVault, "data_kek" | "data_kek_random">;

type HoldingStorageKeyVault = StorageKeyVault &
  Pick<EncryptedVault, "legacy_keks" | "storage_rekey">;

export interface StorageKeyFields {
  storage_key_ids_version: number;
  storage_key_ids?: StorageKeyIds;
}

function encoded_storage_key_id(encoded: string | undefined): string | null {
  const raw = collect_storage_lookup_keys({ data_kek: encoded }, "pending")[0];

  if (!raw) return null;

  const id = storage_key_id(raw);

  zero_uint8_array(raw);

  return id;
}

function random_storage_key_id(vault: StorageKeyVault): string | null {
  if (vault.data_kek_random !== true) return null;

  return encoded_storage_key_id(vault.data_kek);
}

function holds_storage_key(vault: HoldingStorageKeyVault, id: string): boolean {
  return [
    ...(vault.storage_rekey?.prior_keys ?? []),
    ...(vault.legacy_keks ?? []).map((entry) => entry.k),
  ].some((encoded) => encoded_storage_key_id(encoded) === id);
}

export function collect_storage_key_ids(
  vault: HoldingStorageKeyVault,
  replaced?: StorageKeyVault | null,
): StorageKeyIds | null {
  const current = random_storage_key_id(vault);

  if (!current) return null;

  const previous = replaced ? random_storage_key_id(replaced) : null;

  return {
    current,
    retained:
      previous && previous !== current && holds_storage_key(vault, previous)
        ? [previous]
        : [],
  };
}

export function storage_key_fields(
  vault: HoldingStorageKeyVault,
  replaced?: StorageKeyVault | null,
): StorageKeyFields {
  const storage_key_ids = collect_storage_key_ids(vault, replaced);

  return {
    storage_key_ids_version: STORAGE_KEY_IDS_VERSION,
    ...(storage_key_ids ? { storage_key_ids } : {}),
  };
}

export function is_storage_key_retention_conflict(response: {
  code?: string;
  error?: string;
}): boolean {
  return (
    response.code === STORAGE_KEY_RETENTION_CODE ||
    (typeof response.error === "string" &&
      response.error.includes("storage_key_retention_required"))
  );
}
