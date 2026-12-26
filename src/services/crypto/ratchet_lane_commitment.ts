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
import type { RecoveryLaneBinding } from "./ratchet_recovery_lane";

import { is_ratchet_key_commitment_required } from "./crypto_enforcement_policy";
import {
  lookup_lane_commit_pin,
  pin_lane_sender,
} from "./ratchet_lane_sender_pin";

export type LaneCommitment =
  "committed" | "uncommitted" | "missing" | "refused";

export async function lane_commitment(
  sender_email: string,
  lane: {
    binding: RecoveryLaneBinding;
    committed: boolean;
    uncommitted_allowed?: boolean;
  },
  session_committed: boolean,
): Promise<LaneCommitment> {
  if (lane.committed) return "committed";

  if (
    lane.binding === "transcript" &&
    !lane.uncommitted_allowed &&
    is_ratchet_key_commitment_required()
  ) {
    return "refused";
  }

  if (session_committed) {
    return is_ratchet_key_commitment_required() ? "refused" : "missing";
  }

  if (lane.binding !== "transcript") return "uncommitted";

  return (await lookup_lane_commit_pin(sender_email)) === "unpinned"
    ? "uncommitted"
    : "missing";
}

export async function settle_lane_pin(
  sender_email: string,
  lane: { binding: RecoveryLaneBinding; committed: boolean },
): Promise<void> {
  if (lane.binding === "transcript") {
    await pin_lane_sender(sender_email, lane.committed);
  }
}
