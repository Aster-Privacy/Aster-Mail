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
import type { BlockMode } from "@/services/api/blocked_senders";
import type { HeldSenderWire, ScreenerScope } from "@/services/api/screener";
import type { SenderTrustInput } from "@/lib/sender_trust";
import type { TranslationKey } from "@/lib/i18n/types";

import { is_personal_mail_domain } from "@/lib/personal_mail_domains";
import {
  domain_covers,
  normalize_block_target,
} from "@/services/blocking/block_target";

export type ScreenerTranslate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

export interface HeldItemData {
  id: string;
  subject: string;
  preview: string;
  body: string;
  sent_at: string;
  from_name: string;
  from_email: string;
  spf_result?: string;
  dkim_result?: string;
  dmarc_result?: string;
  sender_verified?: boolean;
  sender_aligned?: boolean;
  sender_verified_domain?: string;
}

export interface HeldSenderView {
  id: string;
  address: string;
  domain: string;
  name: string;
  count: number;
  first_held_at: string;
  waited_days: number;
  delivered_to: string | null;
  latest: HeldItemData | null;
  previews: HeldItemData[];
  can_scope_domain: boolean;
  trust_input: SenderTrustInput;
}

const DAY_MS = 86_400_000;

function time_of(value: string): number {
  const time = Date.parse(value);

  return Number.isFinite(time) ? time : 0;
}

function waited_days_between(first_held_at: string, now: Date): number {
  const held = Date.parse(first_held_at);

  if (!Number.isFinite(held)) return 0;

  return Math.max(0, Math.floor((now.getTime() - held) / DAY_MS));
}

export function build_held_sender_view(
  wire: HeldSenderWire,
  items: HeldItemData[],
  now: Date,
): HeldSenderView {
  const target = normalize_block_target(wire.address);
  const address =
    target && !target.is_domain ? target.value : wire.address.trim();
  const domain = target && !target.is_domain ? target.domain : "";
  const previews = items
    .filter((entry) => {
      const from = normalize_block_target(entry.from_email);

      return domain !== "" && from && !from.is_domain && from.value === address;
    })
    .sort((a, b) => time_of(b.sent_at) - time_of(a.sent_at));
  const latest = previews[0] ?? null;
  const named = previews.find((entry) => entry.from_name.trim());
  const name = named?.from_name.trim() || address;

  return {
    id: wire.id,
    address,
    domain,
    name,
    count: Math.max(wire.count, previews.length),
    first_held_at: wire.first_held_at,
    waited_days: waited_days_between(wire.first_held_at, now),
    delivered_to: wire.delivered_to,
    latest,
    previews,
    can_scope_domain: domain !== "" && !is_personal_mail_domain(domain),
    trust_input: {
      name,
      email: address,
      spf_result: latest?.spf_result ?? null,
      dkim_result: latest?.dkim_result ?? null,
      dmarc_result: latest?.dmarc_result ?? null,
      sender_aligned: latest?.sender_aligned ?? null,
      sender_verified: latest?.sender_verified ?? null,
      sender_verified_domain: latest?.sender_verified_domain ?? null,
    },
  };
}

export function sort_held_senders(senders: HeldSenderView[]): HeldSenderView[] {
  return [...senders].sort(
    (a, b) =>
      time_of(a.first_held_at) - time_of(b.first_held_at) ||
      a.id.localeCompare(b.id),
  );
}

export function oldest_waited_days(senders: HeldSenderView[]): number {
  return senders.reduce((oldest, s) => Math.max(oldest, s.waited_days), 0);
}

export function senders_in_scope(
  senders: HeldSenderView[],
  sender: HeldSenderView,
  scope: ScreenerScope,
): string[] {
  if (scope === "address" || !sender.domain) return [sender.id];

  return senders
    .filter(
      (entry) =>
        entry.id === sender.id ||
        (entry.domain !== "" && domain_covers(sender.domain, entry.domain)),
    )
    .map((entry) => entry.id);
}

export function decision_result_copy(
  t: ScreenerTranslate,
  input: {
    kind: "let_in" | "block";
    mode: BlockMode;
    scope: ScreenerScope;
    name: string;
    domain: string;
    count: number;
    place: string;
  },
): string {
  const who =
    input.scope === "domain" && input.domain
      ? t("mail.screener_everyone_at", { domain: input.domain })
      : input.name;
  const params = { who, count: input.count, place: input.place };

  if (input.kind === "let_in") return t("mail.screener_result_let_in", params);
  if (input.mode === "spam") return t("mail.screener_result_spam", params);

  return t("mail.screener_result_blocked", params);
}
