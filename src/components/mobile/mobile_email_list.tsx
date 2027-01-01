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
import type { NamedViewEmpty } from "@/components/email/inbox/named_view_empty";
import type { InboxEmail } from "@/types/email";
import type { MailDateGroup, MailListGroupKey } from "@/lib/mail_date_groups";

import {
  memo,
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronUpIcon,
  ShieldExclamationIcon,
  InboxIcon,
  PaperAirplaneIcon,
  PencilSquareIcon,
  ArchiveBoxArrowDownIcon,
  TrashIcon,
  ClockIcon,
  FolderIcon,
  TagIcon,
  EnvelopeIcon,
  StarIcon,
  ArrowPathIcon,
  WifiIcon,
} from "@heroicons/react/24/solid";

import { Skeleton } from "@/components/ui/skeleton";
import { use_settled_empty_state } from "@/components/email/inbox/use_settled_empty_state";
import { use_removal_emptied } from "@/components/email/inbox/use_removal_emptied";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { Spinner } from "@/components/ui/spinner";
import { ListEmptyState } from "@/components/common/list_empty_state";
import { MobileEmailRow } from "@/components/mobile/mobile_email_row";
import { MailDateGroupHeader } from "@/components/email/inbox/mail_date_group_header";
import { use_preferences_optional } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { FilterEmptyState } from "@/components/email/inbox/filter_empty_state";
import { haptic_impact } from "@/native/haptic_feedback";
import { use_platform } from "@/hooks/use_platform";
import { should_prefetch_on_scroll } from "@/lib/scroll_prefetch";
import {
  average_measured_height,
  compute_mobile_list_window,
  full_list_window,
  MOBILE_WINDOW_MIN_ROWS,
  type MobileListWindow,
  viewport_fill_wanted,
} from "@/components/mobile/list_window";

const DRAG_DIRECTION_PX = 10;
const COMPOSE_BUTTON_CLEARANCE_PX = 96;

interface MobileEmailListProps {
  emails: InboxEmail[];
  pinned_emails?: InboxEmail[];
  is_loading: boolean;
  is_loading_more?: boolean;
  has_initial_load?: boolean;
  has_more?: boolean;
  has_load_error?: boolean;
  list_filtered?: boolean;
  fill_reset_key?: string;
  scroll_key?: string;
  current_view: string;
  filter_active?: boolean;
  on_clear_filter?: () => void;
  on_email_press: (id: string) => void;
  on_long_press: (id: string) => void;
  on_load_more: () => void;
  on_toggle_star?: (email: InboxEmail) => void;
  on_archive?: (email: InboxEmail) => void;
  on_delete?: (email: InboxEmail) => void;
  on_snooze?: (email: InboxEmail) => void;
  on_toggle_read?: (email: InboxEmail) => void;
  on_mark_spam?: (email: InboxEmail) => void;
  on_move_to_folder?: (email: InboxEmail) => void;
  swipe_left_action?: string;
  swipe_right_action?: string;
  selection_mode?: boolean;
  selected_ids?: Set<string>;
  on_drag_select?: (id: string) => void;
  on_refresh?: () => void;
  is_refreshing?: boolean;
  date_groups?: MailDateGroup<InboxEmail>[] | null;
  collapsed_date_groups?: ReadonlySet<MailListGroupKey>;
  on_toggle_date_group?: (group: MailListGroupKey) => void;
  named_empty?: NamedViewEmpty;
  footer?: React.ReactNode;
}

type HeroIcon = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.SVGProps<SVGSVGElement>> & {
    title?: string;
    titleId?: string;
  } & React.RefAttributes<SVGSVGElement>
>;

const EMPTY_ICONS: Record<string, { icon: HeroIcon; color: string }> = {
  inbox: { icon: InboxIcon, color: "text-txt-muted" },
  all: { icon: EnvelopeIcon, color: "text-txt-muted" },
  starred: { icon: StarIcon, color: "text-txt-muted" },
  sent: { icon: PaperAirplaneIcon, color: "text-txt-muted" },
  drafts: { icon: PencilSquareIcon, color: "text-txt-muted" },
  scheduled: { icon: ClockIcon, color: "text-txt-muted" },
  snoozed: { icon: ClockIcon, color: "text-txt-muted" },
  archive: { icon: ArchiveBoxArrowDownIcon, color: "text-txt-muted" },
  trash: { icon: TrashIcon, color: "text-txt-muted" },
  spam: { icon: ShieldExclamationIcon, color: "text-txt-muted" },
};

