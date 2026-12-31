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
import { moves_out_of_sent, sent_move_scope } from "@/services/sent_moves";
import {
  move_destination_message,
  resolve_destination_folder_token,
} from "@/hooks/email_actions/move_destination";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

import { use_should_reduce_motion } from "@/provider";
import { use_preferences } from "@/contexts/preferences_context";
import { get_cached_folders } from "@/hooks/use_folders";
import { order_folders_as_tree } from "@/hooks/use_folders/tree";
import { bulk_add_folder, bulk_remove_folder } from "@/services/api/mail";
import {
  mail_event_bus,
  MAIL_EVENTS,
  emit_mail_item_updated,
  emit_mail_soft_refresh,
} from "@/hooks/mail_events";
import { emit_mail_changed } from "@/hooks/email_action_types";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { bulk_update_metadata_by_ids } from "@/services/crypto/mail_metadata";
import { show_action_toast } from "@/components/toast/action_toast";
import {
  type EmailPopupViewerProps,
  FULLSCREEN_MARGIN,
  use_popup_viewer,
} from "@/components/email/hooks/use_popup_viewer";
import { use_message_labels } from "@/components/email/hooks/use_message_labels";
import { PopupEmailActions } from "@/components/email/popup/popup_email_actions";
import { PopupEmailBody } from "@/components/email/popup/popup_email_body";
import { use_spam_confirm } from "@/components/email/use_spam_confirm";
import { use_block_sender_confirm } from "@/components/email/use_block_sender_confirm";
import {
  reportable_message,
  use_phishing_reported,
} from "@/components/email/viewer_shared/report_phishing";
import { use_popup_outside_close } from "@/components/email/hooks/use_popup_outside_close";
import { SenderLogoBoundary } from "@/contexts/sender_logo_context";
import { is_spam_reportable } from "@/lib/utils";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";

