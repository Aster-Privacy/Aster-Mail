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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { ApiResponse } from "@/services/api/client";

import {
  cancel_scheduled_email,
  get_scheduled_email,
  type CancelScheduledResult,
  type ScheduledEmailWithContent,
} from "@/services/api/scheduled";
import { create_draft, delete_draft } from "@/services/api/multi_drafts";
import {
  confirm_scheduled_discard,
  SCHEDULED_KEPT,
} from "@/services/scheduled_discard_prompt";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import { live_account_id } from "@/services/compose_owner";
import { get_active_translations } from "@/lib/i18n/translations";

export function draft_from_scheduled(email: ScheduledEmailWithContent) {
  const { content } = email;
  const is_reply = Boolean(
    content.in_reply_to || content.thread_id || content.reply_to_id,
  );
  const draft_type: "reply" | "new" = is_reply ? "reply" : "new";
  const draft_content = {
    to_recipients: content.to_recipients,
    cc_recipients: content.cc_recipients,
    bcc_recipients: content.bcc_recipients,
    subject: content.subject,
    message:
      content.is_plain_text && content.plain_body !== undefined
        ? content.plain_body
        : content.body,
    from_email: content.from?.email,
    ...(content.is_plain_text ? { is_plain_text: true } : {}),
  };

  return { draft_type, draft_content };
}

export function create_scheduled_draft(
  email: ScheduledEmailWithContent,
  vault: EncryptedVault,
  owner: string | null,
) {
  const { content } = email;
  const { draft_type, draft_content } = draft_from_scheduled(email);

  return create_draft(
    draft_content,
    vault,
    draft_type,
    content.reply_to_id,
    undefined,
    content.thread_id,
    owner,
  );
}

const DEFINITE_REFUSALS = new Set(["CONFLICT", "NOT_FOUND"]);

export async function cancel_after_draft(
  email_id: string,
  draft_id: string | null,
): Promise<ApiResponse<CancelScheduledResult>> {
  let cancelled = await cancel_scheduled_email(email_id);

  if (cancelled.error && !DEFINITE_REFUSALS.has(cancelled.code ?? "")) {
    cancelled = await cancel_scheduled_email(email_id);
  }

  if (draft_id && DEFINITE_REFUSALS.has(cancelled.code ?? "")) {
    await delete_draft(draft_id).catch(() => undefined);
  }

  return cancelled;
}

export async function cancel_scheduled_keeping_draft(
  email_id: string,
): Promise<ApiResponse<CancelScheduledResult>> {
  const not_saved = {
    error: get_active_translations().common.scheduled_cancel_draft_failed,
  };
  const vault = get_vault_from_memory();

  if (!vault) return not_saved;

  const owner = live_account_id();
  const loaded = await get_scheduled_email(email_id, vault);

  if (!loaded.data && !loaded.unreadable && loaded.code !== "NOT_FOUND") {
    return not_saved;
  }

  let draft_id: string | null = null;
  const email = loaded.data;

  if (email && email.content_verified !== false) {
    const created = await create_scheduled_draft(email, vault, owner).catch(
      () => null,
    );

    draft_id = created?.data?.id ?? null;
  }

  const has_text = Boolean(email) || Boolean(loaded.unreadable);

  if (
    has_text &&
    !draft_id &&
    !(await confirm_scheduled_discard(email?.content.subject))
  ) {
    return { ...not_saved, code: SCHEDULED_KEPT };
  }

  return cancel_after_draft(email_id, draft_id);
}
