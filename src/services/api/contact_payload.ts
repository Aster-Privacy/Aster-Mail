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

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function strings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

const fields = [
  "first_name", "last_name", "middle_name", "title", "name_suffix",
  "phonetic_first_name", "phonetic_middle_name", "phonetic_last_name",
  "nickname", "role", "department", "comment", "pronouns", "phone",
  "company", "job_title", "birthday", "notes", "avatar_url",
  "profile_color", "deleted_at", "work_phone", "work_email",
];
const address = ["street", "city", "state", "postal_code", "country"];
const entries = [
  "email_entries", "phone_entries", "date_entries", "related_people",
  "social_networks", "websites", "instant_messengers", "address_entries",
];

function has_text_fields(value: unknown, names: string[]): boolean {
  return record(value) && names.every(
    (name) => value[name] === undefined || typeof value[name] === "string",
  );
}

function is_contact(value: unknown, depth = 0): value is ContactFormData {
  if (depth > 4 || !record(value) || !has_text_fields(value, fields)) return false;
  if (!fields.some((name) => name in value) && !entries.some((name) => name in value)
      && !("emails" in value) && !("address" in value)) return false;
  if (value.emails !== undefined && !strings(value.emails)) return false;
  if (value.groups !== undefined && !strings(value.groups)) return false;
  if (value.is_favorite !== undefined && typeof value.is_favorite !== "boolean") return false;
  if (value.relationship !== undefined &&
      !["work", "personal", "family", "other"].some((kind) => kind === value.relationship)) return false;
  if (value.address !== undefined && !has_text_fields(value.address, address)) return false;
  if (value.social_links !== undefined &&
      !has_text_fields(value.social_links, ["linkedin", "twitter", "github", "website"])) return false;
  if (value.extra_fields !== undefined && !record(value.extra_fields)) return false;
  for (const name of entries) {
    const items = value[name];
    if (items === undefined) continue;
    if (!Array.isArray(items) || !items.every((item) =>
      record(item) && typeof item.type === "string" &&
      has_text_fields(item, ["label", "relation"]) &&
      (name === "address_entries" ? has_text_fields(item, address) : typeof item.value === "string"),
    )) return false;
  }
  const revisions = value.revisions;
  if (revisions !== undefined && (!Array.isArray(revisions) ||
      !revisions.every((row) => record(row) && typeof row.changed_at === "string"
        && is_contact(row.data, depth + 1)))) return false;

  value.first_name ??= "";
  value.last_name ??= "";
  value.emails ??= [];
  return true;
}

export function parse_contact_payload(text: string): ContactFormData {
  const parsed: unknown = JSON.parse(text, (key, value) =>
    key === "__proto__" || key === "constructor" || key === "prototype" ? undefined : value,
  );
  if (!is_contact(parsed)) throw new Error("Invalid contact data");
  Reflect.deleteProperty(parsed, "_version");
  Reflect.deleteProperty(parsed, "_encrypted_at");
  return parsed;
}
