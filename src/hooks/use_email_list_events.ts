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
import { report_refresh } from "@/services/inbox_refresh";
import type { EmailListState, InboxEmail } from "@/types/email";
import type { FetchPageOptions, ListFilter } from "@/hooks/email_list_types";

import { useEffect, type MutableRefObject } from "react";

import {
  MAIL_EVENTS,
  type MailItemUpdatedEventDetail,
  type MailItemsRemovedEventDetail,
} from "./mail_events";
import { mark_view_stale } from "./email_list_cache";
import {
  compute_should_remove_from_view,
  destination_views_for_update,
  view_includes_archived,
} from "./view_membership";
import { DEFAULT_PAGE_SIZE } from "./email_list_helpers";

export { compute_should_remove_from_view } from "./view_membership";

import { add_app_state_listener } from "@/native/capacitor_bridge";
import { has_passphrase_in_memory } from "@/services/crypto/memory_key_store";
import { request_cache } from "@/services/api/request_cache";
import { forget_removed_ids } from "@/services/removed_items";
import { is_message_only_read } from "@/services/read_intent";
import { sync_client } from "@/services/sync_client";
import { is_resume_settling, subscribe_page_resume } from "@/lib/page_resume";
import { filter_locked_folder_emails } from "@/services/locked_folders";
import {
  CATCH_UP_WHILE_LIVE_MS,
  HIDDEN_CATCH_UP_MS,
  HIDDEN_CATCH_UP_WHILE_LIVE_MS,
} from "@/services/sync_timing";
import {
  mark_preload_stale,
  delete_preloaded_email,
} from "@/components/email/hooks/preload_cache_store";

interface UseEmailListEventsParams {
  current_view: string;
  is_mail_view: boolean;
  has_keys: boolean;
  auth_loading: boolean;
  is_completing_registration: boolean;
  page_size?: number;
  set_state: React.Dispatch<React.SetStateAction<EmailListState>>;
  fetch_page_ref: MutableRefObject<
    | ((
        page: number,
        limit: number,
        options?: FetchPageOptions,
      ) => Promise<boolean | undefined>)
    | null
  >;
  silent_fetch_ref: MutableRefObject<(() => Promise<void>) | null>;
  read_filter_ref?: MutableRefObject<ListFilter>;
  last_fetch_ref: MutableRefObject<{
    view: string;
    page: number;
    time: number;
  } | null>;
}

export function apply_item_update_to_rows(
  emails: InboxEmail[],
  detail: MailItemUpdatedEventDetail,
): { emails: InboxEmail[]; needs_refetch: boolean } {
  let needs_refetch = false;

  const next = emails.map((e) => {
    if (e.id === detail.id) {
      return {
        ...e,
        ...detail,
        is_read:
          detail.is_read === true && is_message_only_read(e.id)
            ? e.is_read
            : (detail.is_read ?? e.is_read),
        snoozed_until:
          detail.snoozed_until === undefined
            ? e.snoozed_until
            : (detail.snoozed_until ?? undefined),
      };
    }

    if (!e.grouped_email_ids?.includes(detail.id)) return e;

    const updates: Partial<InboxEmail> = {};

    if (detail.is_read === false) updates.is_read = false;
    if (detail.is_starred === true) updates.is_starred = true;
    if (detail.is_read === true || detail.is_starred === false) {
      needs_refetch = true;
    }

    return Object.keys(updates).length > 0 ? { ...e, ...updates } : e;
  });

  return { emails: next, needs_refetch };
}

export const ENTERED_VIEW_REFETCH_DELAY_MS = 60;
export const ENTERED_READ_FILTER_REFETCH_DELAY_MS = 1500;

const POLL_INTERVAL_MS = 60_000;
const LIVE_POLL_MS = CATCH_UP_WHILE_LIVE_MS - POLL_INTERVAL_MS / 2;
const HIDDEN_POLL_MS = HIDDEN_CATCH_UP_MS - POLL_INTERVAL_MS / 2;
const HIDDEN_LIVE_POLL_MS =
  HIDDEN_CATCH_UP_WHILE_LIVE_MS - POLL_INTERVAL_MS / 2;

