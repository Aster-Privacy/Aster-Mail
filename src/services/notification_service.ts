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
import type { UserPreferences } from "@/services/api/preferences";

import { DEFAULT_PREFERENCES } from "@/services/api/preferences";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  is_any_lockdown_active,
  LOCKDOWN_CHANGED_EVENT,
} from "@/services/lockdown_store";
import { is_lockdown_held } from "@/services/lockdown_pending";
import { ignore_error } from "@/lib/ignore_error";
import { play_iconic_sound } from "@/services/iconic_sounds";
import { open_message_in_view_mode } from "@/components/toast/toast_action_router";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { in_quiet_hours, quiet_hours_of } from "@/lib/push_notify_policy";
import {
  apply_notification_privacy,
  type GenericNotificationContent,
} from "@/services/notification_privacy";

export type NotificationType = "new_email" | "reply" | "reaction";

export type NotificationOutcome = "shown" | "not_shown";

interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
  data?: Record<string, unknown>;
  generic?: GenericNotificationContent;
}

let notification_sound: HTMLAudioElement | null = null;
let last_sound_played_at = 0;

const SOUND_MIN_INTERVAL_MS = 3000;

function is_tauri(): boolean {
  return has_tauri_runtime();
}

async function show_tauri_notification(
  title: string,
  body: string,
  email_id?: string,
): Promise<NotificationOutcome> {
  try {
    const { isPermissionGranted, requestPermission } =
      await import("@tauri-apps/plugin-notification");

    let permitted = await isPermissionGranted();

    if (!permitted) {
      const result = await requestPermission();

      permitted = result === "granted";
    }

    if (!permitted) return "not_shown";

    const { invoke } = await import("@tauri-apps/api/core");

    await invoke("show_mail_notification", {
      title,
      body,
      emailId: email_id ?? null,
    });

    return "shown";
  } catch {
    return "not_shown";
  }
}

async function show_worker_notification(
  title: string,
  options: {
    body: string;
    icon: string;
    tag?: string;
    data: { url: string };
    silent?: boolean;
  },
): Promise<NotificationOutcome> {
  if (!navigator.serviceWorker) return "not_shown";

  try {
    const registration = await navigator.serviceWorker.getRegistration();

    if (!registration) return "not_shown";
    await registration.showNotification(title, options);

    return "shown";
  } catch (caught) {
    ignore_error(
      "services/notification_service:show_worker_notification",
      caught,
    );

    return "not_shown";
  }
}

function get_notification_sound(): HTMLAudioElement {
  if (!notification_sound) {
    notification_sound = new Audio("/aster_new_mail.mp3");
    notification_sound.volume = 0.8;
  }

  return notification_sound;
}

function is_within_quiet_hours(preferences: UserPreferences): boolean {
  return in_quiet_hours(
    quiet_hours_of(preferences, {
      start: DEFAULT_PREFERENCES.quiet_hours_start,
      end: DEFAULT_PREFERENCES.quiet_hours_end,
    }),
    new Date(),
  );
}

function should_notify(
  type: NotificationType,
  preferences: UserPreferences,
): boolean {
  if (is_within_quiet_hours(preferences)) {
    return false;
  }

  if (!preferences.desktop_notifications) {
    return false;
  }

  switch (type) {
    case "new_email":
      return preferences.notify_new_email;
    case "reply":
      return preferences.notify_replies;
    case "reaction":
      return (
        preferences.reactions_enabled !== false &&
        (preferences.notify_new_email || preferences.notify_replies)
      );
    default:
      return false;
  }
}

function default_generic_content(): GenericNotificationContent {
  const translations = get_active_translations();

  return {
    title: translations.common.aster_mail,
    body: translations.common.new_email_body,
  };
}

