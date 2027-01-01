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
import type { SenderVerificationStatus } from "@/types/email";
import type { SentEncryptionScope } from "@/services/crypto/sent_encryption_evidence";

import { useState, useCallback, type ComponentProps } from "react";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { EncryptionInfoDropdownView } from "@aster/ui";

import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { use_should_reduce_motion } from "@/provider";
import {
  displayed_sender_verification,
  names_sender_as_reader,
  reaches_outside_recipients,
  shows_end_to_end,
} from "@/services/crypto/sent_encryption_evidence";
import { use_sender_identity_kind } from "@/components/email/banners/sender_identity_notice";
import { marketing_url } from "@/lib/site_hosts";

const ENCRYPTION_ARTICLE_URL = marketing_url(
  "/support/articles/security-encryption/how-encryption-works",
);

interface EncryptionInfoDropdownProps {
  is_external: boolean;
  has_pq_protection: boolean;
  has_recipient_key?: boolean;
  e2e_verified?: boolean;
  sender_bound?: boolean;
  details_sealed?: boolean;
  sent_encryption_scope?: SentEncryptionScope;
  size?: number;
  label?: string;
  context?: "message" | "attachments";
  description_key?: import("@/lib/i18n").TranslationKey;
  heading_key?: import("@/lib/i18n").TranslationKey;
  show_cipher?: boolean;
  sender_verification?: SenderVerificationStatus;
  is_received?: boolean;
  system_origin?: boolean;
  message?: Parameters<typeof use_sender_identity_kind>[0];
}

export function EncryptionInfoDropdown({
  is_external,
  has_pq_protection,
  has_recipient_key = false,
  e2e_verified = false,
  sender_bound = false,
  details_sealed = false,
  sent_encryption_scope,
  size = 18,
  label,
  context = "message",
  description_key,
  heading_key,
  show_cipher = true,
  sender_verification: reported_sender_verification,
  is_received,
  system_origin = false,
  message,
}: EncryptionInfoDropdownProps) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const reduce_motion = use_should_reduce_motion();
  const [is_open, set_is_open] = useState(false);
  const close_dropdown = useCallback(() => set_is_open(false), []);

  const identity_kind = use_sender_identity_kind(message ?? { id: "" });
  const awaits_history =
    identity_kind === "first_contact" || identity_kind === "unproven";

  use_escape_layer(is_open, close_dropdown, "encryption_info_dropdown");

  if (preferences.show_encryption_indicators === false) {
    return null;
  }

  const flags = {
    is_external,
    has_recipient_key,
    e2e_verified,
    sent_encryption_scope,
    is_received,
  };
  const is_encrypted = shows_end_to_end(flags);
  const sender_verification =
    context === "attachments"
      ? reported_sender_verification
      : displayed_sender_verification({
          ...flags,
          sender_verification: reported_sender_verification,
        });

  const description = description_key
    ? t(description_key)
    : context === "attachments"
      ? is_encrypted
        ? t("common.files_end_to_end_encrypted")
        : t("common.files_protected_in_transit")
      : is_encrypted
        ? reaches_outside_recipients(flags)
          ? t("common.wkd_encrypted_description")
          : awaits_history
            ? t("common.message_end_to_end_encrypted")
            : names_sender_as_reader({
                  sent_encryption_scope,
                  e2e_sender_bound: sender_bound,
                  sender_verification,
                })
              ? details_sealed || sent_encryption_scope !== undefined
                ? t("common.only_you_and_sender")
                : t("common.only_you_and_sender_details_from_server")
              : t("common.encrypted_to_you_unconfirmed_sender")
        : system_origin && !is_external
          ? t("common.encrypted_in_transit_from_aster")
          : t("common.encrypted_in_transit_stored");

  const sender_title =
    sender_verification === "verified" ? (
      t("common.sender_verified")
    ) : sender_verification === "signed" ? (
      <span className="-ms-2 flex items-center gap-2">
        <PencilSquareIcon aria-hidden="true" className="h-4 w-4" />
        {t("common.sender_signed")}
      </span>
    ) : sender_verification === "invalid" ? (
      t("common.sender_invalid")
    ) : sender_verification === "no_keys" ? (
      t("common.sender_no_keys")
    ) : sender_verification === "unsigned" ? (
      t("common.sender_unsigned")
    ) : undefined;

  const sender_description =
    sender_verification === "verified"
      ? t("common.sender_verified_desc")
      : sender_verification === "signed"
        ? t("common.sender_signed_desc")
        : sender_verification === "invalid"
          ? t("common.sender_invalid_desc")
          : sender_verification === "no_keys"
            ? t("common.sender_no_keys_desc")
            : sender_verification === "unsigned"
              ? t("common.sender_unsigned_desc")
              : undefined;

  const article_section = !is_encrypted
    ? is_received
      ? "mail-from-people-outside-aster"
      : "mail-to-people-outside-aster"
    : reaches_outside_recipients(flags)
      ? "mail-to-people-outside-aster"
      : "mail-between-aster-accounts";

  const description_with_link = (
    <>
      <span>{description}</span>
      {show_cipher && is_encrypted && (
        <span className="mt-2 block" data-testid="encryption-ciphers">
          <span>AES-256-GCM</span>
          {has_pq_protection && <span>, ML-KEM-768</span>}
        </span>
      )}
      <a
        className="mt-2 block text-[13px] font-medium text-[var(--accent-text)] hover:underline focus-visible:underline"
        href={`${ENCRYPTION_ARTICLE_URL}#${article_section}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        {t("common.learn_more")}
      </a>
    </>
  );

  return (
    <EncryptionInfoDropdownView
      description={description_with_link}
      has_pq_protection={has_pq_protection && is_encrypted}
      heading={
        heading_key
          ? t(heading_key)
          : is_encrypted
            ? t("common.end_to_end_encrypted_label")
            : t("common.protected_in_transit")
      }
      is_encrypted={is_encrypted}
      is_open={is_open}
      label={label}
      reduce_motion={reduce_motion}
      sender_description={sender_description}
      sender_invalid_short_label={t("common.sender_invalid_short")}
      sender_title={sender_title}
      sender_verification={
        sender_verification as ComponentProps<
          typeof EncryptionInfoDropdownView
        >["sender_verification"]
      }
      show_cipher={false}
      size={size}
      on_open_change={set_is_open}
    />
  );
}
