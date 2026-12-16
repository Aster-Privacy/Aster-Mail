//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { TranslationKey } from "@/lib/i18n/types";

import { show_action_toast } from "@/components/toast/action_toast";
import { update_item_metadata } from "@/services/crypto/mail_metadata";
import { set_ids_read } from "@/services/category_index";
import { adjust_stats_unread } from "@/hooks/use_mail_stats";
import { emit_mail_item_updated } from "@/hooks/mail_events";
import {
  begin_read_change,
  is_read_ticket_current,
} from "@/services/read_intent";

interface ReadStateToastParams {
  t: (key: TranslationKey) => string;
  is_read: boolean;
  email_ids: string[];
  on_undo?: () => Promise<void>;
}

export function show_read_state_toast({
  t,
  is_read,
  email_ids,
  on_undo,
}: ReadStateToastParams): void {
  show_action_toast({
    message: is_read
      ? t("common.marked_as_read_toast")
      : t("common.marked_as_unread_toast"),
    action_type: is_read ? "read" : "unread",
    email_ids,
    on_undo,
  });
}

interface RevertReadChangeParams {
  id: string;
  applied_state: boolean;
  should_adjust_unread: boolean;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  on_reverted?: () => void;
}

export async function revert_read_change({
  id,
  applied_state,
  should_adjust_unread,
  encrypted_metadata,
  metadata_nonce,
  on_reverted,
}: RevertReadChangeParams): Promise<void> {
  const restored_state = !applied_state;
  const ticket = begin_read_change([id]);

  if (should_adjust_unread) adjust_stats_unread(restored_state ? -1 : 1);

  const result = await update_item_metadata(
    id,
    { encrypted_metadata, metadata_nonce },
    { is_read: restored_state },
  );

  if (!is_read_ticket_current(id, ticket)) return;

  if (!result.success) {
    if (should_adjust_unread) adjust_stats_unread(restored_state ? 1 : -1);
    throw new Error("undo read change failed");
  }

  set_ids_read([id], restored_state);
  on_reverted?.();
  emit_mail_item_updated({
    id,
    is_read: restored_state,
    encrypted_metadata: result.encrypted?.encrypted_metadata,
    metadata_nonce: result.encrypted?.metadata_nonce,
  });
}
