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

import { vcard_date_value } from "@/utils/date_utils";
import { trigger_download } from "@/utils/download_blob";
import { clean_pronouns } from "@/utils/contact_pronouns";
import {
  decode_related_people,
  relation_ab_label,
  relation_csv_label,
  relation_vcard_type,
} from "@/utils/contact_relations";
import {
  is_social_network_type,
  social_vcard_type_param,
} from "@/utils/contact_socials";
import {
  typed_vcard_lines,
  type VCardGroupCounter,
} from "@/utils/vcard_labels";

const escape_value = (value: string): string =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n?/g, "\\n")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");

const fold_line = (line: string): string => {
  if (line.length <= 75) return line;

  const parts: string[] = [];
  let current = "";
  let limit = 75;

  for (const character of line) {
    if (current.length + character.length > limit) {
      parts.push(parts.length === 0 ? current : ` ${current}`);
      current = "";
      limit = 74;
    }
    current += character;
  }
  if (current.length > 0) {
    parts.push(parts.length === 0 ? current : ` ${current}`);
  }

  return parts.join("\r\n");
};

const display_name_of = (contact: DecryptedContact): string => {
  const full = `${contact.first_name || ""} ${contact.last_name || ""}`.trim();

  return full || contact.emails[0] || "";
};

const vcard_photo_of = (
  value: string,
): { type: string; data: string } | null => {
  const match = /^data:image\/([A-Za-z0-9.+-]+);base64,([\s\S]+)$/.exec(
    value.trim(),
  );

  if (!match) return null;
  const subtype = match[1].toUpperCase();

  return {
    type: subtype === "JPG" ? "JPEG" : subtype,
    data: match[2].replace(/\s+/g, ""),
  };
};

const is_known_social = (type: unknown): boolean =>
  typeof type === "string" && type !== "other" && is_social_network_type(type);

const type_param = (type?: string): string =>
  type ? `;TYPE=${type.replace(/[^A-Za-z-]/g, "").toUpperCase()}` : "";

