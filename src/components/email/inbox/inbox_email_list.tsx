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
import type { InboxEmail, EmailCategory } from "@/types/email";
import type { MailDateGroup, MailListGroupKey } from "@/lib/mail_date_groups";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  ArchiveBoxIcon,
  ArrowPathIcon,
  AtSymbolIcon,
  BellSnoozeIcon,
  ClockIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  FolderIcon,
  InboxIcon,
  LockClosedIcon,
  PaperAirplaneIcon,
  TagIcon,
  TrashIcon,
  WifiIcon,
} from "@heroicons/react/24/solid";

import {
  InboxEmailListItem,
  MailRowSkeletonList,
} from "@/components/email/inbox_email_list_item";
import { EmailContextMenuContent } from "@/components/email/email_context_menu";
import { MailDateGroupHeader } from "@/components/email/inbox/mail_date_group_header";
import { use_desktop_list_window } from "@/components/email/inbox/use_desktop_list_window";
import {
  is_compact_density,
  list_select_control_layout,
} from "@/lib/list_density";
import { ContextMenu, ContextMenuTrigger } from "@/components/ui/context_menu";
import { FolderPasswordModal } from "@/components/folders/folder_password_modal";
import type { TranslationKey } from "@/lib/i18n/types";

import {
  ListEmptyState,
  type ListEmptyIcon,
} from "@/components/common/list_empty_state";
import { use_i18n } from "@/lib/i18n/context";
import { use_spam_confirm } from "@/components/email/use_spam_confirm";
import { report_phishing_for_emails } from "@/components/email/viewer_shared/report_phishing";
import {
  preload_email_detail,
  is_preload_busy,
} from "@/components/email/hooks/use_email_detail";
import {
  press_control,
  use_press_prefetch,
} from "@/components/email/hooks/use_press_prefetch";
import {
  eager_preload_candidates,
  use_eager_preload,
} from "@/components/email/hooks/use_eager_preload";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_attachment_previews } from "@/hooks/use_attachment_previews";
import { ignore_error } from "@/lib/ignore_error";
import { MAIL_EVENTS, on_mail_event } from "@/hooks/mail_events";
import { cn, is_spam_reportable } from "@/lib/utils";
import { type ListToggleOptions } from "@/lib/list_click_selection";
import {
  build_selection_snapshot,
  empty_selection_snapshot,
  type SelectionSnapshot,
} from "@/components/email/inbox/selection_snapshot";

export const HOVER_PRELOAD_DELAY_MS = 220;
export const HOVER_PRELOAD_DWELL_MS = 500;
export const HOVER_PRELOAD_MAX_ATTEMPTS = 10;
export const HOVER_PRELOAD_REST_MS = 140;
const HOVER_PRELOAD_IDLE_TIMEOUT_MS = 1200;

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function request_idle(task: () => void): () => void {
  const idle_window = window as IdleWindow;

  if (typeof idle_window.requestIdleCallback === "function") {
    const handle = idle_window.requestIdleCallback(task, {
      timeout: HOVER_PRELOAD_IDLE_TIMEOUT_MS,
    });

    return () => idle_window.cancelIdleCallback?.(handle);
  }

  const timer = window.setTimeout(task, 0);

  return () => window.clearTimeout(timer);
}

export interface SelectionMenuScope {
  count: number;
  is_all_mode: boolean;
  has_unread: boolean;
  has_read: boolean;
  get_folder_status: (folder_id: string) => "all" | "some" | "none";
  get_tag_status: (tag_token: string) => "all" | "some" | "none";
  on_archive: () => void;
  on_delete: () => void;
  on_spam?: () => void;
  on_mark_read: () => void;
  on_mark_unread: () => void;
  on_restore: () => void;
  on_mark_not_spam: () => void;
  on_report_phishing?: () => void;
  on_move_to_inbox: () => void;
  on_snooze: (snooze_until: Date) => Promise<boolean | void>;
  on_custom_snooze: () => void;
  on_folder_toggle: (folder_id: string) => void;
  on_tag_toggle: (tag_token: string) => void;
  on_category_change?: (category: EmailCategory) => void;
}

