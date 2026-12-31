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
import { base64_to_array } from "./base64";
import { compute_hash } from "./key_manager_core";
import { flag_recipient_untrusted } from "./ratchet_identity_pin";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import {
  RecipientKeyUncheckedError,
  RecipientKeyUntrustedError,
  RecipientVerificationUnreadableError,
} from "./ratchet_types";
import {
  read_unchecked_identity,
  verified_send_standing,
} from "./safety_number_standing";

export async function require_signed_verified_identity(
  peer: string,
  recipient_email: string,
  used_identity_key?: string,
  allowed_identity?: string,
): Promise<boolean> {
  const standing = await verified_send_standing(peer, used_identity_key);

  if (standing === "unavailable") throw new RatchetLookupUnavailableError();
  if (standing === "open") return false;
  if (standing === "unreadable") {
    throw new RecipientVerificationUnreadableError(peer);
  }
  if (standing === "superseded") {
    if (used_identity_key) throw new RatchetLookupUnavailableError();

    return true;
  }

  if (standing === "unchecked") {
    const identity = used_identity_key
      ? await compute_hash(base64_to_array(used_identity_key))
      : await read_unchecked_identity(peer);

    if (identity && identity === allowed_identity) return false;

    throw new RecipientKeyUncheckedError(recipient_email);
  }

  await flag_recipient_untrusted(peer);
  throw new RecipientKeyUntrustedError(recipient_email);
}
