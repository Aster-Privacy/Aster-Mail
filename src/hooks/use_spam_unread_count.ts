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
import type { MailItemUpdatedEventDetail } from "@/hooks/mail_events";

import { useEffect, useRef, useState } from "react";

import { use_preferences } from "@/contexts/preferences_context";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import { list_mail_items } from "@/services/api/mail";

export const SPAM_UNREAD_REFRESH_MS = 800;

function changes_spam_unread(detail: MailItemUpdatedEventDetail | undefined) {
  return (
    !detail ||
    detail.is_read !== undefined ||
    detail.is_spam !== undefined ||
    detail.is_trashed !== undefined ||
    detail.is_archived !== undefined
  );
}

export function use_spam_unread_count(spam_total: number): number | null {
  const { preferences } = use_preferences();
  const enabled = preferences.sidebar_spam_unread_count === true;
  const [count, set_count] = useState<number | null>(null);
  const timer_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refresh_ref = useRef<() => void>(() => {});

  useEffect(() => {
    if (!enabled) {
      set_count(null);

      return;
    }

    let cancelled = false;

    const load = async () => {
      const response = await list_mail_items({
        is_spam: true,
        is_trashed: false,
        is_read: false,
        limit: 1,
        include_envelope: false,
      });

      if (cancelled) return;

      const total = response.data?.total;

      if (typeof total === "number" && total >= 0) set_count(total);
    };

    refresh_ref.current = () => {
      if (timer_ref.current) clearTimeout(timer_ref.current);
      timer_ref.current = setTimeout(() => {
        timer_ref.current = null;
        void load().catch(() => {});
      }, SPAM_UNREAD_REFRESH_MS);
    };

    const on_item_updated = (event: Event) => {
      const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

      if (changes_spam_unread(detail)) refresh_ref.current();
    };
    const on_changed = () => refresh_ref.current();
    const on_auth_ready = () => {
      set_count(null);
      refresh_ref.current();
    };
    const refresh_events = [
      MAIL_EVENTS.MAIL_ITEMS_REMOVED,
      MAIL_EVENTS.MAIL_CHANGED,
      MAIL_EVENTS.MAIL_SOFT_REFRESH,
      MAIL_EVENTS.MAIL_STATS_STALE,
      MAIL_EVENTS.EMAIL_RECEIVED,
    ];

    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, on_item_updated);
    refresh_events.forEach((name) => window.addEventListener(name, on_changed));
    window.addEventListener(MAIL_EVENTS.AUTH_READY, on_auth_ready);
    const stop = () => {
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        on_item_updated,
      );
      refresh_events.forEach((name) =>
        window.removeEventListener(name, on_changed),
      );
      window.removeEventListener(MAIL_EVENTS.AUTH_READY, on_auth_ready);
    };

    return () => {
      cancelled = true;
      stop();
      if (timer_ref.current) clearTimeout(timer_ref.current);
      timer_ref.current = null;
      refresh_ref.current = () => {};
    };
  }, [enabled]);

  useEffect(() => {
    if (enabled) refresh_ref.current();
  }, [enabled, spam_total]);

  return enabled ? count : null;
}