export function EmailPopupViewer({
  email_id,
  local_email,
  on_close,
  on_advance,
  on_reply,
  on_forward,
  on_compose,
  snoozed_until,
  grouped_email_ids,
  label_hints,
}: EmailPopupViewerProps) {
  const reduce_motion = use_should_reduce_motion();
  const { preferences } = use_preferences();
  const { request_spam, spam_confirm_dialog } = use_spam_confirm();
  const { request_block_sender, block_sender_dialog } =
    use_block_sender_confirm();

  const viewer = use_popup_viewer({
    email_id,
    local_email,
    on_close,
    on_advance,
    on_reply,
    on_forward,
    snoozed_until,
    grouped_email_ids,
  });
  const {
    labels,
    tokens: label_tokens,
    is_hint_visible,
  } = use_message_labels({
    email_id: email_id ?? viewer.mail_item?.id,
    mail_item: viewer.mail_item,
    grouped_email_ids,
    label_hints,
  });
  const phishing_target = reportable_message(
    viewer.thread_messages,
    email_id,
    viewer.user?.email,
  );
  const phishing_target_reported = use_phishing_reported(phishing_target?.id);

  use_popup_outside_close({
    enabled:
      preferences.close_popup_on_outside_click === true &&
      !viewer.is_fullscreen,
    popup_ref: viewer.popup_ref,
    on_close,
  });

  const [available_folders, set_available_folders] =
    useState(get_cached_folders);
  const [folder_overrides, set_folder_overrides] = useState<
    Record<string, boolean>
  >({});
  const folder_move_in_flight = useRef(false);

  useEffect(() => {
    const sync_folders = () => set_available_folders(get_cached_folders());

    sync_folders();

    return mail_event_bus.subscribe(MAIL_EVENTS.FOLDERS_CHANGED, sync_folders);
  }, []);

  useEffect(() => {
    set_folder_overrides({});
  }, [email_id]);

  const folder_options = useMemo(
    () =>
      order_folders_as_tree(available_folders)
        .filter(({ folder }) => !folder.is_password_protected)
        .map(({ folder, depth }) => ({
          id: folder.folder_token,
          name: folder.name,
          color: folder.color ?? "",
          depth,
        })),
    [available_folders],
  );

  const applied_folder_tokens = useMemo(() => {
    const base = new Set(
      (viewer.mail_item?.folders ?? []).map((folder) => folder.token),
    );

    Object.entries(folder_overrides).forEach(([token, applied]) => {
      if (applied) {
        base.add(token);
      } else {
        base.delete(token);
      }
    });

    return [...base];
  }, [viewer.mail_item?.folders, folder_overrides]);

  const bin_flag = viewer.mail_item?.is_trashed
    ? "is_trashed"
    : viewer.mail_item?.is_spam
      ? "is_spam"
      : null;

  const move_out_of_bin = useCallback(
    async (target_folder_token: string | null) => {
      if (!email_id || !bin_flag || folder_move_in_flight.current) return;

      const folder_data = target_folder_token
        ? folder_options.find((folder) => folder.id === target_folder_token)
        : undefined;
      const folder_name =
        folder_data?.name ?? viewer.t("common.folder_fallback");

      folder_move_in_flight.current = true;

      let failed = false;
      let destination_token: string | null = target_folder_token;

      try {
        const cleared = await bulk_update_metadata_by_ids([email_id], {
          [bin_flag]: false,
        });

        failed = cleared.failed_ids.length > 0;

        if (!failed) {
          const results = target_folder_token
            ? [await bulk_add_folder([email_id], target_folder_token)]
            : await Promise.all(
                applied_folder_tokens.map((token) =>
                  bulk_remove_folder([email_id], token),
                ),
              );

          failed = results.some((result) => !!result.error);

          if (!failed && !target_folder_token) {
            destination_token = await resolve_destination_folder_token([
              email_id,
            ]);
          }
        }
      } catch {
        failed = true;
      } finally {
        folder_move_in_flight.current = false;
      }

      if (failed) {
        show_action_toast({
          message: viewer.t("common.failed_to_move_email"),
          action_type: "folder",
          email_ids: [email_id],
        });

        return;
      }

      emit_mail_item_updated({
        id: email_id,
        [bin_flag]: false,
        folders:
          target_folder_token && folder_data
            ? [
                {
                  folder_token: target_folder_token,
                  name: folder_data.name,
                  color: folder_data.color,
                },
              ]
            : [],
      });
      emit_mail_changed();
      invalidate_mail_stats();
      show_action_toast({
        message: move_destination_message(
          viewer.t,
          destination_token,
          (token) =>
            token === target_folder_token
              ? folder_name
              : folder_options.find((folder) => folder.id === token)?.name,
        ),
        action_type: "restore",
        email_ids: [email_id],
      });
      on_close();
    },
    [
      email_id,
      bin_flag,
      applied_folder_tokens,
      folder_options,
      viewer.t,
      on_close,
    ],
  );

  const handle_folder_toggle = useCallback(
    async (folder_token: string) => {
      if (!email_id || folder_move_in_flight.current) return;
      if (bin_flag) {
        await move_out_of_bin(folder_token);

        return;
      }

      const was_applied = applied_folder_tokens.includes(folder_token);
      const folder_name =
        folder_options.find((folder) => folder.id === folder_token)?.name ??
        viewer.t("common.folder_fallback");

      folder_move_in_flight.current = true;

      let failed = false;

      try {
        const scope = {
          include_thread: preferences.conversation_grouping !== false,
        };
        const result = was_applied
          ? await bulk_remove_folder([email_id], folder_token, scope)
          : await bulk_add_folder([email_id], folder_token, {
              ...scope,
              ...sent_move_scope(),
            });

        failed = !!result.error;
      } catch {
        failed = true;
      } finally {
        folder_move_in_flight.current = false;
      }

      if (failed) {
        show_action_toast({
          message: viewer.t("common.failed_to_move_email"),
          action_type: "folder",
          email_ids: [email_id],
        });

        return;
      }

      if (!was_applied && moves_out_of_sent()) emit_mail_soft_refresh();

      set_folder_overrides((prev) => {
        if (was_applied) return { ...prev, [folder_token]: false };
        const cleared = Object.fromEntries(
          applied_folder_tokens.map((token) => [token, false]),
        );

        return { ...prev, ...cleared, [folder_token]: true };
      });
      show_action_toast({
        message: was_applied
          ? viewer.t("common.removed_from_folder", { folder: folder_name })
          : viewer.t("common.moved_to_folder", { folder: folder_name }),
        action_type: "folder",
        email_ids: [email_id],
      });
    },
    [
      email_id,
      bin_flag,
      move_out_of_bin,
      applied_folder_tokens,
      folder_options,
      preferences.conversation_grouping,
      viewer.t,
    ],
  );

  const memoized_draft = useMemo(
    () =>
      viewer.thread_draft
        ? {
            id: viewer.thread_draft.id,
            version: viewer.thread_draft.version,
            reply_to_id: viewer.thread_draft.reply_to_id,
            draft_type: viewer.thread_draft.draft_type,
            content: viewer.thread_draft.content,
          }
        : null,
    [
      viewer.thread_draft?.id,
      viewer.thread_draft?.version,
      viewer.thread_draft?.reply_to_id,
      viewer.thread_draft?.draft_type,
      viewer.thread_draft?.content,
    ],
  );

  if (!email_id && !local_email) return null;

  const popup_left = viewer.is_fullscreen
    ? FULLSCREEN_MARGIN
    : viewer.position.x;

  const popup_top = viewer.is_fullscreen
    ? FULLSCREEN_MARGIN
    : viewer.position.y;

  const popup_content = (
    <motion.div
      ref={viewer.popup_ref}
      animate={{ opacity: 1 }}
      className="fixed z-50 flex flex-col shadow-[var(--aster-floating-shadow)] bg-modal-bg"
      data-reading-pane=""
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      style={{
        left: popup_left,
        top: popup_top,
        width: viewer.dimensions.width,
        height: viewer.dimensions.height,
        cursor: viewer.is_fullscreen
          ? "default"
          : viewer.is_dragging
            ? "grabbing"
            : "default",
        borderRadius: "var(--aster-radius-floating)",
        willChange: "opacity",
      }}
      transition={{ duration: reduce_motion ? 0 : 0.15, ease: "easeOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      <PopupEmailActions
        labels={labels}
        applied_folder_tokens={applied_folder_tokens}
        folders={folder_options}
        is_archive_loading={viewer.is_archive_loading}
        is_archived={viewer.mail_item?.is_archived === true}
        is_dragging={viewer.is_dragging}
        is_fullscreen={viewer.is_fullscreen}
        is_pin_loading={viewer.is_pin_loading}
        is_pinned={viewer.is_pinned}
        is_read={viewer.is_read}
        is_spam={viewer.mail_item?.is_spam === true}
        is_spam_loading={viewer.is_spam_loading}
        is_trash_loading={viewer.is_trash_loading}
        mail_item={viewer.mail_item}
        on_archive={viewer.handle_archive}
        on_close={on_close}
        on_drag_start={viewer.handle_drag_start}
        on_folder_toggle={handle_folder_toggle}
        on_fullscreen={viewer.handle_fullscreen}
        on_move_out_of_bin={bin_flag ? () => move_out_of_bin(null) : undefined}
        on_not_spam={viewer.handle_not_spam}
        on_report_phishing={
          phishing_target
            ? () =>
                request_spam(
                  () =>
                    viewer.handle_per_message_report_phishing(phishing_target),
                  phishing_target.is_spam === true,
                )
            : undefined
        }
        is_phishing_reported={phishing_target_reported}
        on_pin_toggle={viewer.handle_pin_toggle}
        on_print={viewer.handle_print}
        on_read_toggle={viewer.handle_read_toggle}
        on_spam={
          viewer.mail_item?.item_type === "sent" ||
          !is_spam_reportable(viewer.mail_item ?? {})
            ? undefined
            : () => request_spam(viewer.handle_spam)
        }
        on_toggle_size={viewer.toggle_size}
        on_trash={viewer.handle_trash}
        on_unarchive={viewer.handle_unarchive}
        on_unsubscribe={viewer.handle_unsubscribe}
        popup_size={viewer.popup_size}
        t={viewer.t}
        unsubscribe_info={viewer.unsubscribe_info}
      />

      <PopupEmailBody
        conversation_size={viewer.conversation_size}
        current_user_email={viewer.user?.email || ""}
        decrypt_failed={viewer.decrypt_failed}
        decrypt_failed_created_at={viewer.decrypt_failed_created_at}
        email={viewer.email}
        email_id={email_id}
        error={viewer.error}
        existing_draft={memoized_draft}
        external_content_mode={viewer.external_content_mode}
        external_content_state={viewer.external_content_state}
        extraction_result={viewer.extraction_result}
        is_fullscreen={viewer.is_fullscreen}
        is_hint_visible={is_hint_visible}
        is_offline_copy={viewer.is_offline_copy}
        is_spam={viewer.mail_item?.is_spam === true}
        is_trashed={viewer.mail_item?.is_trashed === true}
        label_hints={label_hints}
        label_tokens={label_tokens}
        remote_content_grants={viewer.remote_content_grants}
        mail_item={viewer.mail_item}
        on_close={on_close}
        on_compose={on_compose}
        on_dismiss_external_content={viewer.handle_dismiss_external_content}
        on_draft_saved={viewer.handle_draft_saved}
        on_external_content_detected={viewer.handle_external_content_detected}
        on_load_external_content={viewer.handle_load_external_content}
        on_per_message_archive={viewer.handle_per_message_archive}
        on_per_message_forward={viewer.handle_per_message_forward}
        on_per_message_not_spam={
          viewer.mail_item?.is_spam
            ? viewer.handle_per_message_not_spam
            : undefined
        }
        on_per_message_spam={
          viewer.mail_item?.is_spam
            ? undefined
            : (msg) => request_spam(() => viewer.handle_per_message_spam(msg))
        }
        on_per_message_print={viewer.handle_per_message_print}
        on_per_message_reply={viewer.handle_per_message_reply}
        on_per_message_reply_all={viewer.handle_per_message_reply_all}
        on_per_message_block_sender={request_block_sender}
        on_per_message_report_phishing={(msg) =>
          request_spam(
            () => viewer.handle_per_message_report_phishing(msg),
            msg.is_spam === true,
          )
        }
        on_per_message_trash={viewer.handle_per_message_trash}
        on_retry={viewer.retry_load}
        on_toggle_message_read={viewer.handle_toggle_message_read}
        payload_unavailable={viewer.payload_unavailable}
        pending_thread_count={viewer.pending_thread_count}
        snoozed_until={snoozed_until}
        t={viewer.t}
        thread_messages={viewer.thread_messages}
        thread_token={viewer.mail_item?.thread_token}
        timestamp_date={viewer.timestamp_date}
      />
      {spam_confirm_dialog}
      {block_sender_dialog}
      {viewer.permanent_delete_dialog}
    </motion.div>
  );

  const sender_logos_allowed = sender_logo_auth_ok(viewer.mail_item);

  if (viewer.is_fullscreen) {
    return (
      <SenderLogoBoundary allowed={sender_logos_allowed}>
        <motion.div
          animate={{ opacity: viewer.is_exiting_fullscreen ? 0 : 1 }}
          className="fixed inset-0 z-[60] flex items-center justify-center"
          initial={reduce_motion ? false : { opacity: 0 }}
          transition={{ duration: reduce_motion ? 0 : 0.2 }}
        >
          <div
            className="absolute inset-0 aster_scrim"
            role="button"
            tabIndex={0}
            onClick={on_close}
            onKeyDown={(e) => {
              if (e["key"] === "Enter" || e["key"] === " ") {
                e.preventDefault();
                on_close();
              }
            }}
          />
          {popup_content}
        </motion.div>
      </SenderLogoBoundary>
    );
  }

  return (
    <SenderLogoBoundary allowed={sender_logos_allowed}>
      {popup_content}
    </SenderLogoBoundary>
  );
}
