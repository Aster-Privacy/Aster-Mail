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
import type { DecryptedContact, ContactFormData } from "@/types/contacts";

import { auto_map_csv_headers, parse_csv } from "@/services/api/contact_sync";
import { parse_csv_records } from "@/utils/contact_utils";
import { create_contact_encrypted } from "@/services/api/contacts";

const BATCH_SIZE = 10;

export function parse_csv_contacts(text: string): {
  contacts: ContactFormData[];
  error?: string;
} {
  const MAX_CSV_ROWS = 10000;
  const records = parse_csv_records(text);

  if (records.length < 2) {
    return { contacts: [], error: "csv_empty" };
  }
  if (records.length - 1 > MAX_CSV_ROWS) {
    return { contacts: [], error: "csv_too_large" };
  }

  const contacts = parse_csv(text, auto_map_csv_headers(records[0]));

  if (contacts.length === 0) {
    return { contacts: [], error: "no_valid_contacts" };
  }

  return { contacts };
}

export async function import_contacts_batched(
  contacts_to_import: ContactFormData[],
  on_progress: (current: number, total: number) => void,
): Promise<DecryptedContact[]> {
  const imported_contacts: DecryptedContact[] = [];

  for (let i = 0; i < contacts_to_import.length; i += BATCH_SIZE) {
    const batch = contacts_to_import.slice(i, i + BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map((contact_data) => create_contact_encrypted(contact_data)),
    );

    results.forEach((result, batch_idx) => {
      const contact_data = batch[batch_idx];

      if (result.status === "fulfilled" && result.value.data) {
        imported_contacts.push({
          id: result.value.data.id,
          ...contact_data,
          is_favorite: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    });

    on_progress(
      Math.min(i + batch.length, contacts_to_import.length),
      contacts_to_import.length,
    );
  }

  return imported_contacts;
}
