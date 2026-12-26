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
import type { NotificationType } from "@/services/notification_service";
import type { MailItem } from "@/services/api/mail";
import type { NotificationSenderPreview } from "@/services/notification_preview";

import { useEffect, useRef } from "react";

import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import {
  request_notification_permission,
  show_notification,
} from "@/services/notification_service";
import {
  close_push_notifications,
  mail_notification_tag,
  quiet_hours_of,
} from "@/lib/push_notify_policy";
import { DEFAULT_PREFERENCES } from "@/services/api/preferences";
import {
  fold_to_active_tab,
  get_arrival_category_state,
  get_arrival_reply_state,
} from "@/services/category_index";
import {
  mail_push_wanted,
  notification_permission_granted,
  subscribe_to_push,
} from "@/services/push_subscription";
import { publish_push_mute_state } from "@/lib/push_strings";
import { use_i18n } from "@/lib/i18n/context";
import { is_lockdown_enabled } from "@/services/lockdown_store";
import { is_lockdown_held } from "@/services/lockdown_pending";
import { get_mail_item_folders, list_mail_items } from "@/services/api/mail";
import {
  get_locked_folder_tokens,
  has_protected_folders,
} from "@/services/locked_folders";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import {
  build_notification_content,
  load_notification_preview,
} from "@/services/notification_preview";

const REPLY_STATE_TIMEOUT_MS = 1500;
const ARRIVAL_BURST_WINDOW_MS = 1500;
const ARRIVAL_BURST_MAX_WAIT_MS = 5000;

interface PendingArrival {
  email_id: string;
  arrival_type: NotificationType;
  silent: boolean;
  preview: NotificationSenderPreview | null;
}
const REPLY_STATE_POLL_MS = 150;
const CATEGORY_TIMEOUT_MS = 1500;
const CATEGORY_POLL_MS = 150;

async function resolve_arrival_type(
  email_id: string,
  notify_new_email: boolean,
): Promise<NotificationType> {
  const deadline = Date.now() + REPLY_STATE_TIMEOUT_MS;

  for (;;) {
    const state = get_arrival_reply_state(email_id);

    if (state !== null) return state ? "reply" : "new_email";
    if (Date.now() >= deadline) break;

    await new Promise((resolve) => setTimeout(resolve, REPLY_STATE_POLL_MS));
  }

  return notify_new_email ? "new_email" : "reply";
}

export type CategoryMuteResult = "muted" | "allowed" | "unknown";

export function category_mute_result(
  category: string,
  folded: string,
  muted_categories: readonly string[],
): CategoryMuteResult {
  const muted = new Set(muted_categories);

  return muted.has(category) || muted.has(folded) ? "muted" : "allowed";
}

async function is_category_muted(
  email_id: string,
  muted_categories: string[],
): Promise<CategoryMuteResult> {
  if (muted_categories.length === 0) {
    return "allowed";
  }

  if (!email_id) {
    return "muted";
  }

  const deadline = Date.now() + CATEGORY_TIMEOUT_MS;

  for (;;) {
    const state = get_arrival_category_state(email_id);

    if (state !== null && !state.provisional) {
      return category_mute_result(
        state.category,
        fold_to_active_tab(state.category),
        muted_categories,
      );
    }
    if (Date.now() >= deadline) return "unknown";

    await new Promise((resolve) => setTimeout(resolve, CATEGORY_POLL_MS));
  }
}

export function arrival_is_visible(item: MailItem): boolean {
  if (item.item_type !== "received") return false;
  if (item.is_spam || item.is_trashed || item.is_archived) return false;
  if (item.is_reaction) return false;
  if (item.snoozed_until && Date.parse(item.snoozed_until) > Date.now()) {
    return false;
  }

  return true;
}

async function load_arrival_item(email_id: string): Promise<MailItem | null> {
  if (!email_id) return null;

  try {
    const response = await list_mail_items({ ids: [email_id] });

    return response.data?.items?.find((entry) => entry.id === email_id) ?? null;
  } catch {
    return null;
  }
}

