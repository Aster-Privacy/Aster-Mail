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
import { parse_ratchet_envelope } from "./ratchet_types";

export interface EnvelopeCoverage {
  covered: boolean;
  missing: string[];
}

export function check_envelope_coverage(
  envelope_json: string,
  recipients: string[],
): EnvelopeCoverage {
  const envelope = parse_ratchet_envelope(envelope_json);

  if (!envelope) {
    return { covered: false, missing: [...recipients] };
  }

  const entries = new Map<string, unknown>();

  for (const [address, data] of Object.entries(envelope.recipients)) {
    entries.set(address.trim().toLowerCase(), data);
  }

  const missing = recipients.filter((recipient) => {
    const data = entries.get(recipient.trim().toLowerCase()) as
      | { ciphertext?: string; nonce?: string; header?: unknown }
      | undefined;

    return !data || !data.ciphertext || !data.nonce || !data.header;
  });

  return { covered: missing.length === 0, missing };
}
