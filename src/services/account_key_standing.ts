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
import {
  is_owner_evidence_damaged,
  is_owner_evidence_readable,
  has_owner_evidence,
  named_owner_key,
  owner_key_standing,
} from "./crypto/owner_key_evidence";
import {
  identity_pin_presence,
  lookup_owner_key_pin,
  read_sender_history,
} from "./crypto/ratchet_identity_pin";
import {
  open_pin_contact,
  unpinned_history_refusal,
} from "./crypto/saved_pin_lookup";
import {
  find_account_key_in_use,
  note_account_key_used,
  type AccountKeyInUse,
} from "./crypto/sender_history_refusal";
import { is_internal_recipient } from "./recipient_classification";
import { create_error } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";

export async function is_account_key_unproven(
  recipient: string,
): Promise<boolean> {
  const pin_id = recipient.trim().toLowerCase();
  const owner = await lookup_owner_key_pin(pin_id);

  if (owner === null || owner === "unreadable") return false;
  if (owner.held) return true;

  if (!(await has_readable_evidence(pin_id))) return false;

  return (await file_key_review(pin_id)) === "unconfirmed";
}

async function has_readable_evidence(pin_id: string): Promise<boolean> {
  try {
    const slot = await open_pin_contact(pin_id);

    return slot !== null && !(await is_owner_evidence_damaged(slot));
  } catch {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.key_trust_check_failed,
    );
  }
}

export type FileKeyReview =
  "none" | "first_files" | "earlier_contact" | "unconfirmed";

export async function file_key_review(
  recipient: string,
): Promise<FileKeyReview> {
  const pin_id = recipient.trim().toLowerCase();
  const owner = await lookup_owner_key_pin(pin_id);

  if (owner === "unreadable" || owner === null) return "none";

  const slot = await open_pin_contact(pin_id);

  if (!slot || !(await is_owner_evidence_readable(slot))) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unreadable,
    );
  }

  const history = await read_sender_history(slot);
  const standing = await owner_key_standing(slot, history, owner.fingerprint);

  if (standing === "conflict") {
    return owner.settled_owner === (await named_owner_key(slot, history))
      ? "none"
      : "unconfirmed";
  }

  if (standing !== "unproven" || !owner.unreviewed) return "none";

  return owner.earlier ? "earlier_contact" : "first_files";
}

export async function is_first_file_to_sender(
  recipient: string,
): Promise<boolean> {
  const pin_id = recipient.trim().toLowerCase();

  if ((await identity_pin_presence(pin_id)) !== "absent") return false;

  const slot = await open_pin_contact(pin_id);

  if (!slot) return false;

  const history = await read_sender_history(slot);

  return (
    (await unpinned_history_refusal(history, "", false, [])) === "drift" &&
    !(await has_owner_evidence(slot, history))
  );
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
