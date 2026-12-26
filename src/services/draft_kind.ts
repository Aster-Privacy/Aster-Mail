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
import type { Draft, DraftType } from "@/services/api/multi_drafts";
import type { CarriedDraftFields } from "@/services/draft_send_options";

function read_draft_kind(source: CarriedDraftFields): DraftType | undefined {
  const stored = source.unknown_fields?.draft_kind;

  return stored === "new" || stored === "reply" || stored === "forward"
    ? stored
    : undefined;
}

export function with_opened_kind(
  row: Draft,
  content: CarriedDraftFields,
): Draft {
  const draft_type = read_draft_kind(content) ?? row.draft_type;
  const is_forward = draft_type === "forward" || row.draft_type === "forward";

  return {
    ...row,
    draft_type,
    forward_from_id:
      row.forward_from_id || (is_forward ? row.reply_to_id : undefined),
  };
}

export function with_draft_kind(
  fields: CarriedDraftFields,
  draft_type: DraftType,
  opened_type: DraftType | undefined,
): CarriedDraftFields {
  if ((read_draft_kind(fields) ?? opened_type ?? draft_type) === draft_type) {
    return fields;
  }

  return {
    ...fields,
    unknown_fields: { ...fields.unknown_fields, draft_kind: draft_type },
  };
}

export function forward_files_source(draft: {
  draft_type: DraftType;
  reply_to_id?: string;
  forward_from_id?: string;
}): string | undefined {
  if (draft.draft_type !== "forward") return draft.forward_from_id || undefined;

  return draft.forward_from_id || draft.reply_to_id || undefined;
}
