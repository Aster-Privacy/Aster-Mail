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
import type { MailItem } from "@/services/api/mail";
import type { UserPreferences } from "@/services/api/preferences";
import type { DecryptedEnvelope } from "@/types/email";

import { is_ratchet_body_text } from "@/services/crypto/ratchet_types";
import { build_category_preview } from "@/lib/category_preview_text";
import { get_favicon_url } from "@/lib/favicon_url";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
import { get_root_domain } from "@/lib/utils";
import { saved_contact_name } from "@/lib/sender_trust_store";
import {
  sender_trust_for,
  trusted_sender_name,
} from "@/hooks/use_sender_trust";
import {
  ensure_contact_email_index,
  has_contact_index,
} from "@/services/contact_email_index";
import {
  get_contact_photo_src,
  request_contact_photo,
} from "@/services/contact_photo_cache";
import { envelope_display_sender } from "@/utils/forwarding_alias";

export interface NotificationSenderPreview {
  sender: string;
  subject: string;
  email?: string;
  domain: string | null;
  logo_allowed?: boolean;
  marks_hidden?: boolean;
}

export interface NotificationContent {
  title: string;
  body: string;
  icon?: string;
}

type PreviewItem = Pick<
  MailItem,
  | "id"
  | "item_type"
  | "encrypted_envelope"
  | "envelope_nonce"
  | "spf_result"
  | "dkim_result"
  | "dmarc_result"
  | "sender_aligned"
  | "is_spam"
  | "phishing_level"
> &
  Partial<
    Pick<
      MailItem,
      | "is_external"
      | "system_origin"
      | "sender_verified"
      | "sender_verified_domain"
    >
  >;

const CONTACTS_WAIT_MS = 2000;

async function wait_for_contacts(): Promise<void> {
  const loading = ensure_contact_email_index().catch(() => undefined);

  if (has_contact_index()) return;
  let timer: ReturnType<typeof setTimeout> | undefined;

  await Promise.race([
    loading,
    new Promise<void>((resolve) => {
      timer = setTimeout(resolve, CONTACTS_WAIT_MS);
    }),
  ]);
  clearTimeout(timer);
}

function judge_sender(
  envelope: DecryptedEnvelope,
  sender: { name: string; email: string },
  item: PreviewItem,
) {
  return sender_trust_for({
    ...item,
    sender_name: envelope.from?.name,
    sender_email: envelope.from?.email,
    display_sender_name: sender.name,
    display_sender_email: sender.email,
    sender_verification: envelope.sender_verification,
  });
}

function sender_domain(email: string): string | null {
  const at = email.lastIndexOf("@");

  if (at <= 0 || at === email.length - 1) return null;

  return get_root_domain(
    email
      .slice(at + 1)
      .trim()
      .toLowerCase(),
  );
}

export async function load_notification_preview(
  item: PreviewItem | null | undefined,
): Promise<NotificationSenderPreview | null> {
  if (!item || item.item_type !== "received") return null;
  if (!item.encrypted_envelope || !item.envelope_nonce) return null;

  let envelope;

  try {
    const { decrypt_envelope } = await import("@/hooks/email_list_helpers");

    envelope = await decrypt_envelope(
      item.encrypted_envelope,
      item.envelope_nonce,
      item.id,
    );
  } catch {
    return null;
  }

  if (!envelope) return null;

  const sender = envelope_display_sender(envelope, item);
  const email = sender.email.trim();

  await wait_for_contacts();

  const trust = judge_sender(envelope, sender, item);
  const name = envelope.from?.name?.trim()
    ? trusted_sender_name(trust, sender.name, "")
    : (trust.show_identity_marks && saved_contact_name(trust.address)) ||
      sender.name;

  if (!email && !name.trim()) return null;

  const sealed = is_ratchet_body_text(envelope.body_text);
  const preview = build_category_preview(
    name,
    email,
    sealed ? "" : envelope.subject,
  );

  if (!preview.sender) return null;
  if (email && trust.show_identity_marks) request_contact_photo(email);

  return {
    sender: preview.sender,
    subject: preview.subject,
    ...(email ? { email } : {}),
    domain: sender_domain(email),
    logo_allowed: sender_logo_auth_ok(item),
    ...(trust.show_identity_marks ? {} : { marks_hidden: true }),
  };
}

function sender_icon(
  preview: NotificationSenderPreview,
  preferences: Pick<
    UserPreferences,
    "show_profile_pictures" | "low_network_mode"
  >,
): string | undefined {
  const { domain } = preview;

  if (preferences.low_network_mode || preview.marks_hidden) return undefined;

  const contact_photo = preview.email
    ? get_contact_photo_src(preview.email)
    : null;

  if (contact_photo) return contact_photo;
  if (!domain) return undefined;
  if (preview.logo_allowed === false) return undefined;
  if (preferences.show_profile_pictures === false) return undefined;

  const url = get_favicon_url(domain);

  return url.startsWith("data:") ? undefined : url;
}

export function build_notification_content(
  preview: NotificationSenderPreview | null,
  fallback: NotificationContent,
  preferences: Pick<
    UserPreferences,
    "show_profile_pictures" | "low_network_mode"
  >,
): NotificationContent {
  if (!preview) return fallback;

  const icon = sender_icon(preview, preferences);

  return {
    title: preview.sender,
    body: preview.subject || fallback.body,
    ...(icon ? { icon } : {}),
  };
}
