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
  RATCHET_KEY_COMMITMENT_CUTOFF_MS,
} from "./crypto_enforcement_policy";
import {
  COMMITTED_HANDSHAKE_VERSION,
  COMMITTED_HEADER_VERSION,
  decode_key_commitment,
  KeyCommitmentMismatchError,
} from "./ratchet_key_commitment";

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

export function check_commitment_by_date(data: CommitmentFields): void {
  if (!is_ratchet_key_commitment_required()) return;

  if (lacks_commitment(data)) {
    if (Date.now() >= RATCHET_KEY_COMMITMENT_CUTOFF_MS) {
      throw new KeyCommitmentMismatchError();
    }

    return;
  }

  if (
    (data.x3dh_v ?? 0) >= COMMITTED_HANDSHAKE_VERSION ||
    (data.header?.v ?? 1) >= COMMITTED_HEADER_VERSION
  ) {
    decode_key_commitment(data.kc);
  }
}
