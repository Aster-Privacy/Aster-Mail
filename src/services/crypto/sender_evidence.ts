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
import type { SenderKeyStanding } from "./sender_key_retirement";

import {
  get_message_sender_identity,
  record_message_sender_identity,
  type SenderIdentityStatus,
} from "./ratchet_verification_status";
import {
  authenticate_sender_identity,
  type SenderIdentityContinuity,
} from "./sender_identity_authentication";

interface OpenedSenderEvidence {
  downgraded: boolean;
  disputed: boolean;
  continuity: SenderIdentityContinuity;
  key_standing: SenderKeyStanding | undefined;
  sender_status: SenderIdentityStatus;
  settled: boolean;
}

interface ReopenedSenderEvidence {
  item: string;
  sender_email: string;
  identity_key: string;
  sent_at: number | undefined;
  refuted: boolean;
  continuity: (identity_key: string) => Promise<SenderIdentityContinuity>;
}

export function is_refuted_sender_identity(
  status: SenderIdentityStatus | null,
): boolean {
  return status === "unverified" || status === "mismatch";
}

export function opened_sender_identity(
  evidence: OpenedSenderEvidence,
): SenderIdentityStatus {
  if (evidence.settled) return evidence.sender_status;

  const refuted =
    evidence.downgraded ||
    evidence.disputed ||
    evidence.continuity === "changed" ||
    evidence.key_standing === "retired" ||
    evidence.key_standing === "unlisted" ||
    is_refuted_sender_identity(evidence.sender_status);

  return refuted ? "unverified" : "unknown";
}

export function note_unproven_sender(item: string): void {
  if (is_refuted_sender_identity(get_message_sender_identity(item))) return;

  record_message_sender_identity(item, "unknown");
}

async function is_reopened_sender_refuted(
  evidence: ReopenedSenderEvidence,
): Promise<boolean> {
  if (evidence.refuted) return true;
  if (!evidence.identity_key) return false;
  if ((await evidence.continuity(evidence.identity_key)) === "changed") {
    return true;
  }

  return is_refuted_sender_identity(
    await authenticate_sender_identity(
      evidence.sender_email,
      evidence.identity_key,
      evidence.sent_at,
      false,
    ).catch(() => null),
  );
}

export async function settle_reopened_sender(
  evidence: ReopenedSenderEvidence,
): Promise<void> {
  if (get_message_sender_identity(evidence.item) === "mismatch") return;

  if (await is_reopened_sender_refuted(evidence)) {
    record_message_sender_identity(evidence.item, "unverified");
  } else {
    note_unproven_sender(evidence.item);
  }
}
