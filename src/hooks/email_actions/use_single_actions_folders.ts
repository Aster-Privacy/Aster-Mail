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
import { readable_error } from "@/lib/readable_error";
import {
  capture_sent_state,
  restore_sent_state,
  sent_move_scope,
} from "@/services/sent_moves";
import type { InboxEmail } from "@/types/email";
import type { use_single_actions_core } from "./use_single_actions_core";

import { useCallback } from "react";

import { emit_mail_item_updated } from "../mail_events";
import {
  emit_mail_changed,
  emit_mail_soft_refresh,
  emit_mail_action,
} from "../email_action_types";

import {
  add_mail_item_folder,
  remove_mail_item_folder,
  move_mail_item,
  permanent_delete_mail_item,
  report_spam_sender,
  remove_spam_sender,
} from "@/services/api/mail";
import { show_action_toast } from "@/components/toast/action_toast";
import {
  invalidate_mail_stats,
  adjust_stats_spam,
  adjust_stats_trash,
  adjust_stats_unread,
} from "@/hooks/use_mail_stats";
import { remove_email_from_view_cache } from "@/hooks/email_list_cache";
import { reindex_ids } from "@/services/category_index";
import { ignore_error } from "@/lib/ignore_error";
import { with_not_spam_notice } from "@/lib/not_spam_notice";
import {
  restore_item_from_trash,
  sync_thread_spam,
} from "@/services/trash_state";
import {
  expand_email_ids,
  trashes_whole_thread,
} from "@/hooks/email_list_helpers";
import {
  compute_untrash_deltas,
  apply_stat_deltas,
  revert_stat_deltas,
} from "@/hooks/use_stat_helpers";
import { user_facing_error } from "@/utils/user_facing_error";
import { get_cached_folders } from "@/hooks/use_folders/cache";
import { is_spam_reportable } from "@/lib/utils";
import { plan_folder_move_undo } from "./folder_move_undo";

type SingleActionsFolderParams = Pick<
  ReturnType<typeof use_single_actions_core>,
  | "t"
  | "set_action_loading"
  | "set_action_error"
  | "clear_action_state"
  | "config"
  | "update_with_metadata"
  | "execute_single_action"
  | "preferences"
>;

