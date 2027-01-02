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
import { lookup_owner_key_pin } from "./crypto/ratchet_identity_pin";
import {
  find_account_key_in_use,
  note_account_key_used,
  type AccountKeyInUse,
} from "./crypto/sender_history_refusal";
import { is_internal_recipient } from "./recipient_classification";

export async function is_account_key_unproven(
  recipient: string,
): Promise<boolean> {
  const owner = await lookup_owner_key_pin(recipient.trim().toLowerCase());

  return owner !== null && owner !== "unreadable" && owner.held === true;
}

export async function account_keys_in_use(
  recipients: string[],
): Promise<AccountKeyInUse[]> {
  const found = await Promise.all(
    recipients
      .filter(is_internal_recipient)
      .map((recipient) =>
        find_account_key_in_use(recipient.trim().toLowerCase()).catch(
          () => null,
        ),
      ),
  );

  return found.filter((key) => key !== null);
}

export async function note_account_keys_reached(
  keys: AccountKeyInUse[],
): Promise<void> {
  for (const key of keys) {
    await note_account_key_used(key).catch(() => undefined);
  }
}
