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
import { ignore_error } from "@/lib/ignore_error";
import { LOCKED_DATA_CHANGED_EVENT } from "./locked_sent_mail_store";

export const OPEN_RECOVER_DATA_EVENT = "aster:open-recover-data";

const LOCKED_ATTACHMENTS_KEY_PREFIX = "aster_locked_attachments_v1_";
const MAX_LOCKED_ATTACHMENTS = 200;
const LOCKED_ATTACHMENT_TTL_MS = 30 * 24 * 60 * 60 * 1000;

type LockedAttachmentSightings = Record<string, number>;

function storage_key(account_id: string): string {
  return `${LOCKED_ATTACHMENTS_KEY_PREFIX}${account_id}`;
}

function fresh_sightings(
  raw: unknown,
  now: number,
): LockedAttachmentSightings {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};

  const kept: LockedAttachmentSightings = {};

  for (const [id, seen_at] of Object.entries(raw as Record<string, unknown>)) {
    if (
      id.length > 0 &&
      typeof seen_at === "number" &&
      Number.isFinite(seen_at) &&
      now - seen_at < LOCKED_ATTACHMENT_TTL_MS
    ) {
      kept[id] = seen_at;
    }
  }

  return kept;
}

function read_sightings(account_id: string): LockedAttachmentSightings {
  try {
    const raw = localStorage.getItem(storage_key(account_id));

    return raw ? fresh_sightings(JSON.parse(raw), Date.now()) : {};
  } catch {
    return {};
  }
}

function write_sightings(
  account_id: string,
  sightings: LockedAttachmentSightings,
): void {
  try {
    if (Object.keys(sightings).length === 0) {
      localStorage.removeItem(storage_key(account_id));
    } else {
      localStorage.setItem(storage_key(account_id), JSON.stringify(sightings));
    }
  } catch (caught) {
    ignore_error("services/locked_attachment_store:write", caught);
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(LOCKED_DATA_CHANGED_EVENT));
  }
}

function newest_first(
  sightings: LockedAttachmentSightings,
): LockedAttachmentSightings {
  return Object.fromEntries(
    Object.entries(sightings)
      .sort(([, a], [, b]) => b - a)
      .slice(0, MAX_LOCKED_ATTACHMENTS),
  );
}

export function read_locked_attachments(
  account_id: string | null | undefined,
): number {
  if (!account_id) return 0;

  return Object.keys(read_sightings(account_id)).length;
}

export function note_locked_attachment(
  account_id: string | null | undefined,
  attachment_id: string,
): void {
  if (!account_id || !attachment_id) return;

  const sightings = read_sightings(account_id);

  if (attachment_id in sightings) return;

  write_sightings(
    account_id,
    newest_first({ ...sightings, [attachment_id]: Date.now() }),
  );
}

export function note_attachment_opened(
  account_id: string | null | undefined,
  attachment_id: string,
): void {
  if (!account_id || !attachment_id) return;

  const sightings = read_sightings(account_id);

  if (!(attachment_id in sightings)) return;

  delete sightings[attachment_id];
  write_sightings(account_id, sightings);
}

export function clear_locked_attachments(
  account_id: string | null | undefined,
): void {
  if (!account_id || read_locked_attachments(account_id) === 0) return;

  write_sightings(account_id, {});
}

export function request_recover_data(): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent(OPEN_RECOVER_DATA_EVENT));
}

function message_sighting_id(message_id: string): string {
  return message_id ? `message:${message_id}` : "";
}

export function note_locked_message(
  account_id: string | null | undefined,
  message_id: string,
): void {
  note_locked_attachment(account_id, message_sighting_id(message_id));
}

export function note_message_opened(
  account_id: string | null | undefined,
  message_id: string,
): void {
  note_attachment_opened(account_id, message_sighting_id(message_id));
}
