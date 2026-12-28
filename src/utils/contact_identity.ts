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
import type { ContactFormData, DecryptedContact } from "@/types/contacts";

import { EMAIL_REGEX } from "@/lib/utils";

type ContactIdentity = Partial<
  Pick<
    ContactFormData,
    | "first_name"
    | "middle_name"
    | "last_name"
    | "emails"
    | "phone"
    | "phone_entries"
  >
>;

export function contact_primary_phone(contact: ContactIdentity): string {
  const direct = (contact.phone ?? "").trim();

  if (direct) return direct;

  const entry = contact.phone_entries?.find((item) => item.value.trim());

  if (entry) return entry.value.trim();

  const { work_phone } = contact as { work_phone?: unknown };

  return typeof work_phone === "string" ? work_phone.trim() : "";
}

export function contact_full_name(contact: ContactIdentity): string {
  return `${contact.first_name || ""} ${contact.last_name || ""}`.trim();
}

export function contact_display_name(
  contact: ContactIdentity | DecryptedContact,
): string {
  return (
    contact_full_name(contact) ||
    contact.emails?.find((value) => value.trim()) ||
    contact_primary_phone(contact)
  );
}

export function has_contact_identity(contact: ContactIdentity): boolean {
  return Boolean(
    contact_full_name(contact) ||
    contact.emails?.some((value) => value.trim()) ||
    contact_primary_phone(contact),
  );
}

export function keeps_contact_identity(
  next: ContactIdentity,
  original?: ContactIdentity | null,
): boolean {
  return (
    has_contact_identity(next) ||
    (!!original && !has_contact_identity(original))
  );
}

export function has_invalid_contact_email(
  emails: string[],
  previous: string[] = [],
): boolean {
  const kept = new Set(previous.map((value) => value.trim()));

  return emails
    .map((value) => value.trim())
    .some((value) => value && !kept.has(value) && !EMAIL_REGEX.test(value));
}

export function phone_only_key(contact: ContactIdentity): string {
  const name = contact_full_name(contact).toLowerCase();

  if (!name || contact.emails?.some((value) => value.trim())) return "";

  const digits = contact_primary_phone(contact).replace(/\D/g, "");

  return digits ? `${name}|${digits}` : "";
}

export function contact_token_input(contact: ContactFormData): string {
  const { first_name, last_name, emails } = contact;
  const identity = `${first_name} ${last_name} ${emails.join(" ")}`;

  if (identity.trim()) {
    const number = emails.length === 0 ? contact_primary_phone(contact) : "";
    const digits = number.replace(/\D/g, "") || number;
    const suffix = digits ? `\u0000${digits}` : "";

    return `${identity}${suffix}`.toLowerCase();
  }

  const company = contact.company?.trim().toLowerCase() ?? "";
  const phone = (contact.phone || contact.phone_entries?.[0]?.value || "")
    .trim()
    .toLowerCase();
  const prefix = `\u0000contact-v1\u0000${company}\u0000${phone}`;

  if (company || phone) return prefix;

  const fields = Object.keys(contact).sort();
  const values = fields.map((key) => [
    key,
    contact[key as keyof ContactFormData],
  ]);

  return `${prefix}\u0000${JSON.stringify(values)}`;
}
