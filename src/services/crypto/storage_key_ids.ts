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
const MAX_RETAINED_STORAGE_KEY_IDS = 64;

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

export function collect_storage_key_ids(
  vault: Pick<EncryptedVault, "data_kek" | "legacy_keks" | "storage_rekey">,
): StorageKeyIds | null {
  const current_raw = collect_storage_lookup_keys(
    { data_kek: vault.data_kek },
    "pending",
  )[0];

  if (!current_raw) return null;

  const current = storage_key_id(current_raw);

  zero_uint8_array(current_raw);

  const retained: string[] = [];

  for (const raw of collect_storage_lookup_keys(vault, "all")) {
    const id = storage_key_id(raw);

    zero_uint8_array(raw);
    if (id === current || retained.includes(id)) continue;
    if (retained.length >= MAX_RETAINED_STORAGE_KEY_IDS - 1) continue;
    retained.push(id);
  }

  return { current, retained };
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
