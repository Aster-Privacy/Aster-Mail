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
import type { InboxEmail, InboxFilterType } from "@/types/email";
import type { EmailInboxProps } from "@/components/email/inbox/inbox_types";

import {
  useState,
  useMemo,
  useCallback,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";

import { use_inbox_view_state } from "./use_inbox_view_state";

import { get_alias_hash_by_address } from "@/hooks/use_sidebar_aliases";
import { alias_address_of } from "@/hooks/email_list_helpers/alias_view";
import {
  is_fully_built as is_category_index_built,
  is_index_capped,
  is_index_reconciled,
  is_index_settled,
  is_serving_previous_build,
  get_category_total,
  has_unknown_file_flags,
} from "@/services/category_index";
import { use_category_drop } from "@/components/email/inbox/use_category_drop";
import {
  can_move_to_category,
  offers_category_move,
} from "@/components/email/inbox/category_move";
import { use_settled_empty_state } from "@/components/email/inbox/use_settled_empty_state";
import { use_removal_emptied } from "@/components/email/inbox/use_removal_emptied";
import { use_held_list } from "@/components/email/inbox/use_held_list";
import { route_for_view } from "@/components/email/inbox/view_route";
import { use_online_status } from "@/hooks/use_online_status";
import { REMOVAL_SETTLE_MS } from "@/hooks/list_removal";
import { removed_within } from "@/services/removed_items";
import { has_passphrase_in_memory } from "@/services/crypto/memory_key_store";
import { builtin_category_def } from "@/data/category_catalog";
import { type BulkScopeFilter } from "@/services/api/mail";
import { moves_out_of_sent } from "@/services/sent_moves";
import { list_group_by_in_view } from "@/services/mail_sort/view_membership";
import {
  INBOX_FILTER_REQUEST_EVENT,
  take_requested_inbox_filter,
  filter_emails_by_view,
  apply_active_filter,
  kept_open_email_id,
  compute_total_pages,
  resolve_filtered_pager_total,
  should_recover_empty_view,
} from "@/components/email/inbox/inbox_view_helpers";
import { count_left_read_filter } from "@/hooks/use_email_list";
import { use_split_email_view } from "@/components/email/inbox/use_split_email_view";
import { use_split_pane } from "@/components/email/inbox/use_split_pane";
import { use_min_width, WIDE_LAYOUT_MIN_WIDTH } from "@/hooks/use_min_width";
import { list_scroll_scope } from "@/components/email/inbox/list_scroll_scope";
import { use_inbox_list_scroll } from "@/components/email/inbox/use_inbox_list_scroll";
import { use_inbox_keyboard } from "@/components/email/inbox/use_inbox_keyboard";
import { use_inbox_navigation } from "@/components/email/inbox/use_inbox_navigation";
import {
  row_covers_open_email,
  use_split_reader_advance,
} from "@/components/email/inbox/use_split_reader_advance";
import { use_inbox_selection } from "@/components/email/inbox/use_inbox_selection";
import { use_inbox_selection_menu } from "@/components/email/inbox/use_inbox_selection_menu";
import { use_inbox_bulk_actions } from "@/components/email/inbox/use_inbox_bulk_actions";
import {
  register_scope_drag_handler,
  register_system_drop_handler,
  type EmailDragPayload,
} from "@/components/email/inbox/category_drag";
import type { SystemDropTarget } from "@/lib/system_drop_targets";
import { build_selection_snapshot } from "@/components/email/inbox/selection_snapshot";
import { cap_category_unread } from "@/components/email/inbox/cap_category_unread";
import { VIEWPORT_FILL_FILTERED_MAX_ATTEMPTS } from "@/components/mobile/list_window";
import {
  use_mail_date_groups,
  type MailListGroupKey,
} from "@/lib/mail_date_groups";

export type {
  ReplyData,
  ForwardData,
  DraftClickData,
  ScheduledClickData,
} from "@/components/email/inbox/inbox_types";

export function use_email_inbox_state(props: EmailInboxProps) {
  const {
    current_view,
    on_draft_click,
    on_scheduled_click,
    on_email_click,
    split_email_id,
    on_split_close,
    split_scheduled_data,
    on_split_scheduled_close,
    on_email_list_change,
    active_email_id,
    on_navigate_to,
  } = props;
  const {
    t,
    user,
    preferences,
    update_preference,
    mail_stats,
    mail_stats_ready,
    folders_state,
    folder_unread_counts,
    tags_state,
    current_page,
    set_current_page,
    page_size,
    continuous,
    categories,
    is_drafts_view,
    is_scheduled_view,
    is_snoozed_view,
    is_archive_view,
    spam_retention_days,
    trash_retention_days,
    family_policy,
    is_folder_view,
    folder_view_token,
    folders_loading_for_view,
    folder_not_found,
    is_tag_view,
    tag_view_token,
    tag_not_found,
    locked_folder,
    page_category_ref,
    active_filter,
    set_active_filter,
    read_filter,
    with_attachments,
    fetch_page,
    is_page_cached,
    update_email,
    refresh_active_list,
    refresh_current_view,
    update_draft,
    scheduled_state,
    update_scheduled,
    manual_refresh_active,
    handle_snooze,
    handle_unsnooze,
    handle_category_change,
    email_state,
    handle_edit_thread_draft,
    folders_lookup,
    tags_lookup,
    toolbar,
    context_menu_actions: list_context_menu_actions,
  } = use_inbox_view_state(props);

  const [is_paginating, set_is_paginating] = useState(false);
  const paginate_seq_ref = useRef(0);
  const prev_view_ref_page = useRef(current_view);
  const prev_page_ref = useRef(current_page);
  const initial_page_synced = useRef(false);
  const category_pages_ref = useRef(new Map<string, number>());
  const category_page_key = `${current_view}|${categories.active_category}`;

  useEffect(() => {
    if (prev_view_ref_page.current !== current_view) {
      prev_view_ref_page.current = current_view;
      paginate_seq_ref.current += 1;
      set_is_paginating(false);
      initial_page_synced.current = false;
      category_pages_ref.current.clear();
      set_active_filter("all");
      set_current_page(0);
    }
  }, [current_view, set_current_page]);

  useEffect(() => {
    const apply_requested_filter = () => {
      const requested = take_requested_inbox_filter(current_view);

      if (!requested) return;
      set_active_filter(requested);
      set_current_page(0);
    };

    apply_requested_filter();
    window.addEventListener(INBOX_FILTER_REQUEST_EVENT, apply_requested_filter);

    return () =>
      window.removeEventListener(
        INBOX_FILTER_REQUEST_EVENT,
        apply_requested_filter,
      );
  }, [current_view, set_active_filter, set_current_page]);

  const prev_category_ref = useRef(categories.active_category);

  useEffect(() => {
    if (prev_category_ref.current !== categories.active_category) {
      prev_category_ref.current = categories.active_category;
      const restored_page =
        category_pages_ref.current.get(category_page_key) ?? 0;

      if (current_page !== restored_page) set_current_page(restored_page);
    } else {
      category_pages_ref.current.set(category_page_key, current_page);
    }
    page_category_ref.current = categories.active_category;
  }, [
    categories.active_category,
    category_page_key,
    current_page,
    set_current_page,
  ]);

  const prev_initial_load_ref = useRef(false);

  useLayoutEffect(() => {
    const reloaded_from_reset =
      !prev_initial_load_ref.current && email_state.has_initial_load;

    prev_initial_load_ref.current = email_state.has_initial_load;
    if (!email_state.has_initial_load) return;

    if (
      reloaded_from_reset &&
      initial_page_synced.current &&
      current_page > 0
    ) {
      prev_page_ref.current = 0;
      set_current_page(0);

      return;
    }

    const page_changed = prev_page_ref.current !== current_page;

    prev_page_ref.current = current_page;
    if (!initial_page_synced.current || page_changed) {
      initial_page_synced.current = true;
      if (
        (current_page > 0 || page_changed) &&
        !is_drafts_view &&
        !is_scheduled_view &&
        !is_snoozed_view
      ) {
        const instant = is_page_cached(current_page, page_size);
        const paginate_seq = ++paginate_seq_ref.current;

        set_is_paginating(!instant);
        fetch_page(current_page, page_size, {
          force: !categories.enabled,
          silent: categories.enabled,
        }).finally(() => {
          if (paginate_seq !== paginate_seq_ref.current) return;
          set_is_paginating(false);
        });
      }
    }
  }, [
    email_state.has_initial_load,
    current_page,
    fetch_page,
    is_page_cached,
    is_drafts_view,
    is_scheduled_view,
    is_snoozed_view,
    page_size,
    set_current_page,
  ]);

  const [custom_snooze_email, set_custom_snooze_email] = useState<Pick<
    InboxEmail,
    "id"
  > | null>(null);
  const [show_toolbar_custom_snooze, set_show_toolbar_custom_snooze] =
    useState(false);

  const enrich_email_folders = useCallback(
    (email: InboxEmail): InboxEmail => {
      if (!email.folders || email.folders.length === 0) return email;
      const enriched_folders = email.folders.map((folder) => {
        const full_data = folders_lookup.get(folder.folder_token);

        return full_data
          ? { ...folder, name: full_data.name, color: full_data.color }
          : folder;
      });

      return { ...email, folders: enriched_folders };
    },
    [folders_lookup],
  );

  const enrich_email_tags = useCallback(
    (email: InboxEmail): InboxEmail => {
      if (!email.tags || email.tags.length === 0) return email;
      const enriched_tags = email.tags.map((tag) => {
        const full_data = tags_lookup.get(tag.id);

        return full_data
          ? {
              ...tag,
              name: full_data.name,
              color: full_data.color,
              icon: full_data.icon,
            }
          : tag;
      });

      if (tags_state.is_loading && enriched_tags.some((tag) => !tag.name)) {
        return {
          ...email,
          tags: enriched_tags.map((tag) => ({ ...tag, name: "" })),
        };
      }

      return { ...email, tags: enriched_tags };
    },
    [tags_lookup, tags_state.is_loading],
  );

  const view_alias_hash = current_view.startsWith("alias-")
    ? get_alias_hash_by_address(alias_address_of(current_view) ?? "")
    : null;
  const view_filtered_emails = useMemo(
    () =>
      filter_emails_by_view(email_state.emails, current_view, view_alias_hash),
    [email_state.emails, current_view, view_alias_hash],
  );
  const kept_open_id = kept_open_email_id(
    view_filtered_emails,
    active_filter,
    active_email_id,
  );
  const filtered_emails = useMemo(
    () =>
      apply_active_filter(view_filtered_emails, active_filter, kept_open_id)
        .map(enrich_email_folders)
        .map(enrich_email_tags),
    [
      view_filtered_emails,
      active_filter,
      kept_open_id,
      enrich_email_folders,
      enrich_email_tags,
    ],
  );
  const pinned_emails = useMemo(
    () => filtered_emails.filter((e) => e.is_pinned),
    [filtered_emails],
  );
  const all_primary_emails = useMemo(
    () => filtered_emails.filter((e) => !e.is_pinned),
    [filtered_emails],
  );
  const list_group_by = list_group_by_in_view(
    preferences.inbox_sort_field,
    current_view,
    { categories_enabled: categories.enabled },
  );
  const date_groups = use_mail_date_groups(
    all_primary_emails,
    preferences.show_date_headers === true &&
      !is_scheduled_view &&
      !is_snoozed_view &&
      list_group_by !== null,
    {
      by: list_group_by ?? "date",
      oldest_first: preferences.inbox_sort_order === "oldest_first",
      reveal: [active_email_id, split_email_id],
      scope: `${current_view}|${categories.enabled ? categories.active_category : ""}`,
    },
  );
  const primary_emails = date_groups.visible;
  const navigable_primary_emails = useMemo(() => {
    if (primary_emails === all_primary_emails) return all_primary_emails;
    const shown = new Set(primary_emails.map((e) => e.id));

    return all_primary_emails.filter(
      (e) =>
        shown.has(e.id) || e.id === active_email_id || e.id === split_email_id,
    );
  }, [primary_emails, all_primary_emails, active_email_id, split_email_id]);

  const handle_category_drop = use_category_drop({
    emails: filtered_emails,
    update_email,
    t,
    custom_categories: preferences.custom_categories,
  });

  const page_rows_pending =
    is_paginating ||
    (email_state.has_initial_load &&
      initial_page_synced.current &&
      prev_page_ref.current !== current_page &&
      !is_drafts_view &&
      !is_scheduled_view &&
      !is_snoozed_view &&
      !is_page_cached(current_page, page_size));
  const skeleton_pending =
    page_rows_pending ||
    (categories.enabled &&
      email_state.is_loading &&
      filtered_emails.length === 0) ||
    (filtered_emails.length === 0 &&
      (folders_loading_for_view ||
        !email_state.has_initial_load ||
        email_state.is_loading));
  const empty_state_key = `${current_view}|${user?.id ?? ""}|${
    categories.enabled ? categories.active_category : ""
  }|${current_page}|${active_filter}`;
  const empty_state_settled =
    email_state.has_initial_load &&
    !email_state.is_loading &&
    !email_state.is_loading_more &&
    !is_paginating &&
    !folders_loading_for_view &&
    !manual_refresh_active &&
    (!categories.enabled ||
      (is_index_settled() && !(with_attachments && has_unknown_file_flags())));
  const filter_fill_key = `${current_view}|${active_filter}|${categories.active_category}`;
  const filter_fill_ref = useRef({ key: filter_fill_key, attempts: 0 });
  const [filter_fill_stopped, set_filter_fill_stopped] = useState<
    string | null
  >(null);

  if (filter_fill_ref.current.key !== filter_fill_key) {
    filter_fill_ref.current = { key: filter_fill_key, attempts: 0 };
  }
  const filter_fill_wanted =
    continuous.active &&
    filtered_emails.length === 0 &&
    email_state.emails.length > 0 &&
    email_state.has_more &&
    filter_fill_stopped !== filter_fill_key &&
    filter_fill_ref.current.attempts < VIEWPORT_FILL_FILTERED_MAX_ATTEMPTS;
  const request_more_rows_now = continuous.request_more;

  useEffect(() => {
    if (!filter_fill_wanted || continuous.status === "loading") return;
    filter_fill_ref.current.attempts += 1;
    if (!request_more_rows_now()) set_filter_fill_stopped(filter_fill_key);
  }, [
    filter_fill_key,
    filter_fill_wanted,
    continuous.status,
    email_state.emails.length,
    request_more_rows_now,
  ]);

  const emptied_by_removal = use_removal_emptied({
    view_key: empty_state_key,
    row_count: filtered_emails.length,
  });
  const empty_state_visible = use_settled_empty_state({
    view_key: empty_state_key,
    is_empty: filtered_emails.length === 0,
    is_settled:
      empty_state_settled &&
      !filter_fill_wanted &&
      !(emptied_by_removal && email_state.has_more),
    immediate: emptied_by_removal,
  });
  const list_load_failed =
    email_state.has_load_error === true && filtered_emails.length === 0;
  const list_pending =
    !list_load_failed &&
    !emptied_by_removal &&
    !empty_state_visible &&
    !folder_not_found &&
    !tag_not_found &&
    !locked_folder &&
    (skeleton_pending || filtered_emails.length === 0);
  const is_split_view =
    !!split_email_id ||
    !!split_scheduled_data ||
    (preferences.keep_empty_reading_pane === true &&
      preferences.email_view_mode === "split" &&
      preferences.reading_pane_position !== "hidden");

  const is_bottom_pane = preferences.reading_pane_position === "bottom";
  const is_wide_layout = use_min_width(WIDE_LAYOUT_MIN_WIDTH);
  const resize_close_ref = useRef<(() => void) | undefined>(undefined);

  resize_close_ref.current = is_wide_layout ? on_split_close : undefined;

  const handle_resize_close = useCallback(
    () => resize_close_ref.current?.(),
    [],
  );
  const split_pane = use_split_pane({
    is_split_view,
    is_bottom_pane,
    split_pane_width: preferences.split_pane_width,
    split_pane_ratio: preferences.split_pane_ratio ?? 0,
    split_pane_height: preferences.split_pane_height,
    update_preference,
    on_split_close: handle_resize_close,
    on_split_scheduled_close,
  });

  const is_full_view_mode =
    preferences.email_view_mode === "fullpage" ||
    (preferences.email_view_mode === "split" &&
      (!is_wide_layout || (split_pane.is_too_narrow && !split_scheduled_data)));
  const [expanded_email_id, set_expanded_email_id] = useState<string | null>(
    null,
  );
  const is_reading_pane_expanded =
    !is_full_view_mode && !!split_email_id && expanded_email_id !== null;
  const show_full_email_viewer =
    (is_full_view_mode || is_reading_pane_expanded) &&
    !!split_email_id &&
    !split_scheduled_data;
  const live_list_rows = useMemo(
    () => ({
      account_id: user?.id,
      view: current_view,
      pinned_emails,
      primary_emails,
      date_groups: date_groups.groups,
      collapsed_date_groups: date_groups.collapsed,
      row_count: filtered_emails.length,
      category: categories.enabled ? categories.active_category : null,
      page: current_page,
      filter: active_filter,
      is_covered: show_full_email_viewer,
    }),
    [
      show_full_email_viewer,
      categories.enabled,
      categories.active_category,
      current_page,
      active_filter,
      current_view,
      user?.id,
      pinned_emails,
      primary_emails,
      date_groups.groups,
      date_groups.collapsed,
      filtered_emails.length,
    ],
  );
  const list_scope_key = `${empty_state_key}|${read_filter}`;
  const held_list = use_held_list(
    list_scope_key,
    live_list_rows,
    !list_pending && !list_load_failed && !page_rows_pending,
    skeleton_pending &&
      filtered_emails.length === 0 &&
      has_passphrase_in_memory() &&
      !removed_within(REMOVAL_SETTLE_MS),
  );
  const previous = held_list.value;
  const safe_to_hold =
    held_list.is_held &&
    previous.row_count > 0 &&
    !previous.is_covered &&
    previous.account_id === user?.id &&
    !locked_folder &&
    !folder_not_found &&
    !tag_not_found &&
    (!previous.view.startsWith("folder-") ||
      folders_state.folders.some(
        (folder) =>
          folder.folder_token === previous.view.slice("folder-".length) &&
          !folder.is_password_protected,
      ));
  const held_scope = safe_to_hold ? previous : null;
  const holds_another_page =
    held_scope !== null &&
    held_scope.view === current_view &&
    held_scope.filter === active_filter &&
    held_scope.category ===
      (categories.enabled ? categories.active_category : null) &&
    held_scope.page !== current_page;
  const held_rows =
    held_scope && held_scope.row_count > 0 && !holds_another_page
      ? held_scope
      : null;
  const held_view = held_scope?.view ?? null;
  const on_held_view_change = props.on_held_view_change;

  useLayoutEffect(() => {
    on_held_view_change?.(held_view);

    return () => on_held_view_change?.(null);
  }, [held_view, on_held_view_change]);

  const list_load_blocked = list_load_failed && held_scope !== null;
  const { is_online } = use_online_status();
  const on_view_change = props.on_view_change;
  const set_active_category = categories.set_active_category;
  const active_category = categories.active_category;
  const return_to_held_list = useCallback(() => {
    if (!held_scope) return;
    if (held_scope.view !== current_view) {
      on_view_change?.(route_for_view(held_scope.view));

      return;
    }
    if (held_scope.category && held_scope.category !== active_category) {
      set_active_category(held_scope.category);
    }
    if (held_scope.filter !== active_filter) {
      set_active_filter(held_scope.filter);
    }
    if (held_scope.page !== current_page) set_current_page(held_scope.page);
  }, [
    held_scope,
    current_view,
    on_view_change,
    active_category,
    set_active_category,
    active_filter,
    set_active_filter,
    current_page,
    set_current_page,
  ]);
  const heals_on_reconnect =
    !categories.enabled &&
    !is_drafts_view &&
    !is_scheduled_view &&
    !is_snoozed_view;
  const was_online_ref = useRef(is_online);

  useEffect(() => {
    const came_online = is_online && !was_online_ref.current;

    was_online_ref.current = is_online;
    if (came_online && list_load_failed && !heals_on_reconnect) {
      refresh_current_view();
    }
  }, [is_online, list_load_failed, heals_on_reconnect, refresh_current_view]);

  const is_client_filtered = active_filter !== "all";
  const stats_total_for_view = useMemo(() => {
    switch (current_view) {
      case "inbox":
      case "":
        return mail_stats.inbox;
      case "sent":
        return mail_stats.sent;
      case "drafts":
        return mail_stats.drafts;
      case "scheduled":
        return mail_stats.scheduled;
      case "snoozed":
        return mail_stats.snoozed;
      case "starred":
        return mail_stats.starred;
      case "archive":
        return mail_stats.archived;
      case "spam":
        return mail_stats.spam;
      case "trash":
        return mail_stats.trash;
      case "all":
        return preferences.conversation_grouping !== false
          ? mail_stats.total_items_collapsed
          : mail_stats.total_items;
      default:
        return filtered_emails.length;
    }
  }, [
    current_view,
    mail_stats,
    filtered_emails.length,
    preferences.conversation_grouping,
  ]);

  const is_alias_view = current_view.startsWith("alias-");
  const alias_scoped_by_server =
    is_alias_view &&
    get_alias_hash_by_address(alias_address_of(current_view) ?? "") !== null;
  const index_backs_pages =
    is_category_index_built() ||
    is_index_capped() ||
    is_serving_previous_build();
  const unfiltered_total_for_pages = categories.enabled
    ? index_backs_pages
      ? (categories.counts[categories.active_category]?.total ?? 0)
      : 0
    : is_alias_view && !alias_scoped_by_server
      ? view_filtered_emails.length
      : !email_state.has_initial_load
        ? 0
        : Math.max(
            0,
            (!email_state.has_load_error || current_page > 0) &&
              email_state.total_messages > 0
              ? email_state.total_messages
              : stats_total_for_view || 0,
          );
  const is_locally_paged =
    is_drafts_view || is_scheduled_view || is_snoozed_view;
  const is_server_filtered =
    (read_filter !== "all" || !!with_attachments) &&
    (!is_alias_view || alias_scoped_by_server);
  const left_filter_count = is_server_filtered
    ? count_left_read_filter(view_filtered_emails, read_filter)
    : 0;
  const loaded_matching_total = Math.max(
    0,
    (email_state.has_initial_load ? email_state.total_messages : 0) -
      left_filter_count,
  );
  const active_category_counts = categories.counts[categories.active_category];
  const server_filtered_total = !is_server_filtered
    ? 0
    : categories.enabled && is_category_index_built()
      ? with_attachments
        ? get_category_total(categories.active_category, "attachments")
        : read_filter === "unread"
          ? (active_category_counts?.unread ?? 0)
          : Math.max(
              0,
              (active_category_counts?.total ?? 0) -
                (active_category_counts?.unread ?? 0),
            )
      : loaded_matching_total;
  const server_filtered_slots = !is_server_filtered
    ? 0
    : categories.enabled
      ? Math.max(server_filtered_total, email_state.total_messages)
      : email_state.has_initial_load
        ? Math.max(0, email_state.total_messages)
        : 0;
  const local_matching_total =
    is_locally_paged && is_client_filtered ? email_state.total_messages : null;
  const total_for_pages =
    local_matching_total ??
    (is_server_filtered ? server_filtered_slots : unfiltered_total_for_pages);
  const effective_total_for_pages = is_server_filtered
    ? server_filtered_total
    : local_matching_total !== null
      ? local_matching_total
      : is_client_filtered
        ? all_primary_emails.filter((e) => e.id !== kept_open_id).length
        : unfiltered_total_for_pages;
  const total_pages = compute_total_pages({
    effective_total: total_for_pages,
    page_size,
    current_page,
    has_more: email_state.has_more,
    server_paged: categories.enabled
      ? !index_backs_pages
      : !is_alias_view || alias_scoped_by_server,
    page_has_rows:
      email_state.has_initial_load &&
      filtered_emails.some((e) => e.id !== kept_open_id),
    page_loaded: !is_paginating && !email_state.has_load_error,
  });

  const totals_authoritative = categories.enabled
    ? index_backs_pages
    : email_state.has_initial_load && !email_state.is_loading;

  const live_header_count =
    current_view === "inbox" || current_view === ""
      ? categories.enabled
        ? is_index_reconciled()
          ? cap_category_unread(
              categories.counts[categories.active_category]?.unread,
              mail_stats_ready ? mail_stats.unread : undefined,
            )
          : undefined
        : mail_stats.unread
      : current_view === "drafts"
        ? mail_stats.drafts
        : current_view === "scheduled"
          ? mail_stats.scheduled
          : current_view === "snoozed"
            ? mail_stats.snoozed
            : is_folder_view && folder_view_token && !locked_folder
              ? folder_unread_counts[folder_view_token]
              : is_alias_view
                ? null
                : undefined;

  const list_header_count = is_alias_view
    ? filtered_emails.filter((e) => !e.is_read && e.id !== kept_open_id).length
    : undefined;

  const header_count_key = `${current_view}|${
    categories.enabled ? categories.active_category : ""
  }|${active_filter}`;
  const settled_header_count_ref = useRef<{
    key: string;
    count: number | undefined;
  }>({ key: header_count_key, count: undefined });

  if (settled_header_count_ref.current.key !== header_count_key) {
    settled_header_count_ref.current = {
      key: header_count_key,
      count: undefined,
    };
  }

  useLayoutEffect(() => {
    if (!totals_authoritative) return;
    settled_header_count_ref.current = {
      key: header_count_key,
      count: list_header_count,
    };
  }, [totals_authoritative, header_count_key, list_header_count]);

  const settled_live_count_ref = useRef<{
    key: string;
    count: number | undefined;
  }>({ key: header_count_key, count: undefined });

  if (settled_live_count_ref.current.key !== header_count_key) {
    settled_live_count_ref.current = {
      key: header_count_key,
      count: undefined,
    };
  }

  if (typeof live_header_count === "number") {
    settled_live_count_ref.current.count = live_header_count;
  }

  const stable_live_header_count =
    live_header_count === undefined
      ? settled_live_count_ref.current.count
      : live_header_count;

  const header_display_count =
    stable_live_header_count !== null
      ? stable_live_header_count
      : totals_authoritative
        ? list_header_count
        : settled_header_count_ref.current.count;

  useEffect(() => {
    if (!totals_authoritative) return;
    if (total_for_pages <= 0 && !is_server_filtered) return;
    if (current_page >= total_pages && total_pages > 0) {
      set_current_page(total_pages - 1);
    }
  }, [
    current_page,
    total_pages,
    set_current_page,
    totals_authoritative,
    total_for_pages,
    is_server_filtered,
  ]);

  const empty_recovery_ref = useRef<{ view: string; attempts: number }>({
    view: current_view,
    attempts: 0,
  });

  useEffect(() => {
    if (empty_recovery_ref.current.view !== current_view) {
      empty_recovery_ref.current = { view: current_view, attempts: 0 };
    }
  }, [current_view]);

  useEffect(() => {
    const should_recover = should_recover_empty_view({
      categories_enabled: categories.enabled,
      is_client_filtered,
      is_alias_view,
      current_page,
      has_initial_load: email_state.has_initial_load,
      is_loading: email_state.is_loading,
      skeleton_visible: skeleton_pending,
      email_count: filtered_emails.length,
      effective_total: effective_total_for_pages,
      attempts: empty_recovery_ref.current.attempts,
    });

    if (!should_recover) return;

    empty_recovery_ref.current.attempts += 1;
    refresh_active_list();
  }, [
    categories.enabled,
    is_client_filtered,
    is_alias_view,
    current_page,
    email_state.has_initial_load,
    email_state.is_loading,
    skeleton_pending,
    filtered_emails.length,
    effective_total_for_pages,
    refresh_active_list,
  ]);

  const selection = use_inbox_selection({
    current_view,
    active_category: categories.enabled ? categories.active_category : "",
    is_drafts_view,
    is_scheduled_view,
    is_loading: email_state.is_loading,
    emails: email_state.emails,
    pinned_emails,
    primary_emails,
    prune_hidden: is_client_filtered,
    update_email,
    update_draft: update_draft as (
      id: string,
      updates: Partial<InboxEmail>,
    ) => void,
    update_scheduled: update_scheduled as (
      id: string,
      updates: Partial<InboxEmail>,
    ) => void,
  });

  const { groups: date_group_list, collapsed: collapsed_date_groups } =
    date_groups;
  const toggle_date_group_base = date_groups.toggle;
  const toggle_row_select = selection.handle_toggle_select;
  const select_all_mode = selection.select_all_mode;
  const toggle_date_group = useCallback(
    (key: MailListGroupKey) => {
      if (!collapsed_date_groups.has(key) && !select_all_mode) {
        const group = date_group_list?.find((g) => g.key === key);

        for (const email of group?.items ?? []) {
          if (email.is_selected) toggle_row_select(email.id, { range: false });
        }
      }
      toggle_date_group_base(key);
    },
    [
      collapsed_date_groups,
      date_group_list,
      select_all_mode,
      toggle_date_group_base,
      toggle_row_select,
    ],
  );

  const scope_for_view = useMemo((): BulkScopeFilter | null => {
    if (is_folder_view) {
      return folder_view_token
        ? { label_token: folder_view_token, is_trashed: false, is_spam: false }
        : null;
    }

    if (is_tag_view) {
      return tag_view_token
        ? { tag_token: tag_view_token, is_trashed: false, is_spam: false }
        : null;
    }

    switch (current_view) {
      case "trash":
        return { is_trashed: true };
      case "spam":
        return { is_spam: true };
      case "archive":
        return { is_archived: true, is_trashed: false, is_spam: false };
      case "starred":
        return { is_starred: true, is_trashed: false, is_spam: false };
      case "snoozed":
        return { is_snoozed: true, is_trashed: false, is_spam: false };
      case "sent":
        return {
          item_type: "sent",
          is_trashed: false,
          is_spam: false,
          ...(moves_out_of_sent(current_view)
            ? { exclude_moved_sent: true }
            : {}),
        };
      case "all":
        return { is_trashed: false, is_spam: false };
      case "":
      case "inbox":
        return {
          item_type: "received",
          is_archived: false,
          is_trashed: false,
          is_spam: false,
          is_snoozed: false,
        };
      default:
        return null;
    }
  }, [
    current_view,
    is_folder_view,
    folder_view_token,
    is_tag_view,
    tag_view_token,
  ]);

  const active_category_title = useMemo((): string | undefined => {
    if (!categories.enabled) return undefined;
    const id = categories.active_category;

    if (id === "primary") return undefined;

    const builtin = builtin_category_def(id);

    if (builtin) return t(builtin.label_key);

    return (preferences.custom_categories ?? []).find((c) => c.id === id)?.name;
  }, [
    categories.enabled,
    categories.active_category,
    preferences.custom_categories,
    t,
  ]);

  const raw_bulk_actions = use_inbox_bulk_actions({
    categories,
    selection,
    toolbar,
    current_view,
    page_size,
    selection_total: Math.max(
      effective_total_for_pages - selection.excluded_ids.length,
      0,
    ),
    scope_for_view,
    active_filter,
    folders_lookup,
    tags_lookup,
    fetch_page,
    set_current_page,
    t,
  });

  const raw_mark_unread = raw_bulk_actions.handle_mark_unread_wrapped;
  const unread_split_ref = useRef({
    split_email_id,
    on_split_close,
    emails: email_state.emails,
    select_all_mode: selection.select_all_mode,
  });

  unread_split_ref.current = {
    split_email_id,
    on_split_close,
    emails: email_state.emails,
    select_all_mode: selection.select_all_mode,
  };
  const mark_unread_and_close_split = useCallback(() => {
    const current = unread_split_ref.current;
    const closes =
      !current.select_all_mode &&
      current.emails.some(
        (email) =>
          email.is_selected &&
          row_covers_open_email(email, current.split_email_id, current.emails),
      );

    raw_mark_unread();
    if (closes) current.on_split_close?.();
  }, [raw_mark_unread]);
  const bulk_actions = {
    ...raw_bulk_actions,
    handle_mark_unread_wrapped: mark_unread_and_close_split,
  };

  const {
    pending_select_all_action,
    set_pending_select_all_action,
    handle_delete_wrapped,
    handle_archive_wrapped,
    handle_unarchive_wrapped,
    handle_spam_wrapped,
    handle_mark_read_wrapped,
    handle_mark_unread_wrapped,
    handle_toggle_star_wrapped,
    handle_restore_wrapped,
    handle_folder_toggle_wrapped,
    handle_tag_toggle_wrapped,
    handle_snooze_wrapped,
    handle_category_change_wrapped,
  } = bulk_actions;

  const scope_drag_count_ref = useRef(0);

  scope_drag_count_ref.current = Math.max(
    effective_total_for_pages - selection.excluded_ids.length,
    0,
  );
  const select_all_mode_ref = useRef(selection.select_all_mode);

  select_all_mode_ref.current = selection.select_all_mode;
  const loaded_emails_ref = useRef(email_state.emails);

  loaded_emails_ref.current = email_state.emails;
  const scope_drop_ref = useRef(bulk_actions.handle_scope_drop);

  scope_drop_ref.current = bulk_actions.handle_scope_drop;

  useEffect(
    () =>
      register_scope_drag_handler({
        is_active: () => select_all_mode_ref.current,
        count: () => scope_drag_count_ref.current,
        selection_snapshot: () =>
          build_selection_snapshot(loaded_emails_ref.current),
        run: (target) => scope_drop_ref.current(target),
      }),
    [],
  );

  const category_move_offered =
    categories.enabled ||
    (!selection.select_all_mode &&
      offers_category_move(
        current_view,
        preferences.inbox_categories_enabled,
      ) &&
      email_state.emails.some(
        (email) => email.is_selected && can_move_to_category(email),
      ));

  const selection_menu = use_inbox_selection_menu({
    category_move_offered,
    selection,
    toolbar,
    bulk_actions,
    email_state,
    effective_total_for_pages,
    handle_category_drop,
    set_show_toolbar_custom_snooze,
    current_view,
  });

  const settled_pager_total_key = `${header_count_key}|${user?.id ?? ""}`;
  const settled_pager_total_ref = useRef({
    key: settled_pager_total_key,
    total: 0,
  });

  if (settled_pager_total_ref.current.key !== settled_pager_total_key) {
    settled_pager_total_ref.current = {
      key: settled_pager_total_key,
      total: 0,
    };
  }

  const category_total_pending = categories.enabled && !index_backs_pages;

  if (categories.enabled && index_backs_pages) {
    settled_pager_total_ref.current.total = unfiltered_total_for_pages;
  }

  const pager_total =
    list_load_failed && current_page === 0
      ? 0
      : is_server_filtered
        ? resolve_filtered_pager_total(
            server_filtered_total,
            total_pages,
            page_size,
          )
        : category_total_pending
          ? settled_pager_total_ref.current.total
          : is_client_filtered
            ? unfiltered_total_for_pages
            : effective_total_for_pages;

  const nav = use_inbox_navigation({
    current_page,
    page_size,
    list_total: pager_total,
    current_view,
    emails: email_state.emails,
    scheduled_emails: scheduled_state.emails,
    pinned_emails,
    primary_emails: navigable_primary_emails,
    active_email_id,
    split_email_id,
    on_draft_click,
    on_scheduled_click,
    on_email_click,
    on_navigate_to,
    on_email_list_change,
    has_more_after: continuous.active && email_state.has_more,
    request_more: continuous.request_more,
  });

  const { actions: context_menu_actions, mark_leaving: mark_split_leaving } =
    use_split_reader_advance({
      context_menu_actions: list_context_menu_actions,
      split_email_id,
      emails: email_state.emails,
      visible_ids: nav.visible_ids,
      is_confirm_open:
        toolbar.show_single_archive_confirm ||
        toolbar.show_single_delete_confirm ||
        toolbar.show_single_spam_confirm,
      on_auto_advance: props.on_auto_advance,
      on_split_close,
    });

  const full_viewer_open_ref = useRef(false);
  const {
    handle_toggle_select: toggle_select,
    handle_toggle_select_all: toggle_select_all,
  } = selection;

  const extra_keyboard_actions = useMemo(
    () => ({
      handle_open_snooze: (email: InboxEmail) => set_custom_snooze_email(email),
      handle_select: (...args: Parameters<typeof toggle_select>) => {
        if (full_viewer_open_ref.current) return;
        toggle_select(...args);
      },
      handle_select_all: () => {
        if (full_viewer_open_ref.current) return;
        toggle_select_all();
      },
    }),
    [toggle_select, toggle_select_all],
  );

  const keyboard_context_menu_actions = useMemo(() => {
    const describe = (email: InboxEmail) => ({
      is_trash: current_view === "trash" || email.is_trashed,
      is_spam: current_view === "spam" || email.is_spam,
      is_archive: current_view === "archive" || email.is_archived,
    });

    const selection_for = (email: InboxEmail) =>
      selection_menu && email.is_selected ? selection_menu : null;

    return {
      ...context_menu_actions,
      handle_delete: (email: InboxEmail) => {
        const scope = selection_for(email);

        if (scope) {
          scope.on_delete();

          return;
        }

        context_menu_actions.handle_delete(email);
      },
      handle_toggle_read: async (email: InboxEmail) => {
        const scope = selection_for(email);

        if (scope) {
          if (email.is_read) {
            scope.on_mark_unread();
          } else {
            scope.on_mark_read();
          }

          return;
        }

        await context_menu_actions.handle_toggle_read(email);
      },
      handle_toggle_star: async (email: InboxEmail) => {
        if (selection_for(email)) {
          handle_toggle_star_wrapped();

          return;
        }

        await context_menu_actions.handle_toggle_star(email);
      },
      handle_archive: (email: InboxEmail) => {
        const state = describe(email);
        const scope = selection_for(email);

        if (scope && state.is_archive) {
          scope.on_move_to_inbox();

          return;
        }

        if (state.is_archive) {
          void context_menu_actions.handle_move_to_inbox(email);

          return;
        }

        if (
          state.is_trash ||
          state.is_spam ||
          is_drafts_view ||
          is_scheduled_view
        ) {
          return;
        }

        if (scope) {
          scope.on_archive();

          return;
        }

        context_menu_actions.handle_archive(email);
      },
      handle_spam: (email: InboxEmail) => {
        const state = describe(email);
        const scope = selection_for(email);

        if (scope && state.is_spam) {
          scope.on_mark_not_spam();

          return;
        }

        if (state.is_spam) {
          void context_menu_actions.handle_mark_not_spam(email);

          return;
        }

        if (state.is_trash || is_drafts_view || is_scheduled_view) return;

        if (scope) {
          scope.on_spam?.();

          return;
        }

        context_menu_actions.handle_spam(email);
      },
    };
  }, [
    context_menu_actions,
    current_view,
    is_drafts_view,
    is_scheduled_view,
    selection_menu,
    handle_toggle_star_wrapped,
  ]);

  use_inbox_keyboard(
    email_state.emails,
    keyboard_context_menu_actions,
    extra_keyboard_actions,
  );

  const run_system_drop_ref = useRef<
    (target: SystemDropTarget, payload: EmailDragPayload) => void
  >(() => {});

  run_system_drop_ref.current = (target, payload) => {
    const email = email_state.emails.find(
      (candidate) => candidate.id === payload.source_id,
    );

    if (!email) return;

    const scope =
      selection_menu &&
      (payload.is_scope || (payload.is_selection && email.is_selected))
        ? selection_menu
        : null;

    if (target === "starred") {
      if (scope) {
        handle_toggle_star_wrapped();

        return;
      }
      if (!email.is_starred)
        void context_menu_actions.handle_toggle_star(email);

      return;
    }

    if (target === "inbox") {
      if (scope) scope.on_move_to_inbox();
      else void context_menu_actions.handle_move_to_inbox(email);

      return;
    }

    if (target === "archive") {
      if (scope) scope.on_archive();
      else context_menu_actions.handle_archive(email);

      return;
    }

    if (target === "spam") {
      if (scope) scope.on_spam?.();
      else context_menu_actions.handle_spam(email);

      return;
    }

    if (scope) scope.on_delete();
    else context_menu_actions.handle_delete(email);
  };

  useEffect(
    () =>
      register_system_drop_handler({
        owns: (payload) =>
          !!payload.source_id &&
          loaded_emails_ref.current.some(
            (candidate) => candidate.id === payload.source_id,
          ),
        run: (target, payload) => run_system_drop_ref.current(target, payload),
      }),
    [],
  );

  full_viewer_open_ref.current = show_full_email_viewer;

  useEffect(() => {
    if (!split_email_id) set_expanded_email_id(null);
  }, [split_email_id]);

  useEffect(() => {
    set_expanded_email_id(null);
  }, [current_view]);

  const handle_expand_reading_pane = useCallback(() => {
    if (split_email_id) set_expanded_email_id(split_email_id);
  }, [split_email_id]);

  const handle_collapse_reading_pane = useCallback(() => {
    set_expanded_email_id(null);
  }, []);

  const handle_open_email_full = useCallback(
    (id: string) => {
      if (preferences.email_view_mode !== "split") return;
      const item_type = filtered_emails.find((e) => e.id === id)?.item_type;

      if (item_type === "draft" || item_type === "scheduled") return;
      set_expanded_email_id(id);
    },
    [preferences.email_view_mode, filtered_emails],
  );
  const {
    split_email_snoozed_until,
    split_email_grouped_ids,
    split_email_label_hints,
    handle_list_snooze,
    handle_list_unsnooze,
    list_tags,
    viewer_folders,
    handle_viewer_folder_toggle,
    handle_viewer_move_out_of_bin,
  } = use_split_email_view({
    split_email_id,
    email_state,
    filtered_emails,
    handle_snooze,
    handle_unsnooze,
    mark_split_leaving,
    tags_state,
    folders_state,
    context_menu_actions,
  });

  const {
    handle_list_scroll,
    handle_page_change,
    handle_filter_change: apply_filter_change,
  } = use_inbox_list_scroll({
    show_full_email_viewer,
    split_pane,
    current_page,
    page_size,
    is_page_cached,
    set_is_paginating,
    set_current_page,
    set_active_filter,
    scroll_scope: list_scroll_scope(
      current_view,
      categories.enabled,
      categories.active_category,
    ),
    scope_page:
      categories.enabled &&
      page_category_ref.current !== categories.active_category
        ? (category_pages_ref.current.get(category_page_key) ?? 0)
        : current_page,
    scope_rows_ready:
      email_state.has_initial_load &&
      !email_state.is_loading &&
      filtered_emails.length > 0,
    scope_rows_held: held_rows !== null,
  });

  const clear_selection = selection.handle_clear_selection;
  const handle_filter_change = useCallback(
    (filter: InboxFilterType): void => {
      if (filter !== active_filter) clear_selection();
      apply_filter_change(filter);
    },
    [active_filter, clear_selection, apply_filter_change],
  );

  return {
    t,
    user,
    preferences,
    mail_stats,
    folders_state,
    tags_state,
    current_page,
    page_size,
    continuous,
    categories,
    is_drafts_view,
    is_scheduled_view,
    is_archive_view,
    spam_retention_days,
    trash_retention_days,
    family_policy,
    folder_not_found,
    tag_not_found,
    locked_folder,
    refresh_active_list,
    refresh_current_view,
    manual_refresh_active,
    handle_snooze,
    handle_category_change,
    email_state,
    handle_edit_thread_draft,
    toolbar,
    context_menu_actions,
    active_filter,
    custom_snooze_email,
    set_custom_snooze_email,
    show_toolbar_custom_snooze,
    set_show_toolbar_custom_snooze,
    filtered_emails,
    pinned_emails,
    primary_emails,
    all_primary_emails,
    date_groups,
    toggle_date_group,
    handle_category_drop,
    empty_state_visible,
    list_pending,
    page_rows_pending,
    held_rows,
    held_scope,
    list_load_blocked,
    list_scope_key,
    is_online,
    return_to_held_list: held_scope ? return_to_held_list : null,
    effective_total_for_pages,
    pager_total,
    header_display_count,
    total_pages,
    selection,
    scope_for_view,
    active_category_title,
    pending_select_all_action,
    set_pending_select_all_action,
    handle_delete_wrapped,
    handle_archive_wrapped,
    handle_unarchive_wrapped,
    handle_spam_wrapped,
    handle_mark_read_wrapped,
    handle_mark_unread_wrapped,
    handle_toggle_star_wrapped,
    handle_restore_wrapped,
    handle_folder_toggle_wrapped,
    handle_tag_toggle_wrapped,
    handle_snooze_wrapped,
    handle_category_change_wrapped,
    category_move_offered,
    selection_menu,
    nav,
    is_split_view,
    is_full_view_mode,
    is_reading_pane_expanded,
    show_full_email_viewer,
    handle_expand_reading_pane,
    handle_collapse_reading_pane,
    handle_open_email_full,
    split_email_snoozed_until,
    split_email_grouped_ids,
    split_email_label_hints,
    handle_list_snooze,
    handle_list_unsnooze,
    list_tags,
    viewer_folders,
    handle_viewer_folder_toggle,
    handle_viewer_move_out_of_bin,
    is_bottom_pane,
    split_pane,
    handle_list_scroll,
    handle_page_change,
    handle_filter_change,
  };
}