export interface EmailListProps {
  pinned_emails: InboxEmail[];
  primary_emails: InboxEmail[];
  density: string;
  show_profile_pictures: boolean;
  show_email_preview: boolean;
  show_message_size?: boolean;
  show_thread_count?: boolean;
  on_toggle_select: (id: string, options?: ListToggleOptions) => void;
  on_select_only?: (id: string) => void;
  on_email_click: (id: string) => void;
  on_email_double_click?: (id: string) => void;
  current_view: string;
  folders: { id: string; name: string; color: string; depth?: number }[];
  tags: {
    tag_token: string;
    icon?: string | null;
    name: string;
    color: string;
    depth?: number;
  }[];
  on_reply: (email: InboxEmail) => void;
  on_reply_all?: (email: InboxEmail) => void;
  on_forward: (email: InboxEmail) => void;
  on_find_from_sender?: (email: InboxEmail) => void;
  on_open_in_new_window?: (email: InboxEmail) => void;
  on_toggle_read: (email: InboxEmail) => void;
  on_toggle_star: (email: InboxEmail) => void;
  on_toggle_pin: (email: InboxEmail) => void;
  on_snooze: (email: InboxEmail, snooze_until: Date) => Promise<boolean | void>;
  on_custom_snooze: (email: InboxEmail) => void;
  on_unsnooze: (email: InboxEmail) => Promise<void>;
  on_archive: (email: InboxEmail) => void;
  on_spam: (email: InboxEmail) => void;
  on_delete: (email: InboxEmail) => void;
  on_folder_toggle: (email: InboxEmail, folder_id: string) => void;
  on_tag_toggle: (email: InboxEmail, tag_token: string) => void;
  on_restore: (email: InboxEmail) => void;
  on_mark_not_spam: (email: InboxEmail) => void;
  on_move_to_inbox: (email: InboxEmail) => void;
  on_category_change?: (email: InboxEmail, category: EmailCategory) => void;
  categories_enabled?: boolean;
  selection_menu?: SelectionMenuScope | null;
  selected_email_id?: string | null;
  focused_email_id?: string | null;
  date_groups?: MailDateGroup<InboxEmail>[] | null;
  collapsed_date_groups?: ReadonlySet<MailListGroupKey>;
  on_toggle_date_group?: (group: MailListGroupKey) => void;
  windowed?: boolean;
  scroller?: HTMLElement | null;
}

type ListEntry =
  | { key: string; email: InboxEmail; group?: undefined }
  | {
      key: string;
      email?: undefined;
      group: MailListGroupKey;
      group_index: number;
      collapsed: boolean;
    };

