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
import {
  is_listed_own_address,
  own_address_lists,
  own_address_lists_generation,
} from "./own_address_lists";
import { has_session, next_body_lists_files } from "./listed_file_support";
import { is_internal_recipient } from "./recipient_classification";
import { learn_own_addresses, own_address_forms } from "./send_private_bcc";
import { sender_history_before_send } from "./send_queue_recipients";
import { create_error } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";
import { get_recipient_public_key } from "@/services/api/keys";

type OwnerKeyState = "first_contact" | "unconfirmed" | "other";

async function is_known_contact(
  address: string,
  sender_email: string,
): Promise<boolean> {
  return (
    (await sender_history_before_send(address)) !== null ||
    has_session(address, sender_email)
  );
}

async function owner_key_state(
  address: string,
  sender_email: string | null,
): Promise<OwnerKeyState> {
  const saved = await lookup_owner_key_pin(address);

  if (saved === "unreadable") return "other";
  if (saved) {
    const unconfirmed =
      saved.late ||
      (saved.held &&
        (sender_email === null ||
          !(await next_body_lists_files(address, sender_email))));

    return unconfirmed ? "unconfirmed" : "other";
  }

  const identity = await identity_pin_presence(address);

  if (identity === "present") return "unconfirmed";
  if (identity !== "absent") return "other";
  if (
    sender_email === null ||
    !(await is_known_contact(address, sender_email))
  ) {
    return "first_contact";
  }

  return (await next_body_lists_files(address, sender_email))
    ? "other"
    : "unconfirmed";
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
  sender_email: string | null,
  ...wanted: OwnerKeyState[]
): Promise<string[]> {
  const found: string[] = [];

  for (const address of addresses) {
    if (wanted.includes(await owner_key_state(address, sender_email))) {
      found.push(address);
    }
  }

  return found;
}

export function find_unsaved_contacts(addresses: string[]): Promise<string[]> {
  return addresses_in_state(
    unique_addresses(addresses),
    null,
    "first_contact",
    "unconfirmed",
  );
}

export interface LateRecipient {
  email: string;
  fingerprint: string;
}

async function late_recipients(addresses: string[]): Promise<LateRecipient[]> {
  const found: LateRecipient[] = [];

  for (const address of addresses) {
    const saved = await lookup_owner_key_pin(address);

    if (saved && saved !== "unreadable" && saved.late) {
      found.push({ email: address, fingerprint: saved.fingerprint });
    }
  }

  return found;
}

async function has_account_key(address: string): Promise<boolean> {
  const response = await get_recipient_public_key(
    address.split("@")[0],
    address,
  );

  return !response.error && Boolean(response.data?.public_key);
}

export async function find_unconfirmed_contacts(
  addresses: string[],
  sender_email: string,
): Promise<string[]> {
  const contacts = await without_own_addresses(
    unique_addresses(addresses),
    sender_email,
  );
  const matches = await addresses_in_state(
    contacts,
    sender_email,
    "unconfirmed",
  );

  if (matches.length === 0) return [];

  await learn_own_addresses(matches, sender_email);

  return without_own_addresses(matches, sender_email);
}

export async function find_late_recipients(
  addresses: string[],
  viewer: string,
): Promise<LateRecipient[]> {
  const started_generation = own_address_lists_generation();
  const contacts = await without_own_addresses(
    unique_addresses(addresses.filter(is_internal_recipient)),
    "",
  );
  const late = await late_recipients(contacts);

  if (late.length === 0) return [];

  const lists = await own_address_lists(viewer, started_generation);
  const found: LateRecipient[] = [];

  for (const recipient of late) {
    if (is_listed_own_address(lists, recipient.email)) continue;
    if (await has_account_key(recipient.email)) found.push(recipient);
  }

  return found;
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
      sender_email,
      "first_contact",
    ),
  );
}
