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
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

export interface StoredEnvelope {
  encrypted_envelope?: string | null;
  envelope_nonce?: string | null;
}

export function envelope_source_id(
  stored: StoredEnvelope | null | undefined,
): string | undefined {
  if (!stored?.encrypted_envelope) return undefined;

  const identity = JSON.stringify([
    stored.envelope_nonce ?? null,
    stored.encrypted_envelope,
  ]);

  return bytesToHex(sha256(new TextEncoder().encode(identity)));
}
