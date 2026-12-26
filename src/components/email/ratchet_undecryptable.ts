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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";

import {
  PGP_UNDECRYPTABLE_SENTINEL,
  RATCHET_UNDECRYPTABLE_SENTINEL,
  is_password_protected_body,
  is_ratchet_envelope,
} from "@/utils/email_crypto";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";

export function is_ratchet_undecryptable_message(
  message: DecryptedThreadMessage,
): boolean {
  const is_decrypt_pending = is_pending_decrypt_body(message.body);
  const has_plaintext_body =
    !is_password_protected_body(message.body) &&
    !!message.body &&
    !is_decrypt_pending &&
    message.body !== RATCHET_UNDECRYPTABLE_SENTINEL &&
    message.body !== PGP_UNDECRYPTABLE_SENTINEL &&
    !is_ratchet_envelope(message.body);

  return (
    !has_plaintext_body &&
    !is_decrypt_pending &&
    (message.body === RATCHET_UNDECRYPTABLE_SENTINEL ||
      message.body === PGP_UNDECRYPTABLE_SENTINEL ||
      is_ratchet_envelope(message.body) ||
      is_ratchet_envelope(message.html_content))
  );
}
