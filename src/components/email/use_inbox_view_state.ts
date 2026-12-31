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
import type { InboxEmail, EmailCategory, InboxFilterType } from "@/types/email";
import type {
  ListFilter,
  ListReadFilter,
} from "@/hooks/email_list_types";
import type { DraftWithContent } from "@/services/api/multi_drafts";
import type { EmailInboxProps } from "@/components/email/inbox/inbox_types";
import type { MemberRetentionPolicy } from "@/services/api/family_org";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";

import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { resolve_effective_page_size } from "@/lib/inbox_page_size";
import { use_email_list } from "@/hooks/use_email_list";
import { use_hash_preserving_search_params } from "@/hooks/use_hash_preserving_search_params";
import { use_drafts_list } from "@/hooks/use_drafts_list";
import { use_scheduled_emails } from "@/hooks/use_scheduled_emails";
import { use_snoozed_emails } from "@/hooks/use_snoozed_emails";
import { use_folders } from "@/hooks/use_folders";
import { use_tags } from "@/hooks/use_tags";
import { use_inbox_categories } from "@/hooks/use_inbox_categories";
import { use_category_inbox } from "@/hooks/use_category_inbox";
import {
  remove_ids as remove_category_index_ids,
  reindex_ids as reindex_category_ids,
} from "@/services/category_index";
import { use_settled_not_found } from "@/components/email/inbox/use_settled_not_found";
import {
  remember_inbox_filter,
  remembered_inbox_filter,
  local_filtered_page,
} from "@/components/email/inbox/inbox_view_helpers";
import { move_items_to_category } from "@/components/email/inbox/category_move";
import { is_folder_unlocked } from "@/hooks/use_protected_folder";
import { undo_snooze } from "@/components/email/inbox/undo_snooze";
import { use_snooze } from "@/hooks/use_snooze";
import { use_mail_stats } from "@/hooks/use_mail_stats";
import {
  MAIL_EVENTS,
  on_mail_event,
  emit_mail_item_updated,
  emit_mail_changed,
} from "@/hooks/mail_events";
import { REFRESH_STATE_MS } from "@/constants/timings";
import { report_refresh } from "@/services/inbox_refresh";
import {
  invalidate_mail_cache,
  patch_all_view_caches,
  remove_ids_from_all_view_caches,
} from "@/hooks/email_list_cache";
import {
  cancel_thread_repair,
  schedule_thread_repair,
} from "@/services/import/repair_threads";
import { use_i18n } from "@/lib/i18n/context";
import { use_context_menu_actions } from "@/components/email/inbox/inbox_context_menu_handler";
import { use_open_reply_compose } from "@/components/email/inbox/use_open_reply_compose";
import { get_spam_settings } from "@/services/api/preferences";
import { get_member_retention_policy } from "@/services/api/family_org";
import { use_inbox_toolbar_actions } from "@/components/email/inbox/use_inbox_toolbar_actions";
import { prewarm_search_index } from "@/hooks/use_search";
import { run_after_list_painted } from "@/services/list_paint_gate";
import { ignore_error } from "@/lib/ignore_error";
import { use_folder_unlock_version } from "@/hooks/use_folder_unlock_state";
import { compose_options_from_draft } from "@/services/draft_send_options";
import {
  continuous_reset_key,
  use_continuous_list,
} from "@/components/email/inbox/use_continuous_list";

export type {
  ReplyData,
  ForwardData,
  DraftClickData,
  ScheduledClickData,
} from "@/components/email/inbox/inbox_types";

