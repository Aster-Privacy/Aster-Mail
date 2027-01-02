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
import { is_owner_key_proven } from "./crypto/owner_key_evidence";
import { is_user_confirmed_owner_pin } from "./crypto/owner_pin_order";
import {
  lookup_owner_key_pin,
  read_sender_history,
} from "./crypto/ratchet_identity_pin";
import {
  is_settled,
  load_owner_pin,
  settled_value,
} from "./crypto/ratchet_pin_records";
import { open_pin_contact } from "./crypto/saved_pin_lookup";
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

export async function is_account_key_awaiting_proof(
  recipient: string,
): Promise<boolean> {
  const slot = await open_pin_contact(recipient.trim().toLowerCase()).catch(
    () => null,
  );

  if (!slot) return false;

  const owner = await load_owner_pin(slot).catch(() => null);

  if (owner?.state !== "found" || owner.conflict) return false;
  if (await is_user_confirmed_owner_pin(slot)) return false;
  if (await is_owner_key_proven(slot, owner.value.fingerprint)) return false;

  const history = await read_sender_history(slot).catch(() => null);
  const never_heard_from =
    history !== null && is_settled(history) && !settled_value(history)?.length;

  return !never_heard_from;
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
