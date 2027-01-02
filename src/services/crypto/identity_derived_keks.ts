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

import { HASH_ALG } from "./constants";
import { prepend_kek_to_list, serialize_kek_for_vault } from "./legacy_keks";

import {
  derive_dev_mode_key_raw,
  derive_preferences_key_raw,
} from "@/services/api/preferences";

async function derive_label_key_raw(
  identity_key: string,
  version: string,
): Promise<Uint8Array> {
  const material = new TextEncoder().encode(identity_key + version);

  return new Uint8Array(await crypto.subtle.digest(HASH_ALG, material));
}

export async function keep_identity_derived_keks(
  legacy_keks: EncryptedVault["legacy_keks"],
  old_identity_key: string,
): Promise<LegacyDerivedKek[] | undefined> {
  const derived = [
    await derive_preferences_key_raw(old_identity_key),
    await derive_dev_mode_key_raw(old_identity_key),
    await derive_label_key_raw(old_identity_key, "astermail-labels-v1"),
    await derive_label_key_raw(old_identity_key, "astermail-tags-v1"),
  ];

  return derived.reduce<EncryptedVault["legacy_keks"]>(
    (kept, raw) => prepend_kek_to_list(kept, serialize_kek_for_vault(raw)),
    legacy_keks,
  );
}
