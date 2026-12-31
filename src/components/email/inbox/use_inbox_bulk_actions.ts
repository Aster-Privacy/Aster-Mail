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
import { sent_move_scope } from "@/services/sent_moves";
import type { TranslationKey } from "@/lib/i18n/types";
import type { ActionToastConfig } from "@/components/toast/action_toast";
import type { CategoryBulkOutcome } from "@/components/email/inbox/category_bulk_actions";
import type { EmailCategory, InboxFilterType } from "@/types/email";
import type { ScopeDropTarget } from "@/components/email/inbox/category_drag";

import { useState, useCallback } from "react";

import {
  show_action_toast,
  update_progress_toast,
  hide_action_toast,
} from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import {
  batch_index_updates,
  get_index_entries,
  is_fully_built,
  is_index_capped,
  note_recent_pin,
  remove_ids as remove_index_ids,
  restore_category_entry_locally,
  upsert_entries,
  wait_for_index_ready,
} from "@/services/category_index";
import {
  run_ids_scope_action,
  run_category_scope_action,
  scope_category_ids,
  supports_category_scope,
} from "@/components/email/inbox/category_bulk_actions";
import {
  collect_scope_ids,
  type CollectedScopeIds,
} from "@/components/email/inbox/collect_scope_ids";
import { batched_bulk_permanent_delete } from "@/services/api/mail";
import { bulk_update_metadata_by_ids } from "@/services/crypto/mail_metadata";
import { bin_source_of_view } from "@/hooks/email_actions/move_out_of_bin";
import {
  invalidate_mail_stats,
  adjust_stats_trash,
} from "@/hooks/use_mail_stats";
import { bulk_snooze_emails } from "@/services/api/snooze";
import {
  batched_bulk_add_folder,
  batched_bulk_remove_folder,
} from "@/services/api/mail";
import {
  batched_bulk_add_tag,
  batched_bulk_remove_tag,
} from "@/services/api/tags";
import { BATCH_LIMITS, PROGRESS_THRESHOLDS } from "@/constants/batch_config";
import {
  MAIL_EVENTS,
  emit_mail_items_removed,
  mail_event_bus,
} from "@/hooks/mail_events";
import { leaves_view_on_folder_move } from "@/hooks/view_membership";
import {
  bulk_action_by_scope,
  type BulkScopeAction,
  type BulkScopeFilter,
} from "@/services/api/mail";
import { with_rate_limit_retry } from "@/services/api/rate_limit_retry";
import { use_i18n } from "@/lib/i18n/context";
import { use_inbox_categories } from "@/hooks/use_inbox_categories";
import { use_inbox_selection } from "@/components/email/inbox/use_inbox_selection";
import { use_inbox_toolbar_actions } from "@/components/email/inbox/use_inbox_toolbar_actions";

const BULK_SCOPE_TOAST: Record<
  BulkScopeAction,
  { message_key: TranslationKey; action_type: ActionToastConfig["action_type"] }
> = {
  trash: {
    message_key: "common.n_conversations_moved_to_trash",
    action_type: "trash",
  },
  archive: {
    message_key: "common.n_conversations_archived",
    action_type: "archive",
  },
  unarchive: {
    message_key: "common.conversations_moved_to_inbox_bulk",
    action_type: "restore",
  },
  mark_read: {
    message_key: "common.conversations_marked_as_read_bulk",
    action_type: "read",
  },
  mark_unread: {
    message_key: "common.conversations_marked_as_unread_bulk",
    action_type: "unread",
  },
  star: {
    message_key: "common.conversations_starred_bulk",
    action_type: "star",
  },
  unstar: {
    message_key: "common.conversations_unstarred_bulk",
    action_type: "unstar",
  },
  mark_spam: {
    message_key: "common.conversations_marked_as_spam_bulk",
    action_type: "spam",
  },
  unmark_spam: {
    message_key: "common.conversations_marked_as_not_spam_bulk",
    action_type: "not_spam",
  },
  restore_trash: {
    message_key: "common.conversations_restored_bulk",
    action_type: "restore",
  },
};

