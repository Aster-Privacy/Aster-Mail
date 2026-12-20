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
import type { InboxEmail, MailItemMetadata } from "@/types/email";
import type { ThreadMessageItem } from "@/services/api/mail_threads";

import { get_thread_messages } from "@/services/api/mail";
import { decrypt_mail_metadata } from "@/services/crypto/mail_metadata";

async function read_metadata(
  message: ThreadMessageItem,
): Promise<MailItemMetadata | null> {
  if (message.encrypted_metadata && message.metadata_nonce) {
    return decrypt_mail_metadata(
      message.encrypted_metadata,
      message.metadata_nonce,
      message.metadata_version,
    );
  }

  return message.metadata ?? null;
}

function is_snoozed(metadata: MailItemMetadata): boolean {
  if (!metadata.snoozed_until) return false;

  return Date.parse(metadata.snoozed_until) > Date.now();
}

async function is_in_inbox(message: ThreadMessageItem): Promise<boolean> {
  if (message.item_type !== "received") return false;
  if (message.is_trashed === true || message.is_spam === true) return false;

  const metadata = await read_metadata(message).catch(() => null);

  if (!metadata) return false;

  return (
    metadata.is_archived !== true &&
    metadata.is_trashed !== true &&
    metadata.is_spam !== true &&
    !is_snoozed(metadata)
  );
}

async function fetch_inbox_thread_ids(thread_token: string): Promise<string[]> {
  try {
    const response = await get_thread_messages(thread_token);
    const messages = response.data?.messages ?? [];
    const in_inbox = await Promise.all(messages.map(is_in_inbox));

    return messages
      .filter((_message, index) => in_inbox[index])
      .map((message) => message.id);
  } catch {
    return [];
  }
}

export async function resolve_conversation_archive_ids(
  email: InboxEmail,
  known_ids: string[],
  inbox_thread_ids: string[],
): Promise<string[]> {
  const ids = Array.from(new Set([...known_ids, ...inbox_thread_ids]));

  if (!email.thread_token || (email.thread_message_count ?? 1) <= ids.length) {
    return ids;
  }

  const fetched = await fetch_inbox_thread_ids(email.thread_token);

  return Array.from(new Set([...ids, ...fetched]));
}
