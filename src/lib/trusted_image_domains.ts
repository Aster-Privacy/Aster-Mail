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
import type { PhishingLevel } from "@/lib/phishing_analyzer";
import type { RemoteImageMode } from "@/lib/remote_content_policy";
import type { SenderTrust } from "@/lib/sender_trust";
import type { DecryptedThreadMessage } from "@/types/thread";

import { is_personal_mail_domain } from "@/lib/personal_mail_domains";
import { organization_domain } from "@/lib/sender_trust";
import { has_sender_identity_doubt } from "@/lib/utils";

export const MAX_TRUSTED_IMAGE_DOMAINS = 500;

export type ImageDomainMessage = Pick<
  DecryptedThreadMessage,
  | "item_type"
  | "sender_email"
  | "display_sender_email"
  | "sender_identity"
  | "sender_verification"
  | "sender_aligned"
  | "dmarc_result"
  | "is_external"
  | "is_spam"
>;

export interface ImageDomainInput {
  message: ImageDomainMessage;
  sender_trust: SenderTrust | null;
  contacts_ready: boolean;
  content_verdict: PhishingLevel | null;
  image_mode: RemoteImageMode;
  lockdown_active: boolean;
  trusted_domains: readonly string[] | undefined;
}

export interface ImageDomainDecision {
  candidate: string | null;
  domain: string | null;
  loads_images: boolean;
}

export function image_domain_of(address: string): string | null {
  const domain = organization_domain(address);

  return domain && !is_personal_mail_domain(domain) ? domain : null;
}

export function sanitize_trusted_image_domains(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  const domains = new Set<string>();

  for (const item of value) {
    if (domains.size >= MAX_TRUSTED_IMAGE_DOMAINS) break;
    if (typeof item !== "string") continue;

    const domain = image_domain_of(`a@${item}`);

    if (domain) domains.add(domain);
  }

  return [...domains];
}

export function reconcile_trusted_image_domains(
  base: unknown,
  current: unknown,
  server: unknown,
): string[] {
  const server_domains = sanitize_trusted_image_domains(server);

  if (!Array.isArray(base)) return server_domains;

  const before = new Set(sanitize_trusted_image_domains(base));
  const now = new Set(sanitize_trusted_image_domains(current));

  return sanitize_trusted_image_domains([
    ...server_domains.filter(
      (domain) => now.has(domain) || !before.has(domain),
    ),
    ...[...now].filter((domain) => !before.has(domain)),
  ]);
}

function is_authenticated(message: ImageDomainMessage): boolean {
  if (message.is_external === false) {
    return message.sender_verification !== "invalid";
  }

  return (
    message.dmarc_result?.trim().toLowerCase() === "pass" &&
    message.sender_aligned === true
  );
}

function has_plain_sender(message: ImageDomainMessage): boolean {
  const shown = message.display_sender_email ?? message.sender_email;

  return (
    message.item_type === "received" &&
    message.is_spam !== true &&
    shown.trim().toLowerCase() === message.sender_email.trim().toLowerCase() &&
    !has_sender_identity_doubt(message)
  );
}

function has_no_warning(trust: SenderTrust | null): boolean {
  return (
    trust !== null && !trust.warning && !trust.contact_notice && !trust.reply_to
  );
}

export function decide_image_domain({
  message,
  sender_trust,
  contacts_ready,
  content_verdict,
  image_mode,
  lockdown_active,
  trusted_domains,
}: ImageDomainInput): ImageDomainDecision {
  const candidate =
    !lockdown_active &&
    image_mode === "ask" &&
    contacts_ready &&
    has_plain_sender(message) &&
    has_no_warning(sender_trust) &&
    is_authenticated(message)
      ? image_domain_of(message.sender_email)
      : null;
  const domain = content_verdict === "safe" ? candidate : null;

  return {
    candidate,
    domain,
    loads_images: domain !== null && !!trusted_domains?.includes(domain),
  };
}
