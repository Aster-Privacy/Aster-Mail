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
import type { DraftContent, DraftWithContent } from "@/services/api/multi_drafts";

const DRAFT_LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;

export interface SavedReplyDraft {
  id: string;
  version: number;
  reply_to_id?: string;
  content: DraftContent;
}

export function saved_reply_draft(
  draft: SavedReplyDraft,
  thread_token: string | undefined,
): DraftWithContent {
  const now = Date.now();
  const saved_at = new Date(now).toISOString();

  return {
    id: draft.id,
    version: draft.version,
    draft_type: "reply",
    reply_to_id: draft.reply_to_id,
    thread_token,
    content: draft.content,
    created_at: saved_at,
    updated_at: saved_at,
    expires_at: new Date(now + DRAFT_LIFETIME_MS).toISOString(),
  };
}