async function is_email_notification_suppressed(
  email_id: string,
  muted_folder_tokens: string[],
): Promise<boolean> {
  const locked_tokens = has_protected_folders()
    ? get_locked_folder_tokens()
    : new Set<string>();

  if (!email_id) {
    return false;
  }

  if (muted_folder_tokens.length === 0 && locked_tokens.size === 0) {
    return false;
  }

  try {
    const response = await get_mail_item_folders(email_id);
    const folder_tokens = response.data?.labels;

    if (!folder_tokens || folder_tokens.length === 0) {
      return false;
    }

    const muted = new Set(muted_folder_tokens);

    return folder_tokens.some(
      (token) => muted.has(token) || locked_tokens.has(token),
    );
  } catch {
    return false;
  }
}

function is_tauri(): boolean {
  return has_tauri_runtime();
}

const NOTIFIED_TTL_MS = 6 * 60 * 60 * 1000;
const NOTIFIED_MAX_ENTRIES = 1000;
const UNKNOWN_ID_DEBOUNCE_MS = 5000;
const notified_at_by_email_id = new Map<string, number>();

function claim_notification(email_id: string): boolean {
  const now = Date.now();
  const key = email_id || "__unknown__";
  const window_ms = email_id ? NOTIFIED_TTL_MS : UNKNOWN_ID_DEBOUNCE_MS;
  const last = notified_at_by_email_id.get(key);

  if (last !== undefined && now - last < window_ms) {
    return false;
  }

  if (notified_at_by_email_id.size >= NOTIFIED_MAX_ENTRIES) {
    for (const [id, ts] of notified_at_by_email_id) {
      if (now - ts >= NOTIFIED_TTL_MS) {
        notified_at_by_email_id.delete(id);
      }
    }
    if (notified_at_by_email_id.size >= NOTIFIED_MAX_ENTRIES) {
      const oldest = notified_at_by_email_id.keys().next().value;

      if (oldest !== undefined) {
        notified_at_by_email_id.delete(oldest);
      }
    }
  }

  notified_at_by_email_id.set(key, now);

  return true;
}

