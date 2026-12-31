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
import type { DraftOriginSummary } from "./draft_origin";
import type { DraftOptionKinds, MissingFiles } from "./draft_send_options";

import { request_draft_origin_confirmation } from "./draft_origin";
import {
  find_missing_draft_options,
  recall_draft_options,
} from "./draft_options_record";
import {
  ATTACHMENTS_MISSING,
  has_missing_attachments,
  has_option_kinds,
  join_option_kinds,
  unresolved_option_kinds,
  without_option_kinds,
} from "./draft_send_options";

const LOOKUP_TIMEOUT_MS = 1500;
const NO_KINDS: DraftOptionKinds = { expiry: false, password: false };

export interface DraftSendQuestion extends DraftOptionKinds {
  attachments?: true;
  missing_files?: MissingFiles;
}

export type DraftOptionsPromptHandler = (
  missing: DraftSendQuestion,
) => Promise<boolean>;

export interface DraftOptionsSend {
  draft_id: string;
  expires_at: unknown;
  expiry_password: unknown;
  known?: DraftOptionKinds;
  unresolved?: readonly unknown[];
  missing_files?: MissingFiles;
  unconfirmed_origin?: DraftOriginSummary;
  owner?: string | null;
  on_checking?: (is_checking: boolean) => void;
  on_agreed?: (agreed: DraftOptionKinds) => void;
}

export interface AgreedDraftOptions {
  draft_id: string;
  kinds: DraftOptionKinds;
}

let prompt_handler: DraftOptionsPromptHandler | null = null;

export function set_draft_options_prompt_handler(
  handler: DraftOptionsPromptHandler | null,
): void {
  prompt_handler = handler;
}

export function is_same_draft_content(
  before: readonly unknown[],
  after: readonly unknown[],
): boolean {
  return (
    before.length === after.length &&
    before.every((value, index) => Object.is(value, after[index]))
  );
}

export function with_agreed_options(
  known: DraftOptionKinds | undefined,
  draft_id: string,
  agreed: AgreedDraftOptions | null,
): DraftOptionKinds | undefined {
  if (agreed?.draft_id !== draft_id) return known;

  return join_option_kinds(known ?? NO_KINDS, agreed.kinds);
}

export function clear_confirmed_entries(
  send: DraftOptionsSend,
  clear_unresolved: (cleared?: string) => void,
): void {
  clear_unresolved();

  if (has_missing_attachments(send.unresolved ?? [])) {
    clear_unresolved(ATTACHMENTS_MISSING);
  }
}

export function needs_draft_options_check(send: DraftOptionsSend): boolean {
  if (send.unconfirmed_origin || send.unresolved?.length) return true;

  const { missing, is_complete } = recall_draft_options(
    send.draft_id,
    send,
    send.owner,
  );

  return (
    !is_complete ||
    has_option_kinds(without_option_kinds(missing, send.known ?? NO_KINDS))
  );
}

async function look_up_missing(
  send: DraftOptionsSend,
): Promise<DraftOptionKinds> {
  const present = {
    expires_at: send.expires_at,
    expiry_password: send.expiry_password,
  };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), LOOKUP_TIMEOUT_MS);
  });

  send.on_checking?.(true);

  try {
    const missing = await Promise.race([
      find_missing_draft_options(send.draft_id, present, send.owner),
      timeout,
    ]);

    return (
      missing ??
      recall_draft_options(send.draft_id, present, send.owner).missing
    );
  } finally {
    clearTimeout(timer);
    send.on_checking?.(false);
  }
}

export async function confirm_missing_draft_options(
  send: DraftOptionsSend,
): Promise<boolean> {
  if (
    send.unconfirmed_origin &&
    !(await request_draft_origin_confirmation(send.unconfirmed_origin))
  ) {
    return false;
  }

  const looked_up = send.draft_id ? await look_up_missing(send) : NO_KINDS;
  const unresolved = send.unresolved ?? [];
  const missing = join_option_kinds(
    without_option_kinds(looked_up, send.known ?? NO_KINDS),
    unresolved_option_kinds(unresolved),
  );
  const question: DraftSendQuestion = has_missing_attachments(unresolved)
    ? {
        ...missing,
        attachments: true,
        ...(send.missing_files ? { missing_files: send.missing_files } : {}),
      }
    : missing;

  if (!has_option_kinds(missing) && !question.attachments) return true;
  if (!prompt_handler || !(await prompt_handler(question))) return false;

  send.on_agreed?.(missing);

  return true;
}
