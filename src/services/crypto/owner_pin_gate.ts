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
  lookup_owner_key_pin,
  read_sender_history,
} from "./ratchet_identity_pin";
import { is_identity_bound_by_current_bundle } from "./ratchet_encrypt";
import type { ContactSlot } from "./contact_entries";
import type { SenderKeyStanding } from "./sender_key_retirement";

export async function is_owner_pin_satisfied(
  peer_email: string,
  identity_key: string | null,
): Promise<boolean> {
  const pin = await lookup_owner_key_pin(peer_email.trim().toLowerCase());

  if (pin === null) return true;
  if (pin === "unreadable" || pin.conflict || !identity_key) return false;

  return is_identity_bound_by_current_bundle(peer_email, identity_key);
}

async function is_remembered_sender_key(
  slot: ContactSlot,
  identity_key: string,
): Promise<boolean> {
  const history = await read_sender_history(slot).catch(() => null);

  return history?.state === "found" && history.value.includes(identity_key);
}

export async function owner_pin_admits(
  { address: peer_email, slot }: { address: string; slot: ContactSlot | null },
  identity_key: string,
  standing: SenderKeyStanding,
): Promise<boolean> {
  if (await is_owner_pin_satisfied(peer_email, identity_key)) return true;
  if (standing !== "in_window" || !slot) return false;

  const pin = await lookup_owner_key_pin(peer_email.trim().toLowerCase());

  if (pin === null || pin === "unreadable" || pin.conflict) return false;

  return is_remembered_sender_key(slot, identity_key);
}
