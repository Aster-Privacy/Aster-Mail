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
import type { RatchetEnvelope, RatchetRecipientData } from "./ratchet_types";

import { same_address_ignoring_dots } from "@/utils/address_dots";

interface ResolvedRecipientData {
  address: string;
  data: RatchetRecipientData;
}

export function has_case_duplicates(keys: string[]): boolean {
  return new Set(keys.map((key) => key.toLowerCase())).size < keys.length;
}

export function resolve_recipient_data(
  our_email: string,
  envelope: RatchetEnvelope,
): ResolvedRecipientData | null {
  const our_lower = our_email.toLowerCase();
  const direct = envelope.recipients[our_lower];

  if (direct) return { address: our_lower, data: direct };

  for (const key of Object.keys(envelope.recipients)) {
    if (key.toLowerCase() === our_lower) {
      return { address: key, data: envelope.recipients[key] };
    }
  }

  for (const key of Object.keys(envelope.recipients)) {
    if (same_address_ignoring_dots(key, our_email)) {
      return { address: key, data: envelope.recipients[key] };
    }
  }

  return null;
}

const MAX_ALIAS_RECIPIENT_ATTEMPTS = 8;

export function alias_recipient_candidates(
  our_email: string,
  sender_email: string,
  envelope: RatchetEnvelope,
): string[] {
  const our_lower = our_email.toLowerCase();
  const sender_lower = sender_email.toLowerCase();

  return Object.keys(envelope.recipients)
    .filter((key) => {
      const lower = key.toLowerCase();

      return lower !== our_lower && lower !== sender_lower;
    })
    .slice(0, MAX_ALIAS_RECIPIENT_ATTEMPTS);
}

export function build_dedupe_key(
  message_id: string,
  data: RatchetRecipientData | null,
): string {
  if (!data) return message_id;

  return `${message_id}:${data.header.dh_public}:${data.header.message_number}`;
}
