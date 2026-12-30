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

import {
  get_draft,
  type DraftContent,
  type DraftSaveResponse,
} from "@/services/api/multi_drafts";
import { get_active_translations } from "@/lib/i18n/translations";
import { HASH_ALG } from "@/services/crypto/constants";
import { ignore_error } from "@/lib/ignore_error";

const MAX_UNCONFIRMED_SENDS = 20;

const unconfirmed_sends = new Map<string, Promise<string>[]>();

function canonical(value: unknown): unknown {
  if (value === "" || value === false || value === null) return undefined;

  if (Array.isArray(value)) {
    return value.length > 0 ? value.map(canonical) : undefined;
  }

  if (typeof value !== "object") return value;

  const record = value as Record<string, unknown>;
  const entries = Object.keys(record)
    .sort()
    .map((key) => [key, canonical(record[key])] as const)
    .filter(([, entry]) => entry !== undefined);

  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

async function content_signature(content: DraftContent): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(canonical(content)));
  const digest = await crypto.subtle.digest(HASH_ALG, bytes);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function note_send(draft_id: string, content: DraftContent): void {
  const sends = unconfirmed_sends.get(draft_id) ?? [];

  sends.push(content_signature(content));
  unconfirmed_sends.set(draft_id, sends.slice(-MAX_UNCONFIRMED_SENDS));
}

async function find_own_version(
  draft_id: string,
  vault: EncryptedVault,
): Promise<number | null> {
  try {
    const { data } = await get_draft(draft_id, vault, { skip_cache: true });

    if (!data || data.is_undecryptable) return null;

    const stored = await content_signature(data.content);
    const sends = await Promise.all(unconfirmed_sends.get(draft_id) ?? []);

    return sends.includes(stored) ? data.version : null;
  } catch (caught) {
    ignore_error("services/draft_copy:find_own_version", caught);

    return null;
  }
}

export async function update_draft_keeping_both(
  draft_id: string,
  content: DraftContent,
  version: number,
  vault: EncryptedVault,
  push: (version: number) => Promise<DraftSaveResponse>,
): Promise<DraftSaveResponse> {
  note_send(draft_id, content);

  let response = await push(version);

  if (response.code === "CONFLICT") {
    const own_version = await find_own_version(draft_id, vault);

    if (own_version !== null) response = await push(own_version);
  }

  if (response.data && !response.error) unconfirmed_sends.delete(draft_id);

  return response;
}

export function announce_draft_copy(): void {
  const message = get_active_translations().common.draft_saved_as_copy;

  void import("@/components/toast/simple_toast")
    .then(({ show_toast }) => show_toast(message, "info"))
    .catch((caught) =>
      ignore_error("services/draft_copy:announce_draft_copy", caught),
    );
}

export function reset_draft_sends(): void {
  unconfirmed_sends.clear();
}