function get_empty_icon(view: string): { icon: HeroIcon; color: string } {
  if (view.startsWith("folder-") || view.startsWith("folder:"))
    return { icon: FolderIcon, color: "text-txt-muted" };
  if (view.startsWith("tag-") || view.startsWith("tag:"))
    return { icon: TagIcon, color: "text-txt-muted" };

  return EMPTY_ICONS[view] ?? { icon: EnvelopeIcon, color: "text-txt-muted" };
}

function get_empty_text(
  view: string,
  t: (key: string) => string,
): { title: string; subtitle: string } {
  if (view.startsWith("folder-") || view.startsWith("folder:"))
    return {
      title: t("mail.empty_folder_title"),
      subtitle: t("mail.empty_folder_subtitle"),
    };
  if (view.startsWith("tag-") || view.startsWith("tag:"))
    return {
      title: t("mail.empty_tag_title"),
      subtitle: t("mail.empty_tag_subtitle"),
    };

  const VIEW_EMPTY: Record<string, { title: string; subtitle: string }> = {
    inbox: {
      title: t("mail.empty_inbox_title"),
      subtitle: t("mail.empty_inbox_subtitle"),
    },
    sent: {
      title: t("mail.empty_sent_title"),
      subtitle: t("mail.empty_sent_subtitle"),
    },
    drafts: {
      title: t("mail.empty_drafts_title"),
      subtitle: t("mail.empty_drafts_subtitle"),
    },
    starred: {
      title: t("mail.empty_starred_title"),
      subtitle: t("mail.empty_starred_subtitle"),
    },
    scheduled: {
      title: t("mail.no_messages"),
      subtitle: t("mail.empty_default_subtitle"),
    },
    snoozed: {
      title: t("mail.empty_snoozed_title"),
      subtitle: t("mail.empty_snoozed_subtitle"),
    },
    archive: {
      title: t("mail.empty_archive_title"),
      subtitle: t("mail.empty_default_subtitle"),
    },
    spam: {
      title: t("mail.empty_spam_title"),
      subtitle: t("mail.empty_spam_subtitle"),
    },
    trash: {
      title: t("mail.empty_trash_title"),
      subtitle: t("mail.empty_default_subtitle"),
    },
    all: {
      title: t("mail.no_messages"),
      subtitle: t("mail.empty_default_subtitle"),
    },
  };

  return (
    VIEW_EMPTY[view] ?? {
      title: t("mail.no_messages"),
      subtitle: t("mail.empty_default_subtitle"),
    }
  );
}

const MOBILE_AVATAR_SLOT_PX = 40;

const list_scroll_positions = new Map<string, number>();

interface MobileListEntry {
  key: string;
  email?: InboxEmail;
  group?: MailListGroupKey;
  group_label?: string;
}