export const contact_to_vcard = (
  contact: DecryptedContact,
  group_names: Record<string, string> = {},
): string => {
  const lines: string[] = ["BEGIN:VCARD", "VERSION:3.0"];

  const push = (line: string) => lines.push(fold_line(line));
  const push_raw = (key: string, value: string) =>
    lines.push(fold_line(`${key}:${value.replace(/[\r\n]/g, "")}`));

  const group_counter: VCardGroupCounter = { value: 0 };
  const push_typed = (
    property: "EMAIL" | "TEL" | "ADR",
    base_params: string,
    entry: { type?: string; label?: string },
    escaped: string,
  ) => {
    for (const line of typed_vcard_lines(
      property,
      base_params,
      entry,
      escaped,
      group_counter,
      escape_value,
    )) {
      push(line);
    }
  };

  push(
    `N:${escape_value(contact.last_name || "")};${escape_value(
      contact.first_name || "",
    )};${escape_value(contact.middle_name || "")};${escape_value(
      contact.title || "",
    )};${escape_value(contact.name_suffix || "")}`,
  );
  push(`FN:${escape_value(display_name_of(contact))}`);
  if (contact.nickname) push(`NICKNAME:${escape_value(contact.nickname)}`);

  const email_entries = contact.email_entries?.length
    ? contact.email_entries
    : contact.emails.map((value) => ({ value, type: undefined }));

  for (const entry of email_entries) {
    if (!entry.value?.trim()) continue;
    push_typed("EMAIL", "", entry, escape_value(entry.value));
  }

  const phone_entries = contact.phone_entries?.length
    ? contact.phone_entries
    : contact.phone
      ? [{ value: contact.phone, type: undefined }]
      : [];

  for (const entry of phone_entries) {
    if (!entry.value?.trim()) continue;
    push_typed("TEL", "", entry, escape_value(entry.value));
  }

  if (contact.company || contact.department) {
    push(
      `ORG:${escape_value(contact.company || "")};${escape_value(
        contact.department || "",
      )}`,
    );
  }
  if (contact.job_title) push(`TITLE:${escape_value(contact.job_title)}`);
  if (contact.role) push(`ROLE:${escape_value(contact.role)}`);
  const pronouns = clean_pronouns(contact.pronouns);

  if (pronouns) push(`X-PRONOUNS:${escape_value(pronouns)}`);
  if (contact.phonetic_first_name) {
    push(`X-PHONETIC-FIRST-NAME:${escape_value(contact.phonetic_first_name)}`);
  }
  if (contact.phonetic_middle_name) {
    push(
      `X-PHONETIC-MIDDLE-NAME:${escape_value(contact.phonetic_middle_name)}`,
    );
  }
  if (contact.phonetic_last_name) {
    push(`X-PHONETIC-LAST-NAME:${escape_value(contact.phonetic_last_name)}`);
  }
  if (contact.birthday) {
    push(`BDAY:${escape_value(vcard_date_value(contact.birthday, false))}`);
  }

  const address_entries = contact.address_entries?.length
    ? contact.address_entries
    : contact.address
      ? [{ ...contact.address, type: undefined }]
      : [];

  for (const entry of address_entries) {
    push_typed(
      "ADR",
      "",
      entry,
      `;;${escape_value(entry.street || "")};${escape_value(
        entry.city || "",
      )};${escape_value(entry.state || "")};${escape_value(
        entry.postal_code || "",
      )};${escape_value(entry.country || "")}`,
    );
  }

  const websites = contact.websites?.length
    ? contact.websites
    : contact.social_links?.website
      ? [{ value: contact.social_links.website, type: undefined }]
      : [];

  for (const entry of websites) {
    if (!entry.value?.trim()) continue;
    push_raw(`URL${type_param(entry.type)}`, entry.value);
  }

  for (const entry of contact.social_networks ?? []) {
    if (typeof entry?.value !== "string" || !entry.value.trim()) continue;
    const value = escape_value(entry.value.trim());
    const custom_label =
      typeof entry.label === "string" ? entry.label.trim() : "";

    if (custom_label && !is_known_social(entry.type)) {
      group_counter.value += 1;
      const group = `item${group_counter.value}`;
      const param = social_vcard_type_param(custom_label);

      push(
        `${group}.X-SOCIALPROFILE${param ? `;TYPE=${param}` : ""}:${value}`,
      );
      push(`${group}.X-ABLabel:${escape_value(custom_label)}`);
      continue;
    }
    push(`X-SOCIALPROFILE${type_param(entry.type)}:${value}`);
  }

  for (const entry of contact.instant_messengers ?? []) {
    if (!entry.value?.trim()) continue;
    push(
      `IMPP;X-SERVICE-TYPE=${(entry.type || "other").toUpperCase()}:${escape_value(
        `${entry.type || "other"}:${entry.value}`,
      )}`,
    );
  }

  for (const decoded of decode_related_people(contact.related_people)) {
    group_counter.value += 1;
    const group = `item${group_counter.value}`;
    const std_type = relation_vcard_type(decoded.kind);
    const ab_label = relation_ab_label(decoded);

    push(
      `${group}.RELATED${std_type ? `;TYPE=${std_type}` : ""};VALUE=text:${escape_value(
        decoded.value.trim(),
      )}`,
    );
    if (ab_label) push(`${group}.X-ABLabel:${escape_value(ab_label)}`);
  }

  for (const entry of contact.date_entries ?? []) {
    if (!entry.value?.trim()) continue;
    if (entry.type === "anniversary") {
      push(`ANNIVERSARY:${escape_value(entry.value)}`);
    } else {
      push(`X-ABDATE${type_param(entry.type)}:${escape_value(entry.value)}`);
    }
  }

  const categories = (contact.groups ?? []).map(
    (group) => group_names[group] ?? group,
  );

  if (categories.length > 0) {
    push(`CATEGORIES:${categories.map(escape_value).join(",")}`);
  }
  if (contact.relationship) {
    push(`X-ASTER-RELATIONSHIP:${escape_value(contact.relationship)}`);
  }
  if (contact.is_favorite) push("X-ASTER-FAVORITE:true");
  if (contact.profile_color) {
    push(`X-ASTER-COLOR:${escape_value(contact.profile_color)}`);
  }
  if (contact.comment) push(`X-ASTER-COMMENT:${escape_value(contact.comment)}`);
  if (contact.notes) push(`NOTE:${escape_value(contact.notes)}`);
  const photo = contact.avatar_url ? vcard_photo_of(contact.avatar_url) : null;

  if (photo) push_raw(`PHOTO;ENCODING=b;TYPE=${photo.type}`, photo.data);

  lines.push("END:VCARD");

  return lines.join("\r\n");
};

