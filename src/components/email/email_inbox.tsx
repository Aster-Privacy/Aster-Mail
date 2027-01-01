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
import type { EmailInboxProps } from "@/components/email/inbox/inbox_types";
import type { TranslationKey } from "@/lib/i18n/types";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { use_email_inbox_state } from "./use_email_inbox_state";

import { EmailListHeader } from "@/components/email/email_list_header";
import { CategoryTabs } from "@/components/email/inbox/category_tabs";
import { offers_category_move } from "@/components/email/inbox/category_move";
import { MailFilterChips } from "@/components/email/inbox/mail_filter_chips";
import { AliasIndexingNotice } from "@/components/email/inbox/alias_indexing_notice";
import { ListEndStatus } from "@/components/email/inbox/list_end_status";
import { LIST_SCROLL_TOP_EVENT } from "@/components/email/inbox/list_events";
import { use_sender_alias_backfill } from "@/hooks/use_sender_alias_backfill";
import {
  alias_direction_of,
  is_alias_view,
} from "@/hooks/email_list_helpers/alias_view";
import { CategoryEmptyState } from "@/components/email/inbox/category_empty_state";
import { FilterEmptyState } from "@/components/email/inbox/filter_empty_state";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import { SplitEmailViewer } from "@/components/email/split_email_viewer";
import { SplitScheduledViewer } from "@/components/scheduled/split_scheduled_viewer";
import { FullEmailViewer } from "@/components/email/full_email_viewer";
import { is_compact_density, resolve_list_density } from "@/lib/list_density";
import {
  get_view_title,
  get_search_context,
} from "@/components/email/inbox/inbox_view_helpers";
import { InboxDialogs } from "@/components/email/inbox/inbox_dialogs";
import { get_spam_total } from "@/components/email/inbox/spam_total";
import { named_view_empty } from "@/components/email/inbox/named_view_empty";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import {
  EmailList,
  EmptyState,
  FolderNotFoundState,
  TagNotFoundState,
  LockedFolderState,
} from "@/components/email/inbox/inbox_email_list";
import { reveal_list_row } from "@/components/email/inbox/use_inbox_list_scroll";
import { use_empty_folder_request } from "@/components/email/inbox/empty_folder_request";
import { StorageBanner } from "@/components/email/inbox/inbox_storage_banner";
import {
  NewSendersBanner,
  should_show_screener_banner,
} from "@/components/screener/new_senders_banner";
import { InboxListFooter } from "@/components/email/inbox/inbox_list_footer";
import { TrashBanner } from "@/components/email/inbox/inbox_trash_banner";
import { is_outgoing_view } from "@/hooks/email_list_helpers";
import { use_primary_identity } from "@/lib/primary_identity";
import { order_folders_as_tree } from "@/hooks/use_folders/tree";
import { order_tags_as_tree } from "@/hooks/tag_tree";
import { is_spam_reportable } from "@/lib/utils";
import { mark_list_painted } from "@/services/list_paint_gate";
import { ListLoadingIndicator } from "@/components/email/inbox/list_loading_indicator";

export type {
  ReplyData,
  ForwardData,
  DraftClickData,
  ScheduledClickData,
} from "@/components/email/inbox/inbox_types";

const DESTRUCTIVE_BULK_ACTION_LABELS = new Set<TranslationKey>([
  "mail.move_to_trash",
  "mail.delete_permanently",
  "mail.mark_as_spam",
]);

