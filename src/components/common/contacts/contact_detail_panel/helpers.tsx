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
import type {
  ContactRevision,
  DecryptedContact,
  ContactFormData,
  EmailEntry,
  PhoneEntry,
  AddressEntry,
  DateEntry,
  RelatedPersonEntry,
  SocialNetworkEntry,
  WebsiteEntry,
  InstantMessengerEntry,
  EmailEntryType,
  PhoneEntryType,
  AddressEntryType,
  DateEntryType,
  SocialNetworkType,
  WebsiteType,
  InstantMessengerType,
} from "@/types/contacts";
import type { TranslationKey } from "@/lib/i18n";

import { normalize_related_people } from "@/utils/contact_relations";
import { normalize_social_networks } from "@/utils/contact_socials";
import { sync_legacy_fields } from "@/components/common/hooks/contacts_state_helpers";

export const COLOR_SWATCHES: { key: string; value: string }[] = [
  { key: "red", value: "#e5484d" },
  { key: "orange", value: "#f5683a" },
  { key: "pink", value: "#f4a8c4" },
  { key: "yellow", value: "#f5c842" },
  { key: "green", value: "#30a46c" },
  { key: "blue", value: "#3e9eea" },
  { key: "indigo", value: "#3358d4" },
];

export const DEFAULT_BANNER = "#3358d4";

export interface ContactDetailPanelProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  selected_contact: DecryptedContact | null;
  show_history: boolean;
  set_show_history: (show: boolean) => void;
  on_edit: (contact: DecryptedContact) => void;
  on_delete_request: (contact: DecryptedContact) => void;
  on_compose_email: (email: string) => void;
  on_search_mail?: (query: string) => void;
  on_copy: (text: string, field: string) => void | Promise<boolean | void>;
  on_inline_save?: (
    contact: DecryptedContact,
    data: ContactFormData,
  ) => Promise<boolean | void> | boolean | void;
  on_inline_create?: (data: ContactFormData) => Promise<void> | void;
  on_cancel_create?: () => void;
  on_dismiss?: () => void;
  on_share_via_email?: (file: File) => void;
  on_toggle_favorite?: (contact: DecryptedContact) => Promise<void> | void;
  on_undo_change?: (
    contact: DecryptedContact,
    revision: ContactRevision,
  ) => Promise<void> | void;
  on_toggle_group?: (
    contact: DecryptedContact,
    group_id: string,
    should_add: boolean,
  ) => Promise<void> | void;
  on_dirty_change?: (is_dirty: boolean) => void;
  is_creating_new?: boolean;
  is_submitting?: boolean;
}

export interface EditState {
  first_name: string;
  last_name: string;
  middle_name: string;
  title: string;
  name_suffix: string;
  phonetic_first_name: string;
  phonetic_middle_name: string;
  phonetic_last_name: string;
  nickname: string;
  role: string;
  department: string;
  company: string;
  comment: string;
  pronouns: string;
  birthday: string;
  notes: string;
  profile_color: string;
  avatar_url?: string;
  email_entries: EmailEntry[];
  phone_entries: PhoneEntry[];
  address_entries: AddressEntry[];
  date_entries: DateEntry[];
  related_people: RelatedPersonEntry[];
  social_networks: SocialNetworkEntry[];
  websites: WebsiteEntry[];
  instant_messengers: InstantMessengerEntry[];
}

export function to_email_entries(contact: DecryptedContact): EmailEntry[] {
  if (contact.email_entries && contact.email_entries.length > 0)
    return normalize_typed_entries(contact.email_entries, EMAIL_TYPE_OPTIONS);

  return (contact.emails || [])
    .filter(Boolean)
    .map((value) => ({ value, type: "other" as EmailEntryType }));
}

export function to_phone_entries(contact: DecryptedContact): PhoneEntry[] {
  if (contact.phone_entries && contact.phone_entries.length > 0)
    return normalize_typed_entries(contact.phone_entries, PHONE_TYPE_OPTIONS);
  if (contact.phone)
    return [{ value: contact.phone, type: "mobile" as PhoneEntryType }];

  return [];
}

export function to_address_entries(contact: DecryptedContact): AddressEntry[] {
  if (contact.address_entries && contact.address_entries.length > 0) {
    return normalize_typed_entries(
      contact.address_entries,
      ADDRESS_TYPE_OPTIONS,
    );
  }
  const address = contact.address;

  if (
    address &&
    typeof address === "object" &&
    [
      address.street,
      address.city,
      address.state,
      address.postal_code,
      address.country,
    ].some((part) => (part || "").trim())
  ) {
    return [{ ...address, type: "home" }];
  }

  return [];
}

export function to_edit_state(contact: DecryptedContact): EditState {
  return {
    first_name: contact.first_name || "",
    last_name: contact.last_name || "",
    middle_name: contact.middle_name || "",
    title: contact.title || "",
    name_suffix: contact.name_suffix || "",
    phonetic_first_name: contact.phonetic_first_name || "",
    phonetic_middle_name: contact.phonetic_middle_name || "",
    phonetic_last_name: contact.phonetic_last_name || "",
    nickname: contact.nickname || "",
    role: contact.role || contact.job_title || "",
    department: contact.department || "",
    company: contact.company || "",
    comment: contact.comment || "",
    pronouns: contact.pronouns || "",
    birthday: contact.birthday || "",
    notes: contact.notes || "",
    profile_color: contact.profile_color || DEFAULT_BANNER,
    avatar_url: contact.avatar_url,
    email_entries: to_email_entries(contact),
    phone_entries: to_phone_entries(contact),
    address_entries: to_address_entries(contact),
    date_entries: contact.date_entries || [],
    related_people: contact.related_people || [],
    social_networks: contact.social_networks || [],
    websites: contact.websites || [],
    instant_messengers: contact.instant_messengers || [],
  };
}

