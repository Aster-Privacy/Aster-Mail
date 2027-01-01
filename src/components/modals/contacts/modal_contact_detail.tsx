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
import type { TranslationKey } from "@/lib/i18n";

import { motion } from "framer-motion";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  ArrowLeftIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOffice2Icon,
  DocumentTextIcon,
  PencilIcon,
  TrashIcon,
  ClipboardDocumentIcon,
  UserPlusIcon,
  PaperAirplaneIcon,
  BriefcaseIcon,
  CalendarIcon,
  MapPinIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import { ModalBody, ModalTitle } from "@/components/ui/modal";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { EmailProfileTrigger } from "@/components/email/email_profile_trigger";
import { use_should_reduce_motion } from "@/provider";
import { use_external_link } from "@/contexts/external_link_context";
import { build_contact_social_url } from "@/utils/contact_links";
import { extra_social_networks, social_href } from "@/utils/contact_socials";
import {
  SOCIAL_TYPE_OPTIONS,
  entry_type_text,
} from "@/components/common/contacts/contact_detail_panel/helpers";
import { format_contact_date } from "@/utils/date_utils";

const relationship_label = (
  relationship: string,
  t: (key: TranslationKey) => string,
): string => {
  if (relationship === "work") return t("common.work");
  if (relationship === "personal") return t("common.personal");
  if (relationship === "family") return t("common.family");
  if (relationship === "other") return t("common.other");

  return relationship;
};

interface ModalContactDetailProps {
  selected_contact: DecryptedContact;
  full_name: string;
  copied_field: string | null;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  on_back: () => void;
  on_edit: (contact: DecryptedContact) => void;
  on_delete: (contact: DecryptedContact) => void;
  on_compose_email: (email: string) => void;
  on_copy: (text: string, field: string) => void;
}