export function EmailInbox(props: EmailInboxProps): React.ReactElement {
  const {
    on_settings_click,
    on_quick_settings_click,
    current_view,
    on_compose,
    on_reply,
    on_forward,
    split_email_id,
    split_local_email,
    on_split_close,
    split_scheduled_data,
    on_split_scheduled_close,
    on_scheduled_edit,
    on_search_click,
    on_search_result_click,
    on_search_submit,
    focused_email_id,
    active_email_id,
    on_auto_advance,
    on_view_change,
  } = props;
  const {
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
    refresh_current_view,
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
    date_groups,
    toggle_date_group,
    handle_category_drop,
    empty_state_visible,
    manual_refresh_active,
    list_pending,
    page_rows_pending,
    held_rows,
    held_scope,
    list_load_blocked,
    is_online,
    return_to_held_list,
    list_scope_key,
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
    selection_menu,
    category_move_offered,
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
  } = use_email_inbox_state(props);
  const display_identity = use_primary_identity(user?.email ?? "");
  const selection_spam_hidden =
    !selection.select_all_mode &&
    selection.selected_count > 0 &&
    !email_state.emails.some(
      (email) => email.is_selected && is_spam_reportable(email),
    );
  const spam_total = get_spam_total(mail_stats.spam, email_state.emails);

  use_empty_folder_request({
    current_view,
    is_ready: email_state.has_initial_load && !email_state.is_loading,
    on_empty_trash: toolbar.handle_empty_trash,
    on_empty_spam: toolbar.handle_empty_spam,
  });

  const pending_bulk_action_count = Math.max(
    effective_total_for_pages - selection.excluded_ids.length,
    0,
  );

  const show_reading_pane =
    is_split_view && !is_full_view_mode && !is_reading_pane_expanded;
  const selected_email_id = active_email_id ?? split_scheduled_data?.id;
  const reading_pane_was_open_ref = useRef(show_reading_pane);
  const [list_panel, set_list_panel] = useState<HTMLDivElement | null>(null);
  const list_scrollbar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const bar = list_scrollbar.current;
    const spacer = bar?.firstElementChild;

    if (!list_panel || !bar || !(spacer instanceof HTMLElement)) return;

    let mirrored_top = 0;
    const follow_list = () => {
      bar.scrollTop = list_panel.scrollTop;
      mirrored_top = bar.scrollTop;
    };
    const follow_bar = () => {
      if (bar.scrollTop !== mirrored_top) list_panel.scrollTop = bar.scrollTop;
    };
    const measure = () => {
      const height = list_panel.clientHeight;
      const content = list_panel.scrollHeight;

      bar.style.height = height + "px";
      spacer.style.height = content + "px";
      bar.hidden = content <= height;
      follow_list();
    };
    const resize = new ResizeObserver(measure);
    const observe_content = () => {
      resize.disconnect();
      resize.observe(list_panel);
      resize.observe(bar);
      for (const child of list_panel.children) resize.observe(child);
      measure();
    };
    const mutations = new MutationObserver(observe_content);

    mutations.observe(list_panel, { childList: true });
    observe_content();
    list_panel.addEventListener("scroll", follow_list);
    bar.addEventListener("scroll", follow_bar);

    return () => {
      mutations.disconnect();
      resize.disconnect();
      list_panel.removeEventListener("scroll", follow_list);
      bar.removeEventListener("scroll", follow_bar);
    };
  }, [list_panel]);

  const list_panel_ref = split_pane.list_panel_ref;
  const attach_list_panel = useCallback(
    (node: HTMLDivElement | null) => {
      list_panel_ref.current = node;
      set_list_panel(node);
    },
    [list_panel_ref],
  );

  useEffect(() => {
    if (!continuous.active || !list_panel) return;

    const scroll_to_top = () => {
      list_panel.scrollTop = 0;
    };

    window.addEventListener(LIST_SCROLL_TOP_EVENT, scroll_to_top);

    return () =>
      window.removeEventListener(LIST_SCROLL_TOP_EVENT, scroll_to_top);
  }, [continuous.active, list_panel]);

  useEffect(() => {
    if (manual_refresh_active && continuous.active && list_panel) {
      list_panel.scrollTop = 0;
    }
  }, [manual_refresh_active, continuous.active, list_panel]);

  useLayoutEffect(() => {
    const was_open = reading_pane_was_open_ref.current;

    reading_pane_was_open_ref.current = show_reading_pane;
    const list = split_pane.list_panel_ref.current;

    if (show_reading_pane && !was_open && list && selected_email_id) {
      reveal_list_row(list, selected_email_id);
    }
  }, [show_reading_pane, selected_email_id, split_pane.list_panel_ref]);

  const list_settled =
    !list_pending && (filtered_emails.length > 0 || empty_state_visible);
  const rows_held = held_rows !== null;
  const shown_view = held_scope?.view ?? current_view;
  const other_list_held =
    !!held_scope &&
    (held_scope.view !== current_view ||
      held_scope.category !==
        (categories.enabled ? categories.active_category : null) ||
      held_scope.filter !== active_filter);
  const shown_category = held_scope
    ? held_scope.category
    : categories.enabled && categories.restored
      ? categories.active_category
      : null;
  const live_row_count = page_rows_pending ? 0 : filtered_emails.length;
  const shown_row_count = held_rows ? held_rows.row_count : live_row_count;
  const held_region_ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const region = held_region_ref.current;

    if (!region) return;
    if (rows_held) region.setAttribute("inert", "");
    else region.removeAttribute("inert");
  }, [rows_held]);

  const block_held_event = rows_held
    ? (event: React.SyntheticEvent): void => {
        event.preventDefault();
        event.stopPropagation();
      }
    : undefined;

  useEffect(() => {
    if (list_settled) mark_list_painted();
  }, [list_settled]);

  const handle_viewer_snooze = () => {
    const target = email_state.emails.find(
      (item) => item.id === split_email_id,
    );

    if (target) set_custom_snooze_email(target);
    else if (split_email_id) set_custom_snooze_email({ id: split_email_id });
  };

  const alias_view_active = is_alias_view(current_view);
  const alias_direction = alias_direction_of(current_view);
  const backfill_status = use_sender_alias_backfill(current_view, user?.email);
  const show_indexing_notice =
    alias_view_active &&
    alias_direction !== "received" &&
    backfill_status === "running";

  const list_footer =
    preferences.show_inbox_footer !== false &&
    !(show_reading_pane && is_bottom_pane) ? (
      <InboxListFooter
        storage_total_bytes={mail_stats.storage_total_bytes}
        storage_used_bytes={mail_stats.storage_used_bytes}
      />
    ) : null;

  const email_list_content = (
    <>
      {folder_not_found ? (
        <FolderNotFoundState />
      ) : tag_not_found ? (
        <TagNotFoundState />
      ) : locked_folder ? (
        <LockedFolderState
          folder_id={locked_folder.id}
          folder_name={locked_folder.name}
        />
      ) : (empty_state_visible && !rows_held) || held_scope?.row_count === 0 ? (
        <div className="flex flex-col min-h-full">
          <div className="flex flex-1 flex-col">
            {held_scope?.row_count === 0 ? (
              <EmptyState
                current_view={shown_view}
                {...named_view_empty(
                  shown_view,
                  folders_state.folders,
                  tags_state.tags,
                )}
                has_load_error={false}
                on_retry={refresh_current_view}
                user_email={display_identity.email || user?.email}
              />
            ) : active_filter !== "all" && !email_state.has_load_error ? (
              <FilterEmptyState on_clear={() => handle_filter_change("all")} />
            ) : categories.enabled && !email_state.has_load_error ? (
              <CategoryEmptyState category={categories.active_category} />
            ) : (
              <EmptyState
                current_view={current_view}
                {...named_view_empty(
                  current_view,
                  folders_state.folders,
                  tags_state.tags,
                )}
                has_load_error={email_state.has_load_error}
                on_retry={refresh_current_view}
                user_email={display_identity.email || user?.email}
              />
            )}
          </div>
          {!email_state.has_load_error && list_footer}
        </div>
      ) : (
        <div className="relative flex flex-col min-h-full -mt-px border-t border-edge-secondary">
          <div
            key={rows_held ? "held" : "live"}
            ref={held_region_ref}
            className={
              rows_held
                ? "flex flex-1 flex-col pointer-events-none"
                : "flex flex-1 flex-col"
            }
            data-held-list={rows_held ? "true" : undefined}
            onClickCapture={block_held_event}
            onContextMenuCapture={block_held_event}
            onDoubleClickCapture={block_held_event}
            onDragStartCapture={block_held_event}
            onKeyDownCapture={block_held_event}
            onMouseDownCapture={block_held_event}
            onPointerDownCapture={block_held_event}
          >
            {shown_row_count > 0 && (
              <EmailList
                categories_enabled={
                  categories.enabled ||
                  offers_category_move(
                    shown_view,
                    preferences.inbox_categories_enabled,
                  ) ||
                  (shown_view === "all" &&
                    preferences.inbox_categories_enabled !== false)
                }
                collapsed_date_groups={
                  held_rows
                    ? held_rows.collapsed_date_groups
                    : date_groups.collapsed
                }
                current_view={shown_view}
                date_groups={
                  held_rows ? held_rows.date_groups : date_groups.groups
                }
                density={resolve_list_density(preferences.mail_list_density)}
                focused_email_id={focused_email_id}
                folders={viewer_folders}
                on_archive={context_menu_actions.handle_archive}
                on_category_change={handle_category_change}
                on_custom_snooze={set_custom_snooze_email}
                on_delete={context_menu_actions.handle_delete}
                on_email_click={nav.handle_email_click}
                on_email_double_click={handle_open_email_full}
                on_find_from_sender={
                  context_menu_actions.handle_find_from_sender
                }
                on_folder_toggle={context_menu_actions.handle_folder_toggle}
                on_forward={context_menu_actions.handle_forward}
                on_mark_not_spam={context_menu_actions.handle_mark_not_spam}
                on_move_to_inbox={context_menu_actions.handle_move_to_inbox}
                on_open_in_new_window={
                  context_menu_actions.handle_open_in_new_window
                }
                on_reply={context_menu_actions.handle_reply}
                on_reply_all={context_menu_actions.handle_reply_all}
                on_restore={context_menu_actions.handle_restore}
                on_select_only={selection.handle_select_only}
                on_snooze={handle_list_snooze}
                on_spam={context_menu_actions.handle_spam}
                on_tag_toggle={context_menu_actions.handle_tag_toggle}
                on_toggle_date_group={toggle_date_group}
                on_toggle_pin={context_menu_actions.handle_toggle_pin}
                on_toggle_read={context_menu_actions.handle_toggle_read}
                on_toggle_select={selection.handle_toggle_select}
                on_toggle_star={context_menu_actions.handle_toggle_star}
                on_unsnooze={handle_list_unsnooze}
                pinned_emails={
                  held_rows ? held_rows.pinned_emails : pinned_emails
                }
                primary_emails={
                  held_rows ? held_rows.primary_emails : primary_emails
                }
                selected_email_id={selected_email_id}
                selection_menu={selection_menu}
                show_email_preview={preferences.show_email_preview}
                show_message_size={preferences.show_message_size}
                show_profile_pictures={preferences.show_profile_pictures}
                scroller={list_panel}
                show_thread_count={preferences.conversation_grouping !== false}
                tags={list_tags}
                windowed={continuous.active}
              />
            )}
            {continuous.active &&
              filtered_emails.length > 0 &&
              !list_pending &&
              !rows_held && (
                <ListEndStatus
                  key={`${current_view}|${active_filter}`}
                  on_near_end={continuous.request_more}
                  on_retry={continuous.retry}
                  root={list_panel}
                  row_count={filtered_emails.length}
                  status={continuous.status}
                />
              )}
            {show_indexing_notice && <AliasIndexingNotice />}
            {filtered_emails.length > 0 && !list_pending && list_footer}
          </div>
        </div>
      )}
    </>
  );

  const list_chrome = (
    <>
      {!show_full_email_viewer && (
        <EmailListHeader
          active_filter={active_filter}
          alias_direction={alias_view_active ? alias_direction : undefined}
          all_selected={selection.all_selected}
          can_go_next={nav.local_can_go_next}
          can_go_prev={nav.local_can_go_prev}
          continuous={continuous.active}
          current_email_index={nav.message_position.index}
          current_page={current_page}
          current_view={shown_view}
          display_count={other_list_held ? undefined : header_display_count}
          excluded_count={selection.excluded_ids.length}
          filtered_count={pager_total}
          folders={order_folders_as_tree(folders_state.folders).map(
            ({ folder: f, depth }) => ({
              folder_token: f.folder_token,
              name: f.name,
              color: f.color || "#6366f1",
              depth,
              status: selection.get_folder_status_for_selection(f.folder_token),
            }),
          )}
          is_archive_view={is_archive_view}
          is_drafts_view={is_drafts_view}
          is_scheduled_view={is_scheduled_view}
          is_spam_view={current_view === "spam"}
          is_trash_view={current_view === "trash"}
          list_empty={
            empty_state_visible &&
            !folder_not_found &&
            !tag_not_found &&
            !locked_folder
          }
          on_activate_select_all_mode={
            scope_for_view && active_filter === "all"
              ? selection.activate_select_all_mode
              : undefined
          }
          on_archive={handle_archive_wrapped}
          on_category_change={
            category_move_offered
              ? (category) => {
                  if (handle_category_change_wrapped(category)) return;
                  void handle_category_drop(
                    category,
                    email_state.emails
                      .filter((e) => e.is_selected)
                      .map((e) => e.id),
                  );
                }
              : undefined
          }
          on_clear_selection={selection.handle_clear_selection}
          on_compose={on_compose}
          on_delete={handle_delete_wrapped}
          on_empty_spam={toolbar.handle_empty_spam}
          on_empty_trash={toolbar.handle_empty_trash}
          on_filter_change={handle_filter_change}
          on_folder_toggle={(folder_token) => {
            handle_folder_toggle_wrapped(
              folder_token,
              selection.get_folder_status_for_selection(folder_token) === "all",
            );
          }}
          on_mark_read={handle_mark_read_wrapped}
          on_mark_unread={handle_mark_unread_wrapped}
          on_navigate_next={
            nav.effective_email_id ? nav.handle_local_navigate_next : undefined
          }
          on_navigate_prev={
            nav.effective_email_id ? nav.handle_local_navigate_prev : undefined
          }
          on_jump_to_page={show_reading_pane ? handle_page_change : undefined}
          on_page_change={
            nav.effective_email_id ? undefined : handle_page_change
          }
          on_quick_settings_click={on_quick_settings_click}
          on_restore={handle_restore_wrapped}
          on_search_click={on_search_click}
          on_search_result_click={on_search_result_click}
          on_search_submit={on_search_submit}
          on_select_by_filter={selection.handle_select_by_filter}
          on_settings_click={on_settings_click}
          on_custom_snooze={() => set_show_toolbar_custom_snooze(true)}
          on_snooze={handle_snooze_wrapped}
          on_spam={
            is_outgoing_view(current_view) || selection_spam_hidden
              ? undefined
              : handle_spam_wrapped
          }
          on_tag_toggle={(tag_token) => {
            handle_tag_toggle_wrapped(
              tag_token,
              selection.get_tag_status_for_selection(tag_token) === "all",
            );
          }}
          on_toggle_select_all={selection.handle_toggle_select_all}
          on_toggle_star={handle_toggle_star_wrapped}
          on_unarchive={handle_unarchive_wrapped}
          on_view_change={on_view_change}
          page_row_count={live_row_count}
          page_selected_count={selection.page_selected_count}
          page_size={page_size}
          search_context={get_search_context(
            current_view,
            folders_state.folders,
            tags_state.tags,
          )}
          select_all_mode={selection.select_all_mode}
          selection_is_read={
            !selection.select_all_mode &&
            selection.selected_count > 0 &&
            email_state.emails.every(
              (email) => !email.is_selected || email.is_read,
            )
          }
          selected_count={selection.selected_count}
          selection_scope_title={active_category_title}
          some_selected={selection.some_selected}
          spam_count={spam_total}
          tags={order_tags_as_tree(tags_state.tags).map(({ tag, depth }) => ({
            tag_token: tag.tag_token,
            name: tag.name,
            color: tag.color || "#6366f1",
            icon: tag.icon,
            depth,
            status: selection.get_tag_status_for_selection(tag.tag_token),
          }))}
          total_email_count={nav.message_position.total}
          total_messages={effective_total_for_pages}
          total_pages={total_pages}
          trash_count={mail_stats.trash}
          view_title={get_view_title(
            shown_view,
            folders_state.folders,
            tags_state.tags,
            t,
          )}
        />
      )}

      {current_view === "all" &&
        !show_full_email_viewer &&
        on_search_submit && (
          <MailFilterChips on_search_submit={on_search_submit} />
        )}

      {shown_category && !show_full_email_viewer && (
        <CategoryTabs
          active_category={categories.active_category}
          counts={categories.counts}
          counts_pending={!!held_scope || categories.counts_pending}
          on_category_drop={handle_category_drop}
          on_change={categories.set_active_category}
        />
      )}

      {!shown_category && !show_full_email_viewer && (
        <div
          aria-hidden="true"
          className="border-t border-edge-secondary shrink-0"
        />
      )}

      <StorageBanner
        storage_total_bytes={mail_stats.storage_total_bytes}
        storage_used_bytes={mail_stats.storage_used_bytes}
      />

      {should_show_screener_banner({
        view: current_view,
        categories_enabled: categories.enabled,
        active_category: categories.active_category,
        full_viewer_open: show_full_email_viewer,
        selection_mode:
          selection.select_all_mode || selection.selected_count > 0,
      }) && (
        <NewSendersBanner
          on_review={() =>
            window.dispatchEvent(
              new CustomEvent("astermail:navigate", {
                detail: "/new-senders",
              }),
            )
          }
        />
      )}

      {(current_view === "trash" || current_view === "spam") &&
        (() => {
          const is_trash = current_view === "trash";
          const family_enforced = !!family_policy?.enforce_on_members;
          let effective_days: number | null;
          let banner_family_enforced: boolean;

          if (is_trash) {
            if (
              family_enforced &&
              family_policy?.trash_retention_days != null &&
              family_policy.trash_retention_days > 0
            ) {
              effective_days = family_policy.trash_retention_days;
              banner_family_enforced = true;
            } else {
              effective_days = trash_retention_days;
              banner_family_enforced = false;
            }
          } else {
            if (
              family_enforced &&
              family_policy?.spam_retention_days != null &&
              family_policy.spam_retention_days > 0
            ) {
              effective_days = family_policy.spam_retention_days;
              banner_family_enforced = true;
            } else {
              effective_days = spam_retention_days;
              banner_family_enforced = false;
            }
          }

          return effective_days !== null && effective_days > 0 ? (
            <TrashBanner
              compact={is_compact_density(
                resolve_list_density(preferences.mail_list_density),
                preferences.compact_mode ?? false,
              )}
              family_enforced={banner_family_enforced}
              retention_days={effective_days}
              show_profile_pictures={
                preferences.show_profile_pictures !== false
              }
              view={current_view as "trash" | "spam"}
            />
          ) : null;
        })()}
    </>
  );

  const chrome_in_list_column = show_reading_pane && !is_bottom_pane;

  return (
    <ErrorBoundary>
      <div className="relative flex flex-col h-full bg-surf-primary">
        <ListLoadingIndicator
          failed={list_load_blocked}
          is_online={is_online}
          on_go_back={return_to_held_list}
          on_retry={refresh_current_view}
          pending={list_pending}
          quiet_loading={false}
          scope_key={list_scope_key}
        />
        {!chrome_in_list_column && list_chrome}

        <div className="relative flex-1 flex flex-col min-h-0">
          {show_full_email_viewer && split_email_id && (
            <div className="absolute inset-0 z-[2] flex flex-col overflow-hidden">
              <FullEmailViewer
                can_go_next={nav.local_can_go_next}
                can_go_prev={nav.local_can_go_prev}
                current_index={
                  nav.message_position.index >= 0
                    ? nav.message_position.index
                    : undefined
                }
                handles_unlisted_keyboard_actions
                email_id={split_email_id}
                folders={viewer_folders}
                grouped_email_ids={split_email_grouped_ids}
                label_hints={split_email_label_hints}
                local_email={split_local_email ?? undefined}
                on_advance={on_auto_advance}
                on_back={
                  is_reading_pane_expanded
                    ? handle_collapse_reading_pane
                    : on_split_close || (() => {})
                }
                on_edit_draft={handle_edit_thread_draft}
                on_folder_toggle={handle_viewer_folder_toggle}
                on_move_out_of_bin={handle_viewer_move_out_of_bin}
                on_forward={on_forward}
                on_navigate_next={
                  nav.effective_email_id
                    ? nav.handle_local_navigate_next
                    : undefined
                }
                on_navigate_prev={
                  nav.effective_email_id
                    ? nav.handle_local_navigate_prev
                    : undefined
                }
                on_reply={on_reply}
                on_snooze={handle_viewer_snooze}
                snoozed_until={split_email_snoozed_until}
                total_count={nav.message_position.total}
              />
            </div>
          )}
          <div
            className={`flex-1 flex min-h-0 ${is_bottom_pane ? "flex-col" : ""} ${show_full_email_viewer && split_email_id ? "invisible" : ""}`}
          >
            <div
              ref={split_pane.list_column_ref}
              className={`relative flex flex-col min-h-0 min-w-0 ${show_reading_pane ? "" : "flex-1"}`}
              data-list-column=""
              style={
                !show_reading_pane
                  ? undefined
                  : is_bottom_pane
                    ? {
                        height: split_pane.pane_height,
                        flexShrink: 0,
                        flexGrow: 0,
                      }
                    : {
                        width: split_pane.pane_width,
                        flexShrink: 0,
                        flexGrow: 0,
                      }
              }
            >
              {chrome_in_list_column && list_chrome}
              <div
                ref={attach_list_panel}
                aria-busy={list_pending}
                className="mail_list_panel flex-1 min-h-0 overflow-y-auto overflow-x-hidden relative"
                data-key-scroll="list"
                style={{ overflowAnchor: "none" }}
                onScroll={handle_list_scroll}
              >
                {email_list_content}
              </div>
              <div
                ref={list_scrollbar}
                aria-hidden="true"
                className="mail_list_scrollbar"
                tabIndex={-1}
              >
                <div />
              </div>
            </div>
            {show_reading_pane && (
              <>
                <div
                  aria-label={t("mail.resize_reading_pane")}
                  aria-orientation={is_bottom_pane ? "horizontal" : "vertical"}
                  className={`${is_bottom_pane ? "h-px cursor-row-resize" : "w-px cursor-col-resize"} relative z-[1] hover:bg-[var(--accent-color)] focus-visible:bg-[var(--accent-color)] focus-visible:outline-none shrink-0 ${split_pane.is_dragging ? "bg-[var(--accent-color)]" : "bg-edge-primary"}`}
                  role="separator"
                  tabIndex={0}
                  onDoubleClick={split_pane.handle_reset}
                  onKeyDown={split_pane.handle_key_down}
                  onMouseDown={split_pane.handle_drag_start}
                >
                  {is_bottom_pane ? (
                    <div className="absolute inset-x-0 -top-1.5 -bottom-1.5" />
                  ) : (
                    <div className="absolute inset-y-0 start-0 -end-3" />
                  )}
                </div>
                <div
                  ref={split_pane.detail_panel_ref}
                  className="@container overflow-hidden relative"
                  style={
                    is_bottom_pane
                      ? { flex: 1, minHeight: 0 }
                      : { flex: 1, minWidth: 0 }
                  }
                >
                  {split_scheduled_data ? (
                    <SplitScheduledViewer
                      on_close={on_split_scheduled_close || (() => {})}
                      on_edit={on_scheduled_edit}
                      scheduled_data={split_scheduled_data}
                    />
                  ) : split_email_id ? (
                    <SplitEmailViewer
                      handles_unlisted_keyboard_actions
                      email_id={split_email_id}
                      folders={viewer_folders}
                      grouped_email_ids={split_email_grouped_ids}
                      label_hints={split_email_label_hints}
                      local_email={split_local_email ?? undefined}
                      on_advance={on_auto_advance}
                      on_close={on_split_close || (() => {})}
                      on_expand={handle_expand_reading_pane}
                      on_folder_toggle={handle_viewer_folder_toggle}
                      on_move_out_of_bin={handle_viewer_move_out_of_bin}
                      on_forward={on_forward}
                      on_reply={on_reply}
                      on_snooze={handle_viewer_snooze}
                      snoozed_until={split_email_snoozed_until}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-txt-muted">
                      {t("mail.select_message_to_read")}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <InboxDialogs
          bulk_delete_is_permanent={toolbar.selection_has_trashed}
          single_delete_is_permanent={toolbar.pending_delete_is_permanent}
          cancel_archive={toolbar.cancel_archive}
          cancel_delete={toolbar.cancel_delete}
          cancel_empty_spam={toolbar.cancel_empty_spam}
          cancel_empty_trash={toolbar.cancel_empty_trash}
          cancel_single_archive={toolbar.cancel_single_archive}
          cancel_single_delete={toolbar.cancel_single_delete}
          cancel_single_spam={toolbar.cancel_single_spam}
          cancel_spam={toolbar.cancel_spam}
          confirm_archive={toolbar.confirm_archive}
          confirm_delete={toolbar.confirm_delete}
          confirm_empty_spam={toolbar.confirm_empty_spam}
          confirm_empty_trash={toolbar.confirm_empty_trash}
          dont_ask_empty_trash={toolbar.dont_ask_empty_trash}
          set_dont_ask_empty_trash={toolbar.set_dont_ask_empty_trash}
          confirm_single_archive={toolbar.confirm_single_archive}
          confirm_single_delete={toolbar.confirm_single_delete}
          confirm_single_spam={toolbar.confirm_single_spam}
          confirm_spam={toolbar.confirm_spam}
          confirmations={toolbar.confirmations}
          current_view={current_view}
          custom_snooze_open={
            custom_snooze_email !== null || show_toolbar_custom_snooze
          }
          dont_ask_archive={toolbar.dont_ask_archive}
          dont_ask_delete={toolbar.dont_ask_delete}
          dont_ask_single_archive={toolbar.dont_ask_single_archive}
          dont_ask_single_delete={toolbar.dont_ask_single_delete}
          dont_ask_single_spam={toolbar.dont_ask_single_spam}
          dont_ask_spam={toolbar.dont_ask_spam}
          is_emptying_spam={toolbar.is_emptying_spam}
          is_emptying_trash={toolbar.is_emptying_trash}
          on_custom_snooze={async (snooze_until) => {
            if (custom_snooze_email) {
              return await handle_snooze(custom_snooze_email.id, snooze_until);
            }
            if (show_toolbar_custom_snooze) {
              return await handle_snooze_wrapped(snooze_until);
            }

            return true;
          }}
          on_custom_snooze_close={() => {
            set_custom_snooze_email(null);
            set_show_toolbar_custom_snooze(false);
          }}
          selected_count={selection.selected_count}
          set_dont_ask_archive={toolbar.set_dont_ask_archive}
          set_dont_ask_delete={toolbar.set_dont_ask_delete}
          set_dont_ask_single_archive={toolbar.set_dont_ask_single_archive}
          set_dont_ask_single_delete={toolbar.set_dont_ask_single_delete}
          set_dont_ask_single_spam={toolbar.set_dont_ask_single_spam}
          set_dont_ask_spam={toolbar.set_dont_ask_spam}
          show_empty_spam_dialog={toolbar.show_empty_spam_dialog}
          show_empty_trash_dialog={toolbar.show_empty_trash_dialog}
          show_single_archive_confirm={toolbar.show_single_archive_confirm}
          show_single_delete_confirm={toolbar.show_single_delete_confirm}
          show_single_spam_confirm={toolbar.show_single_spam_confirm}
          spam_count={spam_total}
          trash_count={mail_stats.trash}
        />
        <ConfirmModal
          hide_dont_ask
          confirm_text={
            pending_select_all_action
              ? t(pending_select_all_action.label_key)
              : t("common.ok")
          }
          confirm_variant={
            pending_select_all_action &&
            DESTRUCTIVE_BULK_ACTION_LABELS.has(
              pending_select_all_action.label_key,
            )
              ? "destructive"
              : "default"
          }
          description={
            active_category_title
              ? t("mail.confirm_bulk_action_scope_description", {
                  count: pending_bulk_action_count,
                  scope: active_category_title,
                })
              : t("mail.confirm_bulk_action_count_description", {
                  count: pending_bulk_action_count,
                })
          }
          dont_ask={false}
          on_cancel={() => set_pending_select_all_action(null)}
          on_confirm={() => {
            const pending = pending_select_all_action;

            set_pending_select_all_action(null);
            pending?.run();
          }}
          on_dont_ask_change={() => {}}
          show={pending_select_all_action !== null}
          title={
            pending_select_all_action
              ? t(pending_select_all_action.label_key)
              : t("mail.confirm_bulk_action_title")
          }
        />
      </div>
    </ErrorBoundary>
  );
}