export const contacts_to_vcard = (
  contacts: DecryptedContact[],
  group_names: Record<string, string> = {},
): string =>
  `${contacts
    .map((contact) => contact_to_vcard(contact, group_names))
    .join("\r\n")}\r\n`;

export const download_text_file = (
  filename: string,
  content: string,
  mime_type: string,
): void => {
  trigger_download(
    new Blob([content], { type: `${mime_type};charset=utf-8` }),
    filename,
  );
};

export const export_contacts_vcard = (
  contacts: DecryptedContact[],
  group_names: Record<string, string> = {},
): void => {
  download_text_file(
    "aster-contacts.vcf",
    contacts_to_vcard(contacts, group_names),
    "text/vcard",
  );
};

export type ContactExportFormat = "csv" | "vcard";

export const CONTACT_CSV_HEADERS = [
  "First name",
  "Last name",
  "Email",
  "Phone",
  "Company",
  "Job title",
  "Street",
  "City",
  "State",
  "Postal code",
  "Country",
  "Website",
  "Birthday",
  "Notes",
  "Favorite",
];

export const contacts_to_csv = (contacts: DecryptedContact[]): string => {
  const escape_cell = (value: string): string => {
    const safe =
      value.length > 0 && /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;

    return `"${safe.replace(/"/g, '""')}"`;
  };

  const relations_of = contacts.map((contact) =>
    decode_related_people(contact.related_people),
  );
  const relation_columns = relations_of.reduce(
    (max, list) => Math.max(max, list.length),
    0,
  );
  const pronouns_of = contacts.map((contact) =>
    clean_pronouns(contact.pronouns),
  );
  const has_pronouns = pronouns_of.some(Boolean);
  const headers: string[] = [...CONTACT_CSV_HEADERS];

  if (has_pronouns) headers.push("Pronouns");

  for (let index = 1; index <= relation_columns; index++) {
    headers.push(`Relation ${index} - Label`, `Relation ${index} - Value`);
  }

  const rows = contacts.map((contact, contact_index) => {
    const emails = (
      contact.email_entries?.length
        ? contact.email_entries.map((entry) => entry.value)
        : contact.emails
    ).filter((value) => value?.trim());
    const phones = (
      contact.phone_entries?.length
        ? contact.phone_entries.map((entry) => entry.value)
        : contact.phone
          ? [contact.phone]
          : []
    ).filter((value) => value?.trim());
    const address = contact.address_entries?.[0] ?? contact.address;
    const website =
      contact.websites?.[0]?.value || contact.social_links?.website || "";

    return [
      contact.first_name || "",
      contact.last_name || "",
      emails.join("; "),
      phones.join("; "),
      contact.company || "",
      contact.job_title || "",
      address?.street || "",
      address?.city || "",
      address?.state || "",
      address?.postal_code || "",
      address?.country || "",
      website,
      contact.birthday || "",
      contact.notes || "",
      contact.is_favorite ? "true" : "false",
      ...(has_pronouns ? [pronouns_of[contact_index] ?? ""] : []),
      ...Array.from({ length: relation_columns }).flatMap((_, index) => {
        const decoded = relations_of[contact_index][index];

        return decoded
          ? [relation_csv_label(decoded), decoded.value.trim()]
          : ["", ""];
      }),
    ];
  });

  return [
    headers.map(escape_cell).join(","),
    ...rows.map((row) => row.map(escape_cell).join(",")),
  ].join("\r\n");
};