export function EmailList({
  pinned_emails,
  primary_emails,
  density,
  show_profile_pictures,
  show_email_preview,
  show_message_size,
  show_thread_count,
  on_toggle_select,
  on_select_only,
  on_email_click,
  on_email_double_click,
  current_view,
  folders,
  tags,
  focused_email_id,
  on_reply,
  on_reply_all,
  on_forward,
  on_find_from_sender,
  on_open_in_new_window,
  on_toggle_read,
  on_toggle_star,
  on_toggle_pin,
  on_snooze,
  on_custom_snooze,
  on_unsnooze,
  on_archive,
  on_spam,
  on_delete,
  on_folder_toggle,
  on_tag_toggle,
  on_restore,
  on_mark_not_spam,
  on_move_to_inbox,
  on_category_change,
  categories_enabled,
  selection_menu,
  selected_email_id,
  date_groups,
  collapsed_date_groups,
  on_toggle_date_group,
  windowed = false,
  scroller = null,
}: EmailListProps): React.ReactElement {
  const { user } = use_auth();
  const { t: translate } = use_i18n();
  const { request_spam, spam_confirm_dialog } = use_spam_confirm();
  const { preferences } = use_preferences();
  const hover_timer_ref = useRef<number | null>(null);
  const last_pointer_move_ref = useRef(0);
  const last_preloaded_ref = useRef<string | null>(null);
  const cancel_idle_ref = useRef<(() => void) | null>(null);
  const [menu_email, set_menu_email] = useState<InboxEmail | null>(null);
  const close_time_ref = useRef(0);
  const hover_preload_ref = useRef<((email_id: string) => void) | null>(null);
  const cancel_hover_preload_ref = useRef<(() => void) | null>(null);
  const row_context_menu_ref = useRef<((email: InboxEmail) => void) | null>(
    null,
  );
  const closed_email_id_ref = useRef<string | null>(null);
  const menu_email_ref = useRef<InboxEmail | null>(null);
  const on_tag_toggle_ref = useRef(on_tag_toggle);

  on_tag_toggle_ref.current = on_tag_toggle;
  const on_folder_toggle_ref = useRef(on_folder_toggle);

  on_folder_toggle_ref.current = on_folder_toggle;
  const selection_menu_ref = useRef(selection_menu);

  selection_menu_ref.current = selection_menu;

  const all_emails = useMemo(
    () => [...pinned_emails, ...primary_emails],
    [pinned_emails, primary_emails],
  );

  const menu_email_id = menu_email?.id ?? null;
  const listed_menu_email = useMemo(
    () =>
      menu_email_id
        ? (all_emails.find((e) => e.id === menu_email_id) ?? null)
        : null,
    [all_emails, menu_email_id],
  );

  useEffect(() => {
    if (listed_menu_email) set_menu_email(listed_menu_email);
  }, [listed_menu_email]);

  useEffect(() => {
    if (!menu_email_id) return;

    return on_mail_event(MAIL_EVENTS.MAIL_ITEM_UPDATED, (detail) => {
      if (detail.id !== menu_email_id) return;
      set_menu_email((prev) =>
        prev && prev.id === detail.id
          ? {
              ...prev,
              ...(detail.is_read !== undefined && { is_read: detail.is_read }),
              ...(detail.is_starred !== undefined && {
                is_starred: detail.is_starred,
              }),
              ...(detail.is_pinned !== undefined && {
                is_pinned: detail.is_pinned,
              }),
            }
          : prev,
      );
    });
  }, [menu_email_id]);

  const live_menu_email = listed_menu_email ?? menu_email;

  menu_email_ref.current = live_menu_email;

  const menu_uses_selection =
    !!selection_menu && !!live_menu_email?.is_selected;

  const stable_on_tag_toggle = useCallback((tag_token: string) => {
    const scope = selection_menu_ref.current;

    if (scope && menu_email_ref.current?.is_selected) {
      scope.on_tag_toggle(tag_token);

      return;
    }

    if (menu_email_ref.current) {
      on_tag_toggle_ref.current(menu_email_ref.current, tag_token);
    }
  }, []);

  const stable_on_folder_toggle = useCallback((folder_id: string) => {
    const scope = selection_menu_ref.current;

    if (scope && menu_email_ref.current?.is_selected) {
      scope.on_folder_toggle(folder_id);

      return;
    }

    if (menu_email_ref.current) {
      on_folder_toggle_ref.current(menu_email_ref.current, folder_id);
    }
  }, []);

  const menu_tags = useMemo(() => {
    if (!live_menu_email) return [];

    if (menu_uses_selection && selection_menu) {
      return tags.map((t) => ({
        ...t,
        is_assigned: selection_menu.get_tag_status(t.tag_token) === "all",
      }));
    }

    return tags.map((t) => ({
      ...t,
      is_assigned:
        live_menu_email.tags?.some((et) => et.id === t.tag_token) || false,
    }));
  }, [tags, live_menu_email, menu_uses_selection, selection_menu]);

  const menu_folders = useMemo(() => {
    if (!menu_uses_selection || !selection_menu) return folders;

    return folders.map((f) => ({
      ...f,
      is_assigned: selection_menu.get_folder_status(f.id) === "all",
    }));
  }, [folders, menu_uses_selection, selection_menu]);

  const opened_anchor_ref = useRef<string | null>(null);
  const on_email_click_ref = useRef(on_email_click);

  on_email_click_ref.current = on_email_click;

  const handle_row_open = useCallback((id: string) => {
    opened_anchor_ref.current = id;
    on_email_click_ref.current(id);
  }, []);
  const on_email_double_click_ref = useRef(on_email_double_click);

  on_email_double_click_ref.current = on_email_double_click;

  const handle_row_open_full = useCallback((id: string) => {
    on_email_double_click_ref.current?.(id);
  }, []);
  const auto_selected_id_ref = useRef<string | null>(null);
  const menu_action_taken_ref = useRef(false);
  const on_toggle_select_ref = useRef(on_toggle_select);

  on_toggle_select_ref.current = on_toggle_select;

  const handle_row_toggle = useCallback(
    (id: string, options?: ListToggleOptions) => {
      const opened_anchor = opened_anchor_ref.current;

      opened_anchor_ref.current = null;
      if (options?.range && opened_anchor) {
        on_toggle_select_ref.current(id, {
          ...options,
          anchor_id: opened_anchor,
        });

        return;
      }
      on_toggle_select_ref.current(id, options);
    },
    [],
  );

  const handle_menu_open_change = useCallback((open: boolean) => {
    if (!open) {
      close_time_ref.current = Date.now();
      closed_email_id_ref.current = menu_email_ref.current?.id ?? null;

      const auto_id = auto_selected_id_ref.current;

      if (menu_action_taken_ref.current && auto_id) {
        on_toggle_select_ref.current(auto_id);
      }

      auto_selected_id_ref.current = null;
      menu_action_taken_ref.current = false;
    }
  }, []);

  const run_menu_action = useCallback(
    <T extends unknown[], R>(action: (...action_args: T) => R) =>
      (...action_args: T): R => {
        menu_action_taken_ref.current = true;

        return action(...action_args);
      },
    [],
  );

  const handle_row_click_capture = useCallback((e: React.MouseEvent) => {
    if (e.detail !== 0 && Date.now() - close_time_ref.current < 300) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  const handle_trigger_context_menu = useCallback((e: React.MouseEvent) => {
    if (
      Date.now() - close_time_ref.current < 300 &&
      menu_email_ref.current?.id === closed_email_id_ref.current
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);
  const attachment_previews = use_attachment_previews(
    all_emails,
    !preferences.low_network_mode,
  );

  const is_special_view =
    current_view === "drafts" || current_view === "scheduled";

  const eager_preload_ids = useMemo(
    () => eager_preload_candidates(all_emails),
    [all_emails],
  );

  use_eager_preload({
    email_ids: eager_preload_ids,
    enabled: !preferences.low_network_mode && !is_special_view,
    user_email: user?.email,
    conversation_grouping: preferences.conversation_grouping !== false,
  });

  const handle_hover_preload = useCallback(
    (email_id: string) => {
      if (preferences.low_network_mode) return;
      if (is_special_view) return;
      if (last_preloaded_ref.current === email_id) return;

      if (hover_timer_ref.current !== null) {
        window.clearTimeout(hover_timer_ref.current);
      }

      let attempts = 0;
      const ready_at = Date.now() + HOVER_PRELOAD_DWELL_MS;

      const start = (delay_ms: number) => {
        hover_timer_ref.current = window.setTimeout(() => {
          hover_timer_ref.current = null;

          const moved_ago = performance.now() - last_pointer_move_ref.current;

          if (moved_ago < HOVER_PRELOAD_REST_MS) {
            start(HOVER_PRELOAD_REST_MS - moved_ago);

            return;
          }

          attempts += 1;
          if (is_preload_busy() && attempts < HOVER_PRELOAD_MAX_ATTEMPTS) {
            start(HOVER_PRELOAD_DELAY_MS);

            return;
          }

          cancel_idle_ref.current = request_idle(() => {
            cancel_idle_ref.current = null;
            last_preloaded_ref.current = email_id;
            preload_email_detail(
              email_id,
              user?.email,
              false,
              preferences.conversation_grouping !== false,
              {
                ready_at,
                is_wanted: () => hovered_row_ref.current === email_id,
              },
            ).catch((caught) =>
              ignore_error(
                "components/email/inbox/inbox_email_list:start",
                caught,
              ),
            );
          });
        }, delay_ms);
      };

      start(HOVER_PRELOAD_DELAY_MS);
    },
    [
      user?.email,
      is_special_view,
      preferences.conversation_grouping,
      preferences.low_network_mode,
    ],
  );

  const cancel_hover_preload = useCallback(() => {
    last_preloaded_ref.current = null;

    if (hover_timer_ref.current !== null) {
      window.clearTimeout(hover_timer_ref.current);
      hover_timer_ref.current = null;
    }

    if (cancel_idle_ref.current !== null) {
      cancel_idle_ref.current();
      cancel_idle_ref.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cancel_hover_preload();
    };
  }, [cancel_hover_preload]);
  hover_preload_ref.current = handle_hover_preload;
  cancel_hover_preload_ref.current = cancel_hover_preload;

  const show_hover_actions = !is_special_view;

  const selection_ref = useRef<SelectionSnapshot>(empty_selection_snapshot);

  selection_ref.current = useMemo(
    () => build_selection_snapshot(all_emails),
    [all_emails],
  );

  const handle_row_context_menu = (email: InboxEmail) => {
    set_menu_email(email);
    menu_email_ref.current = email;
    menu_action_taken_ref.current = false;

    if (email.is_selected || selection_menu) {
      auto_selected_id_ref.current = null;

      return;
    }

    auto_selected_id_ref.current = email.id;

    if (on_select_only) {
      on_select_only(email.id);
    } else {
      on_toggle_select(email.id);
    }
  };

  row_context_menu_ref.current = handle_row_context_menu;

  const hover_archive = show_hover_actions ? on_archive : undefined;
  const hover_delete = show_hover_actions ? on_delete : undefined;
  const hover_mark_not_spam = show_hover_actions ? on_mark_not_spam : undefined;
  const hover_move_to_inbox = show_hover_actions ? on_move_to_inbox : undefined;
  const hover_restore = show_hover_actions ? on_restore : undefined;
  const hover_spam = show_hover_actions ? on_spam : undefined;
  const hover_toggle_read = show_hover_actions ? on_toggle_read : undefined;
  const hover_toggle_star = show_hover_actions ? on_toggle_star : undefined;

  const email_by_id = useMemo(() => {
    const map = new Map<string, InboxEmail>();

    for (const email of all_emails) map.set(email.id, email);

    return map;
  }, [all_emails]);

  const email_by_id_ref = useRef(email_by_id);

  email_by_id_ref.current = email_by_id;

  const hovered_row_ref = useRef<string | null>(null);

  const row_id_from_event = (
    e: React.SyntheticEvent<Element, Event>,
  ): string | null => {
    const target = e.target as HTMLElement | null;
    const row = target?.closest?.("[data-row-email-id]") as HTMLElement | null;

    return row?.dataset["rowEmailId"] ?? null;
  };

  const enter_row = useCallback((id: string | null) => {
    if (id === hovered_row_ref.current) return;

    hovered_row_ref.current = id;

    if (id === null) {
      cancel_hover_preload_ref.current?.();

      return;
    }

    hover_preload_ref.current?.(id);
  }, []);

  const leave_row = useCallback((next: Node | null) => {
    if (next instanceof HTMLElement && next.closest("[data-row-email-id]")) {
      return;
    }

    if (hovered_row_ref.current === null) return;

    hovered_row_ref.current = null;
    cancel_hover_preload_ref.current?.();
  }, []);

  const handle_list_mouse_over = useCallback(
    (e: React.MouseEvent) => {
      enter_row(row_id_from_event(e));
    },
    [enter_row],
  );

  const handle_list_mouse_out = useCallback(
    (e: React.MouseEvent) => {
      leave_row(e.relatedTarget as Node | null);
    },
    [leave_row],
  );

  const handle_list_focus = useCallback(
    (e: React.FocusEvent) => {
      enter_row(row_id_from_event(e));
    },
    [enter_row],
  );

  const handle_list_blur = useCallback(
    (e: React.FocusEvent) => {
      leave_row(e.relatedTarget as Node | null);
    },
    [leave_row],
  );

  const handle_list_context_menu = useCallback((e: React.MouseEvent) => {
    const id = row_id_from_event(e);

    if (id === null) return;

    const email = email_by_id_ref.current.get(id);

    if (email) row_context_menu_ref.current?.(email);
  }, []);

  const press_prefetch = use_press_prefetch({
    conversation_grouping: preferences.conversation_grouping !== false,
    resolve_id: (e) => {
      if (preferences.low_network_mode || is_special_view) return null;
      if (Date.now() - close_time_ref.current < 300) return null;

      const row = press_control(e.target)?.parentElement;
      const id = row?.dataset["rowEmailId"];

      if (!id || id === selected_email_id) return null;

      const email = email_by_id_ref.current.get(id);

      if (!email) return null;
      if (email.item_type === "draft" || email.item_type === "scheduled") {
        return null;
      }

      return id;
    },
  });

  const handle_list_pointer_move = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") {
      last_pointer_move_ref.current = performance.now();
    }
    press_prefetch.onPointerMove(e);
  };

  const first_row_id = (pinned_emails[0] ?? primary_emails[0])?.id;
  const last_row_id = (primary_emails.at(-1) ?? pinned_emails.at(-1))?.id;
  const grouped = Boolean(date_groups && on_toggle_date_group);
  const first_row_under_header = grouped && pinned_emails.length === 0;
  const date_group_avatar_slot_px =
    show_profile_pictures !== false
      ? list_select_control_layout(
          is_compact_density(density, preferences.compact_mode ?? false),
          true,
        ).slot_px
      : null;

  const render_email_item = (email: InboxEmail) => (
    <InboxEmailListItem
      attachment_previews={attachment_previews.get(email.id)}
      className={cn(
        email.id === first_row_id &&
          !first_row_under_header &&
          "border-t-transparent",
        email.id === last_row_id && "border-b",
      )}
      current_view={current_view}
      density={density}
      email={email}
      is_active={email.id === selected_email_id}
      is_focused={email.id === focused_email_id}
      on_archive={hover_archive}
      on_delete={hover_delete}
      on_email_click={handle_row_open}
      on_email_double_click={
        on_email_double_click ? handle_row_open_full : undefined
      }
      on_mark_not_spam={hover_mark_not_spam}
      on_move_to_inbox={hover_move_to_inbox}
      on_restore={hover_restore}
      on_spam={hover_spam}
      on_toggle_read={hover_toggle_read}
      on_toggle_select={handle_row_toggle}
      on_toggle_star={hover_toggle_star}
      selection={selection_ref}
      show_email_preview={show_email_preview}
      show_message_size={show_message_size}
      show_profile_pictures={show_profile_pictures}
      show_thread_count={show_thread_count}
    />
  );

  const entries = useMemo<ListEntry[]>(() => {
    const pinned: ListEntry[] = pinned_emails.map((email) => ({
      key: email.id,
      email,
    }));

    if (!date_groups || !on_toggle_date_group) {
      return [
        ...pinned,
        ...primary_emails.map((email) => ({ key: email.id, email })),
      ];
    }

    return [
      ...pinned,
      ...date_groups.flatMap((group, group_index): ListEntry[] => {
        const collapsed = collapsed_date_groups?.has(group.key) === true;
        const header: ListEntry = {
          key: `date-group-${group.key}`,
          group: group.key,
          group_index,
          collapsed,
        };

        return collapsed
          ? [header]
          : [header, ...group.items.map((email) => ({ key: email.id, email }))];
      }),
    ];
  }, [
    pinned_emails,
    primary_emails,
    date_groups,
    collapsed_date_groups,
    on_toggle_date_group,
  ]);
  const desktop_window = use_desktop_list_window({
    entries_count: entries.length,
    scroller,
    enabled: windowed,
    reset_key: current_view,
  });
  const list_window = {
    ...desktop_window.window,
    windowing: desktop_window.windowing,
  };
  const entries_ref = useRef(entries);
  const reveal_ref = useRef(desktop_window.reveal);
  const previous_selection = useRef<string | null>(null);

  entries_ref.current = entries;
  reveal_ref.current = desktop_window.reveal;

  useEffect(() => {
    const opening = selected_email_id !== previous_selection.current;

    previous_selection.current = selected_email_id ?? null;
    if (!desktop_window.windowing) return;
    const targets = opening
      ? [selected_email_id, focused_email_id]
      : [focused_email_id, selected_email_id];

    for (const id of targets) {
      if (!id) continue;
      const index = entries_ref.current.findIndex(
        (entry) => entry.email?.id === id,
      );

      if (index >= 0) {
        reveal_ref.current(index);

        return;
      }
    }
  }, [focused_email_id, selected_email_id, desktop_window.windowing]);

  const render_entry = (entry: ListEntry, index: number) => {
    const measure = list_window.windowing
      ? desktop_window.measure_ref(index)
      : undefined;

    if (entry.email) {
      return (
        <div key={entry.key} ref={measure} data-row-email-id={entry.email.id}>
          {render_email_item(entry.email)}
        </div>
      );
    }

    const group_items =
      date_groups?.[entry.group_index]?.items ?? ([] as InboxEmail[]);
    const header = (
      <MailDateGroupHeader
        key={entry.key}
        avatar_slot_px={date_group_avatar_slot_px}
        collapsed={entry.collapsed}
        first_row_unread={
          !entry.collapsed && group_items.length > 0 && !group_items[0].is_read
        }
        group={entry.group}
        is_first={entry.group_index === 0 && pinned_emails.length === 0}
        label={date_groups?.[entry.group_index]?.label}
        on_toggle={on_toggle_date_group!}
        variant="desktop"
      />
    );

    return measure ? (
      <div key={entry.key} ref={measure}>
        {header}
      </div>
    ) : (
      header
    );
  };

  const request_phishing_report = (perform: () => void, in_spam: boolean) =>
    request_spam(perform, in_spam);

  return (
    <>
      <ContextMenu modal={false} onOpenChange={handle_menu_open_change}>
        <ContextMenuTrigger asChild onContextMenu={handle_trigger_context_menu}>
          <div
            className="@container/mail-list flex min-w-0 flex-col"
            onBlur={handle_list_blur}
            onClickCapture={handle_row_click_capture}
            onContextMenu={handle_list_context_menu}
            onFocus={handle_list_focus}
            onMouseOut={handle_list_mouse_out}
            onMouseOver={handle_list_mouse_over}
            onPointerCancel={press_prefetch.onPointerCancel}
            onPointerDownCapture={() => {
              close_time_ref.current = 0;
            }}
            onPointerDown={press_prefetch.onPointerDown}
            onPointerMove={handle_list_pointer_move}
            onPointerUp={press_prefetch.onPointerUp}
          >
            {list_window.windowing && (
              <div
                ref={desktop_window.anchor_ref}
                data-list-spacer=""
                style={{ height: list_window.top_pad }}
              />
            )}
            {entries
              .slice(list_window.start, list_window.end)
              .map((entry, offset) =>
                render_entry(entry, list_window.start + offset),
              )}
            {list_window.windowing && list_window.bottom_pad > 0 && (
              <div
                data-list-spacer=""
                style={{ height: list_window.bottom_pad }}
              />
            )}
          </div>
        </ContextMenuTrigger>

        {live_menu_email && (
          <EmailContextMenuContent
            key={live_menu_email.id}
            categories_enabled={categories_enabled}
            current_view={current_view}
            email={live_menu_email}
            folders={menu_folders}
            on_archive={run_menu_action(() =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_archive()
                : on_archive(live_menu_email),
            )}
            on_category_change={
              menu_uses_selection && selection_menu
                ? selection_menu.on_category_change
                  ? run_menu_action((category: EmailCategory) =>
                      selection_menu.on_category_change?.(category),
                    )
                  : undefined
                : on_category_change
                  ? run_menu_action((category: EmailCategory) =>
                      on_category_change(live_menu_email, category),
                    )
                  : undefined
            }
            on_custom_snooze={run_menu_action(() =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_custom_snooze()
                : on_custom_snooze(live_menu_email),
            )}
            on_delete={run_menu_action(() =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_delete()
                : on_delete(live_menu_email),
            )}
            on_find_from_sender={
              on_find_from_sender
                ? run_menu_action(() => on_find_from_sender(live_menu_email))
                : undefined
            }
            on_folder_toggle={run_menu_action(stable_on_folder_toggle)}
            on_forward={run_menu_action(() => on_forward(live_menu_email))}
            on_mark_not_spam={run_menu_action(() =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_mark_not_spam()
                : on_mark_not_spam(live_menu_email),
            )}
            on_mark_read={
              menu_uses_selection && selection_menu
                ? run_menu_action(() => selection_menu.on_mark_read())
                : undefined
            }
            on_mark_unread={
              menu_uses_selection && selection_menu
                ? run_menu_action(() => selection_menu.on_mark_unread())
                : undefined
            }
            on_move_to_inbox={run_menu_action(() =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_move_to_inbox()
                : on_move_to_inbox(live_menu_email),
            )}
            on_open_in_new_window={
              on_open_in_new_window
                ? run_menu_action(() => on_open_in_new_window(live_menu_email))
                : undefined
            }
            on_reply={run_menu_action(() => on_reply(live_menu_email))}
            on_reply_all={
              on_reply_all
                ? run_menu_action(() => on_reply_all(live_menu_email))
                : undefined
            }
            on_restore={run_menu_action(() =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_restore()
                : on_restore(live_menu_email),
            )}
            on_snooze={run_menu_action((snooze_until: Date) =>
              menu_uses_selection && selection_menu
                ? selection_menu.on_snooze(snooze_until)
                : on_snooze(live_menu_email, snooze_until),
            )}
            on_spam={
              (
                menu_uses_selection && selection_menu
                  ? selection_menu.on_spam
                  : is_spam_reportable(live_menu_email)
              )
                ? run_menu_action(() =>
                    menu_uses_selection && selection_menu
                      ? selection_menu.on_spam?.()
                      : on_spam(live_menu_email),
                  )
                : undefined
            }
            on_report_phishing={
              menu_uses_selection && selection_menu
                ? selection_menu.on_report_phishing
                  ? run_menu_action(() =>
                      request_phishing_report(
                        () => selection_menu.on_report_phishing?.(),
                        current_view === "spam",
                      ),
                    )
                  : undefined
                : !is_spam_reportable(live_menu_email)
                  ? undefined
                  : run_menu_action(() => {
                      const in_spam =
                        current_view === "spam" ||
                        live_menu_email.is_spam === true;

                      request_phishing_report(
                        () =>
                          void report_phishing_for_emails(
                            [live_menu_email],
                            in_spam,
                            translate,
                          ),
                        in_spam,
                      );
                    })
            }
            on_tag_toggle={run_menu_action(stable_on_tag_toggle)}
            on_toggle_pin={run_menu_action(() =>
              on_toggle_pin(live_menu_email),
            )}
            on_toggle_read={run_menu_action(() =>
              on_toggle_read(live_menu_email),
            )}
            on_unsnooze={run_menu_action(() => on_unsnooze(live_menu_email))}
            selection={
              menu_uses_selection && selection_menu
                ? {
                    count: selection_menu.count,
                    is_all_mode: selection_menu.is_all_mode,
                    has_unread: selection_menu.has_unread,
                    has_read: selection_menu.has_read,
                  }
                : undefined
            }
            tags={menu_tags}
          />
        )}
      </ContextMenu>
      {spam_confirm_dialog}
    </>
  );
}

export function LoadingState(): React.ReactElement {
  return <MailRowSkeletonList first_row_class_name="border-t-transparent" />;
}

interface EmptyStateProps {
  current_view: string;
  view_name?: string;
  icon_color?: string;
  view_icon?: ListEmptyIcon;
  user_email: string | undefined;
  has_load_error?: boolean;
  on_retry?: () => void;
}

type EmptyCopy = [ListEmptyIcon, TranslationKey, TranslationKey];

const VIEW_EMPTY_COPY: Readonly<Record<string, EmptyCopy>> = {
  inbox: [InboxIcon, "mail.empty_inbox_title", "mail.empty_inbox_subtitle"],
  sent: [
    PaperAirplaneIcon,
    "mail.empty_sent_title",
    "mail.empty_sent_subtitle",
  ],
  scheduled: [
    ClockIcon,
    "mail.empty_scheduled_title",
    "mail.empty_scheduled_subtitle",
  ],
  drafts: [
    DocumentTextIcon,
    "mail.empty_drafts_title",
    "mail.empty_drafts_subtitle",
  ],
  starred: [
    StarIcon,
    "mail.empty_starred_title",
    "mail.empty_starred_subtitle",
  ],
  archive: [
    ArchiveBoxIcon,
    "mail.empty_archive_title",
    "mail.archive_subtitle",
  ],
  spam: [
    ExclamationTriangleIcon,
    "mail.empty_spam_title",
    "mail.empty_spam_subtitle",
  ],
  trash: [TrashIcon, "mail.empty_trash_title", "mail.trash_subtitle"],
  snoozed: [
    BellSnoozeIcon,
    "mail.empty_snoozed_title",
    "mail.empty_snoozed_subtitle",
  ],
  all: [EnvelopeIcon, "mail.empty_all_title", "mail.empty_all_subtitle"],
};

const PREFIX_EMPTY_COPY: ReadonlyArray<[string, EmptyCopy]> = [
  [
    "folder-",
    [FolderIcon, "mail.empty_folder_title", "mail.empty_folder_subtitle"],
  ],
  ["tag-", [TagIcon, "mail.empty_tag_title", "mail.empty_tag_subtitle"]],
  [
    "alias-",
    [AtSymbolIcon, "mail.empty_alias_title", "mail.empty_alias_subtitle"],
  ],
];

const DEFAULT_EMPTY_COPY: EmptyCopy = [
  EnvelopeIcon,
  "mail.no_messages",
  "mail.empty_default_subtitle",
];

function empty_copy_for(view: string): EmptyCopy {
  return (
    VIEW_EMPTY_COPY[view || "inbox"] ??
    PREFIX_EMPTY_COPY.find(([prefix]) => view.startsWith(prefix))?.[1] ??
    DEFAULT_EMPTY_COPY
  );
}

export function EmptyState({
  current_view,
  view_name,
  icon_color,
  view_icon,
  user_email,
  has_load_error,
  on_retry,
}: EmptyStateProps): React.ReactElement {
  const { t } = use_i18n();

  if (has_load_error) {
    return (
      <ListEmptyState
        actions={
          on_retry
            ? [
                {
                  label: t("common.retry"),
                  on_click: on_retry,
                  icon: ArrowPathIcon,
                },
              ]
            : []
        }
        description={t("errors.connection_failed")}
        icon={WifiIcon}
        testid="list-error-state"
        title={t("mail.list_load_failed_title")}
      />
    );
  }

  const [icon, title_key, subtitle_key] = empty_copy_for(current_view);
  const is_inbox = current_view === "inbox" || current_view === "";

  return (
    <ListEmptyState
      caption={is_inbox ? user_email : undefined}
      description={t(subtitle_key)}
      icon={view_icon ?? icon}
      icon_color={icon_color}
      title={
        view_name
          ? t(
              current_view.startsWith("folder-")
                ? "mail.empty_folder_named_title"
                : current_view.startsWith("alias-")
                  ? "mail.empty_alias_named_title"
                  : "mail.empty_tag_named_title",
              { name: view_name },
            )
          : t(title_key)
      }
    />
  );
}

interface LockedFolderStateProps {
  folder_id: string;
  folder_name: string;
}

export function FolderNotFoundState(): React.ReactElement {
  const { t } = use_i18n();

  return (
    <ListEmptyState
      description={t("mail.folder_not_found_subtitle")}
      icon={FolderIcon}
      title={t("mail.folder_not_found_title")}
    />
  );
}

export function TagNotFoundState(): React.ReactElement {
  const { t } = use_i18n();

  return (
    <ListEmptyState
      description={t("mail.tag_not_found_subtitle")}
      icon={TagIcon}
      title={t("mail.tag_not_found_title")}
    />
  );
}

export function LockedFolderState({
  folder_id,
  folder_name,
}: LockedFolderStateProps): React.ReactElement {
  const { t } = use_i18n();
  const [show_unlock_modal, set_show_unlock_modal] = useState(false);

  return (
    <ListEmptyState
      actions={[
        {
          label: t("settings.unlock_folder"),
          on_click: () => set_show_unlock_modal(true),
          icon: LockClosedIcon,
          primary: true,
        },
      ]}
      description={t("mail.enter_password_to_access", { folder: folder_name })}
      icon={LockClosedIcon}
      title={t("mail.folder_locked_title")}
    >
      <FolderPasswordModal
        folder_id={folder_id}
        folder_name={folder_name}
        is_open={show_unlock_modal}
        mode="unlock"
        on_close={() => set_show_unlock_modal(false)}
      />
    </ListEmptyState>
  );
}