export function edit_state_to_form(
  draft: EditState,
  contact: DecryptedContact | null,
  is_new: boolean,
): ContactFormData {
  const date_entries = draft.date_entries.filter((d) => d.value.trim());
  const related_people = normalize_related_people(draft.related_people) ?? [];
  const social_networks =
    normalize_social_networks(draft.social_networks) ?? [];
  const websites = draft.websites.filter((w) => w.value.trim());
  const instant_messengers = draft.instant_messengers.filter((m) =>
    m.value.trim(),
  );

  return sync_legacy_fields(
    {
      first_name: draft.first_name.trim(),
      last_name: draft.last_name.trim(),
      emails: [],
      birthday: draft.birthday.trim() || undefined,
      notes: draft.notes.trim() || undefined,
      profile_color: draft.profile_color,
      avatar_url: draft.avatar_url,
      is_favorite: contact?.is_favorite ?? false,
      company: draft.company.trim() || undefined,
      job_title: draft.role.trim() || undefined,
      social_links: contact?.social_links,
      relationship: contact?.relationship,
      groups: contact?.groups,
      middle_name: draft.middle_name.trim() || undefined,
      title: draft.title.trim() || undefined,
      name_suffix: draft.name_suffix.trim() || undefined,
      phonetic_first_name: draft.phonetic_first_name.trim() || undefined,
      phonetic_middle_name: draft.phonetic_middle_name.trim() || undefined,
      phonetic_last_name: draft.phonetic_last_name.trim() || undefined,
      nickname: draft.nickname.trim() || undefined,
      role: draft.role.trim() || undefined,
      department: draft.department.trim() || undefined,
      comment: draft.comment.trim() || undefined,
      pronouns: draft.pronouns,
      email_entries: draft.email_entries,
      phone_entries: draft.phone_entries,
      address_entries: draft.address_entries,
      date_entries,
      related_people,
      social_networks,
      websites,
      instant_messengers,
      extra_fields: contact?.extra_fields,
    },
    is_new ? undefined : contact,
  );
}

export function empty_edit_state(): EditState {
  return {
    first_name: "",
    last_name: "",
    middle_name: "",
    title: "",
    name_suffix: "",
    phonetic_first_name: "",
    phonetic_middle_name: "",
    phonetic_last_name: "",
    nickname: "",
    role: "",
    department: "",
    company: "",
    comment: "",
    pronouns: "",
    birthday: "",
    notes: "",
    profile_color: DEFAULT_BANNER,
    avatar_url: undefined,
    email_entries: [],
    phone_entries: [],
    address_entries: [],
    date_entries: [],
    related_people: [],
    social_networks: [],
    websites: [],
    instant_messengers: [],
  };
}

export const FIELD_CLASS =
  "aster_input aster_input_xl read-only:cursor-default";

export const EMAIL_TYPE_OPTIONS: EmailEntryType[] = [
  "home",
  "personal",
  "work",
  "other",
];
export const PHONE_TYPE_OPTIONS: PhoneEntryType[] = [
  "mobile",
  "home",
  "personal",
  "work",
  "fax",
  "pager",
  "other",
];
export const ADDRESS_TYPE_OPTIONS: AddressEntryType[] = [
  "home",
  "work",
  "other",
];
export const DATE_TYPE_OPTIONS: DateEntryType[] = [
  "anniversary",
  "graduation",
  "wedding",
  "other",
];
export const SOCIAL_TYPE_OPTIONS: SocialNetworkType[] = [
  "twitter",
  "linkedin",
  "github",
  "instagram",
  "facebook",
  "mastodon",
  "bluesky",
  "other",
];
export const WEBSITE_TYPE_OPTIONS: WebsiteType[] = [
  "private",
  "work",
  "blog",
  "other",
];
export const IM_TYPE_OPTIONS: InstantMessengerType[] = [
  "signal",
  "matrix",
  "telegram",
  "whatsapp",
  "xmpp",
  "other",
];

export function format_address_lines(entry: AddressEntry): string[] {
  return [
    entry.street,
    [entry.city, entry.state].filter(Boolean).join(" "),
    entry.postal_code,
    entry.country,
  ]
    .map((part) => (part || "").trim())
    .filter(Boolean);
}

export function type_label_key(type: string): TranslationKey {
  return `common.type_${type}` as TranslationKey;
}

export const CUSTOM_TYPE = "custom";

export function next_address_type(
  entries: { type: string }[],
): AddressEntryType {
  if (!entries.some((entry) => entry.type === "home")) return "home";
  if (!entries.some((entry) => entry.type === "work")) return "work";

  return "other";
}

export function entry_select_value(
  entry: { type: string; label?: string },
  options: readonly string[],
): string {
  if (entry.type === "other" && entry.label !== undefined) return CUSTOM_TYPE;
  if (!options.includes(entry.type)) {
    return entry.label !== undefined ? CUSTOM_TYPE : "other";
  }

  return entry.type;
}

export function entry_type_text(
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
  entry: { type?: string; label?: string },
  options: readonly string[],
): string {
  const label = (entry.label ?? "").trim();

  if (label) return label;
  const type =
    entry.type && options.includes(entry.type) ? entry.type : "other";

  return t(type_label_key(type));
}

export function normalize_typed_entries<
  E extends { type: string; label?: string },
>(entries: E[], options: readonly string[]): E[] {
  return entries.map((entry) => {
    if (options.includes(entry.type)) return entry;
    const kept = (entry.label ?? "").trim();
    const raw = (entry.type ?? "").trim().toLowerCase();
    const label =
      kept || (raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "");

    return (
      label ? { ...entry, type: "other", label } : { ...entry, type: "other" }
    ) as E;
  });
}
