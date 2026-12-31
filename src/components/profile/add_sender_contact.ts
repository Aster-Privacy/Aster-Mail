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
import type { ApiResponse } from "@/services/api/client/helpers";
import type { ContactFormData } from "@/types/contacts";

import {
  create_contact_encrypted,
  decrypt_contacts,
  list_all_contacts,
  update_contact_encrypted,
} from "@/services/api/contacts";
import { is_contact_trashed } from "@/lib/contact_trash";
import { contact_to_form_data } from "@/components/common/hooks/contacts_state_helpers";

export async function add_sender_contact(
  form_data: ContactFormData,
): Promise<ApiResponse<{ id: string }>> {
  const created = await create_contact_encrypted(form_data);

  if (created.data || created.code !== "CONFLICT") return created;

  const wanted = new Set(form_data.emails.map((value) => value.toLowerCase()));
  const listed = await list_all_contacts();

  if (!listed.data) return created;

  const contacts = await decrypt_contacts(listed.data, true);
  const trashed = contacts.find(
    (contact) =>
      is_contact_trashed(contact) &&
      contact.emails.some((value) => wanted.has(value.toLowerCase())),
  );

  if (!trashed) return created;

  const restored = await update_contact_encrypted(
    trashed.id,
    {
      ...contact_to_form_data(trashed),
      deleted_at: undefined,
    },
    trashed,
  );

  if (restored.error) return { error: restored.error };

  return { data: { id: trashed.id } };
}