export function use_single_actions_folders(params: SingleActionsFolderParams) {
  const {
    t,
    set_action_loading,
    set_action_error,
    clear_action_state,
    config,
    update_with_metadata,
    execute_single_action,
    preferences,
  } = params;

  const update_conversation_spam = useCallback(
    async (
      email: InboxEmail,
      updates: { is_spam: boolean; is_trashed?: boolean },
    ) => {
      const result = await update_with_metadata(email, updates);

      if (
        !result.error &&
        trashes_whole_thread(email, preferences.conversation_grouping)
      ) {
        await sync_thread_spam([email.thread_token], updates.is_spam);
      }

      return result;
    },
    [update_with_metadata, preferences.conversation_grouping],
  );

  const mark_as_spam = useCallback(
    async (email: InboxEmail): Promise<boolean> => {
      if (!is_spam_reportable(email)) return false;
      const is_received = email.item_type === "received";
      const is_unread = !email.is_read;

      if (is_received) {
        adjust_stats_spam(1);
        if (is_unread) adjust_stats_unread(-1);
      }

      const spam_update = { is_spam: true, is_trashed: false };
      const original_state = {
        is_spam: email.is_spam,
        is_trashed: email.is_trashed,
      };

      const success = await execute_single_action(
        email,
        "spam",
        spam_update,
        () => update_conversation_spam(email, spam_update),
        true,
        {
          message: t("common.message_marked_as_spam"),
          action_type: "spam",
          email_ids: [email.id],
          on_undo: async () => {
            if (is_received) {
              adjust_stats_spam(-1);
              if (is_unread) adjust_stats_unread(1);
            }
            const undo_result = await update_conversation_spam(
              email,
              original_state,
            );

            if (undo_result.error) throw new Error("undo spam failed");
            remove_spam_sender(email.sender_email).catch((caught) =>
              ignore_error(
                "hooks/email_actions/use_single_actions_folders:use_single_actions_folders",
                caught,
              ),
            );
            emit_mail_soft_refresh();
          },
        },
      );

      if (success) {
        report_spam_sender(email.sender_email).catch((caught) =>
          ignore_error(
            "hooks/email_actions/use_single_actions_folders:use_single_actions_folders",
            caught,
          ),
        );
      } else if (is_received) {
        adjust_stats_spam(-1);
        if (is_unread) adjust_stats_unread(1);
      }

      return success;
    },
    [execute_single_action, update_conversation_spam, t],
  );

  const unmark_spam = useCallback(
    async (email: InboxEmail): Promise<boolean> => {
      adjust_stats_spam(-1);

      const success = await execute_single_action(
        email,
        "spam",
        { is_spam: false },
        () => update_conversation_spam(email, { is_spam: false }),
        true,
        {
          message: with_not_spam_notice(t, t("common.marked_as_not_spam")),
          action_type: "not_spam",
          email_ids: [email.id],
          on_undo: !is_spam_reportable(email)
            ? undefined
            : async () => {
                adjust_stats_spam(1);
                const undo_result = await update_conversation_spam(email, {
                  is_spam: true,
                });

                if (undo_result.error) throw new Error("undo not spam failed");
                report_spam_sender(email.sender_email).catch((caught) =>
                  ignore_error(
                    "hooks/email_actions/use_single_actions_folders:use_single_actions_folders",
                    caught,
                  ),
                );
                emit_mail_soft_refresh();
              },
        },
      );

      if (success) {
        remove_spam_sender(email.sender_email).catch((caught) =>
          ignore_error(
            "hooks/email_actions/use_single_actions_folders:use_single_actions_folders",
            caught,
          ),
        );
      } else {
        adjust_stats_spam(1);
      }

      return success;
    },
    [execute_single_action, update_conversation_spam, t],
  );

  const resolve_folder_name = useCallback(
    (email: InboxEmail, folder_token: string): string =>
      get_cached_folders().find((f) => f.folder_token === folder_token)?.name ||
      (email.folders || []).find((f) => f.folder_token === folder_token)
        ?.name ||
      t("common.folder_fallback"),
    [t],
  );

  const add_folder = useCallback(
    async (email: InboxEmail, folder_token: string): Promise<boolean> => {
      set_action_loading("label", true);
      const scope = {
        include_thread: trashes_whole_thread(
          email,
          preferences.conversation_grouping,
        ),
      };

      try {
        const sent_state = capture_sent_state([email.id]);
        const sent_scope = sent_move_scope();
        const result = await add_mail_item_folder(
          email.id,
          { folder_token },
          { ...scope, ...sent_scope },
        );

        if (result.error) {
          set_action_error("label", result.error);

          return false;
        }
        if (sent_scope.moved_from_sent) {
          config.on_remove_from_list?.(email.id);
        }

        clear_action_state("label");
        emit_mail_changed();
        emit_mail_action("label", [email.id]);
        config.on_success?.("label", email.id);

        show_action_toast({
          message: t("common.added_label", {
            label: resolve_folder_name(email, folder_token),
          }),
          action_type: "folder",
          email_ids: [email.id],
          on_undo: async () => {
            const undo_result = await remove_mail_item_folder(
              email.id,
              folder_token,
              scope,
            );

            if (undo_result.error) throw new Error("undo add label failed");
            if (scope.include_thread) {
              const previous_folders = (
                email.folders ??
                email.labels ??
                []
              ).filter((folder) => folder.folder_token !== folder_token);

              for (const previous of previous_folders) {
                await restore_sent_state(sent_state, [email.id], (_, restore) =>
                  add_mail_item_folder(
                    email.id,
                    { folder_token: previous.folder_token },
                    { ...scope, ...restore },
                  ),
                );
              }
            }
            emit_mail_changed();
          },
        });

        return true;
      } catch (err) {
        const error_message = user_facing_error(
          err,
          t("common.failed_to_add_label"),
        );

        set_action_error("label", error_message);

        return false;
      }
    },
    [
      set_action_loading,
      set_action_error,
      clear_action_state,
      config.on_success,
      resolve_folder_name,
      preferences.conversation_grouping,
      t,
    ],
  );

  const remove_folder = useCallback(
    async (email: InboxEmail, folder_token: string): Promise<boolean> => {
      set_action_loading("label", true);
      const scope = {
        include_thread: trashes_whole_thread(
          email,
          preferences.conversation_grouping,
        ),
      };

      try {
        const sent_state = capture_sent_state([email.id]);
        const result = await remove_mail_item_folder(
          email.id,
          folder_token,
          scope,
        );

        if (result.error) {
          set_action_error("label", result.error);

          return false;
        }

        clear_action_state("label");
        emit_mail_changed();
        emit_mail_action("label", [email.id]);
        config.on_success?.("label", email.id);

        show_action_toast({
          message: t("common.removed_label", {
            label: resolve_folder_name(email, folder_token),
          }),
          action_type: "folder",
          email_ids: [email.id],
          on_undo: async () => {
            const undo_results = await restore_sent_state(
              sent_state,
              [email.id],
              (_, restore) =>
                add_mail_item_folder(
                  email.id,
                  { folder_token },
                  { ...scope, ...restore },
                ),
            );

            if (undo_results.some((undone) => undone.error)) {
              throw new Error("undo remove label failed");
            }
            emit_mail_changed();
          },
        });

        return true;
      } catch (err) {
        const error_message = readable_error(
          err,
          t("common.failed_to_remove_label"),
        );

        set_action_error("label", error_message);

        return false;
      }
    },
    [
      set_action_loading,
      set_action_error,
      clear_action_state,
      config.on_success,
      resolve_folder_name,
      preferences.conversation_grouping,
      t,
    ],
  );

  const move_to_folder = useCallback(
    async (email: InboxEmail, folder_token: string): Promise<boolean> => {
      set_action_loading("move", true);
      const scope = {
        include_thread: trashes_whole_thread(
          email,
          preferences.conversation_grouping,
        ),
      };

      try {
        const current_folders = email.folders ?? email.labels ?? [];
        const from_folder_token =
          current_folders.length === 1
            ? current_folders[0].folder_token
            : undefined;
        const sent_state = capture_sent_state([email.id]);
        const result = await move_mail_item(
          email.id,
          { folder_token, from_folder_token },
          { ...scope, ...sent_move_scope() },
        );

        if (result.error) {
          set_action_error("move", result.error);

          return false;
        }

        clear_action_state("move");
        config.on_remove_from_list?.(email.id);
        emit_mail_changed();
        emit_mail_action("move", [email.id]);
        config.on_success?.("move", email.id);

        const undo_plan = plan_folder_move_undo(
          current_folders.map((folder) => folder.folder_token),
          folder_token,
          from_folder_token,
        );

        show_action_toast({
          message: t("common.moved_to_folder", {
            folder: resolve_folder_name(email, folder_token),
          }),
          action_type: "folder",
          email_ids: [email.id],
          on_undo: async () => {
            if (undo_plan.remove_token) {
              const removed = await remove_mail_item_folder(
                email.id,
                undo_plan.remove_token,
                scope,
              );

              if (removed.error) throw new Error("undo folder move failed");
            }
            if (undo_plan.restore_token) {
              const restore_token = undo_plan.restore_token;
              const restored = await restore_sent_state(
                sent_state,
                [email.id],
                (_, restore) =>
                  add_mail_item_folder(
                    email.id,
                    { folder_token: restore_token },
                    { ...scope, ...restore },
                  ),
              );

              if (restored.some((undone) => undone.error)) {
                throw new Error("undo folder move failed");
              }
            }
            emit_mail_item_updated({
              id: email.id,
              folders: current_folders.map((folder) => ({
                folder_token: folder.folder_token,
                name: folder.name,
                color: folder.color,
              })),
            });
            reindex_ids([email.id]);
            emit_mail_changed();
            emit_mail_soft_refresh();
          },
        });

        return true;
      } catch (err) {
        const error_message = user_facing_error(
          err,
          t("common.failed_to_move_email"),
        );

        set_action_error("move", error_message);

        return false;
      }
    },
    [
      set_action_loading,
      set_action_error,
      clear_action_state,
      config.on_remove_from_list,
      config.on_success,
      resolve_folder_name,
      preferences.conversation_grouping,
      t,
    ],
  );

  const restore_from_trash = useCallback(
    async (
      email: InboxEmail,
      restore_to: "inbox" | "archive" = "inbox",
    ): Promise<boolean> => {
      const deltas = compute_untrash_deltas({
        ...email,
        is_archived: restore_to === "archive",
      });

      apply_stat_deltas(deltas);

      const success = await execute_single_action(
        email,
        "restore",
        { is_trashed: false, is_archived: restore_to === "archive" },
        () =>
          restore_item_from_trash(email.id, expand_email_ids(email), {
            target: restore_to,
          }),
        true,
        {
          message: t("common.restored_from_trash"),
          action_type: "restore",
          email_ids: [email.id],
          on_undo: async () => {
            revert_stat_deltas(deltas);
            const undo_result = await update_with_metadata(email, {
              is_trashed: true,
            });

            if (undo_result.error) throw new Error("undo restore failed");
            emit_mail_item_updated({ id: email.id, is_trashed: true });
            emit_mail_soft_refresh();
          },
        },
      );

      if (success) {
        emit_mail_changed();
      } else {
        revert_stat_deltas(deltas);
      }

      return success;
    },
    [execute_single_action, update_with_metadata, t],
  );

  const permanently_delete = useCallback(
    async (email: InboxEmail): Promise<boolean> => {
      set_action_loading("permanent_delete", true);

      try {
        const result = await permanent_delete_mail_item(email.id);

        if (result.error) {
          set_action_error("permanent_delete", result.error);

          return false;
        }

        clear_action_state("permanent_delete");
        adjust_stats_trash(-1);
        invalidate_mail_stats();
        remove_email_from_view_cache(email.id);
        config.on_remove_from_list?.(email.id);
        emit_mail_changed();
        emit_mail_action("permanent_delete", [email.id]);
        config.on_success?.("permanent_delete", email.id);

        show_action_toast({
          message: t("common.email_permanently_deleted"),
          action_type: "trash",
          email_ids: [email.id],
        });

        return true;
      } catch (err) {
        const error_message = readable_error(
          err,
          t("common.failed_to_permanently_delete"),
        );

        set_action_error("permanent_delete", error_message);

        return false;
      }
    },
    [
      set_action_loading,
      set_action_error,
      clear_action_state,
      config.on_remove_from_list,
      config.on_success,
      t,
    ],
  );

  return {
    mark_as_spam,
    unmark_spam,
    add_folder,
    remove_folder,
    move_to_folder,
    restore_from_trash,
    permanently_delete,
  };
}
