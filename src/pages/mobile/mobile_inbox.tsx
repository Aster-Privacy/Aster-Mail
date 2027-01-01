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
import type { EmailCategory, InboxEmail, InboxFilterType } from "@/types/email";
import type { ListFilter, ListReadFilter } from "@/hooks/email_list_types";
import type { DecryptedFolder } from "@/hooks/use_folders/tree";

import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/16/solid";
import {
  FolderIcon,
  FunnelIcon,
  Cog6ToothIcon,
  ArchiveBoxIcon,
  InboxIcon,
  TrashIcon,
  BellSnoozeIcon,
  CalendarIcon,
  Squares2X2Icon,
  TagIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Checkbox } from "@aster/ui";

import { MobileScheduledViewer } from "@/components/scheduled/mobile_scheduled_viewer";
import { ReadToggleIcon } from "@/components/email/read_state_icons";
import {
  archive_keeps_row,
  leaves_view_on_folder_move,
  unarchive_keeps_row,
} from "@/hooks/view_membership";
import { leave_source_folder_on_archive } from "@/hooks/archive_source_folder";
import { NotSpamIcon } from "@/components/email/spam_action_icons";
import { use_email_list } from "@/hooks/use_email_list";
import { use_inbox_categories } from "@/hooks/use_inbox_categories";
import {
  eager_preload_candidates,
  use_eager_preload,
} from "@/components/email/hooks/use_eager_preload";
import { use_category_inbox } from "@/hooks/use_category_inbox";
import { CategoryTabs } from "@/components/email/inbox/category_tabs";
import {
  can_move_to_category,
  move_items_to_category,
  offers_category_move,
} from "@/components/email/inbox/category_move";
import { use_category_tab_options } from "@/components/email/inbox/category_move_menu";
import { MobileCategorySheet } from "@/components/mobile/mobile_category_sheet";
import { MobileLabelSheet } from "@/components/mobile/mobile_label_sheet";
import { open_create_tag_modal } from "@/components/tags/create_tag_modal_host";
import { use_folder_tag_actions } from "@/components/email/inbox/use_folder_tag_actions";
import { selection_tag_status } from "@/components/search/search_results_page/selection_membership";
import { MobileFolderSheet } from "@/components/mobile/mobile_folder_sheet";
import { use_drafts_list, type DraftListItem } from "@/hooks/use_drafts_list";
import { use_scheduled_emails } from "@/hooks/use_scheduled_emails";
import { reschedule_email, send_scheduled_now } from "@/services/api/scheduled";
import { emit_scheduled_changed } from "@/hooks/mail_events";
import { SchedulePicker } from "@/components/compose/schedule_picker";
import { format_datetime_hint } from "@/utils/date_format";
import { compute_snooze_target } from "@/utils/snooze_targets";
import { CustomSnoozeModal } from "@/components/modals/custom_snooze_modal";
import { use_email_actions } from "@/hooks/use_email_actions";
import { use_snooze } from "@/hooks/use_snooze";
import { use_tags } from "@/hooks/use_tags";
import { use_folders } from "@/hooks/use_folders";
import { named_view_empty } from "@/components/email/inbox/named_view_empty";
import { use_i18n } from "@/lib/i18n/context";
import { use_first_strip } from "@/hooks/use_first_strip";
import { use_platform } from "@/hooks/use_platform";
import { use_preferences } from "@/contexts/preferences_context";
import { MobileHeader } from "@/components/mobile/mobile_header";
import { MobileEmailList } from "@/components/mobile/mobile_email_list";
import { MobileBottomSheet } from "@/components/mobile/mobile_bottom_sheet";
import { EmptyTrashModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_settled_not_found } from "@/components/email/inbox/use_settled_not_found";
import { use_spam_confirm } from "@/components/email/use_spam_confirm";
import { use_permanent_delete_confirm } from "@/components/email/use_permanent_delete_confirm";
import { empty_trash } from "@/services/api/mail";
import {
  INBOX_FILTER_REQUEST_EVENT,
  take_requested_inbox_filter,
} from "@/components/email/inbox/inbox_view_helpers";
import { is_list_email_in_trash } from "@/components/email/viewer_shared/trash_placement";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { restore_detail_rows } from "@/hooks/restore_detail_rows";
import { invalidate_mail_cache } from "@/hooks/email_list_cache";
import {
  invalidate_mail_stats,
  clear_stats_trash,
  use_mail_stats,
} from "@/hooks/use_mail_stats";
import { emit_mail_items_removed } from "@/hooks/mail_events";
import { request_cache } from "@/services/api/request_cache";
import { list_group_by_in_view } from "@/services/mail_sort/view_membership";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown_menu";
import { haptic_impact } from "@/native/haptic_feedback";
import { set_recipient_hint } from "@/stores/recipient_hint_store";
import {
  build_alias_view,
  parse_alias_direction,
} from "@/hooks/email_list_helpers/alias_view";
import { AliasDirectionMenuItems } from "@/components/email/inbox/alias_direction_menu_items";
import { AliasIndexingNotice } from "@/components/email/inbox/alias_indexing_notice";
import { StorageBanner } from "@/components/email/inbox/inbox_storage_banner";
import {
  NewSendersBanner,
  should_show_screener_banner,
} from "@/components/screener/new_senders_banner";
import { FoundUsPrompt } from "@/components/survey/found_us_prompt";
import { TwoFactorBanner } from "@/components/onboarding/two_factor_banner";
import { use_sender_alias_backfill } from "@/hooks/use_sender_alias_backfill";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { is_spam_reportable } from "@/lib/utils";
import { use_mail_date_groups } from "@/lib/mail_date_groups";

type Mailbox =
  | "inbox"
  | "all"
  | "starred"
  | "sent"
  | "drafts"
  | "scheduled"
  | "snoozed"
  | "archive"
  | "spam"
  | "trash";

interface MobileInboxProps {
  on_compose?: () => void;
  on_open_drawer: () => void;
  on_draft_click?: (draft: DraftListItem) => void;
  mailbox?: Mailbox;
  on_selection_mode_change?: (active: boolean) => void;
}

const VIEW_TITLES: Record<string, string> = {
  inbox: "mail.inbox",
  all: "mail.all_mail",
  starred: "mail.starred",
  sent: "mail.sent",
  drafts: "mail.drafts",
  scheduled: "mail.scheduled",
  snoozed: "mail.snoozed",
  archive: "mail.archive",
  spam: "mail.spam",
  trash: "mail.trash",
};

const PROMPT_STRIPS = ["found_us", "two_factor"] as const;

