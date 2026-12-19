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
import type { DecryptedContact } from "@/types/contacts";
import type { ContactExportFormat } from "@/utils/contact_export";

import { list_contact_groups } from "@/services/api/contacts";
import { export_contacts_file } from "@/utils/contact_export";
import { apply_server_group_membership } from "@/utils/contact_group_membership";

export interface ContactsWithGroupNames {
  contacts: DecryptedContact[];
  group_names: Record<string, string>;
}

export async function load_contact_group_names(
  contacts: DecryptedContact[],
): Promise<ContactsWithGroupNames> {
  const response = await list_contact_groups();

  if (response.error || !response.data) {
    throw new Error(response.error);
  }

  const group_names: Record<string, string> = {};

  for (const group of response.data.groups) {
    group_names[group.id] = group.name;
  }

  if (response.data.groups.length === 0) {
    return {
      contacts: contacts.map((contact) => ({ ...contact, groups: [] })),
      group_names,
    };
  }

  const members = await apply_server_group_membership(contacts);

  return {
    contacts: members.map((contact) => ({
      ...contact,
      groups: (contact.groups ?? []).filter((id) => group_names[id]),
    })),
    group_names,
  };
}

export async function export_contacts_with_groups(
  contacts: DecryptedContact[],
  format: ContactExportFormat,
): Promise<void> {
  if (format !== "vcard") {
    export_contacts_file(contacts, format);

    return;
  }

  const loaded = await load_contact_group_names(contacts);

  export_contacts_file(loaded.contacts, format, loaded.group_names);
}