export function ModalContactDetail({
  selected_contact,
  full_name,
  t,
  on_back,
  on_edit,
  on_delete,
  on_compose_email,
  on_copy,
}: ModalContactDetailProps) {
  const reduce_motion = use_should_reduce_motion();
  const { handle_external_link } = use_external_link();
  const extra_socials = extra_social_networks(selected_contact.social_networks);

  return (
    <motion.div
      key="detail"
      animate={{ opacity: 1, x: 0 }}
      className="flex min-h-0 flex-1 flex-col"
      exit={{ opacity: 0, x: -10 }}
      initial={reduce_motion ? false : { opacity: 0, x: 10 }}
      transition={{ duration: reduce_motion ? 0 : 0.15 }}
    >
      <div className="px-4 pt-4 pe-14">
        <Button size="md" variant="ghost" onClick={on_back}>
          <ArrowLeftIcon className="w-4 h-4 rtl:-scale-x-100" />
          {t("common.back")}
        </Button>
      </div>

      <ModalBody className="pb-6 pt-2">
        <div className="flex flex-col items-center text-center mb-6">
          <motion.div
            animate={{ scale: 1, opacity: 1 }}
            initial={reduce_motion ? false : { scale: 0.9, opacity: 0 }}
            transition={{ delay: reduce_motion ? 0 : 0.05 }}
          >
            <ProfileAvatar className="mb-4" name={full_name} size="xl" />
          </motion.div>
          <div className="flex items-center gap-2">
            <ModalTitle className="!w-auto">
              {full_name || t("common.unnamed_contact")}
            </ModalTitle>
            {selected_contact.is_favorite && (
              <StarIcon className="w-5 h-5 fill-amber-600 text-amber-600 dark:fill-amber-400 dark:text-amber-400" />
            )}
          </div>
          {selected_contact.pronouns && (
            <p className="text-[14px] mt-0.5 break-words text-txt-secondary">
              {selected_contact.pronouns}
            </p>
          )}
          {(selected_contact.job_title || selected_contact.company) && (
            <p className="text-[14px] mt-0.5 text-txt-secondary">
              {selected_contact.job_title && selected_contact.company
                ? t("common.job_title_at_company", {
                    job_title: selected_contact.job_title,
                    company: selected_contact.company,
                  })
                : selected_contact.job_title || selected_contact.company}
            </p>
          )}

          <div className="flex gap-2 mt-5">
            {selected_contact.emails[0] && (
              <Button
                variant="depth"
                onClick={() => on_compose_email(selected_contact.emails[0])}
              >
                <PaperAirplaneIcon className="w-3.5 h-3.5" />
                {t("common.send_email")}
              </Button>
            )}
            <Button variant="outline" onClick={() => on_edit(selected_contact)}>
              <PencilIcon className="w-3.5 h-3.5" />
              {t("common.edit")}
            </Button>
            <Button
              aria-label={t("common.delete")}
              size="icon"
              variant="outline"
              onClick={() => on_delete(selected_contact)}
            >
              <TrashIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          {selected_contact.emails.map((email, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3.5 rounded-xl group bg-surf-secondary"
            >
              <EnvelopeIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("auth.email")}
                </p>
                <EmailProfileTrigger
                  email={email}
                  name={full_name}
                  on_compose={on_compose_email}
                >
                  <p className="text-[14px] truncate -mt-0.5 text-txt-primary">
                    {email}
                  </p>
                </EmailProfileTrigger>
              </div>
              <button
                aria-label={t("common.copy_value")}
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-txt-muted opacity-0 transition-[opacity,background-color,color] hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] hover:text-txt-primary focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  on_copy(email, `email-${index}`);
                }}
              >
                <ClipboardDocumentIcon className="w-4 h-4" />
              </button>
            </div>
          ))}

          {selected_contact.phone && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl group bg-surf-secondary">
              <PhoneIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("common.phone")}
                </p>
                <p className="text-[14px] -mt-0.5 text-txt-primary">
                  {selected_contact.phone}
                </p>
              </div>
              <button
                aria-label={t("common.copy_value")}
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-txt-muted opacity-0 transition-[opacity,background-color,color] hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] hover:text-txt-primary focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                type="button"
                onClick={() => on_copy(selected_contact.phone!, "phone")}
              >
                <ClipboardDocumentIcon className="w-4 h-4" />
              </button>
            </div>
          )}

          {selected_contact.company && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surf-secondary">
              <BuildingOffice2Icon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("common.company")}
                </p>
                <p className="text-[14px] -mt-0.5 text-txt-primary">
                  {selected_contact.company}
                </p>
              </div>
            </div>
          )}

          {selected_contact.job_title && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surf-secondary">
              <BriefcaseIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("common.job_title")}
                </p>
                <p className="text-[14px] -mt-0.5 text-txt-primary">
                  {selected_contact.job_title}
                </p>
              </div>
            </div>
          )}

          {selected_contact.relationship && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surf-secondary">
              <UserPlusIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("common.relationship")}
                </p>
                <p className="text-[14px] -mt-0.5 text-txt-primary">
                  {relationship_label(selected_contact.relationship, t)}
                </p>
              </div>
            </div>
          )}

          {selected_contact.birthday && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surf-secondary">
              <CalendarIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("common.birthday")}
                </p>
                <p className="text-[14px] -mt-0.5 text-txt-primary">
                  {format_contact_date(selected_contact.birthday)}
                </p>
              </div>
            </div>
          )}

          {selected_contact.address &&
            (selected_contact.address.street ||
              selected_contact.address.city ||
              selected_contact.address.country) && (
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surf-secondary">
                <MapPinIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-txt-muted">
                    {t("common.address")}
                  </p>
                  <p className="text-[14px] -mt-0.5 leading-relaxed text-txt-primary">
                    {[
                      selected_contact.address.street,
                      [
                        selected_contact.address.city,
                        selected_contact.address.state,
                        selected_contact.address.postal_code,
                      ]
                        .filter(Boolean)
                        .join(", "),
                      selected_contact.address.country,
                    ]
                      .filter(Boolean)
                      .join("\n")}
                  </p>
                </div>
              </div>
            )}

          {(extra_socials.length > 0 ||
            (selected_contact.social_links &&
              (selected_contact.social_links.website ||
                selected_contact.social_links.linkedin ||
                selected_contact.social_links.twitter ||
                selected_contact.social_links.github))) && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surf-secondary">
              <GlobeAltIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium mb-1 text-txt-muted">
                  {t("common.social_links")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["website", "common.website"],
                      ["linkedin", "common.linkedin"],
                      ["twitter", "common.twitter_x"],
                      ["github", "common.github"],
                    ] as const
                  ).map(([kind, label_key]) => {
                    const value = selected_contact.social_links?.[kind];

                    if (!value) return null;
                    const url = build_contact_social_url(kind, value);

                    if (!url) {
                      return (
                        <span
                          key={kind}
                          className="text-[13px] px-2.5 py-1 rounded-lg bg-surf-primary text-txt-secondary"
                        >
                          {t(label_key)}
                        </span>
                      );
                    }

                    return (
                      <button
                        key={kind}
                        className="text-[13px] px-2.5 py-1 rounded-[var(--aster-radius-control)] transition-colors bg-surf-primary text-[var(--accent-color,#3b82f6)] hover:bg-surf-tertiary"
                        title={url}
                        type="button"
                        onClick={() => handle_external_link(url)}
                      >
                        {t(label_key)}
                      </button>
                    );
                  })}
                  {extra_socials.map((entry, index) => {
                    const label = entry_type_text(
                      t,
                      entry,
                      SOCIAL_TYPE_OPTIONS,
                    );
                    const url = social_href(entry);

                    if (!url) {
                      return (
                        <span
                          key={`extra_social_${index}`}
                          className="text-[13px] px-2.5 py-1 rounded-lg bg-surf-primary text-txt-secondary break-all"
                          dir="auto"
                        >
                          {`${label}: ${entry.value}`}
                        </span>
                      );
                    }

                    return (
                      <button
                        key={`extra_social_${index}`}
                        className="text-[13px] px-2.5 py-1 rounded-[var(--aster-radius-control)] transition-colors bg-surf-primary text-[var(--accent-color,#3b82f6)] hover:bg-surf-tertiary"
                        dir="auto"
                        title={url}
                        type="button"
                        onClick={() => handle_external_link(url)}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {selected_contact.notes && (
            <div className="flex gap-3 p-3.5 rounded-xl bg-surf-secondary">
              <DocumentTextIcon className="h-5 w-5 flex-shrink-0 text-txt-muted" />
              <div className="flex-1 min-w-0 pt-0.5">
                <p className="text-[12px] font-medium text-txt-muted">
                  {t("common.notes")}
                </p>
                <p
                  className="text-[14px] leading-relaxed whitespace-pre-wrap -mt-0.5 text-txt-primary"
                  dir="auto"
                >
                  {selected_contact.notes}
                </p>
              </div>
            </div>
          )}
        </div>
      </ModalBody>
    </motion.div>
  );
}
