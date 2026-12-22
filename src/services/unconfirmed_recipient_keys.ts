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
import { canonical_address_form } from "./crypto/address_identity_entry";
import {
  identity_pin_presence,
  lookup_owner_key_pin,
} from "./crypto/ratchet_identity_pin";
import { is_internal_recipient } from "./recipient_classification";
import { learn_own_addresses, own_address_forms } from "./send_private_bcc";
import { create_error } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";

type OwnerKeyState = "first_contact" | "unconfirmed" | "other";

async function owner_key_state(address: string): Promise<OwnerKeyState> {
  const saved = await lookup_owner_key_pin(address);

  if (saved === "unreadable") return "other";
  if (saved) return saved.late ? "unconfirmed" : "other";

  const identity = await identity_pin_presence(address);

  if (identity === "present") return "unconfirmed";

  return identity === "absent" ? "first_contact" : "other";
}

function unique_addresses(addresses: string[]): string[] {
  return [
    ...new Set(addresses.map((address) => address.trim().toLowerCase())),
  ].filter(Boolean);
}

async function without_own_addresses(
  addresses: string[],
  sender_email: string,
): Promise<string[]> {
  if (addresses.length === 0) return [];

  const own_forms = await own_address_forms(sender_email);

  return addresses.filter(
    (address) => !own_forms.has(canonical_address_form(address)),
  );
}

async function addresses_in_state(
  addresses: string[],
  ...wanted: OwnerKeyState[]
): Promise<string[]> {
  const found: string[] = [];

  for (const address of addresses) {
    if (wanted.includes(await owner_key_state(address))) found.push(address);
  }

  return found;
}

export async function is_first_contact(address: string): Promise<boolean> {
  return (
    (await owner_key_state(address.trim().toLowerCase())) === "first_contact"
  );
}

export function find_unsaved_contacts(addresses: string[]): Promise<string[]> {
  return addresses_in_state(
    unique_addresses(addresses),
    "first_contact",
    "unconfirmed",
  );
}

export async function find_unconfirmed_contacts(
  addresses: string[],
  sender_email: string,
): Promise<string[]> {
  const contacts = await without_own_addresses(
    unique_addresses(addresses),
    sender_email,
  );
  const unconfirmed = await addresses_in_state(contacts, "unconfirmed");

  if (unconfirmed.length === 0) return [];

  await learn_own_addresses(unconfirmed, sender_email);

  return without_own_addresses(unconfirmed, sender_email);
}

export function find_unconfirmed_recipients(
  addresses: string[],
  sender_email: string,
): Promise<string[]> {
  return find_unconfirmed_contacts(
    addresses.filter(is_internal_recipient),
    sender_email,
  );
}

export async function attachment_first_contacts(
  addresses: string[],
  sender_email: string,
): Promise<Set<string>> {
  if ((await find_unconfirmed_recipients(addresses, sender_email)).length > 0) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unconfirmed,
    );
  }

  return new Set(
    await addresses_in_state(
      unique_addresses(addresses.filter(is_internal_recipient)),
      "first_contact",
    ),
  );
}
