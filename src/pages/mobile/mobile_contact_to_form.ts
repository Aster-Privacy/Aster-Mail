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

import { contact_to_form_data } from "@/components/common/hooks/contacts_state_helpers";
import {
  to_address_entries,
  to_email_entries,
  to_phone_entries,
} from "@/components/common/contacts/contact_detail_panel/helpers";

export function contact_to_form(contact: DecryptedContact): ContactFormData {
  const base = contact_to_form_data(contact);
  const email_entries = to_email_entries(contact);

  return {
    ...base,
    email_entries:
      email_entries.length > 0 ? email_entries : [{ value: "", type: "home" }],
    phone_entries: to_phone_entries(contact),
    address_entries: to_address_entries(contact),
    emails: base.emails.length > 0 ? [...base.emails] : [""],
    phone: base.phone ?? "",
    company: base.company ?? "",
    job_title: base.job_title ?? "",
    birthday: base.birthday ?? "",
    notes: base.notes ?? "",
    address: base.address ?? {
      street: "",
      city: "",
      state: "",
      postal_code: "",
      country: "",
    },
    social_links: base.social_links ?? {
      website: "",
      linkedin: "",
      twitter: "",
      github: "",
    },
  };
}
