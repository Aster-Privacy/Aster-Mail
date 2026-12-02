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
import { derive_conversation_id } from "./ratchet_conversation";
import { load_ratchet_state } from "./ratchet_state_store";
import { is_grant_current, type PostQuantumGrant } from "./post_quantum_grant";

async function session_identity(
  sender: string,
  recipient: string,
): Promise<string | null> {
  const state = await load_ratchet_state(
    await derive_conversation_id(sender, recipient),
  );

  return (
    state?.get_bootstrap()?.recipient_identity_key ??
    state?.get_remote_identity_key() ??
    null
  );
}

export async function find_consent_mismatches(
  sender: string,
  recipients: string[],
  grant: PostQuantumGrant | undefined,
): Promise<string[]> {
  if (!is_grant_current(grant)) return [...recipients];

  const mismatched: string[] = [];

  for (const recipient of recipients) {
    const expected = grant.identities[recipient.toLowerCase()];

    if (!expected || (await session_identity(sender, recipient)) !== expected) {
      mismatched.push(recipient);
    }
  }

  return mismatched;
}
