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

import { base64_to_array } from "./base64";

export const PREKEY_SEAL_KEY_LEN = 32;

export function read_prekey_seal_key(
  vault: EncryptedVault | null | undefined,
): Uint8Array | null {
  const encoded = vault?.prekey_seal_key;

  if (typeof encoded !== "string") return null;

  try {
    const raw = base64_to_array(encoded);

    if (raw.length === PREKEY_SEAL_KEY_LEN) return raw;

    raw.fill(0);

    return null;
  } catch {
    return null;
  }
}
