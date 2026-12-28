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
import { saved_contact_name } from "@/lib/sender_trust_store";
import { normalize_envelope_recipients } from "@/services/crypto/envelope_normalize";

export interface RecipientListFields {
  recipient_addresses: string[];
  recipient_names: string[];
}

interface NamedAddress {
  name: string;
  email: string;
}

function typed_recipient(entry: string): NamedAddress[] {
  const recipients = normalize_envelope_recipients([entry]);

  if (recipients.length > 0) return recipients;
  const text = entry.trim();

  return text ? [{ name: text, email: text }] : [];
}

export function recipient_list_fields(raw: unknown): RecipientListFields {
  return list_fields(normalize_envelope_recipients(raw));
}

export function typed_recipient_list_fields(
  entries: string[],
): RecipientListFields {
  return list_fields(entries.flatMap(typed_recipient));
}

function list_fields(recipients: NamedAddress[]): RecipientListFields {
  return {
    recipient_addresses: recipients.map((recipient) => recipient.email),
    recipient_names: recipients.map(
      (recipient) => recipient.name || recipient.email,
    ),
  };
}

export function saved_recipient_names(
  names: string[] | undefined,
  addresses: string[] | undefined,
): string[] | undefined {
  const aligned = names?.length === addresses?.length;

  return names?.map(
    (name, position) =>
      saved_contact_name(aligned ? addresses?.[position] : name) || name,
  );
}
