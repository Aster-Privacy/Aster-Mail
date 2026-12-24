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
  set_cached_ratchet_plaintext,
  type CachedOpeningState,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import { escrow_and_strip_lanes } from "./ratchet_lane_strip";
import { recheck_new_sender } from "./ratchet_opening_verdict";
import { type SenderIdentityContinuity } from "./sender_identity_authentication";

import { ignore_error } from "@/lib/ignore_error";

export async function sender_check_answered(
  sender_email: string,
  judged_key: string | null,
  sent_at: number | undefined,
  continuity: SenderIdentityContinuity,
): Promise<boolean> {
  if (!judged_key || (continuity !== "new" && continuity !== "known")) {
    return false;
  }

  return recheck_new_sender(sender_email, judged_key, sent_at);
}

export async function save_checked_sender(
  opening: CachedOpeningState | null,
  judged_key: string | null,
  plaintext: string,
  dedupe_key: string,
  message_id: string | undefined,
  binding: PlaintextBinding,
): Promise<void> {
  if (!opening || !judged_key) return;

  await set_cached_ratchet_plaintext(
    dedupe_key,
    plaintext,
    false,
    binding,
    true,
    judged_key,
    { sender_checked: true },
  );
  void escrow_and_strip_lanes(
    opening.unsettled ? undefined : message_id,
    dedupe_key,
    plaintext,
    binding,
    true,
    false,
    {
      account_unbound: opening.account_unbound,
      account_bound: false,
      sent_at: opening.sent_at,
      server_sent_at: opening.server_sent_at,
    },
  ).catch((caught) =>
    ignore_error(
      "services/crypto/settled_sender_check:save_checked_sender",
      caught,
    ),
  );
}