function poll_gap_ms(page_hidden: boolean, socket_live: boolean): number {
  if (page_hidden) return socket_live ? HIDDEN_LIVE_POLL_MS : HIDDEN_POLL_MS;

  return socket_live ? LIVE_POLL_MS : 0;
}

export function removal_keeps_rows_in_view(
  action: string | undefined,
  current_view: string,
): boolean {
  return action === "archive" && view_includes_archived(current_view);
}

export function entered_current_view(
  emails: InboxEmail[],
  detail: MailItemUpdatedEventDetail,
  current_view: string,
): boolean {
  if (emails.some((e) => e.id === detail.id)) return false;
  if (row_contains_sibling(emails, detail.id)) return false;

  return destination_views_for_update(detail).includes(current_view);
}

export function row_contains_sibling(
  emails: InboxEmail[],
  id: string,
): boolean {
  return emails.some(
    (e) => e.id !== id && e.grouped_email_ids?.includes(id) === true,
  );
}

export function use_email_list_events({
  current_view,
  is_mail_view,
  has_keys,
  auth_loading,
  is_completing_registration,
  page_size = DEFAULT_PAGE_SIZE,
  set_state,
  fetch_page_ref,
  silent_fetch_ref,
  read_filter_ref,
  last_fetch_ref,
}: UseEmailListEventsParams): void {
  useEffect(() => {
    if (
      auth_loading ||
      !is_mail_view ||
      !has_keys ||
      is_completing_registration
    )
      return;
    if (has_passphrase_in_memory()) return;

    let cleaned_up = false;

    const on_auth_ready = () => {
      if (cleaned_up) return;
      fetch_page_ref.current?.(0, page_size);
    };

    window.addEventListener(MAIL_EVENTS.AUTH_READY, on_auth_ready);

    return () => {
      cleaned_up = true;
      window.removeEventListener(MAIL_EVENTS.AUTH_READY, on_auth_ready);
    };
  }, [
    auth_loading,
    has_keys,
    is_mail_view,
    is_completing_registration,
    fetch_page_ref,
    page_size,
  ]);

  useEffect(() => {
    if (!is_mail_view) return;

    let debounce_timer: ReturnType<typeof setTimeout> | null = null;

    const silent_handler = () => {
      if (has_keys && has_passphrase_in_memory()) {
        request_cache.invalidate("GET:/mail/v1/messages");
        mark_view_stale();
        if (debounce_timer) {
          clearTimeout(debounce_timer);
        }
        debounce_timer = setTimeout(() => {
          silent_fetch_ref.current?.();
        }, 150);
      }
    };

    const full_fetch_handler = () => {
      if (has_keys && has_passphrase_in_memory()) {
        request_cache.invalidate("GET:/mail/v1/messages");
        mark_view_stale();
        if (debounce_timer) {
          clearTimeout(debounce_timer);
        }
        debounce_timer = setTimeout(() => {
          fetch_page_ref.current?.(0, page_size);
        }, 150);
      }
    };

    const handle_auth_ready = () => {
      fetch_page_ref.current?.(0, page_size);
    };

    const folder_locked_handler = () => {
      set_state((prev) => {
        const visible = filter_locked_folder_emails(prev.emails);

        return visible.length === prev.emails.length
          ? prev
          : { ...prev, emails: visible };
      });
      full_fetch_handler();
    };

    const handle_soft_refresh = () => {
      if (has_keys && has_passphrase_in_memory()) {
        request_cache.invalidate("GET:/mail/v1/messages");
        mark_view_stale();
        if (debounce_timer) {
          clearTimeout(debounce_timer);
        }
        debounce_timer = setTimeout(() => {
          silent_fetch_ref.current?.();
        }, 150);
      }
    };

    const force_fetch_handler = () => {
      request_cache.invalidate("GET:/mail/v1/messages");
      mark_view_stale();
      mark_preload_stale();
      set_state((prev) =>
        prev.has_initial_load && prev.emails.length === 0
          ? { ...prev, has_initial_load: false }
          : prev,
      );
      if (debounce_timer) {
        clearTimeout(debounce_timer);
      }

      const run = fetch_page_ref.current?.(0, page_size, { force: true });

      if (run) report_refresh(run);
    };

    const can_refresh = () => has_keys && has_passphrase_in_memory();

    const maybe_revalidate = () => {
      if (document.visibilityState !== "visible" || !can_refresh()) {
        return;
      }
      const now = Date.now();
      const last = last_fetch_ref.current;

      if (last && now - last.time < 10_000) return;
      silent_fetch_ref.current?.();
    };

    let last_poll_at = Date.now();

    const poll_interval = window.setInterval(() => {
      const now = Date.now();
      const page_hidden = document.visibilityState !== "visible";

      if (!page_hidden && is_resume_settling()) return;
      const gap_ms = poll_gap_ms(page_hidden, sync_client.is_connected());

      if (gap_ms > 0) {
        const last_refresh = Math.max(
          last_poll_at,
          last_fetch_ref.current?.time ?? 0,
        );

        if (now - last_refresh < gap_ms) return;
      }

      last_poll_at = now;
      if (!page_hidden) {
        maybe_revalidate();
      } else if (can_refresh()) {
        silent_fetch_ref.current?.();
      }
    }, POLL_INTERVAL_MS);

    window.addEventListener(MAIL_EVENTS.MAIL_CHANGED, silent_handler);
    window.addEventListener(MAIL_EVENTS.MAIL_SOFT_REFRESH, handle_soft_refresh);
    window.addEventListener(MAIL_EVENTS.EMAIL_SENT, silent_handler);
    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, silent_handler);
    window.addEventListener(MAIL_EVENTS.INBOX_COUNT_GREW, silent_handler);
    window.addEventListener(MAIL_EVENTS.SNOOZED_CHANGED, silent_handler);
    window.addEventListener(MAIL_EVENTS.AUTH_READY, handle_auth_ready);
    window.addEventListener(MAIL_EVENTS.FOLDERS_CHANGED, full_fetch_handler);
    window.addEventListener(
      MAIL_EVENTS.PROTECTED_FOLDERS_READY,
      full_fetch_handler,
    );
    window.addEventListener(MAIL_EVENTS.REFRESH_REQUESTED, force_fetch_handler);
    window.addEventListener("astermail:folder-locked", folder_locked_handler);
    const unsubscribe_resume = subscribe_page_resume(maybe_revalidate);

    return () => {
      unsubscribe_resume();
      if (debounce_timer) {
        clearTimeout(debounce_timer);
      }
      window.clearInterval(poll_interval);
      window.removeEventListener(MAIL_EVENTS.MAIL_CHANGED, silent_handler);
      window.removeEventListener(
        MAIL_EVENTS.MAIL_SOFT_REFRESH,
        handle_soft_refresh,
      );
      window.removeEventListener(MAIL_EVENTS.EMAIL_SENT, silent_handler);
      window.removeEventListener(MAIL_EVENTS.EMAIL_RECEIVED, silent_handler);
      window.removeEventListener(MAIL_EVENTS.INBOX_COUNT_GREW, silent_handler);
      window.removeEventListener(MAIL_EVENTS.SNOOZED_CHANGED, silent_handler);
      window.removeEventListener(MAIL_EVENTS.AUTH_READY, handle_auth_ready);
      window.removeEventListener(
        MAIL_EVENTS.FOLDERS_CHANGED,
        full_fetch_handler,
      );
      window.removeEventListener(
        MAIL_EVENTS.PROTECTED_FOLDERS_READY,
        full_fetch_handler,
      );
      window.removeEventListener(
        MAIL_EVENTS.REFRESH_REQUESTED,
        force_fetch_handler,
      );
      window.removeEventListener(
        "astermail:folder-locked",
        folder_locked_handler,
      );
    };
  }, [
    has_keys,
    is_mail_view,
    fetch_page_ref,
    silent_fetch_ref,
    last_fetch_ref,
    set_state,
    page_size,
  ]);

  useEffect(() => {
    if (!is_mail_view) return;

    const remove_listener = add_app_state_listener((is_active) => {
      if (is_active && has_keys && has_passphrase_in_memory()) {
        const now = Date.now();
        const last = last_fetch_ref.current;

        if (last && now - last.time < 5_000) return;
        setTimeout(() => {
          silent_fetch_ref.current?.();
        }, 300);
      }
    });

    return remove_listener;
  }, [has_keys, is_mail_view, silent_fetch_ref, last_fetch_ref]);

  useEffect(() => {
    let refetch_timer: ReturnType<typeof setTimeout> | null = null;

    const schedule_silent_refetch = (
      delay_ms: number = ENTERED_VIEW_REFETCH_DELAY_MS,
    ) => {
      request_cache.invalidate("GET:/mail/v1/messages");
      mark_view_stale();
      if (refetch_timer) clearTimeout(refetch_timer);
      refetch_timer = setTimeout(() => {
        refetch_timer = null;
        request_cache.invalidate("GET:/mail/v1/messages");
        silent_fetch_ref.current?.();
      }, delay_ms);
    };

    const handle_item_update = (event: Event) => {
      const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

      mark_preload_stale(detail.id);

      if (compute_should_remove_from_view(detail, current_view)) {
        set_state((prev) => {
          const had_email = prev.emails.some((e) => e.id === detail.id);

          if (!had_email) {
            if (row_contains_sibling(prev.emails, detail.id)) {
              schedule_silent_refetch();
            }

            return prev;
          }

          return {
            ...prev,
            emails: prev.emails.filter((e) => e.id !== detail.id),
            total_messages: Math.max(0, prev.total_messages - 1),
          };
        });

        return;
      }

      set_state((prev) => {
        const { emails, needs_refetch } = apply_item_update_to_rows(
          prev.emails,
          detail,
        );

        const read_filter = read_filter_ref?.current ?? "all";
        const entered_read_filter =
          (read_filter === "read" || read_filter === "unread") &&
          detail.is_read === (read_filter === "read") &&
          !prev.emails.some((e) => e.id === detail.id);

        if (
          needs_refetch ||
          entered_current_view(prev.emails, detail, current_view)
        ) {
          schedule_silent_refetch();
        } else if (entered_read_filter) {
          schedule_silent_refetch(ENTERED_READ_FILTER_REFETCH_DELAY_MS);
        }

        return { ...prev, emails };
      });
    };

    const handle_items_removed = (event: Event) => {
      const detail = (event as CustomEvent<MailItemsRemovedEventDetail>).detail;

      if (removal_keeps_rows_in_view(detail.action, current_view)) {
        forget_removed_ids(detail.ids);

        return;
      }

      for (const id of detail.ids) {
        delete_preloaded_email(id);
      }

      const id_set = new Set(detail.ids);

      set_state((prev) => {
        const filtered = prev.emails.filter((e) => !id_set.has(e.id));
        const actually_removed = prev.emails.length - filtered.length;

        return {
          ...prev,
          emails: filtered,
          total_messages: Math.max(0, prev.total_messages - actually_removed),
        };
      });
    };

    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_item_update);
    window.addEventListener(
      MAIL_EVENTS.MAIL_ITEMS_REMOVED,
      handle_items_removed,
    );

    return () => {
      if (refetch_timer) clearTimeout(refetch_timer);
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        handle_item_update,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEMS_REMOVED,
        handle_items_removed,
      );
    };
  }, [current_view, set_state, silent_fetch_ref, read_filter_ref]);
}
