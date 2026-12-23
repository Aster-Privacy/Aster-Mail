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

import type { InboxEmail } from "@/types/email";

import { is_outgoing_row, should_exclude_trashed_spam } from "./views";

import { view_includes_archived } from "@/hooks/view_membership";
import {
  format_email_list_timestamp,
  type FormatOptions,
} from "@/utils/date_format";

export function outgoing_recipient_names(
  current_view: string | undefined,
  recipient_names: string[] | undefined,
  item_type?: string,
): string[] | null {
  return is_outgoing_row(current_view, item_type) &&
    recipient_names &&
    recipient_names.length > 0
    ? recipient_names
    : null;
}

export function outgoing_profile_email(
  current_view: string | undefined,
  recipient_addresses: string[] | undefined,
  sender_email: string,
  item_type?: string,
): string {
  const first_recipient = recipient_addresses?.[0];

  return is_outgoing_row(current_view, item_type) && first_recipient
    ? first_recipient
    : sender_email;
}

export function list_row_avatar_url(params: {
  is_outgoing: boolean;
  peer_picture: string | null | undefined;
  sender_avatar_url: string | undefined;
}): string | undefined {
  if (params.peer_picture) return params.peer_picture;
  if (params.is_outgoing) return undefined;

  return params.sender_avatar_url || undefined;
}

export function sent_conversation_participants(
  email: Pick<
    InboxEmail,
    | "item_type"
    | "recipient_names"
    | "thread_message_count"
    | "grouped_sent_count"
  >,
  me_label: string,
): string[] | null {
  if (email.item_type !== "sent" || email.grouped_sent_count === undefined) {
    return null;
  }

  if ((email.thread_message_count ?? 1) <= email.grouped_sent_count) {
    return null;
  }

  const others = (email.recipient_names ?? []).filter(Boolean);

  return others.length > 0 ? [me_label, ...others] : null;
}

export function resolve_list_display_name(params: {
  outgoing_names: string[] | null;
  thread_participant_names: string[] | undefined;
  fallback_name: string;
  to_prefix: string;
}): string {
  if (params.outgoing_names) {
    return `${params.to_prefix}: ${params.outgoing_names.join(", ")}`;
  }

  if (
    params.thread_participant_names &&
    params.thread_participant_names.length > 0
  ) {
    return params.thread_participant_names.join(", ");
  }

  return params.fallback_name;
}

export function is_snoozed_in_future(
  snoozed_until: string | null | undefined,
): boolean {
  if (!snoozed_until) return false;

  const wake_ms = new Date(snoozed_until).getTime();

  return Number.isFinite(wake_ms) && wake_ms > Date.now();
}

export function should_keep_email_in_view(
  flags: {
    is_trashed?: boolean;
    is_spam?: boolean;
    is_archived?: boolean;
    item_type?: string;
    snoozed_until?: string | null;
  },
  view: string,
): boolean {
  if (
    (view === "inbox" || view === "") &&
    flags.item_type !== undefined &&
    flags.item_type !== "received"
  ) {
    return false;
  }

  if (
    (view === "inbox" || view === "") &&
    is_snoozed_in_future(flags.snoozed_until)
  ) {
    return false;
  }

  if (!should_exclude_trashed_spam(view)) return true;

  if (flags.is_trashed || flags.is_spam) return false;

  return !flags.is_archived || view_includes_archived(view);
}

export function format_timestamp(date: Date, options: FormatOptions): string {
  return format_email_list_timestamp(date, options);
}
