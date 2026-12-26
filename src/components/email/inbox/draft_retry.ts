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
import type { DraftClickData } from "./inbox_types";

import { get_draft, type DraftType } from "@/services/api/multi_drafts";
import { compose_options_from_draft } from "@/services/draft_send_options";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";

export async function retry_open_draft(
  id: string,
): Promise<DraftClickData | null> {
  const vault = get_vault_from_memory();

  if (!vault) return null;

  try {
    const response = await get_draft(id, vault);
    const draft = response.data;

    if (!draft || draft.is_undecryptable) return null;

    return {
      id: draft.id,
      version: draft.version || 1,
      draft_type: (draft.draft_type as DraftType) || "new",
      reply_to_id: draft.reply_to_id,
      forward_from_id: draft.forward_from_id,
      thread_token: draft.thread_token,
      to_recipients: draft.content.to_recipients || [],
      cc_recipients: draft.content.cc_recipients || [],
      bcc_recipients: draft.content.bcc_recipients || [],
      subject: draft.content.subject ?? "",
      message: draft.content.message || "",
      from_email: draft.content.from_email,
      updated_at: draft.updated_at || new Date().toISOString(),
      attachments: draft.content.attachments,
      is_plain_text: draft.content.is_plain_text,
      ...compose_options_from_draft(draft.content),
    };
  } catch {
    return null;
  }
}
