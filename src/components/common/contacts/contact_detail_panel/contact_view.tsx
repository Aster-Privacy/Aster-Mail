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
import type { EditState } from "./helpers";
import type { TranslationKey } from "@/lib/i18n";
import type { ReactNode } from "react";

import {
  AtSymbolIcon,
  CakeIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  LinkIcon,
  MapPinIcon,
  PhoneIcon,
  UsersIcon,
  BriefcaseIcon,
  DocumentDuplicateIcon,
} from "@heroicons/react/24/solid";
import { Tooltip } from "@aster/ui";

import {
  ADDRESS_TYPE_OPTIONS,
  DATE_TYPE_OPTIONS,
  EMAIL_TYPE_OPTIONS,
  IM_TYPE_OPTIONS,
  PHONE_TYPE_OPTIONS,
  SOCIAL_TYPE_OPTIONS,
  WEBSITE_TYPE_OPTIONS,
  entry_type_text,
  format_address_lines,
} from "./helpers";

import { ExpandableName } from "@/components/common/contacts/contact_detail_panel/expandable_name";
import { ExternalLinkButton } from "@/components/common/external_link_button";
import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import { SafetyNumberSection } from "@/components/common/safety_number/safety_number_section";
import { show_toast } from "@/components/toast/simple_toast";
import { cn } from "@/lib/utils";
import { format_contact_date } from "@/utils/date_utils";
import {
  decode_related_people,
  relation_display_label,
} from "@/utils/contact_relations";
import { social_href } from "@/utils/contact_socials";

interface ContactViewProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  contact: DecryptedContact;
  draft: EditState;
  group_names: Record<string, string>;
  on_copy: (text: string, field: string) => void | Promise<boolean | void>;
}

interface DetailRow {
  key: string;
  icon: ReactNode;
  title?: string;
  lines: { key: string; text: string; href?: string; label?: string }[];
}

