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
import type { InboxEmail } from "@/types/email";

import { useState, useMemo, useCallback, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowLeftIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  StarIcon,
  AdjustmentsHorizontalIcon,
} from "@heroicons/react/24/solid";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { IslandIconButton, Tooltip } from "@aster/ui";

import {
  MIN_LIST_WIDTH,
  SEARCH_LOADING_DELAY_MS,
  SEARCH_ROW_DIVIDER_CLASS,
  SearchResultsPageProps,
  SortOption,
  extract_snippet,
} from "./helpers";
import { use_search_results_page } from "./use_search_results_page";
import { search_row_key } from "./thread_grouping";

import {
  MarkReadIcon,
  MarkUnreadIcon,
} from "@/components/email/read_state_icons";
import {
  SearchEmptyState,
  SearchIndexingRow,
  SearchIndexingState,
  use_search_index_status,
  type SearchEmptyAction,
} from "@/components/search/search_indexing_notice";
import { emit_mail_items_removed } from "@/hooks/mail_events";
import { build_sender_mail_query } from "@/utils/contact_mail_search";
import { PageLoadingNotice } from "@/components/common/page_loading_notice";
import { InboxHeader } from "@/components/inbox/inbox_header";
import { InboxEmailListItem } from "@/components/email/inbox_email_list_item";
import { EmailContextMenuContent } from "@/components/email/email_context_menu";
import {
  can_move_to_category,
  move_items_to_category,
} from "@/components/email/inbox/category_move";
import {
  bin_source_of,
  move_out_of_bin,
} from "@/hooks/email_actions/move_out_of_bin";
import { move_destination_message } from "@/hooks/email_actions/move_destination";
import { emit_mail_changed } from "@/hooks/email_action_types";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { ContextMenu, ContextMenuTrigger } from "@/components/ui/context_menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { SplitEmailViewer } from "@/components/email/split_email_viewer";
import { FullEmailViewer } from "@/components/email/full_email_viewer";
import { Spinner } from "@/components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { compute_highlight_ranges, apply_highlights } from "@/hooks/use_search";
import { HighlightedText } from "@/components/search/search_result_item";
import { SearchChipRow } from "@/components/search/search_chip_row";
import { CorrectionNotice } from "@/components/search/correction_notice";
import { AdvancedFilterModal } from "@/components/search/advanced_filter_modal";
import { CustomSnoozeModal } from "@/components/modals/custom_snooze_modal";
import { resolve_list_density } from "@/lib/list_density";
import { show_toast } from "@/components/toast/simple_toast";
import { use_open_reply_compose } from "@/components/email/inbox/use_open_reply_compose";
import { use_auth } from "@/contexts/auth_context";
import { use_folders } from "@/hooks/use_folders";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { with_not_spam_notice } from "@/lib/not_spam_notice";
import { cn, is_spam_reportable, spam_reportable_only } from "@/lib/utils";
import { order_folders_as_tree } from "@/hooks/use_folders/tree";
import { order_tags_as_tree } from "@/hooks/tag_tree";
import { snooze_email } from "@/services/api/snooze";
import { bulk_add_folder, bulk_remove_folder } from "@/services/api/mail";
import { use_tags } from "@/hooks/use_tags";
import { bulk_add_tag, bulk_remove_tag } from "@/services/api/tags";
import { open_email_in_new_window } from "@/utils/open_email_window";
import { search_view_for_path, set_search_scope } from "@/utils/search_query";
import { clear_filter_operators } from "@/utils/search_operators";
import { report_phishing_for_emails } from "@/components/email/viewer_shared/report_phishing";

export const SEARCH_NOTICE_DIVIDER =
  "border-b border-[var(--aster-island-divider,var(--aster-floating-divider,var(--border-secondary)))]";