export const contacts_export_filename = (extension: string): string =>
  `aster-contacts-${new Date().toISOString().split("T")[0]}.${extension}`;

export const export_contacts_csv = (contacts: DecryptedContact[]): void => {
  download_text_file(
    contacts_export_filename("csv"),
    contacts_to_csv(contacts),
    "text/csv",
  );
};

export const export_contacts_file = (
  contacts: DecryptedContact[],
  format: ContactExportFormat,
  group_names: Record<string, string> = {},
): void => {
  if (contacts.length === 0) return;

  if (format === "vcard") {
    export_contacts_vcard(contacts, group_names);

    return;
  }

  export_contacts_csv(contacts);
};

export const contact_vcard_filename = (contact: DecryptedContact): string => {
  const base = display_name_of(contact).replace(/[^\p{L}\p{N}]+/gu, "_");

  return `${base || "contact"}.vcf`;
};

export const export_contact_vcard = (
  contact: DecryptedContact,
  group_names: Record<string, string> = {},
): void => {
  download_text_file(
    contact_vcard_filename(contact),
    `${contact_to_vcard(contact, group_names)}\r\n`,
    "text/vcard",
  );
};

export const share_contact_vcard = async (
  contact: DecryptedContact,
  group_names: Record<string, string> = {},
): Promise<void> => {
  const filename = contact_vcard_filename(contact);
  const content = `${contact_to_vcard(contact, group_names)}\r\n`;

  if (typeof navigator !== "undefined" && typeof File !== "undefined") {
    const file = new File([content], filename, { type: "text/vcard" });
    const payload = { files: [file], title: display_name_of(contact) };
    const can_share = navigator.canShare?.(payload) ?? false;

    if (can_share && navigator.share) {
      try {
        await navigator.share(payload);

        return;
      } catch (error) {
        if ((error as DOMException)?.name === "AbortError") return;
      }
    }
  }

  download_text_file(filename, content, "text/vcard");
};

export const contact_vcard_file = (
  contact: DecryptedContact,
  group_names: Record<string, string> = {},
): File | null => {
  if (typeof File === "undefined") return null;

  return new File(
    [`${contact_to_vcard(contact, group_names)}\r\n`],
    contact_vcard_filename(contact),
    { type: "text/vcard" },
  );
};

export const can_share_contact_file = (
  contact: DecryptedContact,
  group_names: Record<string, string> = {},
): boolean => {
  if (typeof navigator === "undefined" || !navigator.share) return false;

  const file = contact_vcard_file(contact, group_names);

  if (!file) return false;

  return navigator.canShare?.({ files: [file] }) ?? false;
};

const share_name_of = (contact: DecryptedContact): string =>
  [contact.first_name, contact.last_name]
    .map((part) => (part || "").trim())
    .filter(Boolean)
    .join(" ");

export const contact_share_phones = (contact: DecryptedContact): string[] => {
  const phones = contact.phone_entries?.length
    ? contact.phone_entries.map((entry) => entry.value)
    : contact.phone
      ? [contact.phone]
      : [];

  return phones.map((value) => (value || "").trim()).filter(Boolean);
};

export const contact_to_share_text = (contact: DecryptedContact): string => {
  const name = share_name_of(contact);

  return [...(name ? [name] : []), ...contact_share_phones(contact)].join(
    "\n",
  );
};

export type ShareTextResult = "shared" | "copied" | "cancelled" | "failed";

export const share_contact_text = async (
  contact: DecryptedContact,
  copy: (text: string) => Promise<boolean>,
): Promise<ShareTextResult> => {
  const text = contact_to_share_text(contact);

  if (!text) return "failed";

  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({ text });

      return "shared";
    } catch (error) {
      if ((error as DOMException)?.name === "AbortError") return "cancelled";
    }
  }

  return (await copy(text)) ? "copied" : "failed";
};