const DROP_PROTECTED_VIEWS = new Set([
  "sent",
  "drafts",
  "scheduled",
  "trash",
  "spam",
  "archive",
]);

function toast_conversation_count(
  message_count: number,
  selection_total: number,
): number {
  if (selection_total <= 0) return message_count;

  return Math.min(message_count, selection_total);
}

export type PendingSelectAllAction = {
  label_key: TranslationKey;
  run: () => void;
};

export type InboxBulkActionsParams = {
  categories: ReturnType<typeof use_inbox_categories>;
  selection: ReturnType<typeof use_inbox_selection>;
  toolbar: ReturnType<typeof use_inbox_toolbar_actions>;
  current_view: string;
  page_size: number;
  selection_total: number;
  scope_for_view: BulkScopeFilter | null;
  active_filter?: InboxFilterType;
  folders_lookup: Map<string, { name: string; color?: string }>;
  tags_lookup: Map<string, { name: string; color?: string; icon?: string }>;
  fetch_page: (
    page: number,
    size: number,
    options?: { force?: boolean; silent?: boolean },
  ) => unknown;
  set_current_page: (page: number) => void;
  t: ReturnType<typeof use_i18n>["t"];
};

export function use_inbox_bulk_actions({
  categories,
  selection,
  toolbar,
  current_view,
  page_size,
  selection_total,
  scope_for_view,
  active_filter = "all",
  folders_lookup,
  tags_lookup,
  fetch_page,
  set_current_page,
  t,
}: InboxBulkActionsParams) {
  const [pending_select_all_action, set_pending_select_all_action] =
    useState<PendingSelectAllAction | null>(null);

  const queue_select_all_action = useCallback(
    (label_key: TranslationKey, run: () => void) => {
      set_pending_select_all_action({ label_key, run });
    },
    [],
  );

  const run_category_bulk_action = useCallback(
    async (
      action: BulkScopeAction,
      progress: { completed: number; total: number },
      exclude_ids: string[],
    ): Promise<CategoryBulkOutcome> => {
      let progress_toast_shown = false;

      try {
        const outcome = await run_category_scope_action(
          action,
          categories.active_category,
          {
            exclude_ids,
            on_progress: (completed, total) => {
              progress.completed = completed;
              progress.total = total;
              if (total < PROGRESS_THRESHOLDS.SHOW_TOAST_PROGRESS) return;
              if (!progress_toast_shown) {
                progress_toast_shown = true;
                show_action_toast({
                  message: t("common.processing_count", {
                    completed: completed,
                    total: total,
                  }),
                  action_type: "progress",
                  email_ids: [],
                  progress: { completed, total },
                });

                return;
              }
              update_progress_toast(completed, total, t);
            },
          },
        );

        return outcome;
      } finally {
        if (progress_toast_shown) hide_action_toast();
      }
    },
    [categories.active_category, t],
  );

  const is_filtered = active_filter !== "all";

  const resolve_filtered_scope = useCallback(
    async (
      exclude_ids: string[],
      on_progress?: (collected: number) => void,
    ): Promise<CollectedScopeIds | null> => {
      if (current_view === "drafts" || current_view === "scheduled") {
        show_toast(t("mail.bulk_action_index_not_ready"), "error");

        return null;
      }
      if (categories.enabled && (!is_fully_built() || is_index_capped())) {
        show_toast(
          is_index_capped()
            ? t("mail.bulk_action_index_capped")
            : t("mail.bulk_action_index_not_ready"),
          "error",
        );

        return null;
      }

      const collected = await collect_scope_ids({
        view: current_view || "inbox",
        exclude_ids,
        filter: active_filter,
        on_progress,
      });

      if (!categories.enabled) return collected;

      const in_category = new Set(
        scope_category_ids(categories.active_category, exclude_ids),
      );

      return {
        ids: collected.ids.filter((id) => in_category.has(id)),
        capped: collected.capped,
      };
    },
    [
      current_view,
      active_filter,
      categories.enabled,
      categories.active_category,
      t,
    ],
  );

  const run_filtered_scope_action = useCallback(
    async (
      action: BulkScopeAction,
      ids: string[],
      progress: { completed: number; total: number },
    ): Promise<CategoryBulkOutcome> => {
      let progress_toast_shown = false;

      try {
        return await run_ids_scope_action(action, ids, scope_for_view ?? {}, {
          on_progress: (completed, total) => {
            progress.completed = completed;
            progress.total = total;
            if (total < PROGRESS_THRESHOLDS.SHOW_TOAST_PROGRESS) return;
            if (!progress_toast_shown) {
              progress_toast_shown = true;
              show_action_toast({
                message: t("common.processing_count", { completed, total }),
                action_type: "progress",
                email_ids: [],
                progress: { completed, total },
              });

              return;
            }
            update_progress_toast(completed, total, t);
          },
        });
      } finally {
        if (progress_toast_shown) hide_action_toast();
      }
    },
    [scope_for_view, t],
  );

  const run_scope_action = useCallback(
    async (action: BulkScopeAction) => {
      const progress = { completed: 0, total: 0 };
      const exclude_ids = selection.get_excluded_message_ids();
      const settle_view = (refetch: boolean) => {
        selection.exit_select_all_mode();
        selection.handle_clear_selection();
        set_current_page(0);
        if (!refetch) return;
        fetch_page(0, page_size, { force: true });
        mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);
      };

      try {
        let affected_count = 0;
        let completed = true;
        let handled_by_category = false;

        if (is_filtered) {
          const matching = await resolve_filtered_scope(exclude_ids);

          if (!matching) return;

          const outcome =
            matching.ids.length === 0
              ? "noop"
              : await run_filtered_scope_action(action, matching.ids, progress);

          if (outcome === "noop" || outcome === "unsupported") {
            settle_view(false);
            show_toast(t("common.no_emails_to_process"), "info");

            return;
          }
          handled_by_category = true;
          affected_count = progress.completed;
          completed = outcome !== "continuing";
          if (matching.capped) {
            show_toast(t("mail.bulk_action_index_capped"), "info");
          }
        } else if (categories.enabled && supports_category_scope(action)) {
          let outcome = await run_category_bulk_action(
            action,
            progress,
            exclude_ids,
          );

          if (outcome === "not_ready") {
            if (is_index_capped()) {
              show_toast(t("mail.bulk_action_index_capped"), "error");

              return;
            }

            show_toast(t("mail.bulk_action_index_building"), "info");

            const ready = await wait_for_index_ready({
              on_progress: (processed) => {
                progress.total = Math.max(progress.total, processed);
              },
            });

            if (ready !== "ready") {
              show_toast(
                ready === "capped"
                  ? t("mail.bulk_action_index_capped")
                  : t("mail.bulk_action_index_not_ready"),
                "error",
              );

              return;
            }

            outcome = await run_category_bulk_action(
              action,
              progress,
              exclude_ids,
            );

            if (outcome === "not_ready") {
              show_toast(t("mail.bulk_action_index_not_ready"), "error");

              return;
            }
          }
          if (outcome === "noop") {
            settle_view(false);
            show_toast(
              action === "mark_read"
                ? t("common.no_unread_emails")
                : t("common.no_emails_to_process"),
              "info",
            );

            return;
          }
          if (outcome !== "unsupported") {
            handled_by_category = true;
            affected_count = progress.completed;
            completed = outcome !== "continuing";
          }
        }
        if (!handled_by_category) {
          if (!scope_for_view) {
            show_toast(t("mail.bulk_action_index_not_ready"), "error");

            return;
          }

          const res = await with_rate_limit_retry(() =>
            bulk_action_by_scope({
              action,
              scope: scope_for_view,
              ...(exclude_ids.length > 0 ? { exclude_ids } : {}),
            }),
          );

          if (res.error) throw new Error(res.error);
          affected_count = res.data?.affected_count ?? 0;
          completed = res.data?.completed !== false;
        }
        settle_view(completed);

        if (!completed) {
          show_toast(t("common.bulk_action_continues_in_background"), "info");

          return;
        }

        const toast_info = BULK_SCOPE_TOAST[action];

        show_action_toast({
          message: t(toast_info.message_key, {
            count: toast_conversation_count(affected_count, selection_total),
          }),
          action_type: toast_info.action_type,
          email_ids: [],
        });
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);
        if (progress.completed > 0) {
          settle_view(true);
          show_toast(
            t("common.bulk_action_partially_applied", {
              count: progress.completed,
              total: progress.total,
            }),
            "error",
          );

          return;
        }
        show_toast(t("common.something_went_wrong"), "error");
      }
    },
    [
      categories.enabled,
      run_category_bulk_action,
      is_filtered,
      resolve_filtered_scope,
      run_filtered_scope_action,
      scope_for_view,
      selection,
      fetch_page,
      set_current_page,
      page_size,
      selection_total,
      t,
    ],
  );

  const run_scope_label_action = useCallback(
    async (
      kind: "folder" | "tag",
      token: string,
      should_remove: boolean,
    ): Promise<void> => {
      const name =
        kind === "folder"
          ? folders_lookup.get(token)?.name || t("common.folder_fallback")
          : tags_lookup.get(token)?.name || t("common.label_fallback");

      let progress_toast_shown = false;
      let applied = 0;

      const report = (completed: number, total: number) => {
        if (total < PROGRESS_THRESHOLDS.SHOW_TOAST_PROGRESS) return;
        if (!progress_toast_shown) {
          progress_toast_shown = true;
          show_action_toast({
            message: t("common.processing_count", {
              completed: completed,
              total: total,
            }),
            action_type: "progress",
            email_ids: [],
            progress: { completed, total },
          });

          return;
        }
        update_progress_toast(completed, total, t);
      };

      try {
        let ids: string[] = [];
        let capped = false;

        if (is_filtered) {
          const matching = await resolve_filtered_scope(
            selection.get_excluded_message_ids(),
            (collected_count) => report(0, collected_count),
          );

          if (!matching) return;
          ids = matching.ids;
          capped = matching.capped;
        } else if (categories.enabled) {
          if (!is_fully_built() || is_index_capped()) {
            show_toast(
              is_index_capped()
                ? t("mail.bulk_action_index_capped")
                : t("mail.bulk_action_index_not_ready"),
              "error",
            );

            return;
          }

          ids = scope_category_ids(
            categories.active_category,
            selection.get_excluded_message_ids(),
          );
        } else {
          const collected = await collect_scope_ids({
            view: current_view,
            exclude_ids: selection.get_excluded_message_ids(),
            on_progress: (collected_count) => report(0, collected_count),
          });

          ids = collected.ids;
          capped = collected.capped;
        }

        if (ids.length === 0) return;

        const bin_source =
          kind === "folder" && !should_remove
            ? bin_source_of_view(current_view)
            : null;

        if (bin_source) {
          const cleared = await bulk_update_metadata_by_ids(
            ids,
            bin_source === "trash" ? { is_trashed: false } : { is_spam: false },
          );
          const not_cleared = new Set(cleared.failed_ids);

          ids = ids.filter((id) => !not_cleared.has(id));

          if (ids.length === 0) {
            show_toast(t("common.failed_to_update_emails"), "error");

            return;
          }
        }

        const apply =
          kind === "folder"
            ? should_remove
              ? batched_bulk_remove_folder
              : batched_bulk_add_folder
            : should_remove
              ? batched_bulk_remove_tag
              : batched_bulk_add_tag;
        const result = await apply(ids, token, {
          ...(kind === "folder" && !should_remove
            ? sent_move_scope(current_view)
            : {}),
          on_progress: (completed) => {
            applied = completed;
            report(completed, ids.length);
          },
        });

        const failed = new Set(result.failed_ids);
        const succeeded = ids.length - failed.size;

        if (
          kind === "folder" &&
          !should_remove &&
          leaves_view_on_folder_move(current_view, token)
        ) {
          const moved_ids = ids.filter((id) => !failed.has(id));

          if (moved_ids.length > 0) emit_mail_items_removed({ ids: moved_ids });
        }

        selection.exit_select_all_mode();
        selection.handle_clear_selection();
        set_current_page(0);
        fetch_page(0, page_size, { force: true });
        mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);

        if (failed.size > 0) {
          show_toast(
            t("common.bulk_action_partially_applied", {
              count: succeeded,
              total: ids.length,
            }),
            "error",
          );

          return;
        }

        const conversations = toast_conversation_count(
          succeeded,
          selection_total,
        );

        show_action_toast({
          message:
            kind === "folder"
              ? should_remove
                ? t("common.conversations_removed_from_folder", {
                    count: conversations,
                    folder: name,
                  })
                : t("common.conversations_moved_to_folder", {
                    count: conversations,
                    folder: name,
                  })
              : should_remove
                ? t("common.conversations_removed_label", {
                    count: conversations,
                    label: name,
                  })
                : t("common.conversations_added_label", {
                    count: conversations,
                    label: name,
                  }),
          action_type: "folder",
          email_ids: [],
        });

        if (capped) {
          show_toast(t("mail.bulk_action_index_capped"), "info");
        }
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);
        if (applied > 0) {
          fetch_page(0, page_size, { force: true });
          mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);
        }
        show_toast(t("common.something_went_wrong"), "error");
      } finally {
        if (progress_toast_shown) hide_action_toast();
      }
    },
    [
      is_filtered,
      resolve_filtered_scope,
      categories.enabled,
      categories.active_category,
      current_view,
      folders_lookup,
      tags_lookup,
      selection,
      fetch_page,
      set_current_page,
      page_size,
      selection_total,
      t,
    ],
  );

  const run_scope_snooze = useCallback(
    async (snooze_until: Date): Promise<void> => {
      let progress_toast_shown = false;

      const report = (completed: number, total: number) => {
        if (total < PROGRESS_THRESHOLDS.SHOW_TOAST_PROGRESS) return;
        if (!progress_toast_shown) {
          progress_toast_shown = true;
          show_action_toast({
            message: t("common.processing_count", {
              completed: completed,
              total: total,
            }),
            action_type: "progress",
            email_ids: [],
            progress: { completed, total },
          });

          return;
        }
        update_progress_toast(completed, total, t);
      };

      try {
        let ids: string[] = [];
        let capped = false;

        if (is_filtered) {
          const matching = await resolve_filtered_scope(
            selection.get_excluded_message_ids(),
            (collected_count) => report(0, collected_count),
          );

          if (!matching) return;
          ids = matching.ids;
          capped = matching.capped;
        } else if (categories.enabled) {
          if (!is_fully_built() || is_index_capped()) {
            show_toast(
              is_index_capped()
                ? t("mail.bulk_action_index_capped")
                : t("mail.bulk_action_index_not_ready"),
              "error",
            );

            return;
          }

          ids = scope_category_ids(
            categories.active_category,
            selection.get_excluded_message_ids(),
          );
        } else {
          const collected = await collect_scope_ids({
            view: current_view,
            exclude_ids: selection.get_excluded_message_ids(),
            on_progress: (collected_count) => report(0, collected_count),
          });

          ids = collected.ids;
          capped = collected.capped;
        }

        if (ids.length === 0) return;

        let snoozed = 0;
        let failed = 0;
        let last_error: string | undefined;
        const applied_ids: string[] = [];

        for (let i = 0; i < ids.length; i += BATCH_LIMITS.MAIL_BULK) {
          const chunk = ids.slice(i, i + BATCH_LIMITS.MAIL_BULK);
          const response = await with_rate_limit_retry(() =>
            bulk_snooze_emails(chunk, snooze_until),
          );

          if (response.error) {
            last_error = response.error;
            failed += chunk.length;
          } else {
            applied_ids.push(...chunk);
            snoozed += response.data?.snoozed_count ?? chunk.length;
            failed += response.data?.failed_count ?? 0;
          }
          report(Math.min(i + chunk.length, ids.length), ids.length);
        }

        if (applied_ids.length === 0 && last_error) {
          throw new Error(last_error);
        }

        remove_index_ids(applied_ids);
        selection.exit_select_all_mode();
        selection.handle_clear_selection();
        set_current_page(0);
        fetch_page(0, page_size, { force: true });
        mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);

        if (failed > 0) {
          show_toast(
            t("common.bulk_action_partially_applied", {
              count: snoozed,
              total: ids.length,
            }),
            "error",
          );

          return;
        }

        show_action_toast({
          message: t("common.conversations_snoozed_bulk", {
            count: toast_conversation_count(snoozed, selection_total),
          }),
          action_type: "snooze",
          email_ids: [],
        });

        if (capped) {
          show_toast(t("mail.bulk_action_index_capped"), "info");
        }
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);
        fetch_page(0, page_size, { force: true });
        mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);
        show_toast(t("common.failed_to_snooze_conversations"), "error");
      } finally {
        if (progress_toast_shown) hide_action_toast();
      }
    },
    [
      is_filtered,
      resolve_filtered_scope,
      categories.enabled,
      categories.active_category,
      current_view,
      selection,
      fetch_page,
      set_current_page,
      page_size,
      selection_total,
      t,
    ],
  );

  const run_scope_category_move = useCallback(
    async (category: EmailCategory): Promise<void> => {
      if (!categories.enabled) return;

      if (!is_fully_built() || is_index_capped()) {
        show_toast(
          is_index_capped()
            ? t("mail.bulk_action_index_capped")
            : t("mail.bulk_action_index_not_ready"),
          "error",
        );

        return;
      }

      const exclude_ids = selection.get_excluded_message_ids();
      let scoped_ids: string[];

      if (is_filtered) {
        const matching = await resolve_filtered_scope(exclude_ids);

        if (!matching) return;
        scoped_ids = matching.ids;
      } else {
        scoped_ids = scope_category_ids(
          categories.active_category,
          exclude_ids,
        );
      }
      const snapshots = new Map(
        get_index_entries(scoped_ids).map((entry) => [entry.id, { ...entry }]),
      );
      const ids = scoped_ids.filter((id) => !snapshots.get(id)?.system_locked);

      if (ids.length === 0 || category === categories.active_category) {
        return;
      }

      const restore = (restore_ids: readonly string[]): void => {
        batch_index_updates(() => {
          for (const id of restore_ids) {
            restore_category_entry_locally(id, snapshots.get(id));
          }
        });
      };

      batch_index_updates(() => {
        for (const id of ids) note_recent_pin(id, category);
        upsert_entries(
          [...snapshots.values()].map((entry) => ({
            ...entry,
            category,
            category_pinned: true,
          })),
          undefined,
          undefined,
          true,
        );
      });

      selection.exit_select_all_mode();
      selection.handle_clear_selection();
      set_current_page(0);
      fetch_page(0, page_size, { silent: true });
      show_action_toast({
        message: t("mail.moved_to_category"),
        action_type: "folder",
        email_ids: [],
      });

      try {
        const result = await bulk_update_metadata_by_ids(ids, {
          category,
          category_pinned: true,
        });
        const failed = new Set(result.failed_ids);
        const moved_count = ids.length - failed.size;

        mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);

        if (failed.size > 0) {
          restore([...failed]);
          fetch_page(0, page_size, { silent: true });
          show_toast(
            moved_count === 0
              ? result.undecryptable_ids.length > 0
                ? t("errors.metadata_undecryptable_change")
                : t("common.failed_to_update_emails")
              : t("common.bulk_action_partially_applied", {
                  count: moved_count,
                  total: ids.length,
                }),
            "error",
          );
        }
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);
        restore(ids);
        fetch_page(0, page_size, { silent: true });
        show_toast(t("common.something_went_wrong"), "error");
      }
    },
    [
      is_filtered,
      resolve_filtered_scope,
      categories.enabled,
      categories.active_category,
      selection,
      fetch_page,
      set_current_page,
      page_size,
      t,
    ],
  );

  const handle_category_change_wrapped = useCallback(
    (category: EmailCategory): boolean => {
      if (!selection.select_all_mode) return false;

      queue_select_all_action("mail.move_to_category", () => {
        void run_scope_category_move(category);
      });

      return true;
    },
    [selection, run_scope_category_move, queue_select_all_action],
  );

  const handle_scope_drop = useCallback(
    (target: ScopeDropTarget): void => {
      if (target.kind === "category") {
        handle_category_change_wrapped(target.category);

        return;
      }

      if (target.kind === "tag") {
        queue_select_all_action("mail.apply_label", () => {
          void run_scope_label_action("tag", target.token, false);
        });

        return;
      }

      if (current_view === `folder-${target.token}`) {
        show_toast(t("common.already_in_folder", { folder: target.name }));

        return;
      }

      if (DROP_PROTECTED_VIEWS.has(current_view)) {
        show_toast(t("common.cannot_move_from_view"), "error");

        return;
      }

      queue_select_all_action("mail.move_to_folder", () => {
        void run_scope_label_action("folder", target.token, false);
      });
    },
    [
      current_view,
      handle_category_change_wrapped,
      run_scope_label_action,
      queue_select_all_action,
      t,
    ],
  );

  const handle_snooze_wrapped = useCallback(
    async (snooze_until: Date): Promise<boolean> => {
      if (selection.select_all_mode) {
        queue_select_all_action("mail.snooze", () => {
          void run_scope_snooze(snooze_until);
        });

        return true;
      }

      return await toolbar.handle_toolbar_snooze(snooze_until);
    },
    [selection, toolbar, run_scope_snooze, queue_select_all_action],
  );

  const handle_folder_toggle_wrapped = useCallback(
    (folder_token: string, requested_remove: boolean) => {
      const should_remove = bin_source_of_view(current_view)
        ? false
        : requested_remove;

      if (selection.select_all_mode) {
        queue_select_all_action(
          should_remove ? "mail.remove_from_folder" : "mail.move_to_folder",
          () => {
            void run_scope_label_action("folder", folder_token, should_remove);
          },
        );

        return;
      }
      void toolbar.handle_toolbar_toggle_folder(folder_token, should_remove);
    },
    [
      selection,
      toolbar,
      run_scope_label_action,
      queue_select_all_action,
      current_view,
    ],
  );

  const handle_tag_toggle_wrapped = useCallback(
    (tag_token: string, should_remove: boolean) => {
      if (selection.select_all_mode) {
        queue_select_all_action(
          should_remove ? "mail.remove_label" : "mail.apply_label",
          () => {
            void run_scope_label_action("tag", tag_token, should_remove);
          },
        );

        return;
      }
      void toolbar.handle_toolbar_toggle_tag(tag_token, should_remove);
    },
    [selection, toolbar, run_scope_label_action, queue_select_all_action],
  );

  const run_trash_scope_permanent_delete = useCallback(async () => {
    try {
      const collected = await collect_scope_ids({
        view: "trash",
        exclude_ids: selection.get_excluded_message_ids(),
        filter: active_filter,
      });

      selection.exit_select_all_mode();
      selection.handle_clear_selection();

      if (collected.ids.length === 0) return;

      const result = await batched_bulk_permanent_delete(collected.ids);
      const deleted_count = collected.ids.length - result.failed_ids.length;

      if (deleted_count > 0) {
        adjust_stats_trash(-deleted_count);
      }
      invalidate_mail_stats();
      set_current_page(0);
      fetch_page(0, page_size, { force: true });
      mail_event_bus.emit(MAIL_EVENTS.MAIL_CHANGED);

      if (result.failed_ids.length > 0) {
        show_toast(
          t("common.bulk_action_partially_applied", {
            count: deleted_count,
            total: collected.ids.length,
          }),
          "warning",
        );

        return;
      }
      show_action_toast({
        message: t("common.emails_permanently_deleted", {
          count: deleted_count,
        }),
        action_type: "trash",
        email_ids: [],
      });

      if (collected.capped) {
        show_toast(t("mail.bulk_action_index_capped"), "info");
      }
    } catch (e) {
      if (import.meta.env.DEV) console.error(e);
      show_toast(t("common.failed_to_permanently_delete"), "error");
    }
  }, [selection, active_filter, fetch_page, set_current_page, page_size, t]);

  const handle_delete_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action(
        current_view === "trash"
          ? "mail.delete_permanently"
          : "mail.move_to_trash",
        () => {
          if (current_view === "trash") {
            if (
              is_filtered ||
              selection.get_excluded_message_ids().length > 0
            ) {
              void run_trash_scope_permanent_delete();

              return;
            }
            toolbar.handle_empty_trash();
            selection.exit_select_all_mode();
            selection.handle_clear_selection();

            return;
          }
          void run_scope_action("trash");
        },
      );

      return;
    }
    toolbar.handle_toolbar_delete();
  }, [
    selection,
    toolbar,
    current_view,
    is_filtered,
    run_scope_action,
    run_trash_scope_permanent_delete,
    queue_select_all_action,
  ]);

  const handle_archive_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action("mail.archive_action", () => {
        void run_scope_action("archive");
      });

      return;
    }
    toolbar.handle_toolbar_archive();
  }, [selection, toolbar, run_scope_action, queue_select_all_action]);

  const handle_unarchive_wrapped = useCallback(() => {
    const bin_source = bin_source_of_view(current_view);

    if (selection.select_all_mode) {
      queue_select_all_action("mail.move_to_inbox", () => {
        if (bin_source) {
          void run_scope_action(
            bin_source === "trash" ? "restore_trash" : "unmark_spam",
          );

          return;
        }
        void run_scope_action("unarchive");
      });

      return;
    }
    if (bin_source) {
      void toolbar.handle_toolbar_move_out_of_bin(null);

      return;
    }
    toolbar.handle_toolbar_unarchive();
  }, [
    selection,
    toolbar,
    run_scope_action,
    queue_select_all_action,
    current_view,
  ]);

  const handle_spam_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action(
        current_view === "spam" ? "mail.not_spam" : "mail.mark_as_spam",
        () => {
          if (current_view === "spam") {
            void run_scope_action("unmark_spam");
          } else {
            void run_scope_action("mark_spam");
          }
        },
      );

      return;
    }
    toolbar.handle_toolbar_spam();
  }, [
    selection,
    toolbar,
    current_view,
    run_scope_action,
    queue_select_all_action,
  ]);

  const handle_mark_read_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action("mail.mark_as_read", () => {
        void run_scope_action("mark_read");
      });

      return;
    }
    toolbar.handle_toolbar_mark_read();
  }, [selection, toolbar, run_scope_action, queue_select_all_action]);

  const handle_mark_unread_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action("mail.mark_as_unread", () => {
        void run_scope_action("mark_unread");
      });

      return;
    }
    toolbar.handle_toolbar_mark_unread();
  }, [selection, toolbar, run_scope_action, queue_select_all_action]);

  const handle_toggle_star_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action(
        current_view === "starred" ? "mail.unstar" : "mail.star",
        () => {
          void run_scope_action(current_view === "starred" ? "unstar" : "star");
        },
      );

      return;
    }
    toolbar.handle_toolbar_toggle_star();
  }, [
    selection,
    toolbar,
    current_view,
    run_scope_action,
    queue_select_all_action,
  ]);

  const handle_restore_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action("mail.restore", () => {
        void run_scope_action(
          current_view === "spam" ? "unmark_spam" : "restore_trash",
        );
      });

      return;
    }
    toolbar.handle_toolbar_restore();
  }, [
    selection,
    toolbar,
    current_view,
    run_scope_action,
    queue_select_all_action,
  ]);

  const handle_not_spam_wrapped = useCallback(() => {
    if (selection.select_all_mode) {
      queue_select_all_action("mail.not_spam", () => {
        void run_scope_action("unmark_spam");
      });

      return;
    }
    toolbar.handle_toolbar_restore(true);
  }, [selection, toolbar, run_scope_action, queue_select_all_action]);

  return {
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
    handle_not_spam_wrapped,
    handle_folder_toggle_wrapped,
    handle_tag_toggle_wrapped,
    handle_snooze_wrapped,
    handle_category_change_wrapped,
    handle_scope_drop,
  };
}
