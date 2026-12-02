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

const evaluated = new Map<string, string>();
const granted = new Map<string, string>();

export function note_evaluated_identity(
  peer: string,
  identity_key: string | undefined,
): void {
  if (identity_key) evaluated.set(peer.toLowerCase(), identity_key);
  else evaluated.delete(peer.toLowerCase());
}

export function grant_post_quantum_consent(recipients: string[]): void {
  for (const recipient of recipients) {
    const peer = recipient.toLowerCase();
    const identity_key = evaluated.get(peer);

    if (identity_key) granted.set(peer, identity_key);
    else granted.delete(peer);
  }
}

export function clear_post_quantum_consent(): void {
  evaluated.clear();
  granted.clear();
}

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
): Promise<string[]> {
  const mismatched: string[] = [];

  for (const recipient of recipients) {
    const expected = granted.get(recipient.toLowerCase());

    if (!expected) continue;
    if ((await session_identity(sender, recipient)) !== expected) {
      mismatched.push(recipient);
    }
  }

  return mismatched;
}
