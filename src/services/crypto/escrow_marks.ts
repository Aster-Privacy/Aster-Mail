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

import {
  clear_unauthenticated_plaintext,
  mark_unauthenticated_plaintext,
  record_message_sender_identity,
} from "./ratchet_verification_status";
import { note_message_sender_identity } from "./sender_identity_authentication";

export function settle_escrow_marks(
  escrowed: EscrowedPlaintext,
  dedupe_key: string,
): void {
  if (escrowed.verified) {
    clear_unauthenticated_plaintext(escrowed.plaintext, dedupe_key);
  } else {
    mark_unauthenticated_plaintext(escrowed.plaintext, dedupe_key);
  }
}

export function note_escrow_sender(
  escrowed: EscrowedPlaintext,
  item: string,
): void {
  if (escrowed.verified && !escrowed.unconfirmed_sender) {
    note_message_sender_identity(item);
  } else {
    record_message_sender_identity(item, "unverified");
  }
}
