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
import type { MailItemUpdatedEventDetail } from "@/hooks/mail_events";

export type FlagPatch = Pick<
  MailItemUpdatedEventDetail,
  | "is_starred"
  | "is_read"
  | "is_pinned"
  | "is_archived"
  | "is_trashed"
  | "is_spam"
  | "snoozed_until"
  | "folders"
>;

const PATCH_KEYS = [
  "is_starred",
  "is_read",
  "is_pinned",
  "is_archived",
  "is_trashed",
  "is_spam",
  "snoozed_until",
  "folders",
] as const;

export const MAX_SESSION_PATCHES = 5000;

interface SessionPatch {
  patch: FlagPatch;
  at: number;
}

const session_patches = new Map<string, SessionPatch>();

export function record_flag_patch(id: string, patch: FlagPatch): void {
  const next: FlagPatch = { ...session_patches.get(id)?.patch };
  let changed = false;

  for (const key of PATCH_KEYS) {
    if (patch[key] !== undefined) {
      Object.assign(next, { [key]: patch[key] });
      changed = true;
    }
  }

  if (!changed) return;

  session_patches.delete(id);
  session_patches.set(id, { patch: next, at: Date.now() });

  while (session_patches.size > MAX_SESSION_PATCHES) {
    const oldest = session_patches.keys().next().value;

    if (oldest === undefined) break;
    session_patches.delete(oldest);
  }
}

export function with_session_flags(
  item: MailItem,
  refreshed_at: number | null = null,
): MailItem {
  const stored = session_patches.get(item.id);

  if (!stored) return item;
  if (refreshed_at !== null && refreshed_at > stored.at) return item;

  const { folders, snoozed_until, ...flags } = stored.patch;
  const patched: MailItem = { ...item, ...flags };

  if (snoozed_until !== undefined) {
    patched.snoozed_until = snoozed_until ?? undefined;
  }

  if (folders !== undefined) {
    patched.labels = folders.map((folder) => ({
      token: folder.folder_token,
      name: folder.name,
      color: folder.color ?? "",
    }));
    patched.folders = [];
  }

  return patched;
}

export function clear_session_patches(): void {
  session_patches.clear();
}
