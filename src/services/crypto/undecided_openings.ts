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
import type { EscrowedPlaintext } from "./message_escrow";

import { is_undecided_opening } from "./opening_claims";
import {
  read_cached_opening,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import {
  mark_unauthenticated_plaintext,
  mark_unconfirmed_sender_plaintext,
  record_message_sender_identity,
} from "./ratchet_verification_status";

export async function opening_undecided(
  dedupe_key: string,
  binding: PlaintextBinding,
): Promise<boolean> {
  if (is_undecided_opening(dedupe_key)) return true;

  try {
    return (await read_cached_opening(dedupe_key, binding))?.undecided === true;
  } catch {
    return false;
  }
}

export async function held_escrow(
  escrowed: EscrowedPlaintext,
  dedupe_key: string,
  binding: PlaintextBinding,
  message_id: string | undefined,
): Promise<boolean> {
  if (!(await opening_undecided(dedupe_key, binding))) return false;

  mark_unauthenticated_plaintext(escrowed.plaintext, dedupe_key);
  mark_unconfirmed_sender_plaintext(escrowed.plaintext, dedupe_key);
  record_message_sender_identity(message_id ?? dedupe_key, "unverified");

  return true;
}