export function use_inbox_view_state(props: EmailInboxProps) {
  const { current_view, on_reply, on_forward, on_draft_click } = props;

  const { t } = use_i18n();
  const [search_params, set_search_params] =
    use_hash_preserving_search_params();
  const { user } = use_auth();
  const { preferences, update_preference, save_now } = use_preferences();
  const { stats: mail_stats, has_initialized: mail_stats_ready } =
    use_mail_stats();
  const {
    state: folders_state,
    unread_counts: folder_unread_counts,
    add_folder_to_email,
    remove_folder_from_email,
  } = use_folders();
  const {
    state: tags_state,
    add_tag_to_email,
    remove_tag_from_email,
  } = use_tags();

  const continuous_enabled =
    preferences.inbox_continuous_scroll === true &&
    current_view !== "drafts" &&
    current_view !== "scheduled" &&
    current_view !== "snoozed";
  const url_page = parseInt(search_params.get("page") || "1", 10);
  const current_page = continuous_enabled
    ? 0
    : Math.max(0, (isNaN(url_page) ? 1 : url_page) - 1);
  const set_current_page = useCallback(
    (page: number) => {
      const display_page = page + 1;

      set_search_params(
        (prev) => {
          const next = new URLSearchParams(prev);

          if (display_page <= 1) {
            next.delete("page");
          } else {
            next.set("page", String(display_page));
          }

          return next;
        },
        { replace: true },
      );
    },
    [set_search_params],
  );
  const page_size = resolve_effective_page_size(
    preferences.inbox_page_size,
    preferences.low_network_mode,
  );
  const categories = use_inbox_categories(current_view);

  const is_drafts_view = current_view === "drafts";
  const is_scheduled_view = current_view === "scheduled";
  const is_snoozed_view = current_view === "snoozed";
  const is_archive_view = current_view === "archive";
  const [folder_unlock_key, set_folder_unlock_key] = useState(0);
  const folder_unlock_version = use_folder_unlock_version();
  const [spam_retention_days, set_spam_retention_days] = useState<
    number | null
  >(null);
  const [trash_retention_days, set_trash_retention_days] = useState<
    number | null
  >(null);
  const [family_policy, set_family_policy] =
    useState<MemberRetentionPolicy | null>(null);

  useEffect(() => {
    get_spam_settings().then((result) => {
      if (result.data) {
        set_spam_retention_days(result.data.spam_retention_days);
        set_trash_retention_days(result.data.trash_retention_days);
      }
    });
    get_member_retention_policy()
      .then((result) => {
        if (result.data) {
          set_family_policy(result.data);
        }
      })
      .catch((caught) =>
        ignore_error(
          "components/email/use_inbox_view_state:use_inbox_view_state",
          caught,
        ),
      );
  }, []);

  useEffect(() => {
    if (!user?.email) return;

    return run_after_list_painted(() => {
      void prewarm_search_index(
        user.email,
        preferences.search_encrypted_content,
      );
    });
  }, [user?.email, preferences.search_encrypted_content]);

  useEffect(() => {
    if (current_view !== "trash" && current_view !== "spam") return;
    get_member_retention_policy()
      .then((result) => {
        if (result.data) set_family_policy(result.data);
      })
      .catch((caught) =>
        ignore_error("components/email/use_inbox_view_state:run", caught),
      );
  }, [current_view]);

  useEffect(() => {
    const handle_folders_changed = () => {
      set_folder_unlock_key((prev) => prev + 1);
    };

    window.addEventListener(
      MAIL_EVENTS.FOLDERS_CHANGED,
      handle_folders_changed,
    );

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.FOLDERS_CHANGED,
        handle_folders_changed,
      );
    };
  }, []);

  const is_folder_view = current_view.startsWith("folder-");
  const folder_view_token = is_folder_view
    ? current_view.replace("folder-", "")
    : null;
  const current_folder = is_folder_view
    ? folders_state.folders.find((f) => f.folder_token === folder_view_token)
    : null;
  const folders_loading_for_view =
    is_folder_view && folders_state.is_loading && !current_folder;
  const folder_not_found = use_settled_not_found({
    kind: "folder",
    token: folder_view_token,
    is_found: Boolean(current_folder),
    is_loading: folders_state.is_loading,
  });

  const is_tag_view = current_view.startsWith("tag-");
  const tag_view_token = is_tag_view ? current_view.replace("tag-", "") : null;
  const current_tag = is_tag_view
    ? tags_state.tags.find((t) => t.tag_token === tag_view_token)
    : null;
  const tag_not_found = use_settled_not_found({
    kind: "tag",
    token: tag_view_token,
    is_found: Boolean(current_tag),
    is_loading: tags_state.is_loading,
  });

  const locked_folder = useMemo(() => {
    if (!current_folder) return null;
    if (
      current_folder.is_password_protected &&
      current_folder.password_set &&
      !is_folder_unlocked(current_folder.id)
    ) {
      return current_folder;
    }

    return null;
  }, [current_folder, folder_unlock_key, folder_unlock_version]);

  const page_category_ref = useRef(categories.active_category);
  const category_page =
    page_category_ref.current === categories.active_category ? current_page : 0;

  const filter_memory_key = `${user?.id ?? ""}:${current_view}`;
  const filter_memory_key_ref = useRef(filter_memory_key);

  filter_memory_key_ref.current = filter_memory_key;
  const [active_filter, set_active_filter_state] = useState<InboxFilterType>(
    () => remembered_inbox_filter(filter_memory_key),
  );
  const set_active_filter = useCallback((filter: InboxFilterType) => {
    remember_inbox_filter(filter_memory_key_ref.current, filter);
    set_active_filter_state(filter);
  }, []);
  const read_filter: ListReadFilter =
    is_drafts_view || is_scheduled_view || is_snoozed_view
      ? "all"
      : active_filter === "unread" || active_filter === "read"
        ? active_filter
        : "all";

  const with_attachments =
    active_filter === "attachments" &&
    !(is_drafts_view || is_scheduled_view || is_snoozed_view);
  const list_filter: ListFilter = with_attachments
    ? "attachments"
    : read_filter;

  const default_list = use_email_list(
    current_view,
    !categories.enabled,
    list_filter,
  );
  const [window_batches, set_window_batches] = useState(1);
  const category_list = use_category_inbox(
    categories.active_category,
    category_page,
    categories.enabled && categories.restored,
    list_filter,
    continuous_enabled && categories.enabled ? window_batches : 0,
  );

  const prev_categories_enabled_ref = useRef(categories.enabled);
  const categories_just_disabled =
    prev_categories_enabled_ref.current &&
    !categories.enabled &&
    (current_view === "inbox" || current_view === "");

  prev_categories_enabled_ref.current = categories.enabled;

  const active_list = categories.enabled ? category_list : default_list;
  const {
    state: raw_mail_state,
    fetch_page,
    is_page_cached,
    update_email,
    remove_email,
    remove_emails,
    restore_emails,
    bulk_delete,
    bulk_archive,
    bulk_unarchive,
    refresh: refresh_active_list,
  } = active_list;

  const mail_state = useMemo(() => {
    if (categories_just_disabled) {
      return {
        ...raw_mail_state,
        emails: [],
        is_loading: true,
        has_initial_load: false,
      };
    }

    return raw_mail_state;
  }, [categories_just_disabled, raw_mail_state]);
  const {
    state: drafts_state,
    update_draft,
    schedule_delete_drafts,
    refresh: refresh_drafts,
  } = use_drafts_list(is_drafts_view);
  const {
    state: scheduled_state,
    update_scheduled,
    refresh: refresh_scheduled,
    cancel_email: cancel_scheduled,
    bulk_cancel: bulk_cancel_scheduled,
  } = use_scheduled_emails(is_scheduled_view);
  const {
    state: snoozed_state,
    fetch_snoozed,
    refresh: refresh_snoozed,
    unsnooze: unsnooze_snoozed,
  } = use_snoozed_emails();

  const refresh_current_view = useCallback(() => {
    if (is_drafts_view) {
      refresh_drafts();

      return;
    }
    if (is_scheduled_view) {
      refresh_scheduled();

      return;
    }
    if (is_snoozed_view) {
      refresh_snoozed();

      return;
    }

    refresh_active_list();
  }, [
    is_drafts_view,
    is_scheduled_view,
    is_snoozed_view,
    refresh_active_list,
    refresh_drafts,
    refresh_scheduled,
    refresh_snoozed,
  ]);
  const {
    snooze: snooze_email_action,
    bulk_snooze: bulk_snooze_action,
    unsnooze_mail,
  } = use_snooze();

  useEffect(() => {
    if (!is_snoozed_view) return;
    void fetch_snoozed();

    const handle_refresh_requested = () => report_refresh(fetch_snoozed());

    window.addEventListener(
      MAIL_EVENTS.REFRESH_REQUESTED,
      handle_refresh_requested,
    );

    return () =>
      window.removeEventListener(
        MAIL_EVENTS.REFRESH_REQUESTED,
        handle_refresh_requested,
      );
  }, [is_snoozed_view, fetch_snoozed]);

  const [manual_refresh_active, set_manual_refresh_active] = useState(false);

  useEffect(() => {
    let timeout_id: ReturnType<typeof setTimeout> | undefined;
    const handle_refresh_requested = () => {
      set_manual_refresh_active(true);
      clearTimeout(timeout_id);
      timeout_id = setTimeout(() => {
        set_manual_refresh_active(false);
      }, REFRESH_STATE_MS);
    };

    window.addEventListener(
      MAIL_EVENTS.REFRESH_REQUESTED,
      handle_refresh_requested,
    );

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.REFRESH_REQUESTED,
        handle_refresh_requested,
      );
      clearTimeout(timeout_id);
    };
  }, []);

  useEffect(() => {
    const handle_linked = () => {
      invalidate_mail_cache();
      emit_mail_changed();
    };

    schedule_thread_repair(handle_linked);

    return () => {
      cancel_thread_repair();
    };
  }, []);

  useEffect(() => {
    const unsub_updated = on_mail_event(
      MAIL_EVENTS.MAIL_ITEM_UPDATED,
      (detail) => patch_all_view_caches(detail),
    );
    const unsub_removed = on_mail_event(
      MAIL_EVENTS.MAIL_ITEMS_REMOVED,
      (detail) => remove_ids_from_all_view_caches(detail.ids),
    );

    return () => {
      unsub_updated();
      unsub_removed();
    };
  }, []);

  const handle_snooze = useCallback(
    async (email_id: string, snooze_until: Date): Promise<boolean> => {
      const grouped_ids = mail_state.emails.find(
        (email) => email.id === email_id,
      )?.grouped_email_ids;
      const all_ids =
        grouped_ids && grouped_ids.length > 1 ? grouped_ids : [email_id];

      try {
        if (all_ids.length > 1) {
          const result = await bulk_snooze_action(all_ids, snooze_until);

          if (result.snoozed_count === 0) {
            throw new Error("bulk snooze reported failures");
          }
        } else {
          await snooze_email_action(email_id, snooze_until);
        }
        const snoozed_until_iso = snooze_until.toISOString();

        if (is_snoozed_view) {
          update_email(email_id, { snoozed_until: snoozed_until_iso });
        } else {
          remove_email(email_id);
        }
        for (const id of all_ids) {
          emit_mail_item_updated({
            id,
            snoozed_until: snoozed_until_iso,
          });
        }
        if (categories.enabled) {
          remove_category_index_ids(all_ids);
        }
        show_action_toast({
          message: t("common.email_snoozed"),
          action_type: "snooze",
          email_ids: all_ids,
          on_undo: is_snoozed_view ? undefined : () => undo_snooze(all_ids),
        });
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        show_toast(t("common.failed_to_snooze"), "error");

        return false;
      }

      return true;
    },
    [
      snooze_email_action,
      bulk_snooze_action,
      mail_state.emails,
      is_snoozed_view,
      update_email,
      remove_email,
      categories.enabled,
      t,
    ],
  );

  const handle_unsnooze = useCallback(
    async (email_id: string) => {
      try {
        if (is_snoozed_view) {
          await unsnooze_snoozed(email_id);
        } else {
          await unsnooze_mail(email_id);
          update_email(email_id, { snoozed_until: undefined });
        }
        const sibling_ids = is_snoozed_view
          ? []
          : (
              mail_state.emails.find((email) => email.id === email_id)
                ?.grouped_email_ids ?? []
            ).filter((id) => id !== email_id);
        const sibling_results = await Promise.allSettled(
          sibling_ids.map((id) => unsnooze_mail(id)),
        );
        const unsnoozed_ids = [
          email_id,
          ...sibling_ids.filter(
            (_, index) => sibling_results[index].status === "fulfilled",
          ),
        ];

        for (const id of unsnoozed_ids) {
          emit_mail_item_updated({ id, snoozed_until: null });
        }
        reindex_category_ids(unsnoozed_ids);
        show_action_toast({
          message: t("common.email_unsnoozed"),
          action_type: "snooze",
          email_ids: unsnoozed_ids,
        });
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        show_toast(t("common.failed_to_unsnooze"), "error");
      }
    },
    [
      is_snoozed_view,
      unsnooze_snoozed,
      unsnooze_mail,
      update_email,
      mail_state.emails,
      t,
    ],
  );

  const handle_category_change = useCallback(
    (email: InboxEmail, category: EmailCategory) =>
      move_items_to_category([email], category, {
        t,
        update_email,
        custom_categories: preferences.custom_categories,
      }),
    [update_email, t, preferences.custom_categories],
  );

  const local_page = useMemo(() => {
    const source: InboxEmail[] = is_drafts_view
      ? (drafts_state.drafts as InboxEmail[])
      : is_scheduled_view
        ? (scheduled_state.emails as InboxEmail[])
        : is_snoozed_view
          ? snoozed_state.emails
          : [];

    return local_filtered_page(
      source,
      active_filter,
      current_page,
      page_size,
      props.active_email_id,
    );
  }, [
    is_drafts_view,
    is_scheduled_view,
    is_snoozed_view,
    drafts_state.drafts,
    scheduled_state.emails,
    snoozed_state.emails,
    active_filter,
    current_page,
    page_size,
    props.active_email_id,
  ]);

  const raw_email_state = useMemo(() => {
    if (is_drafts_view) {
      return {
        emails: local_page.emails,
        is_loading: drafts_state.is_loading,
        is_loading_more: false,
        total_messages:
          active_filter === "all"
            ? drafts_state.total_count
            : local_page.matching_total,
        has_more: false,
        has_initial_load: !drafts_state.is_loading,
        has_load_error:
          Boolean(drafts_state.error) && drafts_state.drafts.length === 0,
      };
    }
    if (is_scheduled_view) {
      return {
        emails: local_page.emails,
        is_loading: scheduled_state.is_loading,
        is_loading_more: false,
        total_messages:
          active_filter === "all"
            ? scheduled_state.total_count
            : local_page.matching_total,
        has_more: false,
        has_initial_load: !scheduled_state.is_loading,
        has_load_error:
          Boolean(scheduled_state.error) && scheduled_state.emails.length === 0,
      };
    }
    if (is_snoozed_view) {
      return {
        emails: local_page.emails,
        is_loading: snoozed_state.is_loading,
        is_loading_more: false,
        total_messages:
          active_filter === "all"
            ? snoozed_state.total
            : local_page.matching_total,
        has_more: false,
        has_initial_load: snoozed_state.has_loaded,
        has_load_error:
          Boolean(snoozed_state.error) && snoozed_state.emails.length === 0,
      };
    }

    return mail_state;
  }, [
    is_drafts_view,
    is_scheduled_view,
    is_snoozed_view,
    drafts_state,
    scheduled_state,
    snoozed_state,
    mail_state,
    current_page,
    page_size,
    active_filter,
    local_page,
  ]);

  const email_state = raw_email_state;
  const continuous = use_continuous_list({
    enabled: continuous_enabled,
    reset_key: continuous_reset_key({
      view: current_view,
      category: categories.enabled ? categories.active_category : "",
      sort_field: preferences.inbox_sort_field,
      sort_order: preferences.inbox_sort_order,
      active_filter,
      read_filter,
    }),
    categories_enabled: categories.enabled,
    has_more: mail_state.has_more,
    is_loading_more: mail_state.is_loading_more,
    has_load_error: mail_state.has_load_error === true,
    loaded_count: mail_state.emails.length,
    last_id: mail_state.emails[mail_state.emails.length - 1]?.id ?? null,
    load_more: active_list.load_more,
    window_batches,
    set_window_batches,
  });

  const handle_open_compose = use_open_reply_compose(
    on_reply,
    on_forward,
    user?.email,
  );

  const handle_edit_thread_draft = useCallback(
    (draft: DraftWithContent) => {
      if (on_draft_click) {
        on_draft_click({
          id: draft.id,
          version: draft.version,
          draft_type: draft.draft_type,
          reply_to_id: draft.reply_to_id,
          forward_from_id: draft.forward_from_id,
          thread_token: draft.thread_token,
          to_recipients: draft.content.to_recipients,
          cc_recipients: draft.content.cc_recipients,
          bcc_recipients: draft.content.bcc_recipients,
          subject: draft.content.subject,
          message: draft.content.message,
          from_email: draft.content.from_email,
          updated_at: draft.updated_at,
          attachments: draft.content.attachments,
          is_plain_text: draft.content.is_plain_text,
          ...compose_options_from_draft(draft.content),
        });
      }
    },
    [on_draft_click],
  );

  const folders_lookup = useMemo(() => {
    const lookup = new Map<string, { name: string; color?: string }>();

    for (const folder of folders_state.folders) {
      lookup.set(folder.folder_token, {
        name: folder.name,
        color: folder.color,
      });
    }

    return lookup;
  }, [folders_state.folders]);

  const tags_lookup = useMemo(() => {
    const lookup = new Map<
      string,
      { name: string; color?: string; icon?: string }
    >();

    for (const tag of tags_state.tags) {
      lookup.set(tag.tag_token, {
        name: tag.name,
        color: tag.color,
        icon: tag.icon,
      });
    }

    return lookup;
  }, [tags_state.tags]);

  const toolbar = use_inbox_toolbar_actions({
    t,
    current_view,
    email_state,
    get_selected_ids: (emails) =>
      emails.filter((e) => e.is_selected).map((e) => e.id),
    update_email,
    remove_email,
    remove_emails,
    restore_emails,
    bulk_delete,
    schedule_delete_drafts,
    bulk_archive,
    bulk_unarchive,
    bulk_snooze_action,
    folders_lookup,
    tags_lookup,
    preferences: {
      confirm_before_delete: preferences.confirm_before_delete,
      confirm_before_permanent_delete:
        preferences.confirm_before_permanent_delete,
      confirm_before_spam: preferences.confirm_before_spam,
      confirm_before_archive: preferences.confirm_before_archive,
      conversation_grouping: preferences.conversation_grouping,
    },
    update_preference,
    save_now,
    is_drafts_view,
    is_scheduled_view,
    cancel_scheduled,
    bulk_cancel_scheduled,
  });

  const context_menu_actions = use_context_menu_actions({
    t,
    current_view,
    emails: email_state.emails,
    update_email,
    remove_email,
    remove_emails,
    restore_emails,
    handle_open_compose,
    folders_lookup,
    tags_lookup,
    add_folder_to_email,
    remove_folder_from_email,
    add_tag_to_email,
    remove_tag_from_email,
    preferences: {
      confirm_before_delete: preferences.confirm_before_delete,
      confirm_before_permanent_delete:
        preferences.confirm_before_permanent_delete,
      confirm_before_spam: preferences.confirm_before_spam,
      confirm_before_archive: preferences.confirm_before_archive,
      conversation_grouping: preferences.conversation_grouping,
    },
    set_pending_delete_email: toolbar.set_pending_delete_email,
    set_show_single_delete_confirm: toolbar.set_show_single_delete_confirm,
    set_pending_spam_email: toolbar.set_pending_spam_email,
    set_show_single_spam_confirm: toolbar.set_show_single_spam_confirm,
    set_pending_archive_email: toolbar.set_pending_archive_email,
    set_show_single_archive_confirm: toolbar.set_show_single_archive_confirm,
    is_drafts_view,
    is_scheduled_view,
    schedule_delete_drafts,
    cancel_scheduled,
  });

  return {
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
    context_menu_actions,
  };
}
