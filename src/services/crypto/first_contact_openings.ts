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

import { canonical_address_form } from "./address_identity_entry";
import { first_contact_standing } from "./ratchet_identity_pin";
import { opening_key_standing } from "./ratchet_opening_verdict";
import {
  get_message_sender_identity,
  record_message_sender_identity,
  type SenderIdentityStatus,
} from "./ratchet_verification_status";
import { subscribe_safety_number } from "./safety_number_events";
import { authenticate_sender_identity } from "./sender_identity_authentication";
import { standing_confirms } from "./sender_key_retirement";

interface FirstContactOpening {
  sender_email: string;
  identity_key: string;
  sent_at: number | undefined;
  round: number;
}

const MAX_OPENINGS = 512;
const openings = new Map<string, FirstContactOpening>();
let last_round = 0;

function address_of(email: string): string {
  return canonical_address_form(email) || email.trim().toLowerCase();
}

export function remember_first_contact_opening(
  message_key: string | undefined,
  opening: Omit<FirstContactOpening, "round">,
): void {
  if (!message_key) return;

  openings.delete(message_key);
  openings.set(message_key, {
    sender_email: opening.sender_email,
    identity_key: opening.identity_key,
    sent_at: opening.sent_at,
    round: 0,
  });

  for (const oldest of openings.keys()) {
    if (openings.size <= MAX_OPENINGS) break;
    openings.delete(oldest);
  }
}

async function status_after_comparison(
  opening: FirstContactOpening,
  shown: SenderIdentityStatus,
): Promise<SenderIdentityStatus> {
  const { sender_email, identity_key, sent_at } = opening;
  const standing = await first_contact_standing(
    sender_email.trim().toLowerCase(),
    identity_key,
  );

  if (shown === "verified") {
    return standing === "pending" || standing === "unreadable"
      ? "first_contact"
      : shown;
  }
  if (standing !== "confirmed") return shown;
  if (
    !standing_confirms(
      await opening_key_standing(sender_email, identity_key, sent_at),
    )
  ) {
    return shown;
  }

  const checked = await authenticate_sender_identity(
    sender_email,
    identity_key,
    sent_at,
    false,
  );

  return checked === "verified" || checked === "mismatch" ? checked : shown;
}

async function refresh_opening(
  message_key: string,
  opening: FirstContactOpening,
): Promise<void> {
  const shown = get_message_sender_identity(message_key);

  if (shown !== "first_contact" && shown !== "verified") return;

  const round = ++last_round;

  opening.round = round;

  try {
    const next = await status_after_comparison(opening, shown);

    if (next === shown || opening.round !== round) return;
    if (openings.get(message_key) !== opening) return;
    if (get_message_sender_identity(message_key) !== shown) return;

    record_message_sender_identity(message_key, next);
  } catch {
    return;
  }
}

export async function refresh_first_contact_openings(
  email: string,
): Promise<void> {
  const address = address_of(email);

  await Promise.all(
    [...openings]
      .filter(([, opening]) => address_of(opening.sender_email) === address)
      .map(([message_key, opening]) => refresh_opening(message_key, opening)),
  );
}

subscribe_safety_number((email) => {
  void refresh_first_contact_openings(email);
});