export const MobileEmailList = memo(function MobileEmailList({
  emails,
  pinned_emails,
  is_loading,
  is_loading_more,
  has_initial_load = true,
  has_more,
  has_load_error,
  list_filtered = false,
  fill_reset_key = "",
  current_view,
  named_empty,
  scroll_key,
  filter_active,
  on_clear_filter,
  on_email_press,
  on_long_press,
  on_load_more,
  on_toggle_star,
  on_archive,
  on_delete,
  on_snooze,
  on_toggle_read,
  on_mark_spam,
  on_move_to_folder,
  swipe_left_action,
  swipe_right_action,
  selection_mode = false,
  selected_ids,
  on_drag_select,
  on_refresh,
  is_refreshing = false,
  date_groups,
  collapsed_date_groups,
  on_toggle_date_group,
  footer,
}: MobileEmailListProps) {
  const { t } = use_i18n();
  const { safe_area_insets } = use_platform();
  const scroll_ref = useRef<HTMLDivElement>(null);
  const list_ref = useRef<HTMLDivElement>(null);
  const row_heights_ref = useRef<number[]>([]);
  const preferences_context = use_preferences_optional();
  const date_group_avatar_slot_px =
    preferences_context?.preferences.show_profile_pictures === false
      ? null
      : MOBILE_AVATAR_SLOT_PX;
  const [show_jump_to_top, set_show_jump_to_top] = useState(false);
  const entries = useMemo<MobileListEntry[]>(() => {
    if (!date_groups || !on_toggle_date_group) {
      return emails.map((email) => ({ key: email.id, email }));
    }

    return date_groups.flatMap((group): MobileListEntry[] =>
      collapsed_date_groups?.has(group.key)
        ? [
            {
              key: `date-group-${group.key}`,
              group: group.key,
              group_label: group.label,
            },
          ]
        : group.items.map((email, index) => ({
            key: email.id,
            email,
            group: index === 0 ? group.key : undefined,
            group_label: index === 0 ? group.label : undefined,
          })),
    );
  }, [emails, date_groups, collapsed_date_groups, on_toggle_date_group]);
  const windowing_enabled = entries.length > MOBILE_WINDOW_MIN_ROWS;
  const [list_window, set_list_window] = useState<MobileListWindow>(() =>
    entries.length > MOBILE_WINDOW_MIN_ROWS
      ? compute_mobile_list_window({
          total: entries.length,
          scroll_top: 0,
          viewport_height:
            typeof window === "undefined" ? 0 : window.innerHeight,
        })
      : full_list_window(entries.length),
  );

  const apply_window = useCallback((next: MobileListWindow) => {
    set_list_window((prev) =>
      prev.start === next.start &&
      prev.end === next.end &&
      prev.top_pad === next.top_pad &&
      prev.bottom_pad === next.bottom_pad
        ? prev
        : next,
    );
  }, []);

  const recompute_window = useCallback(() => {
    if (!windowing_enabled) {
      apply_window(full_list_window(entries.length));

      return;
    }

    const scroller = scroll_ref.current;

    if (!scroller) return;

    const list = list_ref.current;
    const list_offset = list
      ? Math.max(0, list.offsetTop - scroller.offsetTop)
      : 0;

    apply_window(
      compute_mobile_list_window({
        total: entries.length,
        scroll_top: scroller.scrollTop - list_offset,
        viewport_height: scroller.clientHeight,
        average_height: average_measured_height(row_heights_ref.current),
        measured: row_heights_ref.current,
      }),
    );
  }, [apply_window, entries.length, windowing_enabled]);

  const grouped_layout = Boolean(date_groups && on_toggle_date_group);

  useEffect(() => {
    row_heights_ref.current = [];
  }, [current_view, grouped_layout, collapsed_date_groups]);

  const all_emails_empty =
    emails.length === 0 && (!pinned_emails || pinned_emails.length === 0);
  const emptied_by_removal = use_removal_emptied({
    view_key: current_view,
    row_count: all_emails_empty ? 0 : 1,
  });
  const empty_state_visible = use_settled_empty_state({
    view_key: current_view,
    is_empty: all_emails_empty,
    is_settled:
      has_initial_load &&
      !is_loading &&
      !is_loading_more &&
      !is_refreshing &&
      !(emptied_by_removal && has_more),
    immediate: emptied_by_removal,
  });
  const skeleton_visible = use_delayed_flag(
    all_emails_empty && !empty_state_visible && !emptied_by_removal,
  );

  useEffect(() => {
    const el = scroll_ref.current;

    if (!el) return;

    recompute_window();

    const handle_window_scroll = () => recompute_window();

    el.addEventListener("scroll", handle_window_scroll, { passive: true });

    return () => el.removeEventListener("scroll", handle_window_scroll);
  }, [recompute_window, is_loading, skeleton_visible, empty_state_visible]);

  useEffect(() => {
    if (!windowing_enabled) return;

    const list = list_ref.current;

    if (!list) return;

    const heights = row_heights_ref.current;
    let changed = false;

    for (const node of list.querySelectorAll<HTMLElement>("[data-row-index]")) {
      const index = Number(node.dataset.rowIndex);
      const height = node.offsetHeight;

      if (!height || heights[index] === height) continue;
      heights[index] = height;
      changed = true;
    }

    if (changed) recompute_window();
  }, [
    windowing_enabled,
    list_window.start,
    list_window.end,
    entries.length,
    current_view,
    recompute_window,
  ]);

  const position_key = scroll_key ?? current_view;
  const restored_key_ref = useRef<string | null>(null);
  const pending_restore_ref = useRef<number | null>(null);
  const list_has_rows = !all_emails_empty && !skeleton_visible;

  const handle_jump_to_top = useCallback(() => {
    haptic_impact("light");
    list_scroll_positions.set(position_key, 0);
    scroll_ref.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [position_key]);

  useLayoutEffect(() => {
    const el = scroll_ref.current;

    if (!el || !list_has_rows) return;

    if (restored_key_ref.current !== position_key) {
      restored_key_ref.current = position_key;
      const saved = list_scroll_positions.get(position_key);

      pending_restore_ref.current = saved && saved > 0 ? saved : null;
    }

    const try_restore = () => {
      const target = pending_restore_ref.current;

      if (target === null) return;

      el.scrollTop = target;

      if (el.scrollTop >= target - 1) {
        pending_restore_ref.current = null;
      }
    };

    const cancel_restore = () => {
      pending_restore_ref.current = null;
    };

    const save_position = () => {
      if (pending_restore_ref.current !== null) return;

      list_scroll_positions.set(position_key, el.scrollTop);
    };

    try_restore();

    const list = list_ref.current;
    const resize_observer =
      pending_restore_ref.current !== null &&
      list &&
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(try_restore)
        : null;

    if (resize_observer && list) resize_observer.observe(list);

    el.addEventListener("scroll", save_position, { passive: true });
    el.addEventListener("touchstart", cancel_restore, { passive: true });
    el.addEventListener("wheel", cancel_restore, { passive: true });

    return () => {
      resize_observer?.disconnect();
      save_position();
      el.removeEventListener("scroll", save_position);
      el.removeEventListener("touchstart", cancel_restore);
      el.removeEventListener("wheel", cancel_restore);
    };
  }, [is_loading, position_key, list_has_rows]);

  useEffect(() => {
    const el = scroll_ref.current;

    if (!el) return;

    const handle_scroll = () => {
      if (has_more && !is_loading_more) {
        if (
          should_prefetch_on_scroll({
            scroll_top: el.scrollTop,
            scroll_height: el.scrollHeight,
            client_height: el.clientHeight,
          })
        ) {
          on_load_more();
        }
      }
      set_show_jump_to_top(el.scrollTop > 800);
    };

    el.addEventListener("scroll", handle_scroll, { passive: true });

    return () => el.removeEventListener("scroll", handle_scroll);
  }, [has_more, is_loading_more, on_load_more]);

  const fill_attempts_ref = useRef(0);
  const fill_baseline_ref = useRef(-1);

  useEffect(() => {
    fill_attempts_ref.current = 0;
    fill_baseline_ref.current = -1;
  }, [current_view, fill_reset_key]);

  useEffect(() => {
    if (!has_more || is_loading || is_loading_more || !has_initial_load) return;

    const el = scroll_ref.current;

    if (!el) return;

    if (entries.length !== fill_baseline_ref.current) {
      fill_baseline_ref.current = entries.length;
      fill_attempts_ref.current = 0;
    }

    const frame = requestAnimationFrame(() => {
      if (
        viewport_fill_wanted({
          scroll_top: el.scrollTop,
          scroll_height: el.scrollHeight,
          client_height: el.clientHeight,
          list_filtered,
          attempts: fill_attempts_ref.current,
        })
      ) {
        fill_attempts_ref.current += 1;
        on_load_more();
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [
    has_more,
    is_loading,
    is_loading_more,
    has_initial_load,
    on_load_more,
    current_view,
    list_filtered,
    fill_reset_key,
    entries.length,
    pinned_emails?.length,
  ]);

  const on_drag_select_ref = useRef(on_drag_select);

  on_drag_select_ref.current = on_drag_select;
  const selected_ids_ref = useRef(selected_ids);

  selected_ids_ref.current = selected_ids;
  const last_drag_id = useRef<string | null>(null);

  useEffect(() => {
    const el = scroll_ref.current;

    if (!el || !selection_mode) return;

    let start: { x: number; y: number } | null = null;
    let mode: "pending" | "select" | "scroll" = "pending";

    const on_drag_start = (e: TouchEvent) => {
      const touch = e.touches[0];

      start = { x: touch.clientX, y: touch.clientY };
      mode = "pending";
    };

    const on_drag_move = (e: TouchEvent) => {
      if (!on_drag_select_ref.current) return;
      const touch = e.touches[0];

      if (mode === "pending") {
        if (!start) {
          start = { x: touch.clientX, y: touch.clientY };

          return;
        }

        const moved_x = Math.abs(touch.clientX - start.x);
        const moved_y = Math.abs(touch.clientY - start.y);

        if (Math.max(moved_x, moved_y) < DRAG_DIRECTION_PX) return;
        mode = moved_x > moved_y ? "select" : "scroll";
      }

      if (mode === "scroll") return;
      const target = document.elementFromPoint(touch.clientX, touch.clientY);

      if (!target) return;
      const row = (target as HTMLElement).closest(
        "[data-email-id]",
      ) as HTMLElement | null;

      if (!row) return;
      const id = row.dataset.emailId;

      if (!id || id === last_drag_id.current) return;
      last_drag_id.current = id;
      if (!selected_ids_ref.current?.has(id)) {
        haptic_impact("light");
        on_drag_select_ref.current(id);
      }
    };

    const on_drag_end = () => {
      start = null;
      mode = "pending";
      last_drag_id.current = null;
    };

    el.addEventListener("touchstart", on_drag_start, { passive: true });
    el.addEventListener("touchmove", on_drag_move, { passive: true });
    el.addEventListener("touchend", on_drag_end, { passive: true });
    el.addEventListener("touchcancel", on_drag_end, { passive: true });

    return () => {
      el.removeEventListener("touchstart", on_drag_start);
      el.removeEventListener("touchmove", on_drag_move);
      el.removeEventListener("touchend", on_drag_end);
      el.removeEventListener("touchcancel", on_drag_end);
    };
  }, [selection_mode, is_loading]);

  const PULL_THRESHOLD = 60;
  const pull_progress_ref = useRef(0);
  const [pull_progress, set_pull_progress] = useState(0);
  const on_refresh_ref = useRef(on_refresh);

  on_refresh_ref.current = on_refresh;
  const is_refreshing_ref = useRef(is_refreshing);

  is_refreshing_ref.current = is_refreshing;

  useEffect(() => {
    const el = scroll_ref.current;

    if (!el || selection_mode) return;

    let start_y = 0;
    let pulling = false;

    const on_touch_start = (e: TouchEvent) => {
      if (
        el.scrollTop <= 0 &&
        !is_refreshing_ref.current &&
        on_refresh_ref.current
      ) {
        start_y = e.touches[0].clientY;
        pulling = true;
      }
    };

    const on_touch_move = (e: TouchEvent) => {
      if (!pulling) return;
      if (el.scrollTop > 0) {
        pulling = false;
        pull_progress_ref.current = 0;
        set_pull_progress(0);

        return;
      }
      const delta = e.touches[0].clientY - start_y;

      if (delta <= 0) {
        pull_progress_ref.current = 0;
        set_pull_progress(0);

        return;
      }
      e.preventDefault();
      const progress = Math.min(delta / PULL_THRESHOLD, 1);

      pull_progress_ref.current = progress;
      set_pull_progress(progress);
    };

    const on_touch_end = () => {
      if (pulling && pull_progress_ref.current >= 1) {
        on_refresh_ref.current?.();
      }
      pulling = false;
      pull_progress_ref.current = 0;
      set_pull_progress(0);
    };

    el.addEventListener("touchstart", on_touch_start, { passive: true });
    el.addEventListener("touchmove", on_touch_move, { passive: false });
    el.addEventListener("touchend", on_touch_end, { passive: true });

    return () => {
      el.removeEventListener("touchstart", on_touch_start);
      el.removeEventListener("touchmove", on_touch_move);
      el.removeEventListener("touchend", on_touch_end);
    };
  }, [selection_mode, is_loading, skeleton_visible, empty_state_visible]);

  if (skeleton_visible) {
    return (
      <div className="flex-1 space-y-1 px-0 pt-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4 rounded" />
              <Skeleton className="h-3.5 w-1/2 rounded" />
              <Skeleton className="h-3 w-2/3 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (empty_state_visible && has_load_error) {
    return (
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <ListEmptyState
          actions={
            on_refresh
              ? [
                  {
                    label: t("common.retry"),
                    on_click: on_refresh,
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
      </div>
    );
  }

  if (empty_state_visible && filter_active && on_clear_filter) {
    return (
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <FilterEmptyState on_clear={on_clear_filter} />
      </div>
    );
  }

  if (empty_state_visible) {
    const { icon: EmptyIcon, color: icon_color } = get_empty_icon(current_view);
    const empty_text = get_empty_text(
      current_view,
      t as (key: string) => string,
    );
    const NamedIcon = named_empty?.view_icon ?? EmptyIcon;
    const empty_title = named_empty?.view_name
      ? t(
          current_view.startsWith("folder-")
            ? "mail.empty_folder_named_title"
            : current_view.startsWith("alias-")
              ? "mail.empty_alias_named_title"
              : "mail.empty_tag_named_title",
          { name: named_empty.view_name },
        )
      : empty_text.title;

    return (
      <div className="relative flex flex-1 flex-col items-center justify-center gap-3 px-8">
        <NamedIcon
          className={`h-12 w-12 ${icon_color}`}
          strokeWidth={1.25}
          style={{ color: named_empty?.icon_color }}
        />
        <div className="flex w-full flex-col items-center text-center">
          <p
            className="max-w-[280px] text-balance break-words text-[15px] font-medium text-[var(--text-primary)]"
            data-testid="mobile-empty-title"
          >
            {empty_title}
          </p>
          {empty_text.subtitle && (
            <p
              className="mt-1 max-w-[280px] text-balance break-words text-[13px] text-[var(--text-muted)]"
              data-testid="mobile-empty-subtitle"
            >
              {empty_text.subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 overflow-hidden">
      {(pull_progress > 0 || is_refreshing) && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-3">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-secondary)]"
            style={{
              opacity: is_refreshing ? 1 : pull_progress,
              boxShadow: "0 1px 6px rgba(0,0,0,0.15)",
            }}
          >
            <Spinner className="text-[var(--text-muted)]" size="sm" />
          </div>
        </div>
      )}
      <div
        ref={scroll_ref}
        className={`h-full overflow-y-auto overscroll-none${selection_mode ? " select-none" : ""}`}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {pinned_emails && pinned_emails.length > 0 && (
          <>
            <div className="sticky top-0 z-10 bg-[var(--bg-primary)] px-4 py-1.5">
              <span className="text-[12px] font-semibold text-[var(--text-muted)]">
                {t("mail.pin_to_top")}
              </span>
            </div>
            {pinned_emails.map((email) => (
              <MobileEmailRow
                key={email.id}
                current_view={current_view}
                email={email}
                is_selected={selected_ids?.has(email.id)}
                on_archive={on_archive}
                on_delete={on_delete}
                on_long_press={on_long_press}
                on_mark_spam={on_mark_spam}
                on_move_to_folder={on_move_to_folder}
                on_press={on_email_press}
                on_snooze={on_snooze}
                on_toggle_read={on_toggle_read}
                on_toggle_star={on_toggle_star}
                selection_mode={selection_mode}
                swipe_left_action={swipe_left_action}
                swipe_right_action={swipe_right_action}
              />
            ))}
          </>
        )}

        <div ref={list_ref}>
          {list_window.top_pad > 0 && (
            <div style={{ height: list_window.top_pad }} />
          )}
          {entries
            .slice(list_window.start, list_window.end)
            .map(({ key, email, group, group_label }, offset) => (
              <div key={key} data-row-index={list_window.start + offset}>
                {group && on_toggle_date_group && (
                  <MailDateGroupHeader
                    avatar_slot_px={date_group_avatar_slot_px}
                    collapsed={!email}
                    group={group}
                    label={group_label}
                    variant="mobile"
                    on_toggle={on_toggle_date_group}
                  />
                )}
                {email && (
                  <MobileEmailRow
                    current_view={current_view}
                    email={email}
                    is_selected={selected_ids?.has(email.id)}
                    on_archive={on_archive}
                    on_delete={on_delete}
                    on_long_press={on_long_press}
                    on_mark_spam={on_mark_spam}
                    on_move_to_folder={on_move_to_folder}
                    on_press={on_email_press}
                    on_snooze={on_snooze}
                    on_toggle_read={on_toggle_read}
                    on_toggle_star={on_toggle_star}
                    selection_mode={selection_mode}
                    swipe_left_action={swipe_left_action}
                    swipe_right_action={swipe_right_action}
                  />
                )}
              </div>
            ))}
          {list_window.bottom_pad > 0 && (
            <div style={{ height: list_window.bottom_pad }} />
          )}
        </div>

        {has_more && (
          <div className="flex items-center justify-center py-4">
            {is_loading_more && <Spinner size="sm" />}
          </div>
        )}

        {footer}

        {list_has_rows && !selection_mode && (
          <div
            aria-hidden="true"
            style={{
              height: COMPOSE_BUTTON_CLEARANCE_PX + safe_area_insets.bottom,
            }}
          />
        )}

        <AnimatePresence>
          {show_jump_to_top && (
            <motion.button
              animate={{ opacity: 1 }}
              data-toast-clear="bar"
              className="fixed end-4 z-30 flex h-16 w-16 items-center justify-center rounded-full active:opacity-70"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              style={{
                bottom: 16 + Math.max(safe_area_insets.bottom, 8) + 72,
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-primary)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
              transition={{ duration: 0.2 }}
              type="button"
              onClick={handle_jump_to_top}
            >
              <ChevronUpIcon className="h-6 w-6 text-[var(--text-secondary)]" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});