function normalize_url(value: string): string {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function ContactView({
  t,
  contact,
  draft,
  group_names,
  on_copy,
}: ContactViewProps) {
  const display_name =
    `${draft.first_name} ${draft.middle_name} ${draft.last_name}`
      .replace(/\s+/g, " ")
      .trim() ||
    draft.company ||
    draft.nickname ||
    draft.email_entries[0]?.value ||
    draft.phone_entries[0]?.value ||
    t("common.unnamed");

  const subtitle_parts = [
    draft.role,
    draft.department,
    draft.company !== display_name && draft.company,
  ].filter(Boolean);

  const group_chips = (contact.groups ?? [])
    .map((id) => ({ id, name: group_names[id] }))
    .filter((group): group is { id: string; name: string } =>
      Boolean(group.name),
    );

  const rows: DetailRow[] = [];

  const emails = draft.email_entries.filter((entry) => entry.value.trim());

  if (emails.length > 0) {
    rows.push({
      key: "email",
      icon: <EnvelopeIcon className="h-5 w-5" />,
      lines: emails.map((entry, index) => ({
        key: `email_${index}`,
        text: entry.value,
        href: `mailto:${entry.value}`,
        label: entry_type_text(t, entry, EMAIL_TYPE_OPTIONS),
      })),
    });
  }

  const phones = draft.phone_entries.filter((entry) => entry.value.trim());

  if (phones.length > 0) {
    rows.push({
      key: "phone",
      icon: <PhoneIcon className="h-5 w-5" />,
      lines: phones.map((entry, index) => ({
        key: `phone_${index}`,
        text: entry.value,
        href: `tel:${entry.value.replace(/\s+/g, "")}`,
        label: entry_type_text(t, entry, PHONE_TYPE_OPTIONS),
      })),
    });
  }

  const addresses = draft.address_entries.filter(
    (entry) => format_address_lines(entry).length > 0,
  );

  if (addresses.length > 0) {
    rows.push({
      key: "address",
      icon: <MapPinIcon className="h-5 w-5" />,
      lines: addresses.map((entry, index) => ({
        key: `address_${index}`,
        text: format_address_lines(entry).join(", "),
        label: entry_type_text(t, entry, ADDRESS_TYPE_OPTIONS),
      })),
    });
  }

  if (draft.birthday.trim()) {
    rows.push({
      key: "birthday",
      icon: <CakeIcon className="h-5 w-5" />,
      lines: [
        {
          key: "birthday",
          text: format_contact_date(draft.birthday),
          label: t("common.birthday"),
        },
      ],
    });
  }

  const dates = draft.date_entries.filter((entry) => entry.value.trim());

  if (dates.length > 0) {
    rows.push({
      key: "dates",
      icon: <CalendarDaysIcon className="h-5 w-5" />,
      lines: dates.map((entry, index) => ({
        key: `date_${index}`,
        text: format_contact_date(entry.value),
        label: entry_type_text(t, entry, DATE_TYPE_OPTIONS),
      })),
    });
  }

  const websites = draft.websites.filter((entry) => entry.value.trim());

  if (websites.length > 0) {
    rows.push({
      key: "websites",
      icon: <LinkIcon className="h-5 w-5" />,
      lines: websites.map((entry, index) => ({
        key: `website_${index}`,
        text: entry.value,
        href: normalize_url(entry.value),
        label: entry_type_text(t, entry, WEBSITE_TYPE_OPTIONS),
      })),
    });
  }

  const socials = draft.social_networks.filter((entry) => entry.value.trim());

  if (socials.length > 0) {
    rows.push({
      key: "socials",
      icon: <AtSymbolIcon className="h-5 w-5" />,
      lines: socials.map((entry, index) => ({
        key: `social_${index}`,
        text: entry.value,
        href: social_href(entry) ?? undefined,
        label: entry_type_text(t, entry, SOCIAL_TYPE_OPTIONS),
      })),
    });
  }

  const messengers = draft.instant_messengers.filter((entry) =>
    entry.value.trim(),
  );

  if (messengers.length > 0) {
    rows.push({
      key: "messengers",
      icon: <ChatBubbleLeftRightIcon className="h-5 w-5" />,
      lines: messengers.map((entry, index) => ({
        key: `messenger_${index}`,
        text: entry.value,
        label: entry_type_text(t, entry, IM_TYPE_OPTIONS),
      })),
    });
  }

  const related = decode_related_people(draft.related_people);

  if (related.length > 0) {
    rows.push({
      key: "related",
      icon: <UsersIcon className="h-5 w-5" />,
      title: t("common.relations"),
      lines: related.map((entry, index) => ({
        key: `related_${index}`,
        text: entry.value,
        label: relation_display_label(t, entry),
      })),
    });
  }

  if (draft.notes.trim()) {
    rows.push({
      key: "notes",
      icon: <DocumentTextIcon className="h-5 w-5" />,
      lines: [{ key: "notes", text: draft.notes }],
    });
  }

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center gap-6">
        <ContactAvatar
          avatar_url={draft.avatar_url}
          email={draft.email_entries[0]?.value}
          name={`${draft.first_name || ""} ${draft.last_name || ""}`.trim()}
          show_stored_photo
          size_px={96}
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-[28px] font-normal leading-9 text-txt-primary">
            <ExpandableName key={contact.id} name={display_name} />
          </h2>
          {draft.nickname.trim() && (
            <p className="mt-1 truncate text-[13px] text-txt-secondary">
              {draft.nickname}
            </p>
          )}
          {subtitle_parts.length > 0 && (
            <p className="mt-1 truncate text-[13.5px] text-txt-secondary">
              {subtitle_parts.join(" • ")}
            </p>
          )}
          {draft.pronouns.trim() && (
            <p className="mt-1 truncate text-[12.5px] text-txt-muted">
              {draft.pronouns}
            </p>
          )}
        </div>
      </div>

      {group_chips.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {group_chips.map((group) => (
            <span key={group.id} className="contact_view_chip">
              <BriefcaseIcon className="h-3.5 w-3.5" />
              {group.name}
            </span>
          ))}
        </div>
      )}

      <section className="contact_view_card aster_island">
        <h3 className="contact_view_card_title">
          {t("common.contact_details")}
        </h3>
        {rows.length === 0 ? (
          <p className="text-[13px] text-txt-muted">
            {t("common.no_contact_details")}
          </p>
        ) : (
          <div className="flex flex-col">
            {rows.map((row) => (
              <div
                key={row.key}
                aria-label={row.title}
                className={cn(
                  "contact_view_row",
                  row.lines.length > 1 ? "items-start" : "items-center",
                )}
                data-testid={`contact_view_row_${row.key}`}
                role={row.title ? "group" : undefined}
              >
                <span className="contact_view_row_icon">{row.icon}</span>
                <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                  {row.lines.map((line) => (
                    <div key={line.key} className="contact_view_line">
                      <div className="flex min-w-0 flex-1 flex-col">
                        {line.href && /^https?:/i.test(line.href) ? (
                          <ExternalLinkButton
                            className="contact_view_link contact_view_value self-start select-text"
                            url={line.href}
                          >
                            {line.text}
                          </ExternalLinkButton>
                        ) : line.href ? (
                          <a
                            className="contact_view_link contact_view_value select-text"
                            draggable={false}
                            href={line.href}
                          >
                            {line.text}
                          </a>
                        ) : (
                          <span className="contact_view_value whitespace-pre-wrap text-start text-txt-primary select-text">
                            {line.text}
                          </span>
                        )}
                        {line.label && (
                          <span className="contact_view_line_label">
                            {line.label}
                          </span>
                        )}
                      </div>
                      <Tooltip tip={t("common.copy_value")}>
                        <button
                          aria-label={t("common.copy_value")}
                          className="contact_view_copy"
                          type="button"
                          onClick={() =>
                            void Promise.resolve(
                              on_copy(line.text, line.key),
                            ).then((result) => {
                              if (result === false) return;
                              show_toast(
                                t("common.copied_to_clipboard"),
                                "success",
                              );
                            })
                          }
                        >
                          <DocumentDuplicateIcon className="h-4 w-4" />
                        </button>
                      </Tooltip>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <SafetyNumberSection
        emails={emails.map((entry) => entry.value)}
        name={`${draft.first_name || ""} ${draft.last_name || ""}`.trim()}
      />
    </div>
  );
}
