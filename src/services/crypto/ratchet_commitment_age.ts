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
import {
  is_ratchet_key_commitment_required,
  RATCHET_KEY_COMMITMENT_CUTOFF_US,
} from "./crypto_enforcement_policy";
import {
  COMMITTED_HANDSHAKE_VERSION,
  COMMITTED_HEADER_VERSION,
  decode_key_commitment,
  KeyCommitmentMismatchError,
} from "./ratchet_key_commitment";
import { sender_key_first_published_us } from "./sender_identity_authentication";

interface CommitmentFields {
  x3dh_v?: number;
  header?: { v?: number };
  kc?: string;
}

export function lacks_commitment(data: { kc?: unknown }): boolean {
  return data.kc === undefined || data.kc === null;
}

export function is_shown_unverified_without_commitment(
  data: CommitmentFields | null,
): boolean {
  return (
    !!data && lacks_commitment(data) && is_ratchet_key_commitment_required()
  );
}

export async function check_commitment_by_key_age(
  data: CommitmentFields,
  sender_email: string,
  identity_keys: (string | null)[],
): Promise<void> {
  if (!is_ratchet_key_commitment_required()) return;

  if (!lacks_commitment(data)) {
    if (
      (data.x3dh_v ?? 0) >= COMMITTED_HANDSHAKE_VERSION ||
      (data.header?.v ?? 1) >= COMMITTED_HEADER_VERSION
    ) {
      decode_key_commitment(data.kc);
    }

    return;
  }

  for (const identity_key of new Set(identity_keys)) {
    if (!identity_key) continue;

    const first_published = await sender_key_first_published_us(
      sender_email,
      identity_key,
    );

    if (
      first_published !== null &&
      first_published >= RATCHET_KEY_COMMITMENT_CUTOFF_US
    ) {
      throw new KeyCommitmentMismatchError();
    }
  }
}
