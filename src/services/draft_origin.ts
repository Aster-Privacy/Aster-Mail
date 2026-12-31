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
import type { CarriedDraftFields } from "./draft_send_options";

import { is_legacy_unverified } from "./crypto/sent_encryption_evidence";

export interface DraftOriginSummary {
  from?: string;
  to: string[];
  cc: string[];
  bcc: string[];
  files: string[];
}

export type DraftOriginPromptHandler = (
  summary: DraftOriginSummary,
) => Promise<boolean>;

let prompt_handler: DraftOriginPromptHandler | null = null;

export function set_draft_origin_prompt_handler(
  handler: DraftOriginPromptHandler | null,
): void {
  prompt_handler = handler;
}

export function is_unconfirmed_draft(
  fields: CarriedDraftFields | null | undefined,
): boolean {
  return is_legacy_unverified(fields?.unknown_fields);
}

export async function request_draft_origin_confirmation(
  summary: DraftOriginSummary,
): Promise<boolean> {
  return prompt_handler ? prompt_handler(summary) : false;
}
