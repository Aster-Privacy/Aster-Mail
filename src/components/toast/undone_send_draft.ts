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
import type { EditDraftData } from "@/components/compose/compose_manager";
import type { PendingSend, PendingSendPayload } from "@/hooks/use_undo_send";
import type { CarriedDraftFields } from "@/services/draft_send_options";

import { attachments_to_draft_data } from "@/components/compose/compose_draft_helpers";
import { ignore_error } from "@/lib/ignore_error";
import { live_account_id } from "@/services/compose_owner";
import {
  ATTACHMENTS_MISSING,
  carried_draft_fields,
  with_unresolved_entry,
} from "@/services/draft_send_options";

export const MOBILE_COMPOSE_STASH_KEY = "astermail_mobile_compose";

export interface MobileComposeStash extends CarriedDraftFields {
  owner_account_id: string | null;
  to_recipients: string[];
  cc_recipients: string[];
  bcc_recipients: string[];
  subject: string;
  message: string;
  expires_at?: string;
  expiry_password?: string;
}

let mobile_compose_stash: string | null = null;

function remove_stored_mobile_compose(): void {
  try {
    sessionStorage.removeItem(MOBILE_COMPOSE_STASH_KEY);
  } catch (caught) {
    ignore_error("undone_send_draft:remove_stored_mobile_compose", caught);
  }
}

export function write_mobile_compose_stash(
  stash: Omit<MobileComposeStash, "owner_account_id">,
  owner: string | null = live_account_id(),
): void {
  mobile_compose_stash = JSON.stringify({ ...stash, owner_account_id: owner });
  remove_stored_mobile_compose();
}

export function read_mobile_compose_stash(): string | null {
  return mobile_compose_stash;
}

function stash_owner(saved_stash: string): string | null {
  try {
    const data = JSON.parse(saved_stash) as { owner_account_id?: unknown };

    return typeof data.owner_account_id === "string"
      ? data.owner_account_id
      : null;
  } catch {
    return null;
  }
}

export function clear_mobile_compose_stash(): void {
  mobile_compose_stash = null;
  remove_stored_mobile_compose();
}

export function clear_foreign_mobile_compose_stash(
  keep_owner: string | null = live_account_id(),
): void {
  remove_stored_mobile_compose();

  const saved = read_mobile_compose_stash();

  if (!saved) return;

  const owner = stash_owner(saved);

  if (!owner || owner !== keep_owner) clear_mobile_compose_stash();
}

export function clear_account_mobile_compose_stash(account_id: string): void {
  remove_stored_mobile_compose();

  const saved = read_mobile_compose_stash();

  if (!saved) return;

  const owner = stash_owner(saved);

  if (!owner || owner === account_id) clear_mobile_compose_stash();
}

export function undone_send_has_content(
  pending: PendingSend,
  payload?: PendingSendPayload,
): boolean {
  return Boolean(payload) || !pending.is_restored;
}

export function undone_send_fields(
  payload?: PendingSendPayload,
): CarriedDraftFields {
  const carried = carried_draft_fields(payload);

  return payload?.attachments_missing
    ? with_unresolved_entry(carried, ATTACHMENTS_MISSING)
    : carried;
}

export function draft_from_undone_send(
  pending: PendingSend,
  payload?: PendingSendPayload,
): EditDraftData {
  const attachments = payload?.attachments?.length
    ? attachments_to_draft_data(payload.attachments)
    : undefined;

  return {
    id: payload?.draft_id ?? "",
    version: payload?.draft_version ?? 0,
    draft_type: payload?.draft_type ?? "new",
    reply_to_id: payload?.reply_to_id,
    rfc_message_id: payload?.rfc_message_id,
    forward_from_id: payload?.forward_from_id,
    expires_at: payload?.expires_at,
    expiry_password: payload?.expiry_password,
    ...undone_send_fields(payload),
    thread_token: payload?.thread_token ?? pending.thread_token,
    to_recipients: payload?.to ?? pending.to ?? [],
    cc_recipients: payload?.cc ?? pending.cc ?? [],
    bcc_recipients: payload?.bcc ?? pending.bcc ?? [],
    subject: payload?.subject ?? pending.subject ?? "",
    message: payload?.body ?? pending.body ?? "",
    from_email: payload?.sender_email ?? pending.sender_email,
    updated_at: new Date().toISOString(),
    attachments,
    is_restored_send: payload?.restore_verbatim,
    is_plain_text: payload?.is_plain_text,
  };
}

export function draft_from_mobile_undo(
  pending: PendingSend | undefined,
  payload: PendingSendPayload | undefined,
  saved_stash: string | null,
): EditDraftData | null {
  if (pending && undone_send_has_content(pending, payload)) {
    return draft_from_undone_send(pending, payload);
  }
  if (!saved_stash) return null;

  const owner = stash_owner(saved_stash);

  if (!owner || owner !== pending?.owner_account_id) return null;

  try {
    const data = JSON.parse(saved_stash) as CarriedDraftFields & {
      to_recipients?: string[];
      cc_recipients?: string[];
      bcc_recipients?: string[];
      subject?: string;
      message?: string;
      expires_at?: string;
      expiry_password?: string;
    };

    return {
      id: "",
      version: 0,
      draft_type: "new",
      to_recipients: data.to_recipients ?? [],
      cc_recipients: data.cc_recipients ?? [],
      bcc_recipients: data.bcc_recipients ?? [],
      subject: data.subject ?? "",
      message: data.message ?? "",
      updated_at: new Date().toISOString(),
      expires_at: data.expires_at,
      expiry_password: data.expiry_password,
      ...carried_draft_fields(data),
    };
  } catch (caught) {
    ignore_error("undone_send_draft:draft_from_mobile_undo", caught);

    return null;
  }
}
