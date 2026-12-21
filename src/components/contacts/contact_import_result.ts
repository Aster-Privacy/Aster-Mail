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
import type { ContactFormData } from "@/types/contacts";

export interface ContactImportResult {
  imported: number;
  updated: number;
  skipped: number;
  failed: number;
}

export function contacts_changed_by_import(
  result: ContactImportResult | null | undefined,
): number {
  if (!result) return 0;

  return result.imported + result.updated;
}

export function import_preview_details(contact: ContactFormData) {
  const full = [contact.first_name, contact.middle_name, contact.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();
  const phones = contact.phone_entries?.length
    ? contact.phone_entries.map(({ value, label }) =>
        [label, value].filter(Boolean).join(" "),
      )
    : [contact.phone];
  const title =
    full ||
    contact.company ||
    contact.nickname ||
    contact.emails[0] ||
    (contact.phone_entries?.[0]?.label ? phones[0] : contact.phone) ||
    contact.job_title ||
    contact.websites?.[0]?.value ||
    contact.address_entries?.[0]?.street ||
    contact.address_entries?.[0]?.city ||
    contact.birthday;
  const subtitle = [contact.job_title, contact.company]
    .filter((value) => value && value !== title)
    .join(" · ");
  const details = [...contact.emails, ...phones]
    .filter((value) => value && value !== title)
    .join(" · ");

  return { title, subtitle, details };
}