export async function show_notification(
  type: NotificationType,
  options: NotificationOptions,
  preferences: UserPreferences,
  lockdown_active: boolean = false,
  silent: boolean = false,
): Promise<NotificationOutcome> {
  if (!should_notify(type, preferences)) {
    return "not_shown";
  }

  const redacted =
    type === "reaction"
      ? options
      : apply_notification_privacy(
          options,
          preferences.notification_content ?? "full",
          options.generic ?? default_generic_content(),
        );
  const display_title = lockdown_active
    ? get_active_translations().settings.lockdown_notification_generic
    : redacted.title;
  const display_body = lockdown_active ? "" : redacted.body;

  if (preferences.sound && !silent) {
    play_notification_sound();
  }

  const email_id =
    typeof options.data?.email_id === "string"
      ? options.data.email_id
      : undefined;

  if (is_tauri()) {
    return show_tauri_notification(display_title, display_body, email_id);
  }

  if (!("Notification" in window)) {
    return "not_shown";
  }

  if (Notification.permission !== "granted") {
    return "not_shown";
  }

  const content = {
    body: display_body,
    icon: redacted.icon || "/pwa-192x192.png",
    tag: options.tag,
    ...(silent ? { silent: true } : {}),
  };
  let notification: Notification;

  try {
    notification = new Notification(display_title, {
      ...content,
      data: options.data,
    });
  } catch {
    return show_worker_notification(display_title, {
      ...content,
      data: { url: email_id ? `/email/${email_id}` : "/" },
    });
  }

  notification.onclick = () => {
    window.focus();
    notification.close();

    if (email_id) open_message_in_view_mode(email_id, "inbox");
  };

  return "shown";
}

export function play_notification_sound(): void {
  if (play_iconic_sound("incoming")) return;

  const now = Date.now();

  if (now - last_sound_played_at < SOUND_MIN_INTERVAL_MS) {
    return;
  }

  last_sound_played_at = now;

  const sound = get_notification_sound();

  sound.currentTime = 0;
  sound
    .play()
    .catch((caught) =>
      ignore_error(
        "services/notification_service:play_notification_sound",
        caught,
      ),
    );
}

export async function request_notification_permission(): Promise<NotificationPermission> {
  if (is_tauri()) {
    try {
      const { isPermissionGranted, requestPermission } =
        await import("@tauri-apps/plugin-notification");

      const permitted = await isPermissionGranted();

      if (permitted) return "granted";

      const result = await requestPermission();

      return result === "granted" ? "granted" : "denied";
    } catch {
      return "denied";
    }
  }

  if (!("Notification" in window)) {
    return "denied";
  }

  if (Notification.permission !== "default") {
    return Notification.permission;
  }

  return await Notification.requestPermission();
}

export function can_show_notifications(): boolean {
  return is_tauri() || "Notification" in window;
}

export function get_notification_permission(): NotificationPermission {
  if (!("Notification" in window)) {
    return "denied";
  }

  return Notification.permission;
}

export async function clear_desktop_notifications(): Promise<void> {
  if (!is_tauri()) return;

  try {
    const { invoke } = await import("@tauri-apps/api/core");

    await invoke("clear_mail_notifications");
  } catch (caught) {
    ignore_error("services/notification_service:clear_desktop", caught);
  }
}

export function clear_notification_state(): void {
  if (notification_sound) {
    notification_sound.pause();
    notification_sound.src = "";
    notification_sound = null;
  }
  void clear_desktop_notifications();
}

if (typeof window !== "undefined") {
  window.addEventListener("astermail:session-timeout", () => {
    void clear_desktop_notifications();
  });
  window.addEventListener(LOCKDOWN_CHANGED_EVENT, (event) => {
    if ((event as CustomEvent).detail?.enabled) {
      void clear_desktop_notifications();
    }
  });
}

export async function load_notification_preferences(
  _vault?: unknown,
): Promise<{ enabled: boolean }> {
  if (is_tauri()) {
    try {
      const { isPermissionGranted } =
        await import("@tauri-apps/plugin-notification");

      return { enabled: await isPermissionGranted() };
    } catch {
      return { enabled: false };
    }
  }

  if (!("Notification" in window)) {
    return { enabled: false };
  }

  get_notification_sound();

  return { enabled: Notification.permission === "granted" };
}

export function notify_new_email(
  sender: string,
  subject: string,
  email_id: string,
  preferences: UserPreferences,
): Promise<NotificationOutcome> {
  return show_notification(
    "new_email",
    {
      title: get_active_translations().mail.notification_new_email.replace(
        "{{ sender }}",
        sender,
      ),
      body: subject,
      tag: `email-${email_id}`,
      data: { email_id },
    },
    preferences,
    is_lockdown_held() || is_any_lockdown_active(),
  );
}

export function notify_reply(
  sender: string,
  subject: string,
  email_id: string,
  preferences: UserPreferences,
): Promise<NotificationOutcome> {
  return show_notification(
    "reply",
    {
      title: get_active_translations().mail.notification_reply.replace(
        "{{ sender }}",
        sender,
      ),
      body: subject,
      tag: `reply-${email_id}`,
      data: { email_id },
    },
    preferences,
    is_lockdown_held() || is_any_lockdown_active(),
  );
}
