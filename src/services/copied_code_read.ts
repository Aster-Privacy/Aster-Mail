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
import type { TranslationKey } from "@/lib/i18n/types";
import type { InboxEmail } from "@/types/email";
import type { DecryptedThreadMessage } from "@/types/thread";

import { show_toast } from "@/components/toast/simple_toast";
import { try_enqueue_offline_action } from "@/hooks/email_action_types";
import { emit_mail_action, emit_mail_item_updated } from "@/hooks/mail_events";
import { conversation_has_unread_sibling } from "@/hooks/unread_read_delta";
import { adjust_stats_unread } from "@/hooks/use_mail_stats";
import { get_network_status } from "@/native/capacitor_bridge";
import { list_mail_items } from "@/services/api/mail";
import { update_item_metadata } from "@/services/crypto/mail_metadata";
import {
  begin_read_change,
  clear_read_intent,
  get_read_intent,
  is_read_ticket_current,
  note_message_only_read,
  note_read_intent,
  peek_read_ticket,
} from "@/services/read_intent";
import { current_opened_mail_scope } from "@/services/user_opened_mail";

export interface CopiedCodeMessage {
  id: string;
  is_read?: boolean;
  item_type?: string;
  thread_token?: string | null;
  sibling_unread?: boolean;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  metadata_version?: number;
}

type CopiedCodeRow = Pick<
  InboxEmail,
  | "id"
  | "is_read"
  | "item_type"
  | "thread_token"
  | "thread_message_count"
  | "grouped_email_ids"
  | "encrypted_metadata"
  | "metadata_nonce"
  | "metadata_version"
>;

interface OpenedMessage {
  id: string;
  is_read?: boolean;
  thread_token?: string | null;
  thread_messages?: readonly DecryptedThreadMessage[];
  pending_count?: number;
}

type Translate = (key: TranslationKey) => string;

const marking_ids = new Set<string>();

export function copied_code_message_from_row(
  row: CopiedCodeRow,
): CopiedCodeMessage {
  const is_conversation =
    (row.thread_message_count ?? 0) > 1 ||
    (row.grouped_email_ids?.length ?? 0) > 1;

  return {
    id: row.id,
    is_read: !row.is_read && is_conversation ? undefined : row.is_read,
    item_type: row.item_type,
    thread_token: row.thread_token,
    encrypted_metadata: row.encrypted_metadata,
    metadata_nonce: row.metadata_nonce,
    metadata_version: row.metadata_version,
  };
}

export function copied_code_message_from_reader({
  id,
  is_read,
  thread_token,
  thread_messages = [],
  pending_count = 0,
}: OpenedMessage): CopiedCodeMessage {
  const message = thread_messages.find((entry) => entry.id === id);
  const known_read = message?.is_read ?? (is_read || undefined);

  return {
    id,
    is_read: !known_read && pending_count > 0 ? undefined : known_read,
    item_type: message?.item_type,
    thread_token,
    sibling_unread: thread_messages.some(
      (entry) =>
        entry.id !== id && entry.item_type === "received" && !entry.is_read,
    ),
    encrypted_metadata: message?.encrypted_metadata,
    metadata_nonce: message?.metadata_nonce,
    metadata_version: message?.metadata_version,
  };
}

async function with_server_state(
  message: CopiedCodeMessage,
): Promise<CopiedCodeMessage> {
  if (message.is_read !== undefined) return message;
  const unknown_state = { ...message, sibling_unread: true };
  const status = await get_network_status();

  if (!status.connected) return unknown_state;
  const response = await list_mail_items({ ids: [message.id] }).catch(
    () => null,
  );
  const item = response?.data?.items.find((entry) => entry.id === message.id);

  if (!item) return unknown_state;

  return {
    id: message.id,
    is_read: item.is_read ?? message.is_read,
    item_type: item.item_type,
    thread_token: item.thread_token ?? message.thread_token,
    sibling_unread:
      message.sibling_unread || (item.thread_unread_count ?? 0) > 1,
    encrypted_metadata: item.encrypted_metadata,
    metadata_nonce: item.metadata_nonce,
    metadata_version: item.metadata_version,
  };
}

async function save_read(
  message: CopiedCodeMessage,
  t: Translate,
): Promise<void> {
  const { id } = message;
  const scope = current_opened_mail_scope();
  const sibling_unread = conversation_has_unread_sibling({
    thread_token: message.thread_token,
    acted_id: id,
    sibling_unread: message.sibling_unread,
  });
  const ticket = begin_read_change([id]);
  const is_current = () =>
    scope === current_opened_mail_scope() && is_read_ticket_current(id, ticket);

  note_read_intent([id], true);
  if (sibling_unread) note_message_only_read(id, ticket);
  else adjust_stats_unread(-1);
  emit_mail_item_updated({ id, is_read: true });

  try {
    const offline = await try_enqueue_offline_action("read", [id], t, {
      read: true,
    });

    if (offline.queued || !is_current()) return;
    const result = await update_item_metadata(
      id,
      {
        encrypted_metadata: message.encrypted_metadata,
        metadata_nonce: message.metadata_nonce,
        metadata_version: message.metadata_version,
      },
      { is_read: true },
    );

    if (!is_current()) return;
    if (result.success) {
      emit_mail_item_updated({
        id,
        is_read: true,
        ...(result.encrypted && {
          encrypted_metadata: result.encrypted.encrypted_metadata,
          metadata_nonce: result.encrypted.metadata_nonce,
        }),
      });
      emit_mail_action({ action: "read", ids: [id], success: true });

      return;
    }
  } catch {
    if (!is_current()) return;
  }

  clear_read_intent([id], true);
  emit_mail_item_updated({ id, is_read: false });
  if (!sibling_unread) adjust_stats_unread(1);
  show_toast(t("common.failed_to_mark_as_read"), "error");
}

export async function mark_copied_code_read(
  message: CopiedCodeMessage,
  t: Translate,
): Promise<void> {
  const { id } = message;
  const intended = get_read_intent(id);

  if (intended === true || (intended === undefined && message.is_read)) return;
  if (marking_ids.has(id)) return;

  const scope = current_opened_mail_scope();
  const ticket = peek_read_ticket(id);

  marking_ids.add(id);
  try {
    const current = await with_server_state(message);

    if (scope !== current_opened_mail_scope()) return;
    if (!is_read_ticket_current(id, ticket)) return;
    if (get_read_intent(id) === true) return;
    if (intended === undefined && current.is_read) return;
    if (current.item_type && current.item_type !== "received") return;
    await save_read(current, t);
  } finally {
    marking_ids.delete(id);
  }
}
