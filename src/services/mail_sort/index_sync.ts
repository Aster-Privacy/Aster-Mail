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
import { clear_session_patches } from "./session_flags";
import { forget_sorted_listing, track_mail_changes } from "./sorted_listing";

import { MAIL_EVENTS } from "@/hooks/mail_events";

const REFRESH_EVENTS = [
  MAIL_EVENTS.EMAIL_RECEIVED,
  MAIL_EVENTS.EMAIL_SENT,
  MAIL_EVENTS.MAIL_CHANGED,
  MAIL_EVENTS.INBOX_COUNT_GREW,
  MAIL_EVENTS.FOLDERS_CHANGED,
] as const;

export const INDEX_REFRESH_DEBOUNCE_MS = 2000;

let active_user: string | null = null;
let tracked_user: string | null = null;
let refresh_timer: ReturnType<typeof setTimeout> | null = null;
let subscribers = 0;
let detach: (() => void) | null = null;

async function refresh_index(): Promise<void> {
  if (!active_user) return;

  const user_email = active_user;
  const { mark_search_index_stale, acquire_search_index } =
    await import("@/hooks/use_search/index_cache");

  mark_search_index_stale();
  await acquire_search_index(user_email, false).catch(() => null);
}

function attach(): () => void {
  const on_refresh = () => {
    forget_sorted_listing();
    if (refresh_timer) clearTimeout(refresh_timer);
    refresh_timer = setTimeout(() => {
      refresh_timer = null;
      void refresh_index();
    }, INDEX_REFRESH_DEBOUNCE_MS);
  };

  for (const name of REFRESH_EVENTS) {
    window.addEventListener(name, on_refresh);
  }

  return () => {
    if (refresh_timer) clearTimeout(refresh_timer);
    refresh_timer = null;
    for (const name of REFRESH_EVENTS) {
      window.removeEventListener(name, on_refresh);
    }
  };
}

export function track_sort_changes_for(user_email: string): void {
  if (tracked_user !== null && tracked_user !== user_email) {
    clear_session_patches();
    forget_sorted_listing();
  }
  tracked_user = user_email;
  track_mail_changes();
}

export function start_sorted_index_sync(user_email: string): () => void {
  track_sort_changes_for(user_email);
  active_user = user_email;
  subscribers += 1;
  detach ??= attach();

  let stopped = false;

  return () => {
    if (stopped) return;
    stopped = true;
    subscribers -= 1;

    if (subscribers === 0) {
      detach?.();
      detach = null;
    }
  };
}
