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
import { read_sender_history } from "./ratchet_identity_pin";
import { with_contact_lock, type ContactSlot } from "./contact_entries";
import {
  is_owner_pin_only_from_mail,
  note_owner_pin_used_in_lock,
} from "./owner_pin_order";
import { is_owner_evidence_readable } from "./owner_key_evidence";
import { load_owner_pin } from "./ratchet_pin_records";
import { open_pin_contact, unpinned_history_refusal } from "./saved_pin_lookup";

export type SenderHistoryRefusal = Awaited<
  ReturnType<typeof unpinned_history_refusal>
>;

export async function unpinned_sender_refusal(
  pin_id: string,
): Promise<SenderHistoryRefusal> {
  try {
    const slot = pin_id ? await open_pin_contact(pin_id) : null;

    if (!slot) return "unreadable";

    return await unpinned_history_refusal(
      await read_sender_history(slot),
      "",
      false,
      [],
    );
  } catch {
    return "unreadable";
  }
}

export async function is_contact_history_readable(
  pin_id: string,
): Promise<boolean> {
  const slot = await open_pin_contact(pin_id).catch(() => null);

  return (
    slot !== null &&
    (await unpinned_sender_refusal(pin_id)) !== "unreadable" &&
    (await is_owner_evidence_readable(slot))
  );
}

export async function is_account_key_only_from_mail(
  pin_id: string,
): Promise<boolean> {
  const slot = await open_pin_contact(pin_id).catch(() => null);

  return !slot || is_owner_pin_only_from_mail(slot).catch(() => true);
}

export interface AccountKeyInUse {
  slot: ContactSlot;
  fingerprint: string;
}

export async function find_account_key_in_use(
  pin_id: string,
): Promise<AccountKeyInUse | null> {
  const slot = await open_pin_contact(pin_id);
  const owner = slot && (await load_owner_pin(slot));

  if (owner?.state !== "found" || owner.conflict) return null;

  return { slot: slot!, fingerprint: owner.value.fingerprint };
}

export async function note_account_key_used({
  slot,
  fingerprint,
}: AccountKeyInUse): Promise<void> {
  await with_contact_lock(slot, async () =>
    note_owner_pin_used_in_lock(
      slot,
      await read_sender_history(slot),
      fingerprint,
    ),
  );
}