export function SearchResultsPage(props: SearchResultsPageProps) {
  const {
    query,
    on_close,
    on_result_click,
    on_search_submit,
    split_email_id,
    on_split_close,
    on_settings_click,
    on_quick_settings_click,
    on_reply,
    on_forward,
  } = props;
  const location = useLocation();
  const scope_view = search_view_for_path(location.pathname);
  const {
    t,
    preferences,
    search_page_size,
    state,
    dismiss_correction,
    email_actions,
    is_slow,
    content_search_enabled,
    filters,
    set_filters,
    advanced_open,
    set_advanced_open,
    selected_ids,
    set_selected_ids,
    search_page,
    set_search_page,
    perform_search,
    apply_flag_patch,
    handle_disable_content_search,
    handle_enable_content_search,
    search_terms,
    filtered_results,
    paged_results,
    total_search_pages,
    handle_toggle_select,
    handle_email_click,
    fetch_as_minimal_emails,
    handle_select_all_visible,
    handle_bulk_archive,
    handle_bulk_delete,
    delete_emails,
    search_delete_dialog,
    handle_bulk_mark_read,
    handle_bulk_mark_unread,
    handle_bulk_toggle_star,
    handle_bulk_spam,
    handle_bulk_tag_toggle,
    handle_bulk_folder_toggle,
    get_tag_status_for_selection,
    get_folder_status_for_selection,
    handle_select_by_filter,
    active_filter_count,
    is_loading,
    is_dragging,
    pane_width,
    list_panel_ref,
    detail_panel_ref,
    handle_drag_start,
    is_fullpage_mode,
    selection_all_selected,
    selection_some_selected,
    search_nav_index,
    search_can_go_prev,
    search_can_go_next,
    handle_search_navigate_prev,
    handle_search_navigate_next,
    handle_search_auto_advance,
    show_full_email_viewer,
  } = use_search_results_page(props);
  const is_awaiting_first_results = is_loading && filtered_results.length === 0;
  const show_loading_rows = use_delayed_flag(
    is_awaiting_first_results,
    SEARCH_LOADING_DELAY_MS,
  );
  const is_showing_stale_results = use_delayed_flag(
    state.is_searching &&
      state.results_query !== state.query &&
      filtered_results.length > 0,
    SEARCH_LOADING_DELAY_MS,
    0,
  );
  const index_status = use_search_index_status(
    state.index_pending,
    state.indexed_count,
    is_awaiting_first_results,
  );
  const is_split_view = !!split_email_id;
  const plain_list_ref = useRef<HTMLDivElement>(null);
  const scroll_top_ref = useRef(0);

  const handle_list_scroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>): void => {
      if (e.target === e.currentTarget) {
        scroll_top_ref.current = e.currentTarget.scrollTop;
      }
    },
    [],
  );

  useLayoutEffect(() => {
    scroll_top_ref.current = 0;
    const container = plain_list_ref.current ?? list_panel_ref.current;

    if (container) container.scrollTop = 0;
  }, [query, list_panel_ref]);

  useLayoutEffect(() => {
    const container = plain_list_ref.current ?? list_panel_ref.current;

    if (container) container.scrollTop = scroll_top_ref.current;
  }, [is_split_view, show_full_email_viewer, list_panel_ref]);

  const sort_dropdown = (
    <Select
      value={filters.sort_by}
      onValueChange={(v) =>
        set_filters((prev) => ({ ...prev, sort_by: v as SortOption }))
      }
    >
      <SelectTrigger className="h-7 text-[11px] w-auto gap-1 px-2 py-1">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="relevant">{t("mail.sort_relevance")}</SelectItem>
        <SelectItem value="recent">{t("mail.sort_newest")}</SelectItem>
      </SelectContent>
    </Select>
  );

  const menu_email_ref = useRef<InboxEmail | null>(null);
  const [menu_snapshot, set_menu_snapshot] = useState<InboxEmail | null>(null);
  const menu_email = useMemo(
    () =>
      menu_snapshot
        ? ((filtered_results.find((r) => r.id === menu_snapshot.id) as
            InboxEmail | undefined) ?? menu_snapshot)
        : null,
    [filtered_results, menu_snapshot],
  );

  menu_email_ref.current = menu_email;

  const handle_row_context_menu = useCallback((email: InboxEmail) => {
    set_menu_snapshot(email);
    menu_email_ref.current = email;
  }, []);

  const menu_selection = useMemo(() => {
    if (
      !menu_email ||
      selected_ids.size < 2 ||
      !selected_ids.has(menu_email.id)
    ) {
      return null;
    }

    const selected = filtered_results.filter((r) => selected_ids.has(r.id));

    return {
      count: selected_ids.size,
      can_report_spam: selected.some(is_spam_reportable),
      is_all_mode: false,
      has_unread: selected.some((r) => !r.is_read),
      has_read: selected.some((r) => r.is_read),
    };
  }, [menu_email, selected_ids, filtered_results]);

  const [custom_snooze_target, set_custom_snooze_target] =
    useState<InboxEmail | null>(null);

  const run_single = useCallback(
    async (
      fn: (emails: InboxEmail[]) => Promise<unknown>,
      removes: boolean,
      target: InboxEmail | null = menu_email_ref.current,
    ) => {
      if (!target) return;

      const { emails, failed } = await fetch_as_minimal_emails(
        (target.grouped_email_ids?.length ?? 0) > 1
          ? (target.grouped_email_ids as string[])
          : [target.id],
      );

      if (failed) {
        show_toast(t("common.something_went_wrong_try_again"), "error");

        return;
      }

      if (emails.length === 0) return;

      await fn(emails);

      if (removes) emit_mail_items_removed({ ids: emails.map((e) => e.id) });
    },
    [fetch_as_minimal_emails, t],
  );

  const run_snooze = (snooze_until: Date, target?: InboxEmail | null) =>
    run_single(
      async (emails) => {
        const results = await Promise.all(
          emails.map((email) => snooze_email(email.id, snooze_until)),
        );

        if (results.some((result) => result.error)) {
          show_toast(t("common.failed_to_update"), "error");
        }
      },
      true,
      target,
    );

  const { user } = use_auth();
  const open_reply_compose = use_open_reply_compose(
    on_reply,
    on_forward,
    user?.email,
  );
  const { state: tags_state } = use_tags();
  const menu_tags = useMemo(
    () =>
      order_tags_as_tree(tags_state.tags).map(({ tag, depth }) => ({
        tag_token: tag.tag_token,
        name: tag.name,
        color: tag.color || "#6366f1",
        icon: tag.icon,
        depth,
        is_assigned: (menu_email?.tags ?? []).some(
          (assigned) => assigned.id === tag.tag_token,
        ),
      })),
    [tags_state.tags, menu_email],
  );

  const handle_menu_tag_toggle = useCallback(
    (tag_token: string) =>
      void run_single(async (emails) => {
        const ids = emails.map((email) => email.id);
        const tag = menu_tags.find((entry) => entry.tag_token === tag_token);
        const result = tag?.is_assigned
          ? await bulk_remove_tag(ids, tag_token)
          : await bulk_add_tag(ids, tag_token);

        if (result.error) {
          show_toast(t("common.failed_to_update"), "error");

          return;
        }

        const label = tag?.name || t("common.label_fallback");

        show_toast(
          tag?.is_assigned
            ? t("common.removed_label", { label })
            : t("common.added_label", { label }),
          "success",
        );
        perform_search(props.query);
      }, false),
    [run_single, menu_tags, perform_search, props.query, t],
  );

  const { state: folders_state } = use_folders();
  const menu_folders = useMemo(
    () =>
      order_folders_as_tree(folders_state.folders).map(({ folder, depth }) => ({
        id: folder.folder_token,
        name: folder.name,
        color: folder.color || "#6366f1",
        depth,
      })),
    [folders_state.folders],
  );

  const handle_menu_move_out_of_bin = useCallback(
    (target_folder_token: string | null) =>
      void run_single(async (emails) => {
        const source = menu_email_ref.current
          ? bin_source_of(menu_email_ref.current, "search")
          : null;

        if (!source) return;

        const result = await move_out_of_bin({
          emails,
          source,
          target_folder_token,
          conversation_grouping: preferences.conversation_grouping,
        });

        const with_notice = (message: string): string =>
          source === "spam" && result.moved.length > 0
            ? with_not_spam_notice(t, message)
            : message;

        if (result.moved.length === 0 || result.filing_failed) {
          show_toast(with_notice(t("common.failed_to_update")), "error");
          perform_search(props.query);

          return;
        }

        emit_mail_changed();
        invalidate_mail_stats();
        show_toast(
          with_notice(
            move_destination_message(
              t,
              result.destination_folder_token,
              (token) =>
                menu_folders.find((folder) => folder.id === token)?.name,
            ),
          ),
          "success",
        );
        perform_search(props.query);
      }, false),
    [
      run_single,
      menu_folders,
      perform_search,
      props.query,
      preferences.conversation_grouping,
      t,
    ],
  );

  const handle_menu_folder_toggle = useCallback(
    (folder_token: string) => {
      if (
        menu_email_ref.current &&
        bin_source_of(menu_email_ref.current, "search")
      ) {
        handle_menu_move_out_of_bin(folder_token);

        return;
      }
      void run_single(async (emails) => {
        const ids = emails.map((email) => email.id);
        const assigned = (menu_email_ref.current?.folders ?? []).some(
          (folder) => folder.folder_token === folder_token,
        );
        const scope = {
          include_thread: preferences.conversation_grouping !== false,
        };
        const result = assigned
          ? await bulk_remove_folder(ids, folder_token, scope)
          : await bulk_add_folder(ids, folder_token, scope);

        if (result.error) {
          show_toast(t("common.failed_to_update"), "error");

          return;
        }

        const folder_name =
          menu_folders.find((folder) => folder.id === folder_token)?.name ||
          t("common.folder_fallback");

        show_toast(
          assigned
            ? t("common.removed_from_folder", { folder: folder_name })
            : t("common.moved_to_folder", { folder: folder_name }),
          "success",
        );
        perform_search(props.query);
      }, false);
    },
    [
      run_single,
      menu_folders,
      perform_search,
      props.query,
      handle_menu_move_out_of_bin,
      preferences.conversation_grouping,
      t,
    ],
  );

  const overflow_menu = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IslandIconButton label={t("common.more")}>
          <EllipsisVerticalIcon />
        </IslandIconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-56">
        <DropdownMenuItem onClick={() => handle_select_by_filter("unread")}>
          <MarkUnreadIcon className="w-4 h-4" />
          {t("common.select_unread")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handle_select_by_filter("starred")}>
          <StarIcon className="w-4 h-4" />
          {t("common.select_starred")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handle_select_all_visible}>
          <CheckCircleIcon className="w-4 h-4" />
          {t("common.select_all")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={selected_ids.size === 0}
          onClick={handle_bulk_mark_read}
        >
          <MarkReadIcon className="w-4 h-4" />
          {t("mail.mark_as_read")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => set_advanced_open(true)}>
          <AdjustmentsHorizontalIcon className="w-4 h-4" />
          {t("mail.chip_advanced_search")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const handle_refine_query = useCallback(() => {
    window.dispatchEvent(new Event("aster:focus-search"));
  }, []);

  const handle_find_from_sender = useCallback(
    (email: { sender_email?: string | null }) => {
      const sender_query = build_sender_mail_query(email.sender_email);

      if (!sender_query) return;
      set_selected_ids(new Set());
      window.dispatchEvent(
        new CustomEvent("astermail:open-search-with-query", {
          detail: { query: sender_query },
        }),
      );
    },
    [],
  );

  const slow_notice = (
    <div className="flex flex-col items-center justify-center text-center gap-1.5 px-4 py-8 border-b border-[var(--aster-island-divider,var(--aster-floating-divider,var(--border-secondary)))]">
      <p
        className="text-sm font-medium"
        style={{ color: "var(--text-primary)" }}
      >
        {t("mail.search_taking_too_long")}
      </p>
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
        {t("mail.search_refine_terms")}
      </p>
      <div className="flex items-center justify-center gap-3 mt-1.5">
        <button
          className="flex-shrink-0 text-xs font-medium text-brand rounded-md px-2 py-1 hover:bg-brand/10 transition-colors"
          type="button"
          onClick={handle_refine_query}
        >
          {t("mail.refine_your_search_action")}
        </button>
        {content_search_enabled && (
          <button
            className="flex-shrink-0 text-xs font-medium text-brand rounded-md px-2 py-1 hover:bg-brand/10 transition-colors"
            type="button"
            onClick={handle_disable_content_search}
          >
            {t("mail.turn_off_indexing_action")}
          </button>
        )}
      </div>
    </div>
  );

  const include_spam_trash = () =>
    on_search_submit?.(set_search_scope(query, scope_view, "anywhere"));

  const empty_actions: SearchEmptyAction[] = [
    ...(active_filter_count > 0 && on_search_submit
      ? [
          {
            label: t("mail.clear_filters"),
            on_click: () => on_search_submit(clear_filter_operators(query)),
            testid: "search-clear-filters",
          },
        ]
      : []),
    ...(!content_search_enabled
      ? [
          {
            label: t("mail.search_message_content"),
            on_click: handle_enable_content_search,
            testid: "search-enable-content",
          },
        ]
      : []),
  ];
  const has_hidden_matches = state.hidden_spam_trash > 0 && !!on_search_submit;

  const email_list_body = (
    <>
      {filtered_results.length === 0 && index_status.is_active ? (
        <SearchIndexingState
          actions={empty_actions}
          search_content={content_search_enabled}
          status={index_status}
          testid="search-indexing-empty"
        />
      ) : is_awaiting_first_results ? (
        show_loading_rows && (
          <div>
            {is_slow && slow_notice}
            {!is_slow && <PageLoadingNotice delay={0} />}
          </div>
        )
      ) : state.error && filtered_results.length === 0 ? (
        <SearchEmptyState
          actions={[
            {
              label: t("common.retry"),
              on_click: () => perform_search(query),
              primary: true,
            },
          ]}
          icon={ExclamationTriangleIcon}
          testid="search-error-state"
          title={state.error}
        />
      ) : filtered_results.length === 0 ? (
        <SearchEmptyState
          actions={[
            ...(has_hidden_matches
              ? [
                  {
                    label: t("mail.view_spam_trash_messages"),
                    on_click: include_spam_trash,
                    primary: true,
                    testid: "search-include-spam-trash",
                  },
                ]
              : []),
            ...empty_actions,
          ]}
          body={
            has_hidden_matches
              ? t("mail.spam_trash_hidden_notice")
              : active_filter_count > 0
                ? t("mail.search_filters_active")
                : undefined
          }
          icon={MagnifyingGlassIcon}
          testid="search-no-results"
          title={
            query.trim()
              ? t("mail.no_emails_match_query", { query: query.trim() })
              : t("mail.no_results_found")
          }
        />
      ) : (
        <div
          aria-busy={is_showing_stale_results || undefined}
          className="contents"
        >
          {is_showing_stale_results && (
            <div
              aria-hidden="true"
              className="h-0.5 w-full overflow-hidden"
              data-testid="search-refresh-bar"
            >
              <div className="h-full w-2/5 rounded-full bg-brand animate-[sync_bar_indeterminate_1.5s_ease-in-out_infinite] motion-reduce:animate-none" />
            </div>
          )}
          {index_status.is_active && (
            <SearchIndexingRow
              className="border-b border-[var(--aster-island-divider,var(--aster-floating-divider,var(--border-secondary)))]"
              search_content={content_search_enabled}
              status={index_status}
            />
          )}
          <CorrectionNotice
            className="border-b border-[var(--aster-island-divider,var(--aster-floating-divider,var(--border-secondary)))]"
            correction={state.correction}
            on_dismiss={dismiss_correction}
          />
          {paged_results.map((email) => {
            const snippet = extract_snippet(email.preview, search_terms);
            const snippet_highlights = snippet
              ? apply_highlights(
                  snippet,
                  compute_highlight_ranges(snippet, search_terms),
                )
              : [];

            return (
              <InboxEmailListItem
                key={search_row_key(
                  email,
                  preferences.conversation_grouping !== false,
                )}
                className={cn(
                  SEARCH_ROW_DIVIDER_CLASS,
                  "transition-opacity duration-150",
                  is_showing_stale_results && "opacity-60",
                )}
                current_view="search"
                density={resolve_list_density(preferences.mail_list_density)}
                email={email as InboxEmail}
                is_active={
                  !!split_email_id &&
                  (email.id === split_email_id ||
                    (email.grouped_email_ids?.includes(split_email_id) ??
                      false))
                }
                on_email_click={handle_email_click}
                on_toggle_select={handle_toggle_select}
                search_preview_node={
                  snippet_highlights.length > 0 ? (
                    <HighlightedText
                      highlights={snippet_highlights}
                      text={snippet}
                    />
                  ) : undefined
                }
                show_email_preview={preferences.show_email_preview}
                show_message_size={preferences.show_message_size}
                show_profile_pictures={preferences.show_profile_pictures}
                show_thread_count={preferences.conversation_grouping !== false}
                onContextMenu={() =>
                  handle_row_context_menu(email as InboxEmail)
                }
              />
            );
          })}

          {state.is_loading_more && (
            <div className="flex items-center justify-center py-4">
              <Spinner className="text-[var(--accent-color)]" size="md" />
            </div>
          )}

          {paged_results.length > 0 && (
            <div
              className="text-center py-4 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {total_search_pages > 1
                ? t("mail.use_arrows_to_navigate")
                : t("mail.end_of_results")}
            </div>
          )}
        </div>
      )}
    </>
  );

  const email_list_content = (
    <ContextMenu modal={false}>
      <ContextMenuTrigger asChild>
        <div style={{ display: "contents" }}>{email_list_body}</div>
      </ContextMenuTrigger>
      {menu_email && (
        <EmailContextMenuContent
          key={menu_email.id}
          categories_enabled={preferences.inbox_categories_enabled !== false}
          current_view="search"
          email={menu_email}
          on_category_change={
            !menu_selection &&
            menu_email.item_type === "received" &&
            can_move_to_category(menu_email)
              ? (category) => {
                  void move_items_to_category([menu_email], category, {
                    t,
                    custom_categories: preferences.custom_categories,
                  });
                }
              : undefined
          }
          folders={
            menu_selection
              ? menu_folders.map((folder) => ({
                  ...folder,
                  is_assigned:
                    get_folder_status_for_selection(folder.id) === "all",
                }))
              : menu_folders
          }
          on_archive={() =>
            menu_selection
              ? void handle_bulk_archive()
              : void run_single(async (emails) => {
                  if (await email_actions.bulk_archive(emails)) {
                    apply_flag_patch(
                      emails.map((e) => e.id),
                      { is_archived: true, is_trashed: false, is_spam: false },
                    );
                  }
                }, true)
          }
          on_delete={() =>
            menu_selection
              ? void handle_bulk_delete()
              : void run_single((emails) => delete_emails(emails), false)
          }
          on_find_from_sender={() => handle_find_from_sender(menu_email)}
          on_report_phishing={
            menu_selection || !is_spam_reportable(menu_email)
              ? undefined
              : () =>
                  void report_phishing_for_emails(
                    [menu_email],
                    menu_email.is_spam === true,
                    t,
                  ).then((outcome) => {
                    if (outcome === "moved") {
                      apply_flag_patch([menu_email.id], {
                        is_spam: true,
                        is_trashed: false,
                      });
                    }
                  })
          }
          on_folder_toggle={
            menu_selection
              ? (folder_token: string) =>
                  void handle_bulk_folder_toggle(folder_token)
              : handle_menu_folder_toggle
          }
          on_forward={() => open_reply_compose("forward", menu_email)}
          on_mark_read={
            menu_selection ? () => void handle_bulk_mark_read() : undefined
          }
          on_mark_unread={
            menu_selection ? () => void handle_bulk_mark_unread() : undefined
          }
          on_move_to_inbox={
            !menu_selection && bin_source_of(menu_email, "search")
              ? () => handle_menu_move_out_of_bin(null)
              : undefined
          }
          on_open_in_new_window={() => {
            if (!open_email_in_new_window(menu_email.id)) {
              show_toast(t("common.something_went_wrong"), "error");
            }
          }}
          on_reply={() => open_reply_compose("reply", menu_email)}
          on_reply_all={() => open_reply_compose("reply_all", menu_email)}
          on_custom_snooze={
            menu_selection
              ? undefined
              : () => set_custom_snooze_target(menu_email)
          }
          on_snooze={
            menu_selection
              ? undefined
              : (snooze_until: Date) => run_snooze(snooze_until)
          }
          on_spam={
            (
              menu_selection
                ? menu_selection.can_report_spam
                : is_spam_reportable(menu_email)
            )
              ? () =>
                  menu_selection
                    ? void handle_bulk_spam()
                    : void run_single(async (selected) => {
                        const emails = spam_reportable_only(selected);

                        if (await email_actions.bulk_mark_spam(emails)) {
                          apply_flag_patch(
                            emails.map((e) => e.id),
                            { is_spam: true, is_trashed: false },
                          );
                        }
                      }, true)
              : undefined
          }
          on_tag_toggle={
            menu_selection
              ? (tag_token: string) => void handle_bulk_tag_toggle(tag_token)
              : handle_menu_tag_toggle
          }
          on_toggle_pin={() =>
            void run_single(
              (emails) =>
                Promise.all(
                  emails.map((email) => email_actions.toggle_pin(email)),
                ),
              false,
            )
          }
          on_toggle_read={() =>
            void run_single(
              (emails) =>
                email_actions.bulk_mark_read(emails, !menu_email.is_read),
              false,
            )
          }
          selection={menu_selection ?? undefined}
          tags={
            menu_selection
              ? menu_tags.map((tag) => ({
                  ...tag,
                  is_assigned:
                    get_tag_status_for_selection(tag.tag_token) === "all",
                }))
              : menu_tags
          }
        />
      )}
    </ContextMenu>
  );

  return (
    <div
      className="flex flex-col h-full"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {!show_full_email_viewer && (
        <div className="flex-shrink-0 min-w-0">
          <InboxHeader
            all_selected={selection_all_selected}
            can_go_next={is_split_view ? search_can_go_next : false}
            can_go_prev={is_split_view ? search_can_go_prev : false}
            current_email_index={is_split_view ? search_nav_index : undefined}
            current_page={search_page}
            filtered_count={filtered_results.length}
            folders={menu_folders.map((folder) => ({
              folder_token: folder.id,
              name: folder.name,
              color: folder.color,
              depth: folder.depth,
              status: get_folder_status_for_selection(folder.id),
            }))}
            hide_filter={true}
            hide_quick_actions={true}
            hide_view_switcher={true}
            list_empty={
              filtered_results.length === 0 &&
              !is_awaiting_first_results &&
              !index_status.is_active
            }
            leading_left_slot={
              <Tooltip tip={t("common.back")}>
                <button
                  aria-label={t("common.back")}
                  className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)] text-[var(--icon-secondary)] hover:text-[var(--icon-active)] flex-shrink-0"
                  type="button"
                  onClick={on_close}
                >
                  <ArrowLeftIcon className="w-[18px] h-[18px] rtl:-scale-x-100" />
                </button>
              </Tooltip>
            }
            leading_toolbar_slot={sort_dropdown}
            on_archive={handle_bulk_archive}
            on_delete={handle_bulk_delete}
            on_folder_toggle={(folder_token) =>
              void handle_bulk_folder_toggle(folder_token)
            }
            on_mark_read={handle_bulk_mark_read}
            on_mark_unread={handle_bulk_mark_unread}
            on_navigate_next={
              is_split_view ? handle_search_navigate_next : undefined
            }
            on_navigate_prev={
              is_split_view ? handle_search_navigate_prev : undefined
            }
            on_jump_to_page={set_search_page}
            on_page_change={is_split_view ? undefined : set_search_page}
            on_quick_settings_click={on_quick_settings_click}
            on_search_result_click={on_result_click}
            on_search_submit={on_search_submit}
            on_select_by_filter={handle_select_by_filter}
            on_settings_click={on_settings_click || (() => {})}
            on_spam={
              filtered_results.some(
                (r) => selected_ids.has(r.id) && is_spam_reportable(r),
              )
                ? handle_bulk_spam
                : undefined
            }
            on_tag_toggle={(tag_token) =>
              void handle_bulk_tag_toggle(tag_token)
            }
            on_toggle_select_all={handle_select_all_visible}
            on_toggle_star={handle_bulk_toggle_star}
            overflow_menu_slot={overflow_menu}
            page_size={search_page_size}
            search_context={query}
            select_all_disabled={paged_results.length === 0}
            selected_count={selected_ids.size}
            some_selected={selection_some_selected}
            tags={menu_tags.map((tag) => ({
              tag_token: tag.tag_token,
              name: tag.name,
              color: tag.color,
              icon: tag.icon,
              depth: tag.depth,
              status: get_tag_status_for_selection(tag.tag_token),
            }))}
            total_email_count={filtered_results.length}
            view_title={t("common.search")}
          />
          {on_search_submit && (
            <SearchChipRow
              on_advanced_click={() => set_advanced_open(true)}
              on_query_change={on_search_submit}
              query={query}
              scope_view={scope_view}
            />
          )}
          {(state.index_incomplete || state.index_pending) &&
            !index_status.is_active && (
              <div
                className={`flex items-center gap-2 px-4 py-2 text-xs ${SEARCH_NOTICE_DIVIDER}`}
                data-testid="search-index-incomplete-notice"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="min-w-0">
                  {state.index_incomplete
                    ? t("mail.search_index_incomplete")
                    : t("mail.search_index_partial")}
                </span>
              </div>
            )}
          {state.hidden_spam_trash > 0 && filtered_results.length > 0 && (
            <div
              className={`flex items-center gap-2 px-4 py-2 text-xs ${SEARCH_NOTICE_DIVIDER}`}
              data-testid="search-spam-trash-notice"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="min-w-0">
                {t("mail.spam_trash_hidden_notice")}
              </span>
              {on_search_submit && (
                <button
                  className="flex-shrink-0 font-medium text-brand hover:underline"
                  type="button"
                  onClick={include_spam_trash}
                >
                  {t("mail.view_spam_trash_messages")}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {show_full_email_viewer && split_email_id ? (
        <div className="flex-1 overflow-hidden">
          <FullEmailViewer
            handles_keyboard_actions
            can_go_next={search_can_go_next}
            can_go_prev={search_can_go_prev}
            current_index={search_nav_index >= 0 ? search_nav_index : undefined}
            email_id={split_email_id}
            on_advance={handle_search_auto_advance}
            on_back={on_split_close || (() => {})}
            on_navigate_next={handle_search_navigate_next}
            on_navigate_prev={handle_search_navigate_prev}
            total_count={filtered_results.length}
          />
        </div>
      ) : is_split_view && !is_fullpage_mode ? (
        <div
          className="flex-1 flex min-h-0"
          style={{
            cursor: is_dragging ? "col-resize" : undefined,
            userSelect: is_dragging ? "none" : undefined,
          }}
        >
          <div
            ref={list_panel_ref}
            className="overflow-y-auto overflow-x-hidden"
            style={{
              width: pane_width,
              minWidth: MIN_LIST_WIDTH,
              flexShrink: 0,
              flexGrow: 0,
            }}
            onScroll={handle_list_scroll}
          >
            {email_list_content}
          </div>
          <div
            className="w-px cursor-col-resize relative hover:bg-brand"
            role="presentation"
            style={{
              backgroundColor: is_dragging
                ? "var(--accent-blue)"
                : "var(--border-primary)",
              flexShrink: 0,
            }}
            onMouseDown={handle_drag_start}
          >
            <div className="absolute inset-y-0 -start-1.5 -end-1.5" />
          </div>
          <div
            ref={detail_panel_ref}
            className="overflow-hidden"
            style={{
              flex: 1,
              minWidth: 0,
              pointerEvents: is_dragging ? "none" : "auto",
            }}
          >
            <SplitEmailViewer
              handles_keyboard_actions
              can_go_next={search_can_go_next}
              can_go_prev={search_can_go_prev}
              current_index={
                search_nav_index >= 0 ? search_nav_index : undefined
              }
              email_id={split_email_id}
              on_advance={handle_search_auto_advance}
              on_close={on_split_close || (() => {})}
              on_navigate_next={handle_search_navigate_next}
              on_navigate_prev={handle_search_navigate_prev}
              total_count={filtered_results.length}
            />
          </div>
          {is_dragging && (
            <div
              className="fixed inset-0 z-50"
              style={{ cursor: "col-resize" }}
            />
          )}
        </div>
      ) : (
        <div
          ref={plain_list_ref}
          className="flex-1 overflow-y-auto"
          onScroll={handle_list_scroll}
        >
          {email_list_content}
        </div>
      )}

      {on_search_submit && (
        <AdvancedFilterModal
          is_open={advanced_open}
          on_close={() => set_advanced_open(false)}
          on_search_submit={on_search_submit}
          query={query}
          scope_view={scope_view}
        />
      )}
      {search_delete_dialog}
      {custom_snooze_target && (
        <CustomSnoozeModal
          is_open
          on_close={() => set_custom_snooze_target(null)}
          on_snooze={(snooze_until) =>
            run_snooze(snooze_until, custom_snooze_target)
          }
        />
      )}
    </div>
  );
}
