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
import type { RatchetRecipientData } from "./ratchet_types";

import { ignore_error } from "@/lib/ignore_error";

import { escrow_and_strip_lanes } from "./ratchet_lane_strip";
import {
  mark_cached_unproven,
  type CachedOpeningState,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import {
  mark_unauthenticated_plaintext,
  record_message_sender_identity,
} from "./ratchet_verification_status";
import { settle_opening } from "./session_opening_record";

export async function settles_opening(
  opening: CachedOpeningState | null,
  data: RatchetRecipientData | null,
  plaintext: string,
  dedupe_key: string,
  message_id: string | undefined,
  binding: PlaintextBinding,
): Promise<boolean> {
  if (opening?.unsettled !== true) return true;

  const outcome = data
    ? await settle_opening(binding.sender, data, dedupe_key).catch(
        () => "pending" as const,
      )
    : "pending";

  if (outcome === "settled") return true;

  if (outcome === "repeated") {
    mark_unauthenticated_plaintext(plaintext, dedupe_key);
    await mark_cached_unproven(dedupe_key, binding);
  }

  record_message_sender_identity(message_id ?? dedupe_key, "unverified");

  return false;
}

export function escrow_settled(
  opening: CachedOpeningState | null,
  plaintext: string,
  dedupe_key: string,
  message_id: string | undefined,
  binding: PlaintextBinding,
): void {
  if (!opening?.unsettled && !opening?.sender_unchecked) return;

  void escrow_and_strip_lanes(
    message_id,
    dedupe_key,
    plaintext,
    binding,
    false,
    false,
    {
      account_unbound: opening.account_unbound,
      account_bound:
        opening.unsettled === true && opening.session_bound === true,
      sent_at: opening.sent_at,
      server_sent_at: opening.server_sent_at,
    },
  ).catch((caught) =>
    ignore_error("services/crypto/unsettled_openings:escrow_settled", caught),
  );
}