export function EmailNotificationManager() {
  const { is_authenticated, current_account_id } = use_auth();
  const { preferences } = use_preferences();
  const { t } = use_i18n();
  const preferences_ref = useRef(preferences);

  useEffect(() => {
    preferences_ref.current = preferences;
  }, [preferences]);

  const has_muted_categories =
    (preferences.muted_notification_categories ?? []).length > 0;

  const quiet_hours_enabled = preferences.quiet_hours_enabled;
  const quiet_hours_start = preferences.quiet_hours_start;
  const quiet_hours_end = preferences.quiet_hours_end;

  useEffect(() => {
    if (!is_authenticated) return;

    void publish_push_mute_state(
      has_muted_categories,
      quiet_hours_of(
        { quiet_hours_enabled, quiet_hours_start, quiet_hours_end },
        {
          start: DEFAULT_PREFERENCES.quiet_hours_start,
          end: DEFAULT_PREFERENCES.quiet_hours_end,
        },
      ),
    );
  }, [
    is_authenticated,
    has_muted_categories,
    quiet_hours_enabled,
    quiet_hours_start,
    quiet_hours_end,
  ]);

  useEffect(() => {
    if (!is_authenticated) {
      return;
    }

    if (preferences.desktop_notifications && is_tauri()) {
      request_notification_permission();
    }

    if (
      !preferences.desktop_notifications &&
      !notification_permission_granted()
    ) {
      return;
    }

    let cancelled = false;

    (async () => {
      if (!preferences.low_network_mode) {
        await subscribe_to_push(mail_push_wanted(preferences));
        if (cancelled) return;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    is_authenticated,
    preferences.desktop_notifications,
    preferences.push_notifications,
    preferences.low_network_mode,
  ]);

  useEffect(() => {
    if (!is_authenticated) return;

    let pending: PendingArrival[] = [];
    let flush_timer: ReturnType<typeof setTimeout> | null = null;
    let burst_started_at = 0;

    const flush = () => {
      flush_timer = null;
      burst_started_at = 0;

      const batch = pending;

      pending = [];

      if (batch.length === 0) return;

      const newest = batch[batch.length - 1];
      const arrival_type = batch.some(
        (item) => item.arrival_type === "new_email",
      )
        ? "new_email"
        : "reply";
      const body =
        batch.length === 1
          ? t("common.new_email_body")
          : t("common.new_emails_body", { count: batch.length });
      const tag =
        batch.length === 1
          ? mail_notification_tag("new_mail", newest.email_id)
          : "email-burst";

      if (batch.length > 1) {
        void close_push_notifications(
          batch.map((item) => mail_notification_tag("new_mail", item.email_id)),
        );
      }
      const silent = batch.every((item) => item.silent);
      const content = build_notification_content(
        batch.length === 1 ? newest.preview : null,
        { title: t("common.aster_mail"), body },
        preferences_ref.current,
      );

      void show_notification(
        arrival_type,
        {
          ...content,
          tag,
          data: newest.email_id ? { email_id: newest.email_id } : undefined,
          generic: { title: t("common.aster_mail"), body },
        },
        preferences_ref.current,
        is_lockdown_held() || is_lockdown_enabled(current_account_id ?? ""),
        silent,
      );
    };

    const enqueue = (arrival: PendingArrival) => {
      const now = Date.now();

      pending.push(arrival);

      if (burst_started_at === 0) {
        burst_started_at = now;
      }

      if (flush_timer !== null) {
        clearTimeout(flush_timer);
      }

      const remaining = burst_started_at + ARRIVAL_BURST_MAX_WAIT_MS - now;
      const wait = Math.max(0, Math.min(ARRIVAL_BURST_WINDOW_MS, remaining));

      flush_timer = setTimeout(flush, wait);
    };

    const handler = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      const email_id = detail?.email_id || "";

      if (!claim_notification(email_id)) {
        return;
      }

      void (async () => {
        const item = await load_arrival_item(email_id);

        if (item && !arrival_is_visible(item)) {
          return;
        }

        const preview_promise = load_notification_preview(item);

        const suppressed = await is_email_notification_suppressed(
          email_id,
          preferences_ref.current.muted_folder_tokens ?? [],
        );

        if (suppressed) {
          return;
        }

        const category_mute = await is_category_muted(
          email_id,
          preferences_ref.current.muted_notification_categories ?? [],
        );

        if (category_mute === "muted") {
          return;
        }

        const arrival_type = await resolve_arrival_type(
          email_id,
          preferences_ref.current.notify_new_email,
        );

        const preview = await preview_promise;

        enqueue({
          email_id,
          arrival_type,
          silent: category_mute === "unknown",
          preview,
        });
      })();
    };

    const reaction_handler = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      const reaction_id = detail?.reaction_id || "";
      const target_id = detail?.target_id || "";

      if (!reaction_id || !target_id) {
        return;
      }

      if (!claim_notification(`reaction-${reaction_id}`)) {
        return;
      }

      void (async () => {
        const suppressed = await is_email_notification_suppressed(
          target_id,
          preferences_ref.current.muted_folder_tokens ?? [],
        );

        if (suppressed) {
          return;
        }

        void show_notification(
          "reaction",
          {
            title: t("common.aster_mail"),
            body: t("common.new_reaction_body"),
            tag: `reaction-${target_id}`,
            data: { email_id: target_id },
          },
          preferences_ref.current,
          is_lockdown_held() || is_lockdown_enabled(current_account_id ?? ""),
        );
      })();
    };

    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handler);
    window.addEventListener(MAIL_EVENTS.REACTION_RECEIVED, reaction_handler);

    return () => {
      window.removeEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handler);
      window.removeEventListener(
        MAIL_EVENTS.REACTION_RECEIVED,
        reaction_handler,
      );
      if (flush_timer !== null) {
        clearTimeout(flush_timer);
        flush_timer = null;
      }
      pending = [];
    };
  }, [is_authenticated, t, current_account_id]);

  return null;
}
