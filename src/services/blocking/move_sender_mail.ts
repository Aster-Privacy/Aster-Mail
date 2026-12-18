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
import type { BlockTarget } from "@/services/blocking/block_target";

import { bulk_patch_metadata } from "@/services/api/mail";
import {
  DECRYPT_YIELD_CHUNK,
  FULL_MAILBOX_ITEM_CAP,
  decrypt_items_metadata_for_action,
  scan_items_outside_trash,
} from "@/services/bulk_mail_scan";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { normalize_envelope_from } from "@/services/crypto/envelope";
import {
  encrypt_mail_metadata,
  metadata_flag_patch,
} from "@/services/crypto/mail_metadata";
import { has_protected_folder_label } from "@/hooks/use_folders";
import { target_matches_sender } from "@/services/blocking/block_target";
import { map_in_chunks, yield_to_browser } from "@/lib/scheduling";

export interface SenderMailSearch {
  items: MailItem[];
  complete: boolean;
  skipped_unreadable: number;
}

export interface SenderMailMove {
  moved_ids: string[];
  failed: number;
}

function is_in_trash(item: MailItem): boolean {
  return Boolean(item.is_trashed || item.metadata?.is_trashed);
}

async function sender_email_of(item: MailItem): Promise<string | null> {
  const raw = await decrypt_mail_envelope<Record<string, unknown>>(
    item.encrypted_envelope,
    item.envelope_nonce,
    item.id,
  );

  if (!raw) return null;

  return normalize_envelope_from(raw.from)?.email || null;
}

export async function find_sender_mail(
  target: BlockTarget,
  options: { signal?: AbortSignal; item_cap?: number } = {},
): Promise<SenderMailSearch> {
  const { signal, item_cap = FULL_MAILBOX_ITEM_CAP } = options;
  const scan = await scan_items_outside_trash(signal, undefined, item_cap);
  const matches: MailItem[] = [];
  let skipped_unreadable = 0;
  let checked = 0;

  await decrypt_items_metadata_for_action(scan.items, signal);

  for (const item of scan.items) {
    if (signal?.aborted) break;

    checked += 1;
    if (checked % DECRYPT_YIELD_CHUNK === 0) await yield_to_browser();

    if (item.item_type !== "received") continue;
    if (is_in_trash(item)) continue;
    if (has_protected_folder_label(item.labels)) continue;

    let sender: string | null = null;

    try {
      sender = await sender_email_of(item);
    } catch {
      sender = null;
    }

    if (!sender) {
      skipped_unreadable += 1;
      continue;
    }

    if (target_matches_sender(target, sender)) matches.push(item);
  }

  return {
    items: matches,
    complete: !scan.failed && !scan.reached_cap && !signal?.aborted,
    skipped_unreadable,
  };
}

export async function move_sender_mail_to_trash(
  items: MailItem[],
): Promise<SenderMailMove> {
  const movable = items.filter((item) => item.metadata && !is_in_trash(item));
  const updates = await map_in_chunks(movable, async (item) => {
    const updated_metadata = { ...item.metadata!, is_trashed: true };
    const encrypted = await encrypt_mail_metadata(updated_metadata);

    return encrypted
      ? {
          id: item.id,
          ...encrypted,
          ...metadata_flag_patch(updated_metadata),
        }
      : null;
  });
  const valid = updates.filter(
    (update): update is NonNullable<typeof update> => update !== null,
  );
  const unencryptable = movable.length - valid.length;

  if (valid.length === 0) {
    return { moved_ids: [], failed: unencryptable };
  }

  const result = await bulk_patch_metadata({ items: valid }).catch(() => null);

  if (!result || result.error) {
    return { moved_ids: [], failed: movable.length };
  }

  return { moved_ids: valid.map((update) => update.id), failed: unencryptable };
}
