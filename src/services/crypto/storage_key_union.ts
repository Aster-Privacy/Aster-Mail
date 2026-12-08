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
import type { EncryptedVault, LegacyDerivedKek } from "./key_manager_core";

import { base64_to_array } from "./base64";
import { retired_storage_kek_id } from "./retired_storage_keks";
import { zero_uint8_array } from "./secure_memory";

const STORAGE_KEY_LENGTH = 32;

type StorageKeySource = Pick<
  EncryptedVault,
  "data_kek" | "legacy_keks" | "storage_rekey"
>;

function key_id(encoded: string | undefined): string | null {
  if (!encoded) return null;

  let raw: Uint8Array;

  try {
    raw = base64_to_array(encoded);
  } catch {
    return null;
  }

  try {
    return raw.length === STORAGE_KEY_LENGTH
      ? retired_storage_kek_id(raw)
      : null;
  } finally {
    zero_uint8_array(raw);
  }
}

function source_keys(source: StorageKeySource): string[] {
  return [
    ...(source.data_kek ? [source.data_kek] : []),
    ...(source.storage_rekey?.prior_keys ?? []),
    ...(source.legacy_keks ?? []).map((entry) => entry.k),
  ];
}

export function carry_missing_storage_keys<T extends EncryptedVault>(
  target: T,
  sources: readonly (StorageKeySource | null | undefined)[],
  now: string = new Date().toISOString(),
): T {
  const retired = new Set(target.retired_storage_kek_ids ?? []);
  const held = new Set<string>();

  for (const encoded of source_keys(target)) {
    const id = key_id(encoded);

    if (id) held.add(id);
  }

  const carried: LegacyDerivedKek[] = [];

  for (const source of sources) {
    if (!source) continue;

    for (const encoded of source_keys(source)) {
      const id = key_id(encoded);

      if (!id || held.has(id) || retired.has(id)) continue;
      held.add(id);
      carried.push({ k: encoded, added_at: now });
    }
  }

  if (carried.length === 0) return target;

  return {
    ...target,
    legacy_keks: [...(target.legacy_keks ?? []), ...carried],
  };
}
