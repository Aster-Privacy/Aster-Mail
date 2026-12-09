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

export interface PushQuietHours {
  enabled: boolean;
  start: string;
  end: string;
}

const PUSH_ITEM_ID = /^[0-9a-fA-F-]{8,64}$/;

export function mail_notification_tag(type: unknown, item_id: unknown): string {
  const base = typeof type === "string" && type ? type : "default";

  if (typeof item_id !== "string" || !PUSH_ITEM_ID.test(item_id)) {
    return base;
  }
  if (base === "new_mail") return `email-${item_id}`;

  return `${base}_${item_id}`;
}

export function sign_in_session_of(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as Record<string, unknown>;
  const source =
    data.type === "login_alert"
      ? data
      : data.type === "new_mail" &&
          data.sign_in_notice &&
          typeof data.sign_in_notice === "object"
        ? (data.sign_in_notice as Record<string, unknown>)
        : null;
  const session_id = source?.session_id;

  if (typeof session_id !== "string" || !PUSH_ITEM_ID.test(session_id)) {
    return null;
  }

  return session_id;
}

export function push_notification_tag(payload: unknown): string {
  const session_id = sign_in_session_of(payload);

  if (session_id) return `sign_in-${session_id}`;
  const data =
    payload && typeof payload === "object"
      ? (payload as Record<string, unknown>)
      : {};

  return mail_notification_tag(data.type, data.item_id);
}

export function parse_clock(value: string): number | null {
  const match = /^(\d{1,2}):(\d{1,2})$/.exec(value);

  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) return null;

  return hours * 60 + minutes;
}

export interface QuietHoursSource {
  quiet_hours_enabled?: boolean;
  quiet_hours_start?: string;
  quiet_hours_end?: string;
}

export function quiet_hours_of(
  source: QuietHoursSource,
  fallback: { start: string; end: string },
): PushQuietHours {
  const pick = (value: string | undefined, default_value: string) =>
    value && parse_clock(value) !== null ? value : default_value;

  return {
    enabled: source.quiet_hours_enabled === true,
    start: pick(source.quiet_hours_start, fallback.start),
    end: pick(source.quiet_hours_end, fallback.end),
  };
}

export function in_quiet_hours(
  quiet: PushQuietHours | null | undefined,
  now: Date,
): boolean {
  if (!quiet || !quiet.enabled) return false;
  const start = parse_clock(quiet.start);
  const end = parse_clock(quiet.end);

  if (start === null || end === null) return false;
  if (start === end) return true;
  const current = now.getHours() * 60 + now.getMinutes();

  if (start < end) return current >= start && current < end;

  return current >= start || current < end;
}

export async function close_push_notifications(
  tags: readonly string[],
): Promise<void> {
  if (tags.length === 0) return;
  if (typeof navigator === "undefined" || !navigator.serviceWorker) return;

  try {
    const registration = await navigator.serviceWorker.getRegistration();

    if (!registration) return;
    const wanted = new Set(tags);
    const open = await registration.getNotifications();

    for (const notification of open) {
      if (wanted.has(notification.tag)) notification.close();
    }
  } catch {
    return;
  }
}