function MobileInbox({
  on_open_drawer,
  on_draft_click,
  mailbox,
  on_selection_mode_change,
}: MobileInboxProps) {
  const navigate = useNavigate();
  const { folder_token, tag_token, alias_address } = useParams<{
    folder_token?: string;
    tag_token?: string;
    alias_address?: string;
  }>();
  const [search_params, set_search_params] = useSearchParams();
  const { t } = use_i18n();
  const { safe_area_insets } = use_platform();
  const { preferences } = use_preferences();
  const alias_direction = parse_alias_direction(search_params.get("direction"));
  const { user } = use_auth();

  const current_view = folder_token
    ? `folder-${folder_token}`
    : tag_token
      ? `tag-${tag_token}`
      : alias_address
        ? build_alias_view(decodeURIComponent(alias_address), alias_direction)
        : (mailbox ?? "inbox");

  const backfill_status = use_sender_alias_backfill(current_view, user?.email);

  const is_drafts_view = current_view === "drafts";
  const is_scheduled_view = current_view === "scheduled";

  const categories = use_inbox_categories(current_view);
  const [filter_selection, set_filter_selection] = useState<{
    view: string;
    filter: InboxFilterType;
  }>({ view: current_view, filter: "all" });
  const active_filter: InboxFilterType =
    filter_selection.view === current_view ? filter_selection.filter : "all";
  const set_active_filter = useCallback(
    (filter: InboxFilterType) =>
      set_filter_selection({ view: current_view, filter }),
    [current_view],
  );

  useEffect(() => {
    const apply_requested_filter = () => {
      const requested = take_requested_inbox_filter(current_view);

      if (requested) set_active_filter(requested);
    };

    apply_requested_filter();
    window.addEventListener(INBOX_FILTER_REQUEST_EVENT, apply_requested_filter);

    return () =>
      window.removeEventListener(
        INBOX_FILTER_REQUEST_EVENT,
        apply_requested_filter,
      );
  }, [current_view, set_active_filter]);
  const read_filter: ListReadFilter =
    !is_drafts_view &&
    !is_scheduled_view &&
    (active_filter === "unread" || active_filter === "read")
      ? active_filter
      : "all";
  const list_filter: ListFilter =
    !is_drafts_view && !is_scheduled_view && active_filter === "attachments"
      ? "attachments"
      : read_filter;
  const category_scope = `${categories.active_category}|${list_filter}`;
  const [category_pages, set_category_pages] = useState<{
    view: string;
    pages: Record<string, number>;
  }>({ view: current_view, pages: {} });
  const category_page =
    category_pages.view === current_view
      ? (category_pages.pages[category_scope] ?? 0)
      : 0;
  const set_category_page = useCallback(
    (page: number) =>
      set_category_pages((prev) => ({
        view: current_view,
        pages: {
          ...(prev.view === current_view ? prev.pages : {}),
          [category_scope]: page,
        },
      })),
    [current_view, category_scope],
  );
  const list_scroll_key = `${current_view}:${categories.enabled ? `${categories.active_category}:${category_page}` : "all"}`;
  const default_list = use_email_list(
    current_view,
    !categories.enabled,
    list_filter,
  );
  const category_list = use_category_inbox(
    categories.active_category,
    category_page,
    categories.enabled && categories.restored,
    list_filter,
  );
  const {
    state: mail_state,
    load_more,
    update_email,
    remove_email,
    refresh,
  } = categories.enabled ? category_list : default_list;

  const {
    state: drafts_state,
    refresh: refresh_drafts,
    schedule_delete_drafts,
  } = use_drafts_list(is_drafts_view);

  const {
    state: scheduled_state,
    refresh: refresh_scheduled,
    cancel_email: cancel_scheduled_email,
  } = use_scheduled_emails(is_scheduled_view);

  const actions = use_email_actions();
  const snooze_actions = use_snooze();
  const { request_spam, spam_confirm_dialog } = use_spam_confirm();
  const { get_tag_by_token, state: tags_state } = use_tags();
  const { get_folder_by_token, state: folders_state } = use_folders();
  const [selection_mode, set_selection_mode] = useState(false);
  const { is_held, reporters } = use_first_strip(PROMPT_STRIPS);
  const { stats: mail_stats } = use_mail_stats();
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [is_refreshing, set_is_refreshing] = useState(false);
  const refresh_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (refresh_timer_ref.current !== null) {
        clearTimeout(refresh_timer_ref.current);
      }
    },
    [],
  );
  const [snooze_email_target, set_snooze_email_target] =
    useState<InboxEmail | null>(null);
  const [custom_snooze_target, set_custom_snooze_target] =
    useState<InboxEmail | null>(null);
  const scheduled_target_id = is_scheduled_view
    ? search_params.get("message")
    : null;
  const [scheduled_menu_open, set_scheduled_menu_open] = useState(false);
  const set_scheduled_target_id = useCallback(
    (id: string | null) => {
      set_scheduled_menu_open(false);
      set_search_params(
        (current) => {
          const next = new URLSearchParams(current);

          if (id) next.set("message", id);
          else next.delete("message");

          return next;
        },
        { replace: id === null },
      );
    },
    [set_search_params],
  );
  const [show_empty_trash_dialog, set_show_empty_trash_dialog] =
    useState(false);
  const {
    request_permanent_delete,
    dismiss_permanent_delete,
    permanent_delete_dialog,
  } = use_permanent_delete_confirm();
  const [is_emptying_trash, set_is_emptying_trash] = useState(false);

  useEffect(() => {
    set_selection_mode(false);
    set_selected_ids(new Set());
    set_snooze_email_target(null);
    set_custom_snooze_target(null);
    set_scheduled_menu_open(false);
    dismiss_permanent_delete();
  }, [
    current_view,
    categories.active_category,
    categories.enabled,
    category_page,
    dismiss_permanent_delete,
  ]);

  useEffect(() => {
    set_category_pages({ view: current_view, pages: {} });
  }, [current_view, categories.enabled]);

  const is_trash_view = current_view === "trash";
  const is_spam_view = current_view === "spam";
  const is_snoozed_view = current_view === "snoozed";

  useEffect(() => {
    on_selection_mode_change?.(selection_mode);
  }, [selection_mode, on_selection_mode_change]);

  const active_emails = is_drafts_view
    ? (drafts_state.drafts as InboxEmail[])
    : is_scheduled_view
      ? (scheduled_state.emails as InboxEmail[])
      : mail_state.emails;

  const pinned_emails = useMemo(
    () => active_emails.filter((e) => e.is_pinned),
    [active_emails],
  );
  const unpinned_emails = useMemo(
    () => active_emails.filter((e) => !e.is_pinned),
    [active_emails],
  );

  const filtered_pinned = useMemo(() => {
    if (active_filter === "all") return pinned_emails;
    if (active_filter === "unread")
      return pinned_emails.filter((e) => !e.is_read);
    if (active_filter === "read") return pinned_emails.filter((e) => e.is_read);
    if (active_filter === "attachments")
      return pinned_emails.filter((e) => e.has_attachment);

    return pinned_emails;
  }, [pinned_emails, active_filter]);

  const filtered_unpinned = useMemo(() => {
    if (active_filter === "all") return unpinned_emails;
    if (active_filter === "unread")
      return unpinned_emails.filter((e) => !e.is_read);
    if (active_filter === "read")
      return unpinned_emails.filter((e) => e.is_read);
    if (active_filter === "attachments")
      return unpinned_emails.filter((e) => e.has_attachment);

    return unpinned_emails;
  }, [unpinned_emails, active_filter]);

  const enrich_tags = useCallback(
    (emails: InboxEmail[]) => {
      return emails.map((email) => {
        if (!email.tags || email.tags.length === 0) return email;
        const enriched_tags = email.tags
          .map((tag) => {
            const full_tag = get_tag_by_token(tag.id);

            if (full_tag) {
              return {
                ...tag,
                name: full_tag.name,
                color: full_tag.color,
                icon: full_tag.icon,
              };
            }

            return tag;
          })
          .filter((tag) => tag.name);

        return { ...email, tags: enriched_tags };
      });
    },
    [get_tag_by_token],
  );

  const enriched_pinned = useMemo(
    () => enrich_tags(filtered_pinned),
    [enrich_tags, filtered_pinned],
  );
  const enriched_unpinned = useMemo(
    () => enrich_tags(filtered_unpinned),
    [enrich_tags, filtered_unpinned],
  );

  const list_group_by = list_group_by_in_view(
    preferences.inbox_sort_field,
    current_view,
    { categories_enabled: categories.enabled },
  );
  const date_groups = use_mail_date_groups(
    enriched_unpinned,
    preferences.show_date_headers === true &&
      !is_scheduled_view &&
      !is_snoozed_view &&
      list_group_by !== null,
    {
      by: list_group_by ?? "date",
      oldest_first: preferences.inbox_sort_order === "oldest_first",
      scope: `${current_view}|${categories.enabled ? categories.active_category : ""}`,
    },
  );

  const all_visible_emails = useMemo(() => {
    const pinned = enriched_pinned.length > 0 ? enriched_pinned : [];

    return [...pinned, ...date_groups.visible];
  }, [enriched_pinned, date_groups.visible]);

  const eager_preload_ids = useMemo(
    () => eager_preload_candidates(all_visible_emails),
    [all_visible_emails],
  );

  use_eager_preload({
    email_ids: eager_preload_ids,
    enabled:
      !preferences.low_network_mode && !is_drafts_view && !is_scheduled_view,
    user_email: user?.email,
    conversation_grouping: preferences.conversation_grouping !== false,
  });

  useEffect(() => {
    set_selected_ids((prev) => {
      if (prev.size === 0) return prev;
      const visible = new Set(all_visible_emails.map((email) => email.id));
      const kept = new Set<string>();

      for (const id of prev) {
        if (visible.has(id)) kept.add(id);
      }

      return kept.size === prev.size ? prev : kept;
    });
  }, [all_visible_emails]);

  const folder_not_found = use_settled_not_found({
    kind: "folder",
    token: folder_token ?? null,
    is_found: Boolean(folder_token && get_folder_by_token(folder_token)),
    is_loading: folders_state.is_loading,
  });
  const tag_not_found = use_settled_not_found({
    kind: "tag",
    token: tag_token ?? null,
    is_found: Boolean(tag_token && get_tag_by_token(tag_token)),
    is_loading: tags_state.is_loading,
  });

  const view_title = folder_token
    ? (get_folder_by_token(folder_token)?.name ?? t("common.folders"))
    : tag_token
      ? (get_tag_by_token(tag_token)?.name ?? t("common.labels"))
      : alias_address
        ? decodeURIComponent(alias_address)
        : t((VIEW_TITLES[current_view] ?? "mail.inbox") as "mail.inbox");

  const exit_selection_mode = useCallback(() => {
    set_selection_mode(false);
    set_selected_ids(new Set());
  }, []);

  useEffect(() => {
    exit_selection_mode();
  }, [active_filter, exit_selection_mode]);

  const handle_toggle_select = useCallback((id: string) => {
    set_selected_ids((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      if (next.size === 0) {
        set_selection_mode(false);
      }

      return next;
    });
  }, []);

  const handle_drag_select = useCallback((id: string) => {
    set_selected_ids((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);

      next.add(id);

      return next;
    });
  }, []);

  const handle_select_all = useCallback(() => {
    set_selection_mode(all_visible_emails.length > 0);
    set_selected_ids(new Set(all_visible_emails.map((e) => e.id)));
  }, [all_visible_emails]);

  const all_selected =
    all_visible_emails.length > 0 &&
    all_visible_emails.every((email) => selected_ids.has(email.id));
  const some_selected = all_visible_emails.some((email) =>
    selected_ids.has(email.id),
  );

  const handle_select_by_filter = (
    filter: "all" | "none" | "read" | "unread",
  ) => {
    const emails = all_visible_emails.filter((email) => {
      if (filter === "none") return false;
      if (filter === "read") return email.is_read;
      if (filter === "unread") return !email.is_read;

      return true;
    });

    set_selected_ids(new Set(emails.map((email) => email.id)));
    set_selection_mode(emails.length > 0);
  };

  const handle_email_press = useCallback(
    (id: string) => {
      if (selection_mode) {
        handle_toggle_select(id);

        return;
      }
      if (is_scheduled_view) {
        set_scheduled_target_id(id);

        return;
      }
      if (is_drafts_view && on_draft_click) {
        const draft = drafts_state.drafts.find((d) => d.id === id);

        if (draft) {
          if (draft.is_undecryptable) {
            show_toast(t("common.unable_to_decrypt"), "error");

            return;
          }
          on_draft_click(draft);

          return;
        }
      }
      const clicked = active_emails.find((e) => e.id === id);
      const visible_ids = active_emails.map((e) => e.id);

      set_recipient_hint(id, clicked?.recipient_addresses || []);
      sessionStorage.setItem(
        "astermail_email_nav",
        JSON.stringify({
          view: current_view,
          email_ids: visible_ids,
          grouped_email_ids: clicked?.grouped_email_ids,
        }),
      );
      navigate(`/email/${id}`, { state: { from_view: current_view } });
    },
    [
      navigate,
      current_view,
      is_drafts_view,
      is_scheduled_view,
      on_draft_click,
      drafts_state.drafts,
      active_emails,
      selection_mode,
      handle_toggle_select,
      t,
    ],
  );

  const handle_long_press = useCallback((id: string) => {
    set_selection_mode(true);
    set_selected_ids(new Set([id]));
  }, []);

  const get_selected_emails = useCallback((): InboxEmail[] => {
    return active_emails.filter((e) => selected_ids.has(e.id));
  }, [active_emails, selected_ids]);

  const bulk_action_ref = useRef(false);
  const [bulk_action_busy, set_bulk_action_busy] = useState(false);

  const run_bulk_action = useCallback(
    async (action: () => Promise<void>): Promise<void> => {
      if (bulk_action_ref.current) return;

      bulk_action_ref.current = true;
      set_bulk_action_busy(true);

      try {
        await action();
      } finally {
        bulk_action_ref.current = false;
        set_bulk_action_busy(false);
      }
    },
    [],
  );

  const [label_sheet_open, set_label_sheet_open] = useState(false);
  const label_email_state = useMemo(() => {
    const emails = active_emails
      .filter((email) => selected_ids.has(email.id))
      .map((email) => ({ ...email, is_selected: true }));

    return { emails, total_messages: emails.length };
  }, [active_emails, selected_ids]);
  const label_folders_lookup = useMemo(
    () =>
      new Map(
        folders_state.folders.map((folder) => [folder.folder_token, folder]),
      ),
    [folders_state.folders],
  );
  const label_tags_lookup = useMemo(
    () => new Map(tags_state.tags.map((tag) => [tag.tag_token, tag])),
    [tags_state.tags],
  );
  const { handle_toolbar_toggle_tag } = use_folder_tag_actions({
    t,
    current_view,
    email_state: label_email_state,
    update_email,
    remove_email,
    conversation_grouping: preferences.conversation_grouping !== false,
    folders_lookup: label_folders_lookup,
    tags_lookup: label_tags_lookup,
    is_drafts_view,
    is_scheduled_view,
  });
  const toggle_tag_ref = useRef(handle_toolbar_toggle_tag);

  toggle_tag_ref.current = handle_toolbar_toggle_tag;

  const tokens_with_status = (status: "all" | "some") =>
    tags_state.tags
      .map((tag) => tag.tag_token)
      .filter(
        (token) =>
          selection_tag_status(
            label_email_state.emails,
            selected_ids,
            token,
          ) === status,
      );
  const is_label_sheet_visible = label_sheet_open && selection_mode;

  const is_archive_view = current_view === "archive";

  const handle_bulk_archive = useCallback(async () => {
    await run_bulk_action(async () => {
      const emails = get_selected_emails();

      if (emails.length === 0) return;
      haptic_impact("medium");
      const ok = is_archive_view
        ? await actions.bulk_unarchive(emails)
        : await actions.bulk_archive(emails);

      if (ok) {
        if (!is_archive_view) {
          await leave_source_folder_on_archive(
            emails.flatMap((email) =>
              email.grouped_email_ids && email.grouped_email_ids.length > 1
                ? email.grouped_email_ids
                : [email.id],
            ),
            current_view,
          );
        }
        for (const email of emails) {
          remove_email(email.id);
        }
      } else {
        show_toast(
          t(
            is_archive_view
              ? "common.failed_to_move_email"
              : "common.failed_to_archive_emails",
          ),
          "error",
        );
      }
      exit_selection_mode();
    });
  }, [
    get_selected_emails,
    actions,
    remove_email,
    exit_selection_mode,
    is_archive_view,
    current_view,
    t,
    run_bulk_action,
  ]);

  const run_permanent_delete = useCallback(
    async (emails: InboxEmail[]) => {
      let failed = 0;

      for (const email of emails) {
        const deleted = await actions.permanently_delete(email);

        if (deleted) {
          remove_email(email.id);
        } else {
          failed += 1;
        }
      }

      if (failed > 0) {
        show_toast(t("common.failed_to_permanently_delete"), "error");
      }
    },
    [actions, remove_email, t],
  );

  const handle_bulk_delete = useCallback(async () => {
    await run_bulk_action(async () => {
      const emails = get_selected_emails();

      if (emails.length === 0) return;
      haptic_impact("medium");

      if (is_drafts_view) {
        schedule_delete_drafts(emails.map((email) => email.id));
        exit_selection_mode();

        return;
      }

      if (is_scheduled_view) {
        let failed = 0;

        for (const email of emails) {
          const cancelled = await cancel_scheduled_email(email.id);

          if (!cancelled) failed += 1;
        }

        if (failed === 0) {
          show_toast(t("common.scheduled_email_cancelled"), "success");
        } else {
          show_toast(
            emails.length > 1
              ? t("common.scheduled_cancel_partial")
              : t("common.scheduled_cancel_failed"),
            "error",
          );
        }
        exit_selection_mode();

        return;
      }

      const trashed = emails.filter((e) =>
        is_list_email_in_trash(e, current_view),
      );
      const untrashed = emails.filter(
        (e) => !is_list_email_in_trash(e, current_view),
      );

      if (untrashed.length > 0) {
        const ok = await actions.bulk_delete(untrashed);

        if (ok) {
          for (const email of untrashed) {
            remove_email(email.id);
          }
        } else {
          show_toast(t("common.failed_to_delete_emails"), "error");
        }
      }

      if (trashed.length > 0) {
        request_permanent_delete(async () => {
          await run_permanent_delete(trashed);
          exit_selection_mode();
        });

        return;
      }

      exit_selection_mode();
    });
  }, [
    get_selected_emails,
    actions,
    remove_email,
    exit_selection_mode,
    current_view,
    is_drafts_view,
    is_scheduled_view,
    schedule_delete_drafts,
    cancel_scheduled_email,
    t,
    run_bulk_action,
    request_permanent_delete,
    run_permanent_delete,
  ]);

  const handle_bulk_unmark_spam = useCallback(async () => {
    await run_bulk_action(async () => {
      const emails = get_selected_emails();

      if (emails.length === 0) return;
      haptic_impact("medium");
      const ok = await actions.bulk_unmark_spam(emails);

      if (ok) {
        for (const email of emails) {
          remove_email(email.id);
        }
      } else {
        show_toast(t("common.failed_to_move_email"), "error");
      }
      exit_selection_mode();
    });
  }, [
    get_selected_emails,
    actions,
    remove_email,
    exit_selection_mode,
    t,
    run_bulk_action,
  ]);

  const [category_sheet_open, set_category_sheet_open] = useState(false);
  const category_options = use_category_tab_options();
  const category_move_offered = offers_category_move(
    current_view,
    preferences.inbox_categories_enabled,
  );

  const handle_bulk_category_move = useCallback(
    (category: EmailCategory) => {
      const emails = get_selected_emails().filter(can_move_to_category);

      if (emails.length === 0) return;
      exit_selection_mode();
      void move_items_to_category(emails, category, {
        t,
        update_email,
        custom_categories: preferences.custom_categories,
      });
    },
    [
      get_selected_emails,
      exit_selection_mode,
      t,
      update_email,
      preferences.custom_categories,
    ],
  );

  const handle_bulk_toggle_star = useCallback(async () => {
    await run_bulk_action(async () => {
      const emails = get_selected_emails();

      if (emails.length === 0) return;
      const any_unstarred = emails.some((e) => !e.is_starred);

      await actions.bulk_star(emails, any_unstarred);
      exit_selection_mode();
    });
  }, [get_selected_emails, actions, exit_selection_mode, run_bulk_action]);

  const handle_bulk_toggle_read = useCallback(async () => {
    await run_bulk_action(async () => {
      const emails = get_selected_emails();

      if (emails.length === 0) return;
      const any_unread = emails.some((e) => !e.is_read);

      await actions.bulk_mark_read(emails, any_unread);
      exit_selection_mode();
    });
  }, [get_selected_emails, actions, exit_selection_mode, run_bulk_action]);

  const rows_in_flight = useRef(new Set<string>());
  const begin_row_action = useCallback((id: string): boolean => {
    if (rows_in_flight.current.has(id)) return false;
    rows_in_flight.current.add(id);

    return true;
  }, []);
  const end_row_action = useCallback((id: string): void => {
    rows_in_flight.current.delete(id);
  }, []);

  const handle_archive = useCallback(
    async (email: InboxEmail) => {
      if (!begin_row_action(email.id)) return;

      const keeps_row = email.is_archived
        ? unarchive_keeps_row(current_view)
        : archive_keeps_row(current_view);

      if (keeps_row) {
        update_email(email.id, { is_archived: !email.is_archived });
      } else {
        remove_email(email.id);
      }

      const success = await (
        email.is_archived
          ? actions.unarchive_email(email)
          : actions.archive_email(email)
      ).finally(() => end_row_action(email.id));

      if (success) {
        if (!email.is_archived) {
          await leave_source_folder_on_archive(
            email.grouped_email_ids && email.grouped_email_ids.length > 1
              ? email.grouped_email_ids
              : [email.id],
            current_view,
          );
        }

        return;
      }

      if (keeps_row) {
        update_email(email.id, { is_archived: email.is_archived });
      } else {
        restore_detail_rows([email.id], { is_archived: email.is_archived });
      }
      show_toast(
        email.is_archived
          ? t("common.failed_to_unarchive_emails")
          : t("common.failed_to_archive_emails"),
        "error",
      );
    },
    [
      actions,
      remove_email,
      update_email,
      current_view,
      t,
      begin_row_action,
      end_row_action,
    ],
  );

  const handle_delete = useCallback(
    async (email: InboxEmail) => {
      if (is_drafts_view) {
        schedule_delete_drafts([email.id]);

        return;
      }

      if (is_scheduled_view) {
        const cancelled = await cancel_scheduled_email(email.id);

        show_toast(
          cancelled
            ? t("common.scheduled_email_cancelled")
            : t("common.scheduled_cancel_failed"),
          cancelled ? "success" : "error",
        );

        return;
      }

      if (is_list_email_in_trash(email, current_view)) {
        request_permanent_delete(() => run_permanent_delete([email]));
      } else {
        if (!begin_row_action(email.id)) return;
        remove_email(email.id);

        const ok = await actions
          .delete_email(email)
          .finally(() => end_row_action(email.id));

        if (!ok) {
          restore_detail_rows([email.id], { is_trashed: false });
          show_toast(t("common.failed_to_delete_emails"), "error");
        }
      }
    },
    [
      actions,
      begin_row_action,
      end_row_action,
      remove_email,
      current_view,
      is_drafts_view,
      is_scheduled_view,
      schedule_delete_drafts,
      cancel_scheduled_email,
      t,
      request_permanent_delete,
      run_permanent_delete,
    ],
  );

  const handle_toggle_star = useCallback(
    async (email: InboxEmail) => {
      update_email(email.id, { is_starred: !email.is_starred });

      const succeeded = await actions.toggle_star(email);

      if (!succeeded) {
        update_email(email.id, { is_starred: email.is_starred });
        show_toast(t("common.something_went_wrong"), "error");
      }
    },
    [actions, update_email, t],
  );

  const handle_toggle_read = useCallback(
    async (email: InboxEmail) => {
      update_email(email.id, { is_read: !email.is_read });
      const success = await actions.toggle_read(email);

      if (!success) {
        update_email(email.id, { is_read: email.is_read });
        show_toast(
          email.is_read
            ? t("common.failed_to_mark_as_unread")
            : t("common.failed_to_mark_as_read"),
          "error",
        );
      }
    },
    [actions, update_email, t],
  );

  const handle_snooze = useCallback(
    async (email: InboxEmail) => {
      if (!is_snoozed_view) {
        set_snooze_email_target(email);

        return;
      }

      try {
        await snooze_actions.unsnooze_mail(email.id);
        remove_email(email.id);
        show_toast(t("common.email_unsnoozed"), "success");
      } catch (err) {
        if (import.meta.env.DEV) console.error("failed to unsnooze email", err);
        show_toast(t("errors.failed_to_unsnooze_email"), "error");
      }
    },
    [is_snoozed_view, snooze_actions, remove_email, t],
  );

  const handle_mark_spam = useCallback(
    (email: InboxEmail) => {
      if (is_spam_view) {
        void (async () => {
          const success = await actions.unmark_spam(email);

          if (success) {
            remove_email(email.id);

            return;
          }

          show_toast(t("common.failed_to_move_email"), "error");
        })();

        return;
      }

      if (!is_spam_reportable(email)) return;

      request_spam(async () => {
        const success = await actions.mark_as_spam(email);

        if (success) {
          remove_email(email.id);

          return;
        }

        show_toast(t("common.failed_to_mark_as_spam"), "error");
      });
    },
    [actions, remove_email, request_spam, is_spam_view, t],
  );

  const [folder_sheet_target, set_folder_sheet_target] =
    useState<InboxEmail | null>(null);

  const handle_move_to_folder = useCallback((email: InboxEmail) => {
    set_folder_sheet_target(email);
  }, []);

  const handle_folder_select = useCallback(
    async (folder: DecryptedFolder) => {
      const email = folder_sheet_target;

      set_folder_sheet_target(null);
      if (!email) return;
      const previous = email.folders ?? email.labels ?? [];
      const success = await actions.move_to_folder(email, folder.folder_token);

      if (!success) {
        show_toast(t("common.failed_to_move_email"), "error");

        return;
      }

      const leaves =
        leaves_view_on_folder_move(current_view, folder.folder_token) &&
        (!current_view.startsWith("folder-") || previous.length === 1);

      if (leaves) {
        remove_email(email.id);

        return;
      }

      const kept = previous.length === 1 ? [] : previous;
      const next_folders = kept.some(
        (entry) => entry.folder_token === folder.folder_token,
      )
        ? kept
        : [
            ...kept,
            {
              folder_token: folder.folder_token,
              name: folder.name,
              color: folder.color,
            },
          ];

      update_email(email.id, { folders: next_folders });
    },
    [folder_sheet_target, actions, current_view, remove_email, update_email, t],
  );

  const snooze_target_email = useCallback(
    async (target: InboxEmail, snoozed_until: Date) => {
      const target_id = target.id;
      const grouped_ids = target.grouped_email_ids;

      try {
        if (grouped_ids && grouped_ids.length > 1) {
          const result = await snooze_actions.bulk_snooze(
            grouped_ids,
            snoozed_until,
          );

          if (result.snoozed_count === 0) {
            throw new Error("bulk snooze reported failures");
          }
        } else {
          await snooze_actions.snooze(target_id, snoozed_until);
        }
        remove_email(target_id);
        show_toast(t("common.email_snoozed"), "success");
      } catch (err) {
        if (import.meta.env.DEV) console.error("failed to snooze email", err);
        show_toast(t("errors.failed_to_snooze"), "error");
      }
    },
    [snooze_actions, remove_email, t],
  );

  const handle_snooze_select = useCallback(
    async (snoozed_until: Date) => {
      if (!snooze_email_target) return;

      set_snooze_email_target(null);
      await snooze_target_email(snooze_email_target, snoozed_until);
    },
    [snooze_email_target, snooze_target_email],
  );

  const scheduled_target = useMemo(
    () =>
      scheduled_target_id
        ? (scheduled_state.emails.find((e) => e.id === scheduled_target_id) ??
          null)
        : null,
    [scheduled_target_id, scheduled_state.emails],
  );

  const scheduled_target_readable =
    scheduled_target?.content_verified !== false;

  const handle_scheduled_send_now = useCallback(async () => {
    if (!scheduled_target_id || !scheduled_target_readable) return;
    const target_id = scheduled_target_id;

    set_scheduled_target_id(null);
    const response = await send_scheduled_now(target_id);

    if (response.error) {
      show_toast(response.error || t("common.something_went_wrong"), "error");

      return;
    }
    show_toast(t("common.email_sent_successfully"), "success");
    emit_scheduled_changed({ action: "sent", email_id: target_id });
    refresh_scheduled();
  }, [
    scheduled_target_id,
    set_scheduled_target_id,
    scheduled_target_readable,
    refresh_scheduled,
    t,
  ]);

  const handle_scheduled_cancel = useCallback(async () => {
    if (!scheduled_target_id) return;
    const target_id = scheduled_target_id;

    set_scheduled_target_id(null);
    const ok = await cancel_scheduled_email(target_id);

    if (!ok) {
      show_toast(t("common.something_went_wrong"), "error");

      return;
    }
    show_toast(t("common.scheduled_email_cancelled"), "success");
  }, [scheduled_target_id, set_scheduled_target_id, cancel_scheduled_email, t]);

  const handle_scheduled_reschedule = useCallback(
    async (date: Date | null) => {
      if (!date || !scheduled_target_id || !scheduled_target_readable) return;
      const target_id = scheduled_target_id;

      set_scheduled_target_id(null);
      const response = await reschedule_email(target_id, date.toISOString());

      if (response.error) {
        show_toast(response.error || t("common.something_went_wrong"), "error");

        return;
      }
      show_toast(t("common.send_time_updated"), "success");
      emit_scheduled_changed({ action: "updated", email_id: target_id });
      refresh_scheduled();
    },
    [
      scheduled_target_id,
      set_scheduled_target_id,
      scheduled_target_readable,
      refresh_scheduled,
      t,
    ],
  );

  const handle_load_more = useCallback(() => {
    if (categories.enabled) return;
    if (is_scheduled_view) return;
    if (is_drafts_view) {
      if (drafts_state.has_more) refresh_drafts();

      return;
    }
    if (mail_state.has_more && !mail_state.is_loading_more) {
      load_more();
    }
  }, [
    categories.enabled,
    is_drafts_view,
    is_scheduled_view,
    drafts_state.has_more,
    mail_state,
    load_more,
    refresh_drafts,
  ]);

  const handle_refresh = useCallback(() => {
    set_is_refreshing(true);

    if (refresh_timer_ref.current !== null) {
      clearTimeout(refresh_timer_ref.current);
    }

    refresh_timer_ref.current = setTimeout(() => {
      refresh_timer_ref.current = null;
      set_is_refreshing(false);
    }, 1000);
    if (is_drafts_view) {
      refresh_drafts();

      return;
    }
    if (is_scheduled_view) {
      refresh_scheduled();

      return;
    }
    refresh();
  }, [
    is_drafts_view,
    is_scheduled_view,
    refresh,
    refresh_drafts,
    refresh_scheduled,
  ]);

  const confirm_empty_trash = useCallback(async () => {
    set_is_emptying_trash(true);
    try {
      const result = await empty_trash();

      if (result.data?.success) {
        const removed_ids = mail_state.emails.map((e) => e.id);

        for (const email of mail_state.emails) {
          remove_email(email.id);
        }
        request_cache.invalidate("/mail/v1/messages");
        invalidate_mail_cache("trash");
        invalidate_mail_cache("all");
        invalidate_mail_cache("starred");
        clear_stats_trash();
        emit_mail_items_removed({ ids: removed_ids });
        invalidate_mail_stats();
        show_action_toast({
          message: t("common.trash_emptied"),
          action_type: "trash",
          email_ids: [],
        });
      } else {
        request_cache.invalidate("/mail/v1/messages");
        invalidate_mail_cache("trash");
        invalidate_mail_stats();
        show_toast(t("common.trash_empty_failed"), "error");
      }
    } catch {
      request_cache.invalidate("/mail/v1/messages");
      invalidate_mail_cache("trash");
      invalidate_mail_stats();
      show_toast(t("common.trash_empty_failed"), "error");
    } finally {
      set_is_emptying_trash(false);
      set_show_empty_trash_dialog(false);
    }
  }, [mail_state.emails, remove_email, t]);

  const selected_emails = useMemo(
    () =>
      selection_mode ? active_emails.filter((e) => selected_ids.has(e.id)) : [],
    [selection_mode, active_emails, selected_ids],
  );

  const bulk_star_adds = selected_emails.some((e) => !e.is_starred);
  const bulk_read_marks_read = selected_emails.some((e) => !e.is_read);

  const show_next_category_page = () => set_category_page(category_page + 1);

  const scheduled_error_visible =
    is_scheduled_view &&
    Boolean(scheduled_state.error) &&
    !scheduled_state.is_loading;

  const drafts_error_visible =
    is_drafts_view && Boolean(drafts_state.error) && !drafts_state.is_loading;

  return (
    <div
      className={`flex h-full flex-col${selection_mode ? " select-none" : ""}`}
    >
      {selection_mode ? (
        <header
          data-toast-clear="bar"
          className="sticky top-0 z-40 flex shrink-0 items-center gap-3 bg-[var(--bg-primary)] px-3"
          style={{
            paddingTop: safe_area_insets.top,
            height: 56 + safe_area_insets.top,
          }}
        >
          <button
            aria-label={t("common.close")}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={exit_selection_mode}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
          <span className="min-w-0 flex-1 text-lg font-semibold text-[var(--text-primary)]">
            {t("common.selected_count", { count: selected_ids.size })}
          </span>
          {category_move_offered && category_options.length > 1 && (
            <button
              aria-label={t("mail.move_to_category")}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)] disabled:opacity-50"
              disabled={selected_ids.size === 0 || bulk_action_busy}
              type="button"
              onClick={() => set_category_sheet_open(true)}
            >
              <Squares2X2Icon className="h-5 w-5" />
            </button>
          )}
          {!is_drafts_view && !is_scheduled_view && (
            <button
              aria-label={t("common.labels")}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)] disabled:opacity-50"
              disabled={selected_ids.size === 0 || bulk_action_busy}
              type="button"
              onClick={() => set_label_sheet_open(true)}
            >
              <TagIcon className="h-5 w-5" />
            </button>
          )}
          <button
            className="rounded-[var(--aster-radius-control)] px-3 py-1.5 text-[13px] font-medium text-[var(--accent-color,#3b82f6)]"
            type="button"
            onClick={all_selected ? exit_selection_mode : handle_select_all}
          >
            {t(all_selected ? "common.deselect_all" : "common.select_all")}
          </button>
        </header>
      ) : (
        <MobileHeader
          on_menu={on_open_drawer}
          on_search={() =>
            navigate("/search", { state: { search_view: current_view } })
          }
          right_actions={
            <>
              {is_trash_view && active_emails.length > 0 && (
                <button
                  aria-label={t("mail.empty_trash")}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-red-500 active:bg-[var(--bg-tertiary)]"
                  type="button"
                  onClick={() => set_show_empty_trash_dialog(true)}
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              )}
              <button
                aria-label={t("settings_search.settings")}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={() => navigate("/settings")}
              >
                <Cog6ToothIcon className="h-5 w-5" />
              </button>
            </>
          }
          title={view_title}
        />
      )}

      <div className="flex shrink-0 items-center gap-1 border-b border-edge-primary bg-surf-primary px-2 py-1">
        <label className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--aster-radius-control)] focus-within:ring-2 focus-within:ring-brand">
          <Checkbox
            aria-label={t("common.select_all")}
            checked={all_selected}
            disabled={all_visible_emails.length === 0 || bulk_action_busy}
            indeterminate={some_selected && !all_selected}
            onChange={() =>
              all_selected ? exit_selection_mode() : handle_select_all()
            }
          />
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label={t("common.select_label")}
              className="flex h-11 w-6 shrink-0 items-center justify-center rounded-[var(--aster-radius-control)] text-txt-secondary focus-visible:ring-2 focus-visible:ring-brand"
              disabled={all_visible_emails.length === 0 || bulk_action_busy}
              type="button"
            >
              <ChevronDownIcon className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => handle_select_by_filter("all")}>
              {t("common.select_all")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handle_select_by_filter("none")}>
              {t("common.select_none")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handle_select_by_filter("read")}>
              {t("common.select_read")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handle_select_by_filter("unread")}>
              {t("common.select_unread")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="min-w-0 flex-1" />
        <button
          aria-pressed={active_filter === "unread"}
          className={`h-9 rounded-[var(--aster-radius-control)] px-2 text-xs font-medium ${active_filter === "unread" ? "bg-[var(--aster-selected)] text-txt-primary" : "bg-[var(--aster-field-bg)] text-txt-secondary"}`}
          type="button"
          onClick={() =>
            set_active_filter(active_filter === "unread" ? "all" : "unread")
          }
        >
          {t("mail.filter_unread")}
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label={t("mail.filter")}
              className={`flex h-9 items-center justify-center gap-1.5 rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] px-2 text-xs font-medium ${
                active_filter !== "all" ||
                (alias_address && alias_direction !== "all")
                  ? "text-brand"
                  : "text-[var(--text-secondary)]"
              } active:bg-[var(--bg-tertiary)]`}
              type="button"
            >
              <FunnelIcon className="h-4 w-4" />
              <span>{t("mail.filter")}</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-48">
            {alias_address && (
              <AliasDirectionMenuItems direction={alias_direction} />
            )}
            <DropdownMenuLabel>{t("mail.filter")}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => set_active_filter("all")}>
              <span className="w-4 me-2">
                {active_filter === "all" && <CheckIcon className="w-4 h-4" />}
              </span>
              {t("mail.all_emails")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => set_active_filter("unread")}>
              <span className="w-4 me-2">
                {active_filter === "unread" && (
                  <CheckIcon className="w-4 h-4" />
                )}
              </span>
              {t("mail.unread_only")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => set_active_filter("read")}>
              <span className="w-4 me-2">
                {active_filter === "read" && <CheckIcon className="w-4 h-4" />}
              </span>
              {t("mail.read_only")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => set_active_filter("attachments")}>
              <span className="w-4 me-2">
                {active_filter === "attachments" && (
                  <CheckIcon className="w-4 h-4" />
                )}
              </span>
              {t("mail.with_attachments")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {categories.enabled && (
          <div className="flex shrink-0">
            <button
              aria-label={t("common.previous")}
              className="flex h-11 w-8 items-center justify-center rounded-[var(--aster-radius-control)] text-txt-secondary disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-brand"
              disabled={
                category_page === 0 || mail_state.is_loading || bulk_action_busy
              }
              type="button"
              onClick={() => set_category_page(category_page - 1)}
            >
              <ChevronLeftIcon className="h-4 w-4 rtl:rotate-180" />
            </button>
            <button
              aria-label={t("common.next")}
              className="flex h-11 w-8 items-center justify-center rounded-[var(--aster-radius-control)] text-txt-secondary disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-brand"
              disabled={
                !mail_state.has_more ||
                mail_state.is_loading ||
                bulk_action_busy
              }
              type="button"
              onClick={show_next_category_page}
            >
              <ChevronRightIcon className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>

      {categories.enabled && categories.restored && (
        <CategoryTabs
          compact
          active_category={categories.active_category}
          counts={categories.counts}
          counts_pending={categories.counts_pending}
          on_change={categories.set_active_category}
        />
      )}

      {alias_address &&
        !selection_mode &&
        alias_direction !== "received" &&
        backfill_status === "running" && <AliasIndexingNotice />}

      <FoundUsPrompt
        is_suppressed={selection_mode || is_held("found_us")}
        on_visibility_change={reporters.found_us}
      />

      <TwoFactorBanner
        is_suppressed={selection_mode || is_held("two_factor")}
        on_visibility_change={reporters.two_factor}
      />

      {!selection_mode && (
        <StorageBanner
          storage_total_bytes={mail_stats.storage_total_bytes}
          storage_used_bytes={mail_stats.storage_used_bytes}
        />
      )}

      {should_show_screener_banner({
        view: current_view,
        categories_enabled: categories.enabled,
        active_category: categories.active_category,
        full_viewer_open: false,
        selection_mode,
      }) && <NewSendersBanner on_review={() => navigate("/new-senders")} />}

      {folder_not_found ? (
        <div className="flex flex-col items-center justify-center flex-1 px-4 py-20">
          <FolderIcon
            className="w-12 h-12 mb-4 text-txt-muted"
            strokeWidth={1}
          />
          <p className="text-sm font-medium text-txt-primary mb-1">
            {t("mail.folder_not_found_title")}
          </p>
          <p className="text-xs text-txt-muted">
            {t("mail.folder_not_found_subtitle")}
          </p>
        </div>
      ) : tag_not_found ? (
        <div className="flex flex-col items-center justify-center flex-1 px-4 py-20">
          <TagIcon
            className="w-12 h-12 mb-4 text-txt-muted"
            strokeWidth={1.25}
          />
          <p className="text-sm font-medium text-txt-primary mb-1">
            {t("mail.tag_not_found_title")}
          </p>
          <p className="text-xs text-txt-muted">
            {t("mail.tag_not_found_subtitle")}
          </p>
        </div>
      ) : null}

      {!folder_not_found && !tag_not_found && scheduled_error_visible && (
        <div className="flex flex-col items-center justify-center flex-1 px-4 py-20">
          <ExclamationTriangleIcon
            className="w-12 h-12 mb-4 text-txt-muted"
            strokeWidth={1}
          />
          <p className="text-sm font-medium text-txt-primary mb-1">
            {scheduled_state.error}
          </p>
          <button
            className="mt-3 rounded-[var(--aster-radius-control)] bg-[var(--accent-color,#3b82f6)] px-5 py-2 text-[13px] font-medium text-[var(--accent-fg,#ffffff)]"
            type="button"
            onClick={refresh_scheduled}
          >
            {t("common.retry")}
          </button>
        </div>
      )}

      {!folder_not_found && !tag_not_found && drafts_error_visible && (
        <div className="flex flex-col items-center justify-center flex-1 px-4 py-20">
          <ExclamationTriangleIcon
            className="w-12 h-12 mb-4 text-txt-muted"
            strokeWidth={1}
          />
          <p className="text-sm font-medium text-txt-primary mb-1">
            {drafts_state.error}
          </p>
          <button
            className="mt-3 rounded-[var(--aster-radius-control)] bg-[var(--accent-color,#3b82f6)] px-5 py-2 text-[13px] font-medium text-[var(--accent-fg,#ffffff)]"
            type="button"
            onClick={refresh_drafts}
          >
            {t("common.retry")}
          </button>
        </div>
      )}

      {!folder_not_found &&
        !tag_not_found &&
        !scheduled_error_visible &&
        !drafts_error_visible && (
          <MobileEmailList
            key={list_scroll_key}
            collapsed_date_groups={date_groups.collapsed}
            current_view={current_view}
            named_empty={named_view_empty(
              current_view,
              folders_state.folders,
              tags_state.tags,
            )}
            date_groups={date_groups.groups}
            emails={enriched_unpinned}
            fill_reset_key={active_filter}
            scroll_key={categories.enabled ? list_scroll_key : undefined}
            filter_active={active_filter !== "all"}
            footer={
              categories.enabled && mail_state.has_more ? (
                <div className="px-4 py-3">
                  <Button
                    className="w-full"
                    disabled={mail_state.is_loading || bulk_action_busy}
                    variant="secondary"
                    onClick={show_next_category_page}
                  >
                    {t("mail.older_emails")}
                  </Button>
                </div>
              ) : undefined
            }
            has_initial_load={
              is_drafts_view
                ? !drafts_state.is_loading
                : is_scheduled_view
                  ? !scheduled_state.is_loading
                  : mail_state.has_initial_load
            }
            has_load_error={
              is_drafts_view
                ? Boolean(drafts_state.error)
                : is_scheduled_view
                  ? Boolean(scheduled_state.error)
                  : mail_state.has_load_error
            }
            has_more={
              is_drafts_view
                ? drafts_state.has_more
                : is_scheduled_view
                  ? false
                  : !categories.enabled && mail_state.has_more
            }
            is_loading={
              is_drafts_view
                ? drafts_state.is_loading
                : is_scheduled_view
                  ? scheduled_state.is_loading
                  : mail_state.is_loading
            }
            is_loading_more={
              is_drafts_view || is_scheduled_view
                ? false
                : mail_state.is_loading_more
            }
            is_refreshing={is_refreshing}
            list_filtered={active_filter !== "all" && !is_drafts_view}
            on_archive={
              is_drafts_view || is_scheduled_view ? undefined : handle_archive
            }
            on_clear_filter={() => set_active_filter("all")}
            on_delete={handle_delete}
            on_drag_select={selection_mode ? handle_drag_select : undefined}
            on_email_press={handle_email_press}
            on_load_more={handle_load_more}
            on_long_press={handle_long_press}
            on_mark_spam={
              is_drafts_view || is_scheduled_view ? undefined : handle_mark_spam
            }
            on_move_to_folder={
              is_drafts_view ||
              is_scheduled_view ||
              is_trash_view ||
              is_spam_view
                ? undefined
                : handle_move_to_folder
            }
            on_refresh={handle_refresh}
            on_snooze={
              is_drafts_view ||
              is_scheduled_view ||
              is_trash_view ||
              is_spam_view
                ? undefined
                : handle_snooze
            }
            on_toggle_date_group={date_groups.toggle}
            on_toggle_read={
              is_drafts_view || is_scheduled_view
                ? undefined
                : handle_toggle_read
            }
            on_toggle_star={
              is_drafts_view || is_scheduled_view
                ? undefined
                : handle_toggle_star
            }
            pinned_emails={
              enriched_pinned.length > 0 ? enriched_pinned : undefined
            }
            selected_ids={selected_ids}
            selection_mode={selection_mode}
            swipe_left_action={preferences.swipe_left_action}
            swipe_right_action={preferences.swipe_right_action}
          />
        )}

      {selection_mode && (
        <div
          data-toast-clear="bar"
          className="sticky bottom-0 z-40 flex flex-wrap items-center justify-around bg-[var(--bg-primary)]"
          style={{
            paddingBottom: Math.max(safe_area_insets.bottom, 8),
            borderTop: "1px solid var(--border-primary)",
          }}
        >
          {!is_drafts_view && !is_scheduled_view && is_spam_view && (
            <p className="w-full px-4 pt-2 text-center text-[12px] text-[var(--text-muted)]">
              {t("mail.not_spam_reports_domains")}
            </p>
          )}
          {!is_drafts_view && !is_scheduled_view && is_spam_view && (
            <button
              className="flex flex-1 flex-col items-center gap-1 py-3 text-[var(--text-secondary)] active:text-[var(--text-primary)] disabled:opacity-50"
              disabled={bulk_action_busy}
              type="button"
              onClick={handle_bulk_unmark_spam}
            >
              <NotSpamIcon className="h-5 w-5" />
              <span className="text-[11px]">{t("mail.not_spam")}</span>
            </button>
          )}
          {!is_drafts_view && !is_scheduled_view && !is_spam_view && (
            <button
              className="flex flex-1 flex-col items-center gap-1 py-3 text-[var(--text-secondary)] active:text-[var(--text-primary)] disabled:opacity-50"
              disabled={bulk_action_busy}
              type="button"
              onClick={handle_bulk_archive}
            >
              {is_archive_view ? (
                <InboxIcon className="h-5 w-5" />
              ) : (
                <ArchiveBoxIcon className="h-5 w-5" />
              )}
              <span className="text-[11px]">
                {is_archive_view
                  ? t("mail.move_to_inbox")
                  : t("mail.archive_action")}
              </span>
            </button>
          )}
          <button
            className="flex flex-1 flex-col items-center gap-1 py-3 text-[var(--text-secondary)] active:text-[var(--text-primary)] disabled:opacity-50"
            disabled={bulk_action_busy}
            type="button"
            onClick={handle_bulk_delete}
          >
            <TrashIcon className="h-5 w-5" />
            <span className="text-[11px]">{t("common.delete")}</span>
          </button>
          {!is_drafts_view && !is_scheduled_view && (
            <button
              className="flex flex-1 flex-col items-center gap-1 py-3 text-[var(--text-secondary)] active:text-[var(--text-primary)] disabled:opacity-50"
              disabled={bulk_action_busy}
              type="button"
              onClick={handle_bulk_toggle_star}
            >
              <StarIcon className="h-5 w-5" />
              <span className="text-[11px]">
                {bulk_star_adds ? t("mail.star") : t("mail.unstar")}
              </span>
            </button>
          )}
          {!is_drafts_view && !is_scheduled_view && (
            <button
              className="flex flex-1 flex-col items-center gap-1 py-3 text-[var(--text-secondary)] active:text-[var(--text-primary)] disabled:opacity-50"
              disabled={bulk_action_busy}
              type="button"
              onClick={handle_bulk_toggle_read}
            >
              <ReadToggleIcon
                className="h-5 w-5"
                is_read={!bulk_read_marks_read}
              />
              <span className="text-[11px]">
                {bulk_read_marks_read
                  ? t("mail.mark_as_read")
                  : t("mail.mark_as_unread")}
              </span>
            </button>
          )}
        </div>
      )}

      {permanent_delete_dialog}

      <EmptyTrashModal
        is_emptying={is_emptying_trash}
        on_cancel={() => set_show_empty_trash_dialog(false)}
        on_confirm={confirm_empty_trash}
        show={show_empty_trash_dialog}
        trash_count={Math.max(mail_stats.trash, active_emails.length)}
      />

      <MobileBottomSheet
        aria_label={t("mail.snooze")}
        is_open={!!snooze_email_target}
        on_close={() => set_snooze_email_target(null)}
      >
        <div className="px-4 pb-4">
          <h3 className="mb-3 text-[16px] font-semibold text-[var(--text-primary)]">
            {t("mail.snooze")}
          </h3>
          <div className="space-y-1">
            {[
              {
                label: t("common.later_today"),
                date: compute_snooze_target("later_today"),
              },
              {
                label: t("common.tomorrow"),
                date: compute_snooze_target("tomorrow"),
              },
              {
                label: t("common.this_weekend"),
                date: compute_snooze_target("this_weekend"),
              },
              {
                label: t("common.next_week"),
                date: compute_snooze_target("next_week"),
              },
            ].map((opt) => (
              <button
                key={opt.label}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={() => handle_snooze_select(opt.date)}
              >
                <BellSnoozeIcon className="h-5 w-5 text-[var(--text-muted)]" />
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-[var(--text-primary)]">
                    {opt.label}
                  </p>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    {format_datetime_hint(opt.date, true)}
                  </p>
                </div>
              </button>
            ))}
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={() => {
                set_custom_snooze_target(snooze_email_target);
                set_snooze_email_target(null);
              }}
            >
              <CalendarIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <p className="flex-1 text-[14px] font-medium text-[var(--text-primary)]">
                {t("mail.pick_date_time")}
              </p>
            </button>
          </div>
        </div>
      </MobileBottomSheet>

      <CustomSnoozeModal
        is_open={!!custom_snooze_target}
        on_close={() => set_custom_snooze_target(null)}
        on_snooze={async (snoozed_until) => {
          if (custom_snooze_target) {
            await snooze_target_email(custom_snooze_target, snoozed_until);
          }
        }}
      />

      {scheduled_target && (
        <MobileScheduledViewer
          on_close={() => set_scheduled_target_id(null)}
          on_menu={() => set_scheduled_menu_open(true)}
          scheduled={scheduled_target}
        />
      )}

      <MobileBottomSheet
        aria_label={t("common.more_actions")}
        is_open={!!scheduled_target && scheduled_menu_open}
        on_close={() => set_scheduled_menu_open(false)}
      >
        <div className="px-4 pb-4">
          <p className="mb-2 px-3 text-[14px] text-[var(--text-muted)]">
            {scheduled_target
              ? `${t("common.send_at_label")} ${format_datetime_hint(
                  new Date(scheduled_target.scheduled_at),
                  true,
                )}`
              : ""}
          </p>
          <div className="space-y-1">
            {scheduled_target_readable && (
              <button
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start text-[14px] font-medium text-[var(--text-primary)] active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={handle_scheduled_send_now}
              >
                {t("common.send_now")}
              </button>
            )}
            {scheduled_target && scheduled_target_readable && (
              <SchedulePicker
                force_picker
                on_schedule={handle_scheduled_reschedule}
                scheduled_time={new Date(scheduled_target.scheduled_at)}
                tooltip_key="common.reschedule"
                trigger={
                  <button
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start text-[14px] font-medium text-[var(--text-primary)] active:bg-[var(--bg-tertiary)]"
                    type="button"
                  >
                    {t("common.reschedule")}
                  </button>
                }
              />
            )}
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start text-[14px] font-medium text-[var(--color-error,#ef4444)] active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={handle_scheduled_cancel}
            >
              {t("common.cancel_scheduled")}
            </button>
          </div>
        </div>
      </MobileBottomSheet>

      <MobileFolderSheet
        current_tokens={(
          folder_sheet_target?.folders ??
          folder_sheet_target?.labels ??
          []
        ).map((entry) => entry.folder_token)}
        folders={folders_state.folders}
        is_open={folder_sheet_target !== null}
        on_close={() => set_folder_sheet_target(null)}
        on_select={(folder) => void handle_folder_select(folder)}
      />

      <MobileCategorySheet
        is_open={category_sheet_open && selection_mode}
        on_close={() => set_category_sheet_open(false)}
        on_select={handle_bulk_category_move}
      />

      <MobileLabelSheet
        assigned_tokens={
          is_label_sheet_visible ? tokens_with_status("all") : []
        }
        is_open={is_label_sheet_visible}
        partial_tokens={
          is_label_sheet_visible ? tokens_with_status("some") : []
        }
        tags={tags_state.tags}
        on_close={() => set_label_sheet_open(false)}
        on_create={() => {
          set_label_sheet_open(false);
          open_create_tag_modal(
            (tag) =>
              void run_bulk_action(() =>
                toggle_tag_ref.current(tag.tag_token, false),
              ),
          );
        }}
        on_toggle={(tag_token, is_adding) =>
          void run_bulk_action(() =>
            handle_toolbar_toggle_tag(tag_token, !is_adding),
          )
        }
      />

      {spam_confirm_dialog}
    </div>
  );
}

export default MobileInbox;
