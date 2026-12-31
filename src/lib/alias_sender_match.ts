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
import {
  domain_for_display,
  domain_to_ascii,
  organization_domain,
  registrable_domain,
} from "@/lib/sender_trust";

export interface UnexpectedSender {
  domain: string;
  website: string | null;
}

function address_domain(address: string): string {
  const at = address.lastIndexOf("@");

  return at > 0 ? domain_to_ascii(address.slice(at + 1)) : "";
}

const EXTRA_SUFFIXES = new Set(["me.uk", "mod.uk", "police.uk"]);

function comparable_domain(host: string): string {
  const registrable = registrable_domain(host);

  return EXTRA_SUFFIXES.has(registrable)
    ? host
        .replace(/^www\./, "")
        .split(".")
        .slice(-3)
        .join(".")
    : registrable;
}

function website_domain(url: string): string {
  try {
    return comparable_domain(domain_to_ascii(new URL(url).hostname));
  } catch {
    return "";
  }
}

export function find_unexpected_sender(
  sender_address: string,
  websites: string[] | undefined,
): UnexpectedSender | null {
  const host = address_domain(sender_address);

  if (!host) return null;

  const is_expected = (websites ?? [])
    .map(website_domain)
    .some(
      (domain) => domain && (host === domain || host.endsWith(`.${domain}`)),
    );

  if (is_expected) return null;

  const domain = comparable_domain(host);

  return {
    domain: domain_for_display(domain),
    website: organization_domain(sender_address) ? `https://${domain}` : null,
  };
}

export function expected_conversation_size(
  mail_item:
    { thread_message_count?: number; thread_token?: string } | null | undefined,
  grouped_email_ids: readonly string[] | undefined,
): number | undefined {
  if (!mail_item) return undefined;

  const grouped = grouped_email_ids?.length ?? 0;
  const counted = mail_item.thread_message_count;

  if (counted === undefined && mail_item.thread_token && grouped < 2) {
    return undefined;
  }

  return Math.max(counted ?? 1, grouped, 1);
}

export function is_unsolicited_conversation(
  messages: readonly { item_type: string }[],
  conversation_size: number | undefined,
  conversation_grouping: boolean | undefined,
): boolean {
  return (
    conversation_grouping !== false &&
    conversation_size !== undefined &&
    messages.length >= conversation_size &&
    !messages.some((message) => message.item_type === "sent")
  );
}
