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

import {
  useEffect,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";

import {
  UseReplyModalProps,
  normalize_html_newlines,
} from "./reply_modal_types";
import { use_reply_modal_state } from "./use_reply_modal_state";

import { readable_error } from "@/lib/readable_error";
import { has_invalid_pending_recipient } from "@/components/modals/hooks/use_forward_modal/helpers";

import { prepare_image_attachments } from "@/services/image_size_reduction";
import {
  store_pending_send_payload,
  undo_send_manager,
} from "@/hooks/use_undo_send";
import { send_reply, type OriginalEmail } from "@/services/mail_actions";
import { outgoing_priority, type MailPriority } from "@/services/mail_priority";
import {
  MAX_RECIPIENTS_PER_FIELD,
  MAX_RECIPIENTS_PER_SEND,
  recipient_limit_violation,
} from "@/lib/recipient_limits";
import {
  assemble_reply_with_placement,
  resolve_signature_placement,
} from "@/lib/signature_placement";
import { use_signatures } from "@/contexts/signatures_context";
import {
  is_reply_from_mismatch,
  is_reply_from_undetermined,
  resolve_own_recipient_address,
} from "@/components/email/build_reply_from_address";
import { same_sender_identity } from "@/utils/address_dots";
import { get_undo_send_delay_ms } from "@/services/send_queue";
import {
  build_send_fingerprint,
  can_acquire_send_lock,
  forget_send,
  is_duplicate_send,
  is_repeat_send,
  record_send,
} from "@/components/compose/send_lock";
import { auto_save_recipients_to_contacts } from "@/services/contacts_auto_save";
import { should_auto_save_contacts } from "@/services/contacts_auto_save_gate";
import { use_preferences } from "@/contexts/preferences_context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  play_email_sent_sound,
  show_email_sent_toast,
} from "@/components/toast/email_sent_toast";
import { play_iconic_sound } from "@/services/iconic_sounds";
import {
  apply_metadata_strip,
  unique_attachment_name,
} from "@/components/compose/use_compose_attachments";
import { use_attachment_session } from "@/components/compose/use_attachment_session";
import { sender_is_pending } from "@/components/compose/sender_pending";
import { use_send_when_sender_ready } from "@/components/compose/use_send_when_sender_ready";
import { format_bytes } from "@/lib/utils";
import {
  emit_email_sent,
  emit_thread_reply_cancelled,
  emit_thread_reply_optimistic,
  emit_thread_reply_sent,
} from "@/hooks/mail_events";
import { set_pending_reply_status } from "@/hooks/pending_reply_messages";
import {
  create_scheduled_email,
  type ScheduledEmailContent,
} from "@/services/api/scheduled";
import { check_scheduled_send } from "@/services/scheduled_send_gate";
import {
  hosted_recipients_shown_locked,
  use_recipient_lock_scope,
} from "@/services/recipient_lock_state";
import { get_or_create_thread_token } from "@/services/thread_service";
import { emit_scheduled_changed } from "@/hooks/mail_events";
import { create_draft, delete_thread_draft } from "@/services/api/multi_drafts";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import { attachments_to_draft_data } from "@/components/compose/compose_draft_helpers";
import {
  type Attachment,
  generate_attachment_id,
  EVENT_DISPATCH_DELAY_MS,
} from "@/components/compose/compose_shared";
import {
  MAX_ATTACHMENTS_PER_SEND,
  ensure_attachment_limits,
  get_max_attachment_size,
  get_max_total_attachments_size,
} from "@/services/attachment_limits";
import {
  describe_oversized_file,
  describe_too_many_attachments,
  describe_would_exceed_total,
  prompt_attachment_upgrade,
} from "@/services/attachment_rejection";
import { send_via_external_account } from "@/services/api/external_accounts";
import { external_sent_key } from "@/components/compose/external_sent_message";
import { block_if_sending_limited } from "@/services/sending_state";
import {
  draft_save_refused,
  refuse_send_for_owner,
} from "@/services/compose_owner";
import { use_send_owner_snapshot } from "@/hooks/use_send_owner_snapshot";
import { prepare_external_account_send } from "@/components/compose/external_account_send_content";
import {
  editor_plain_text,
  escape_html as escape_plain_text,
} from "@/hooks/editor_utils";
import { ignore_error } from "@/lib/ignore_error";
import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";
import { trim_outgoing_trailing_blanks } from "@/lib/outgoing_trailing_blanks";
import { read_file_bytes } from "@/lib/read_file_bytes";
import {
  app_locale,
  format_datetime_hint,
  get_display_time_zone,
} from "@/utils/date_format";
import { user_facing_error } from "@/utils/user_facing_error";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { QUOTE_IMAGE_WAIT_MS, settle_within } from "@/lib/quoted_inline_images";
import {
  find_locked_expiry_feature,
  prompt_expiry_upgrade,
} from "@/components/compose/expiry_plan_gate";
import {
  has_expiry_passed,
  signature_option_kinds,
  to_draft_send_options,
  unresolved_draft_options,
  draft_public_key_choice,
  with_draft_controls,
} from "@/services/draft_send_options";
import { with_draft_kind } from "@/services/draft_kind";
import {
  clear_confirmed_entries,
  confirm_missing_draft_options,
  is_same_draft_content,
  needs_draft_options_check,
  with_agreed_options,
  type AgreedDraftOptions,
  type DraftOptionsSend,
} from "@/services/draft_options_consent";
import {
  linked_sender_awaits_settings,
  linked_sender_lacks_protection,
} from "@/components/compose/linked_sender_gate";
import {
  resolve_attach_public_key,
  with_outgoing_public_key,
} from "@/services/public_key_attachment";
import { use_public_key_option } from "@/components/compose/use_public_key_option";
import { is_unconfirmed_draft } from "@/services/draft_origin";

export function use_reply_modal(props: UseReplyModalProps) {
  const lane_viewer = useId();
  const {
    is_open,
    on_close,
    recipient_name,
    recipient_email,
    original_subject,
    original_timestamp,
    original_cc,
    original_to,
    reply_all,
    thread_token,
    original_email_id,
    is_external,
    reply_from_address,
    original_rfc_message_id,
    existing_draft,
  } = props;
  const target_email_id = props.reply_target_id ?? original_email_id;
  const { limits: plan_limits, is_feature_locked } = use_plan_limits();
  const { has_loaded_from_server: preferences_from_server } = use_preferences();
  const {
    t,
    reduce_motion,
    user,
    vault,
    preferences,
    sender_options,
    selected_sender,
    set_selected_sender,
    ghost_mode,
    preferred_sender_id,
    subject_value,
    set_edited_subject,
    reset_subject,
    is_editing_subject,
    set_is_editing_subject,
    subject_override,
    reply_subject,
    recipients,
    dispatch_recipients,
    inputs,
    set_inputs,
    show_cc,
    set_show_cc,
    show_bcc,
    set_show_bcc,
    contacts,
    reply_message,
    set_reply_message,
    is_sending,
    set_is_sending,
    error_message,
    set_error_message,
    is_minimized,
    set_is_minimized,
    is_expanded,
    set_is_expanded,
    attachments,
    set_attachments,
    attachment_error,
    set_attachment_error,
    show_quoted,
    set_show_quoted,
    include_quoted,
    set_include_quoted,
    quote_inlined,
    original_body,
    quote_unavailable,
    quote_withheld,
    quote_needs_confirmation,
    confirm_quote,
    is_quote_send_blocked,
    inline_quoted_text,
    draft_id,
    set_draft_id,
    set_draft_version,
    expires_at,
    set_expires_at,
    expiry_password,
    set_expiry_password,
    current_draft_fields,
    carried_fields,
    choose_public_key,
    pgp_override,
    toggle_pgp,
    clear_unresolved,
    scheduled_time,
    set_scheduled_time,
    is_scheduling,
    set_is_scheduling,
    draft_status,
    last_saved_time,
    show_delete_confirm,
    set_show_delete_confirm,
    is_plain_text_mode,
    set_is_plain_text_mode,
    show_from_mismatch,
    set_show_from_mismatch,
    send_after_sender_switch,
    set_send_after_sender_switch,
    from_mismatch_ack_ref,
    sender_manually_selected_ref,
    sender_loading,
    sender_resolution_ready,
    expected_sender_email,
    pending_send_kind_ref,
    handle_send_ref,
    handle_scheduled_send_ref,
    message_editor_ref,
    file_input_ref,
    attachments_scroll_ref,
    pending_thread_token_ref,
    optimistic_id_ref,
    save_draft_timeout,
    save_thread_draft,
    last_saved_text,
    is_sending_ref,
    has_sent_ref,
    draft_id_ref,
    missing_draft_id_ref,
    last_saved_options,
    pending_save_ref,
    send_lock_started_at_ref,
    last_send_time_ref,
    files_drop_ref,
    editor,
    active_formats,
    handle_drag_start,
    get_position_style,
    is_mac,
    handle_set_preferred,
    own_addresses,
    commit_pending_recipient_inputs,
    is_mobile,
    build_quoted_content,
    await_quote_images,
    exec_format_command,
  } = use_reply_modal_state(props);
  const [priority, set_priority] = useState<MailPriority>("normal");

  const { signatures } = use_signatures();
  const placement_inputs_ref = useRef({
    signatures,
    signature_placement: preferences.signature_placement,
  });

  placement_inputs_ref.current = {
    signatures,
    signature_placement: preferences.signature_placement,
  };

  const resolve_placement = useCallback((signature_id: string | null) => {
    const { signatures: current, signature_placement } =
      placement_inputs_ref.current;

    return resolve_signature_placement(
      current.find((s) => s.id === signature_id)?.placement,
      signature_placement,
    );
  }, []);

  const toggle_plain_text_mode = useCallback(() => {
    const element = message_editor_ref.current;

    if (element) {
      const text = editor_plain_text(element);

      if (is_plain_text_mode) {
        const html = escape_plain_text(text).replace(/\n/g, "<br>");

        element.innerHTML = html;
        set_reply_message(html);
      } else {
        element.innerText = text;
        set_reply_message(text);
      }
    }

    set_is_plain_text_mode(!is_plain_text_mode);
  }, [
    is_plain_text_mode,
    message_editor_ref,
    set_is_plain_text_mode,
    set_reply_message,
  ]);

  const handle_template_select = useCallback(
    (content: string) => {
      const substituted = content
        .replace(
          /\[Date\]/g,
          new Date().toLocaleDateString(app_locale(), {
            timeZone: get_display_time_zone(),
          }),
        )
        .replace(/\[Name\]/g, recipient_name ?? "");

      editor.insert_text(substituted);
    },
    [editor, recipient_name],
  );

  const received_on_address = useMemo(() => {
    const explicit = reply_from_address?.trim();

    if (explicit) return explicit;

    return resolve_own_recipient_address(
      [...(original_to ?? []), ...(original_cc ?? [])],
      sender_options.filter((s) => s.is_enabled).map((s) => s.email ?? ""),
    );
  }, [reply_from_address, original_to, original_cc, sender_options]);

  const reply_from_mismatch = useCallback((): boolean => {
    if (from_mismatch_ack_ref.current) return false;

    if (ghost_mode.is_ghost_enabled) return false;

    return (
      (!sender_manually_selected_ref.current &&
        is_reply_from_mismatch(received_on_address, selected_sender?.email)) ||
      is_reply_from_undetermined({
        received_on_address,
        selectable_sender_count: sender_options.filter((s) => s.is_enabled)
          .length,
        sender_chosen: sender_manually_selected_ref.current,
      })
    );
  }, [
    received_on_address,
    selected_sender,
    sender_options,
    ghost_mode.is_ghost_enabled,
    sender_manually_selected_ref,
  ]);

  const discard_sent_draft = useCallback(
    async (sent_thread_token?: string) => {
      has_sent_ref.current = true;

      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
        save_draft_timeout.current = null;
      }

      const in_flight = pending_save_ref.current;

      if (in_flight) {
        await in_flight.catch(() => undefined);
      }

      const sent_draft_id = draft_id_ref.current;

      set_draft_id(null);
      set_draft_version(1);
      last_saved_text.current = "";

      if (!sent_draft_id) return;

      await delete_thread_draft(
        sent_draft_id,
        sent_thread_token ?? thread_token,
      ).catch((caught) =>
        ignore_error(
          "components/modals/hooks/use_reply_modal:discard_sent_draft",
          caught,
        ),
      );
    },
    [thread_token, set_draft_id, set_draft_version],
  );

  const attachment_session = use_attachment_session();

  const lock_scope = use_recipient_lock_scope();

  const is_sender_pending = useCallback(
    () =>
      sender_is_pending({
        loading: sender_loading,
        chosen_by_user:
          sender_manually_selected_ref.current || ghost_mode.is_ghost_enabled,
        draft_from: existing_draft?.content.from_email,
        selected_email: selected_sender?.email,
        thread_bound: true,
        resolution_ready: sender_resolution_ready,
        expected_email: expected_sender_email,
      }),
    [
      sender_loading,
      sender_manually_selected_ref,
      ghost_mode.is_ghost_enabled,
      existing_draft?.content.from_email,
      selected_sender?.email,
      sender_resolution_ready,
      expected_sender_email,
    ],
  );

  const { wait_for_sender } = use_send_when_sender_ready(
    is_sender_pending,
    is_open,
  );
  const send_owner = use_send_owner_snapshot(user?.id, is_open);

  const options_check_pending_ref = useRef(false);
  const is_changed_rerun_ref = useRef(false);
  const agreed_options_ref = useRef<AgreedDraftOptions | null>(null);
  const was_from_mismatch_acknowledged_ref = useRef(false);

  const recorded_draft_id = useCallback(
    () => draft_id_ref.current ?? missing_draft_id_ref.current,
    [draft_id_ref, missing_draft_id_ref],
  );

  const find_options_check = useCallback((): DraftOptionsSend | null => {
    const draft_id = recorded_draft_id();
    const fields = current_draft_fields();
    const unresolved = unresolved_draft_options(fields);
    const unconfirmed_origin = is_unconfirmed_draft(fields)
      ? {
          from: selected_sender?.email ?? user?.email,
          to: [],
          cc: [],
          bcc: [],
          files: attachments.map((attachment) => attachment.name),
        }
      : undefined;

    if (!draft_id && unresolved.length === 0 && !unconfirmed_origin) {
      return null;
    }

    const check = {
      draft_id: draft_id ?? "",
      expires_at,
      expiry_password,
      known: draft_id
        ? with_agreed_options(
            signature_option_kinds(last_saved_options.current),
            draft_id,
            agreed_options_ref.current,
          )
        : undefined,
      owner: send_owner(),
      unresolved,
      ...(unconfirmed_origin ? { unconfirmed_origin } : {}),
    };

    return needs_draft_options_check(check) ? check : null;
  }, [
    recorded_draft_id,
    last_saved_options,
    send_owner,
    expires_at,
    expiry_password,
    current_draft_fields,
    attachments,
    selected_sender,
    user,
  ]);

  const open_token_ref = useRef(0);

  useEffect(
    () => () => {
      open_token_ref.current += 1;
    },
    [is_open, original_email_id],
  );

  const flush_typed_text = useCallback(() => {
    let has_flushed = false;

    flushSync(() => {
      has_flushed = editor.flush_input();
    });

    return has_flushed;
  }, [editor.flush_input]);

  const list_content = (to: string[], cc: string[], bcc: string[]) => [
    to.join("\n"),
    cc.join("\n"),
    bcc.join("\n"),
    reply_message,
    reply_subject,
    attachments,
    selected_sender?.id,
    selected_sender?.email,
    expires_at?.getTime(),
    expiry_password,
    scheduled_time?.getTime(),
    is_plain_text_mode,
    include_quoted,
  ];
  const list_content_ref = useRef(list_content);
  const sender_key = `${selected_sender?.id}:${selected_sender?.email}`;
  const sender_key_ref = useRef(sender_key);
  const reply_content_ref = useRef<readonly unknown[]>([]);

  const commit_typed_recipients_ref = useRef<() => boolean>(() => false);

  commit_typed_recipients_ref.current = () => {
    if (has_invalid_pending_recipient(inputs)) {
      set_error_message(t("common.please_enter_valid_email"));

      return true;
    }

    if (inputs.to.trim() || inputs.cc.trim() || inputs.bcc.trim()) {
      flushSync(() => {
        commit_pending_recipient_inputs();
      });
    }

    return false;
  };
  sender_key_ref.current = sender_key;
  list_content_ref.current = list_content;
  reply_content_ref.current = list_content(
    recipients.to,
    recipients.cc,
    recipients.bcc,
  );

  const confirm_draft_options = useCallback(
    async (
      check: DraftOptionsSend,
      to_send: { to: string[]; cc: string[]; bcc: string[] },
      on_checking: (is_checking: boolean) => void,
      rerun: () => Promise<void>,
    ): Promise<boolean> => {
      const open_token = open_token_ref.current;
      const checked_sender_key = sender_key_ref.current;
      const was_acknowledged = was_from_mismatch_acknowledged_ref.current;
      let agreed: AgreedDraftOptions | null = null;
      const content = list_content_ref.current(
        to_send.to,
        to_send.cc,
        to_send.bcc,
      );

      options_check_pending_ref.current = true;

      try {
        const is_confirmed = await confirm_missing_draft_options({
          ...check,
          ...(check.unconfirmed_origin
            ? {
                unconfirmed_origin: { ...check.unconfirmed_origin, ...to_send },
              }
            : {}),
          on_checking,
          on_agreed: (kinds) => {
            agreed = { draft_id: check.draft_id, kinds };
          },
        });

        if (!is_confirmed) return false;
      } finally {
        options_check_pending_ref.current = false;
      }

      if (open_token_ref.current !== open_token) return false;

      const owner_refusal = refuse_send_for_owner(check.owner);

      if (owner_refusal) {
        show_toast(owner_refusal, "info");

        return false;
      }

      clear_confirmed_entries(check, clear_unresolved);
      flush_typed_text();

      if (commit_typed_recipients_ref.current()) return false;

      if (
        is_same_draft_content(content, reply_content_ref.current) &&
        unresolved_draft_options(current_draft_fields()).length === 0
      ) {
        return true;
      }

      if (is_changed_rerun_ref.current) {
        show_toast(t("common.message_changed_before_send"), "info");

        return false;
      }

      is_changed_rerun_ref.current = true;
      agreed_options_ref.current = agreed;

      if (was_acknowledged && sender_key_ref.current === checked_sender_key) {
        from_mismatch_ack_ref.current = true;
      }

      try {
        await rerun();
      } finally {
        from_mismatch_ack_ref.current = false;
        is_changed_rerun_ref.current = false;
        agreed_options_ref.current = null;
      }

      return false;
    },
    [
      current_draft_fields,
      clear_unresolved,
      flush_typed_text,
      from_mismatch_ack_ref,
      t,
    ],
  );

  const handle_send = useCallback(async () => {
    if (options_check_pending_ref.current) return;
    if (find_options_check() && flush_typed_text()) {
      await handle_send_ref.current();

      return;
    }

    let now = Date.now();

    if (
      !can_acquire_send_lock(
        {
          held: is_sending_ref.current,
          started_at: send_lock_started_at_ref.current,
        },
        now,
      )
    )
      return;

    if (!reply_message.trim()) {
      set_error_message(t("common.empty_body_error"));

      return;
    }

    if (block_if_sending_limited()) return;

    const opened_owner_refusal = refuse_send_for_owner(send_owner());

    if (opened_owner_refusal) {
      show_toast(opened_owner_refusal, "info");

      return;
    }

    if (is_sender_pending()) {
      wait_for_sender(() => handle_send_ref.current());
      show_toast(t("common.loading"), "info");

      return;
    }

    if (selected_sender?.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }

    if (
      linked_sender_lacks_protection({
        sender: selected_sender,
        require_encryption: preferences.require_encryption,
        expires_at,
        expiry_password,
      })
    ) {
      show_toast(t("common.connected_account_no_protection"), "error");

      return;
    }

    if (
      linked_sender_awaits_settings(
        selected_sender,
        preferences.require_encryption,
      )
    ) {
      show_toast(t("common.offline_settings_unavailable"), "error");

      return;
    }

    if (attachment_session.has_pending_reads()) {
      show_toast(t("common.loading"), "info");

      return;
    }

    if (reply_from_mismatch()) {
      pending_send_kind_ref.current = "send";
      set_show_from_mismatch(true);

      return;
    }
    was_from_mismatch_acknowledged_ref.current = from_mismatch_ack_ref.current;
    from_mismatch_ack_ref.current = false;

    if (is_repeat_send(last_send_time_ref.current, now)) return;

    if (has_invalid_pending_recipient(inputs)) {
      set_error_message(t("common.please_enter_valid_email"));

      return;
    }

    const send_recipients = commit_pending_recipient_inputs();

    if (send_recipients.to.length === 0) {
      set_error_message(t("errors.no_recipients"));

      return;
    }

    const recipient_violation = recipient_limit_violation(
      send_recipients.to,
      send_recipients.cc,
      send_recipients.bcc,
    );

    if (recipient_violation) {
      set_error_message(
        recipient_violation === "field"
          ? t("common.too_many_recipients_in_field", {
              max: MAX_RECIPIENTS_PER_FIELD,
            })
          : t("common.too_many_recipients_in_message", {
              max: MAX_RECIPIENTS_PER_SEND,
            }),
      );

      return;
    }

    if (expiry_password) {
      set_error_message(t("common.reply_password_unsupported"));

      return;
    }

    const locked_expiry_feature = find_locked_expiry_feature({
      expires_at,
      limits_loaded: plan_limits !== null,
      is_feature_locked,
    });

    if (locked_expiry_feature) {
      prompt_expiry_upgrade(
        locked_expiry_feature,
        t("settings.feature_requires_upgrade"),
      );

      return;
    }

    if (is_quote_send_blocked(send_recipients)) {
      set_error_message(t("mail.quote_check_recipients"));

      return;
    }

    if (has_expiry_passed(expires_at)) {
      set_error_message(t("common.message_expiry_passed"));

      return;
    }

    const options_check = find_options_check();

    if (options_check) {
      if (
        !(await confirm_draft_options(
          options_check,
          send_recipients,
          set_is_sending,
          () => handle_send_ref.current(),
        ))
      ) {
        return;
      }

      if (has_expiry_passed(expires_at)) {
        set_error_message(t("common.message_expiry_passed"));

        return;
      }

      now = Date.now();
    }

    const force_pgp = current_draft_fields().draft_options?.force_pgp;

    if (
      linked_sender_lacks_protection({
        sender: selected_sender,
        require_encryption: preferences.require_encryption,
        locked_by_choice: force_pgp === true,
      })
    ) {
      show_toast(t("common.connected_account_no_protection"), "error");

      return;
    }

    const saved_fields = with_draft_controls(current_draft_fields(), {
      force_pgp: force_pgp === true,
      scheduled_at: scheduled_time,
    });

    const send_fingerprint = build_send_fingerprint(
      [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
      reply_subject,
      reply_message,
    );

    if (is_duplicate_send(send_fingerprint, now)) {
      set_error_message(t("common.duplicate_send_blocked"));

      return;
    }

    if (save_draft_timeout.current) {
      clearTimeout(save_draft_timeout.current);
      save_draft_timeout.current = null;
    }

    is_sending_ref.current = true;
    send_lock_started_at_ref.current = now;
    last_send_time_ref.current = now;
    record_send(send_fingerprint, now);
    set_error_message(null);
    set_is_sending(true);

    const shown_locked = hosted_recipients_shown_locked(
      lock_scope,
      [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
      force_pgp ?? null,
    );
    const auto_save_contacts = should_auto_save_contacts({
      preferences,
      has_loaded_from_server: preferences_from_server,
    });

    if (auto_save_contacts) {
      void auto_save_recipients_to_contacts(
        [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
        { enabled: auto_save_contacts, own_addresses },
      );
    }

    const original: OriginalEmail = {
      sender_email: recipient_email,
      sender_name: recipient_name,
      subject: original_subject,
      body: original_body,
      timestamp: original_timestamp,
      cc: original_cc,
      to: original_to,
    };

    if (include_quoted && !is_plain_text_mode) {
      await settle_within(await_quote_images(), QUOTE_IMAGE_WAIT_MS);
    }

    const quoted_content = include_quoted
      ? build_quoted_content(is_plain_text_mode ? "plain" : false)
      : "";
    const trimmed_reply = reply_message.trim();
    const reply_body = is_plain_text_mode
      ? escape_plain_text(trimmed_reply).replace(/\n/g, "<br>")
      : trim_outgoing_trailing_blanks(normalize_html_newlines(trimmed_reply));
    const message_with_signature = assemble_reply_with_placement(
      reply_body,
      quoted_content,
      resolve_placement,
    );

    const late_owner_refusal = refuse_send_for_owner(send_owner());

    if (late_owner_refusal) {
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      last_send_time_ref.current = 0;
      forget_send(send_fingerprint);
      set_error_message(late_owner_refusal);
      set_is_sending(false);

      return;
    }

    const attach_public_key = await resolve_attach_public_key(
      draft_public_key_choice(saved_fields),
      preferences.attach_public_key,
      selected_sender?.email || user?.email,
    );

    if (selected_sender?.type === "external" && selected_sender.address_hash) {
      const subject = reply_subject;
      const outgoing = await with_outgoing_public_key({
        attach_public_key,
        attachments,
        sender_email: selected_sender.email,
      });
      const { body: external_body, attachments: external_attachments } =
        prepare_external_account_send(
          message_with_signature,
          outgoing.attachments ?? attachments,
          is_plain_text_mode,
        );
      const ext_result = await send_via_external_account(
        selected_sender.address_hash,
        send_recipients.to,
        send_recipients.cc,
        send_recipients.bcc,
        subject,
        external_body,
        external_attachments,
        undefined,
        is_plain_text_mode,
        selected_sender.display_name,
      ).catch((error: unknown) => ({
        error: readable_error(error, t("common.failed_to_send_reply")),
      }));

      if (ext_result.error) {
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;
        last_send_time_ref.current = 0;
        forget_send(send_fingerprint);
        set_error_message(ext_result.error);
        set_is_sending(false);

        return;
      }

      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      play_email_sent_sound();
      show_toast(
        t(
          external_sent_key(
            "data" in ext_result ? ext_result.data : undefined,
            "common.email_sent_via_external",
          ),
        ),
        "success",
      );
      emit_email_sent();

      await discard_sent_draft();

      on_close();

      return;
    }

    const delay_ms = get_undo_send_delay_ms(
      preferences.undo_send_enabled,
      preferences.undo_send_seconds,
      preferences.undo_send_period,
    );
    const delay_seconds = delay_ms / 1000;

    const sender_email_value =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.email
        : undefined;
    const sender_alias_hash_value =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.address_hash
        : undefined;
    const sender_display_name_value =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.display_name
        : undefined;

    const reply_id = crypto.randomUUID();
    const reply_sender_name =
      selected_sender?.display_name ||
      user?.display_name ||
      user?.username ||
      "";
    const reply_sender_email =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.email
        : user?.email || "";

    let handed_off = false;
    let handed_off_thread_token = thread_token;
    let bubble_token: string | null = null;
    let detached = false;
    let attempt = 0;
    let attempt_reported = false;
    let kept_draft_id: string | null = null;
    const failed_reply_owner = send_owner();

    const keep_failed_reply = async (): Promise<string | null> => {
      if (draft_save_refused(failed_reply_owner)) return null;

      const draft_vault = get_vault_from_memory();

      if (!draft_vault) return null;
      let saved: Awaited<ReturnType<typeof create_draft>> | null = null;

      try {
        saved = await create_draft(
          {
            to_recipients: send_recipients.to,
            cc_recipients: send_recipients.cc,
            bcc_recipients: send_recipients.bcc,
            subject: reply_subject,
            message: is_plain_text_mode
              ? escape_plain_text(reply_message).replace(/\n/g, "<br>")
              : reply_message,
            from_email: selected_sender?.email,
            attachments:
              attachments.length > 0
                ? attachments_to_draft_data(attachments)
                : undefined,
            is_plain_text: is_plain_text_mode || undefined,
            ...to_draft_send_options(expires_at, expiry_password),
            ...with_draft_kind(
              saved_fields,
              "reply",
              existing_draft?.draft_type,
            ),
          },
          draft_vault,
          "reply",
          target_email_id,
          undefined,
          handed_off_thread_token,
          failed_reply_owner,
        );
      } catch {
        saved = null;
      }

      return saved?.data?.id ?? null;
    };

    const show_reply_in_thread = (reply_thread_token: string) => {
      if (bubble_token) return;
      bubble_token = reply_thread_token;
      optimistic_id_ref.current = reply_id;
      pending_thread_token_ref.current = reply_thread_token;

      emit_thread_reply_optimistic({
        thread_token: reply_thread_token,
        original_email_id: target_email_id,
        optimistic_id: reply_id,
        sender_name: reply_sender_name,
        sender_email: reply_sender_email,
        subject: reply_subject,
        body: message_with_signature,
        display_body: reply_body,
        to_recipients: send_recipients.to.map((email) => ({
          name: email === recipient_email ? recipient_name : "",
          email,
        })),
        cc_recipients: send_recipients.cc.map((email) => ({
          name: "",
          email,
        })),
        attachments: attachments.length > 0 ? attachments : undefined,
      });
    };

    const release_send_lock = () => {
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      set_is_sending(false);
    };

    const detach_composer = () => {
      if (detached) return;
      detached = true;
      has_sent_ref.current = true;
      release_send_lock();
      on_close();
    };

    const forget_reply_refs = () => {
      if (optimistic_id_ref.current !== reply_id) return;
      optimistic_id_ref.current = null;
      pending_thread_token_ref.current = null;
    };

    const keep_reply_as_draft = async () => {
      if (kept_draft_id) return true;
      kept_draft_id = await keep_failed_reply();
      if (!kept_draft_id) return false;
      if (!handed_off) await discard_sent_draft(bubble_token || undefined);

      return true;
    };

    const hold_failed_reply = async (error: string | undefined) => {
      const offline =
        typeof navigator !== "undefined" && navigator.onLine === false;

      set_pending_reply_status(reply_id, offline ? "offline" : "failed", {
        error,
        retry: send_again,
      });

      return keep_reply_as_draft();
    };

    const callbacks = {
      lane_viewer,
      on_dispatch: (dispatched_thread_token: string | undefined) => {
        const reply_thread_token = dispatched_thread_token || thread_token;

        if (!reply_thread_token) return;
        show_reply_in_thread(reply_thread_token);
        detach_composer();
      },
      on_complete: (sent_id?: string) => {
        if (!detached) release_send_lock();
        emit_email_sent();
        show_email_sent_toast(
          t("common.email_sent"),
          delay_seconds > 0,
          sent_id,
        );

        if (bubble_token) {
          emit_thread_reply_sent({
            thread_token: bubble_token,
            original_email_id: target_email_id,
            optimistic_id: reply_id,
            sent_id,
          });
        }
        forget_reply_refs();
      },
      on_cancel: () => {
        attempt_reported = true;
        if (!detached) release_send_lock();
        last_send_time_ref.current = 0;
        forget_send(send_fingerprint);
        if (bubble_token) {
          emit_thread_reply_cancelled({
            optimistic_id: reply_id,
            thread_token: bubble_token,
          });
        }
        forget_reply_refs();
      },
      on_error: (error: string) => {
        attempt_reported = true;
        last_send_time_ref.current = 0;
        forget_send(send_fingerprint);

        if (!detached || !bubble_token) {
          if (bubble_token) {
            emit_thread_reply_cancelled({
              optimistic_id: reply_id,
              thread_token: bubble_token,
            });
          }
          forget_reply_refs();
          set_error_message(error);
          release_send_lock();
        }

        if (handed_off) {
          if (bubble_token) {
            set_pending_reply_status(reply_id, "failed", {
              error,
              retry: send_again,
            });
          }
          void keep_reply_as_draft().then((kept) => {
            show_toast(
              error || t("common.failed_to_send_reply"),
              "error",
              10000,
            );
            if (!kept) show_toast(t("common.failed_to_save"), "error");
          });

          return;
        }

        if (detached && bubble_token) void hold_failed_reply(error);
        show_toast(error || t("common.failed_to_send_reply"), "error", 10000);
      },
    };

    const finish_attempt = (result: {
      success: boolean;
      error?: string;
      queued_id?: string;
      thread_token?: string;
      is_server_queued?: boolean;
      owner_refused?: boolean;
    }) => {
      if (result.success && result.queued_id) {
        const reply_thread_token =
          bubble_token || result.thread_token || thread_token;

        if (reply_thread_token) show_reply_in_thread(reply_thread_token);

        const first_handoff = !handed_off && !kept_draft_id;

        handed_off = true;
        handed_off_thread_token = reply_thread_token;

        if (kept_draft_id) {
          const retried_draft_id = kept_draft_id;

          kept_draft_id = null;
          void delete_thread_draft(retried_draft_id, reply_thread_token).catch(
            (caught) =>
              ignore_error(
                "components/modals/hooks/use_reply_modal:retry_draft",
                caught,
              ),
          );
        } else if (first_handoff) {
          void discard_sent_draft(reply_thread_token);
        }

        if (delay_seconds > 0) {
          const undo_body = is_plain_text_mode
            ? escape_plain_text(
                [trimmed_reply, outgoing_html_to_plain_text(quoted_content)]
                  .filter((part) => part.length > 0)
                  .join("\n\n"),
              ).replace(/\n/g, "<br>")
            : message_with_signature;

          store_pending_send_payload(result.queued_id, {
            to: send_recipients.to,
            cc: send_recipients.cc,
            bcc: send_recipients.bcc,
            subject: reply_subject,
            body: undo_body,
            sender_email: sender_email_value,
            thread_token: reply_thread_token || undefined,
            draft_type: "reply",
            reply_to_id: target_email_id,
            rfc_message_id: original_rfc_message_id,
            expires_at: expires_at?.toISOString(),
            attachments: attachments.length > 0 ? attachments : undefined,
            restore_verbatim: true,
            is_plain_text: is_plain_text_mode || undefined,
            ...with_draft_kind(
              saved_fields,
              "reply",
              existing_draft?.draft_type,
            ),
          });
          undo_send_manager.add({
            id: result.queued_id,
            to: send_recipients.to,
            cc: send_recipients.cc,
            bcc: send_recipients.bcc,
            subject: reply_subject,
            body: message_with_signature,
            sender_email: sender_email_value,
            scheduled_time: Date.now() + delay_ms,
            total_seconds: delay_seconds,
            is_server_queued: result.is_server_queued,
            server_queue_id: result.is_server_queued
              ? result.queued_id
              : undefined,
            optimistic_id: bubble_token ? reply_id : undefined,
            thread_token: reply_thread_token || undefined,
            owner_account_id: send_owner() ?? undefined,
          });
        }

        if (!detached) {
          detached = true;
          on_close();
        }

        return;
      }

      if (result.success) return;

      if (detached && bubble_token) {
        if (!attempt_reported) {
          void hold_failed_reply(result.error);
          show_toast(
            result.error || t("common.failed_to_send_reply"),
            "error",
            10000,
          );
        }

        return;
      }

      release_send_lock();
      set_error_message(result.error ?? null);
      last_send_time_ref.current = 0;
      forget_send(send_fingerprint);
      if (!result.owner_refused) void save_thread_draft(reply_message);
    };

    const run_attempt = async () => {
      attempt += 1;
      attempt_reported = false;

      const result = await send_reply(
        {
          original,
          ...(subject_override !== null ? { subject: subject_override } : {}),
          message: message_with_signature,
          reply_all,
          to_recipients: send_recipients.to,
          cc_recipients: send_recipients.cc,
          bcc_recipients: send_recipients.bcc,
          own_addresses,
          thread_token: bubble_token || thread_token,
          original_email_id: target_email_id,
          expires_at: expires_at?.toISOString(),
          ...(force_pgp ? { force_pgp } : {}),
          sender_email: sender_email_value,
          sender_alias_hash: sender_alias_hash_value,
          sender_display_name: sender_display_name_value,
          in_reply_to: original_rfc_message_id,
          attachments: attachments.length > 0 ? attachments : undefined,
          require_encryption: preferences.require_encryption === true,
          is_plain_text: is_plain_text_mode,
          priority: outgoing_priority(priority),
          ...(attach_public_key ? { attach_public_key: true } : {}),
          lock_scope,
          shown_locked,
          owner_account_id: send_owner(),
        },
        callbacks,
        delay_ms,
      ).catch((error: unknown) => ({
        success: false as const,
        error: readable_error(error, t("common.failed_to_send_reply")),
        queued_id: undefined,
        thread_token: undefined,
        is_server_queued: undefined,
      }));

      finish_attempt(result);
    };

    function send_again() {
      void run_attempt();
    }

    if (
      thread_token &&
      typeof navigator !== "undefined" &&
      navigator.onLine === false
    ) {
      show_reply_in_thread(thread_token);
      detach_composer();
      await hold_failed_reply(undefined);

      return;
    }

    await run_attempt();
  }, [
    lane_viewer,
    lock_scope,
    save_thread_draft,
    t,
    reply_message,
    is_sending,
    recipient_email,
    recipient_name,
    original_subject,
    reply_subject,
    subject_override,
    original_body,
    original_timestamp,
    original_cc,
    original_to,
    reply_all,
    own_addresses,
    commit_pending_recipient_inputs,
    inputs,
    thread_token,
    target_email_id,
    selected_sender,
    preferences.undo_send_period,
    preferences.undo_send_enabled,
    preferences.undo_send_seconds,
    preferences.auto_save_recent_recipients,
    preferences_from_server,

    on_close,
    discard_sent_draft,
    expires_at,
    expiry_password,
    preferences.require_encryption,
    preferences.attach_public_key,
    plan_limits,
    is_feature_locked,
    build_quoted_content,
    await_quote_images,
    include_quoted,
    is_quote_send_blocked,
    user,
    is_plain_text_mode,
    priority,
    attachments,
    attachment_session,
    reply_from_mismatch,
    is_sender_pending,
    wait_for_sender,
    send_owner,
    find_options_check,
    flush_typed_text,
    confirm_draft_options,
    current_draft_fields,
    existing_draft?.draft_type,
    scheduled_time,
  ]);

  const schedule_gate_pending_ref = useRef(false);

  const handle_scheduled_send = useCallback(async () => {
    if (schedule_gate_pending_ref.current || is_sending_ref.current) return;
    if (options_check_pending_ref.current) return;
    if (find_options_check() && flush_typed_text()) {
      await handle_scheduled_send_ref.current();

      return;
    }

    if (!reply_message.trim() || !user || !vault || !scheduled_time) return;

    if (block_if_sending_limited()) return;

    const scheduled_owner_refusal = refuse_send_for_owner(send_owner());

    if (scheduled_owner_refusal) {
      show_toast(scheduled_owner_refusal, "info");

      return;
    }

    if (attachments.length > 0) {
      set_error_message(t("common.scheduled_no_attachments"));

      return;
    }

    if (is_sender_pending()) {
      wait_for_sender(() => handle_scheduled_send_ref.current());
      show_toast(t("common.loading"), "info");

      return;
    }

    if (selected_sender?.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }

    if (attachment_session.has_pending_reads()) {
      show_toast(t("common.loading"), "info");

      return;
    }

    if (selected_sender?.type === "external") {
      set_error_message(t("common.scheduled_connected_account"));

      return;
    }

    if (expires_at || expiry_password) {
      set_error_message(t("common.scheduled_no_expiry"));

      return;
    }

    if (reply_from_mismatch()) {
      pending_send_kind_ref.current = "scheduled";
      set_show_from_mismatch(true);

      return;
    }
    was_from_mismatch_acknowledged_ref.current = from_mismatch_ack_ref.current;
    from_mismatch_ack_ref.current = false;

    if (has_invalid_pending_recipient(inputs)) {
      set_error_message(t("common.please_enter_valid_email"));

      return;
    }

    const send_recipients = commit_pending_recipient_inputs();

    if (send_recipients.to.length === 0) {
      set_error_message(t("errors.no_recipients"));

      return;
    }

    const recipient_violation = recipient_limit_violation(
      send_recipients.to,
      send_recipients.cc,
      send_recipients.bcc,
    );

    if (recipient_violation) {
      set_error_message(
        recipient_violation === "field"
          ? t("common.too_many_recipients_in_field", {
              max: MAX_RECIPIENTS_PER_FIELD,
            })
          : t("common.too_many_recipients_in_message", {
              max: MAX_RECIPIENTS_PER_SEND,
            }),
      );

      return;
    }

    if (is_quote_send_blocked(send_recipients)) {
      set_error_message(t("mail.quote_check_recipients"));

      return;
    }

    const options_check = find_options_check();

    if (
      options_check &&
      !(await confirm_draft_options(
        options_check,
        send_recipients,
        set_is_scheduling,
        () => handle_scheduled_send_ref.current(),
      ))
    ) {
      return;
    }

    const scheduled_alias =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender
        : null;
    const scheduled_sender_email = scheduled_alias?.email ?? user.email;
    schedule_gate_pending_ref.current = true;
    let scheduled_gate: Awaited<ReturnType<typeof check_scheduled_send>>;

    try {
      scheduled_gate = await check_scheduled_send(
        [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
        scheduled_sender_email,
        scheduled_time,
        preferences.require_encryption === true,
        preferences.show_encryption_indicators ? lock_scope : null,
        current_draft_fields().draft_options?.force_pgp ?? null,
      );
    } finally {
      schedule_gate_pending_ref.current = false;
    }

    if (!scheduled_gate.proceed) {
      if (scheduled_gate.blocked_by) {
        set_error_message(
          scheduled_gate.message ?? t(scheduled_gate.blocked_by),
        );
      }

      return;
    }

    if (save_draft_timeout.current) {
      clearTimeout(save_draft_timeout.current);
      save_draft_timeout.current = null;
    }

    is_sending_ref.current = true;
    set_is_scheduling(true);
    set_error_message(null);

    if (include_quoted && !is_plain_text_mode) {
      await settle_within(await_quote_images(), QUOTE_IMAGE_WAIT_MS);
    }

    const quoted_content = include_quoted
      ? build_quoted_content(is_plain_text_mode ? "plain" : false)
      : "";
    const sched_trimmed = reply_message.trim();
    const sched_reply_body = is_plain_text_mode
      ? escape_plain_text(sched_trimmed).replace(/\n/g, "<br>")
      : trim_outgoing_trailing_blanks(normalize_html_newlines(sched_trimmed));
    const message_with_signature = assemble_reply_with_placement(
      sched_reply_body,
      quoted_content,
      resolve_placement,
    );

    let scheduled_thread_id = thread_token;

    if (target_email_id) {
      const resolved_token = await get_or_create_thread_token(
        target_email_id,
        thread_token,
      ).catch(() => null);

      if (resolved_token) {
        scheduled_thread_id = resolved_token;
      }
    }

    const content: ScheduledEmailContent = {
      to_recipients: send_recipients.to,
      cc_recipients: send_recipients.cc,
      bcc_recipients: send_recipients.bcc,
      subject: reply_subject,
      body: message_with_signature,
      scheduled_at: scheduled_time.toISOString(),
      ...(original_rfc_message_id
        ? { in_reply_to: original_rfc_message_id }
        : {}),
      ...(scheduled_thread_id ? { thread_id: scheduled_thread_id } : {}),
      ...(scheduled_alias
        ? {
            from: {
              name: scheduled_alias.display_name || "",
              email: scheduled_alias.email,
            },
          }
        : {}),
    };

    const late_scheduled_refusal = refuse_send_for_owner(send_owner());

    if (late_scheduled_refusal) {
      set_error_message(late_scheduled_refusal);
      set_is_scheduling(false);
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;

      return;
    }

    try {
      const response = await create_scheduled_email(vault, content, {
        sender_alias_hash: scheduled_alias?.address_hash,
        sender_email: scheduled_sender_email,
        sender_display_name: scheduled_alias
          ? scheduled_alias.display_name || undefined
          : user.display_name || undefined,
        post_quantum_grant: scheduled_gate.post_quantum_grant,
      });

      if (response.error) {
        set_error_message(response.error);
        set_is_scheduling(false);
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;
        void save_thread_draft(reply_message);

        return;
      }

      await discard_sent_draft();

      on_close();
      show_toast(
        `${t("mail.scheduled_for")} ${format_datetime_hint(scheduled_time, true)}`,
        "success",
      );

      if (outgoing_priority(priority)) {
        show_toast(t("common.scheduled_no_priority"), "info");
      }

      if (
        await resolve_attach_public_key(
          draft_public_key_choice(current_draft_fields()),
          preferences.attach_public_key,
          scheduled_sender_email,
        )
      ) {
        show_toast(t("common.scheduled_no_public_key"), "info");
      }

      setTimeout(() => {
        emit_scheduled_changed({ action: "created" });
      }, EVENT_DISPATCH_DELAY_MS);
    } catch (error) {
      set_error_message(
        user_facing_error(error, t("common.failed_to_schedule")),
      );
      is_sending_ref.current = false;
      void save_thread_draft(reply_message);
    } finally {
      set_is_scheduling(false);
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
    }
  }, [
    lock_scope,
    save_thread_draft,
    t,
    reply_message,
    user,
    vault,
    scheduled_time,
    send_owner,
    selected_sender,
    commit_pending_recipient_inputs,
    inputs,
    original_subject,
    reply_subject,

    build_quoted_content,
    await_quote_images,
    include_quoted,
    is_quote_send_blocked,
    on_close,
    discard_sent_draft,
    is_plain_text_mode,
    attachments,
    reply_from_mismatch,
    expires_at,
    expiry_password,
    preferences.require_encryption,
    preferences.attach_public_key,
    preferences.show_encryption_indicators,
    thread_token,
    target_email_id,
    original_rfc_message_id,
    attachment_session,
    is_sender_pending,
    wait_for_sender,
    find_options_check,
    flush_typed_text,
    confirm_draft_options,
    current_draft_fields,
    priority,
  ]);

  handle_send_ref.current = handle_send;
  handle_scheduled_send_ref.current = handle_scheduled_send;

  const run_pending_send = useCallback(() => {
    const kind = pending_send_kind_ref.current;

    pending_send_kind_ref.current = null;
    if (kind === "scheduled") {
      handle_scheduled_send_ref.current();
    } else {
      handle_send_ref.current();
    }
  }, []);

  const from_mismatch_sender_match = useMemo(() => {
    const received = received_on_address?.trim();

    if (!received) return null;

    const enabled = sender_options.filter(
      (s) => s.is_enabled && !!s.email?.trim(),
    );
    const lowered = received.toLowerCase();

    return (
      enabled.find((s) => s.email.trim().toLowerCase() === lowered) ??
      enabled.find((s) => same_sender_identity(s.email, received)) ??
      null
    );
  }, [received_on_address, sender_options]);

  const [from_banner_dismissed, set_from_banner_dismissed] = useState(false);

  const from_banner_visible = useMemo(() => {
    if (!is_open || from_banner_dismissed) return false;
    if (ghost_mode.is_ghost_enabled) return false;
    if (is_sender_pending()) return false;

    return is_reply_from_mismatch(received_on_address, selected_sender?.email);
  }, [
    is_open,
    from_banner_dismissed,
    ghost_mode.is_ghost_enabled,
    is_sender_pending,
    received_on_address,
    selected_sender?.email,
  ]);

  const handle_from_banner_dismiss = useCallback(() => {
    from_mismatch_ack_ref.current = true;
    set_from_banner_dismissed(true);
  }, [from_mismatch_ack_ref]);

  const handle_from_banner_use_received = useCallback(() => {
    if (!from_mismatch_sender_match) return;
    if (from_mismatch_sender_match.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }
    sender_manually_selected_ref.current = true;
    set_selected_sender(from_mismatch_sender_match);
  }, [
    from_mismatch_sender_match,
    sender_manually_selected_ref,
    set_selected_sender,
    t,
  ]);

  const handle_from_mismatch_cancel = useCallback(() => {
    pending_send_kind_ref.current = null;
    set_show_from_mismatch(false);
  }, []);

  const handle_from_mismatch_send_anyway = useCallback(() => {
    from_mismatch_ack_ref.current = true;
    set_show_from_mismatch(false);
    run_pending_send();
  }, [run_pending_send]);

  const handle_from_mismatch_use_received = useCallback(() => {
    set_show_from_mismatch(false);
    if (!from_mismatch_sender_match) {
      pending_send_kind_ref.current = null;

      return;
    }
    from_mismatch_ack_ref.current = true;
    set_selected_sender(from_mismatch_sender_match);
    set_send_after_sender_switch(true);
  }, [from_mismatch_sender_match]);

  useEffect(() => {
    if (!send_after_sender_switch) return;
    const received = received_on_address?.trim();

    if (
      received &&
      selected_sender?.email &&
      same_sender_identity(selected_sender.email, received)
    ) {
      set_send_after_sender_switch(false);
      run_pending_send();
    }
  }, [
    send_after_sender_switch,
    selected_sender,
    received_on_address,
    run_pending_send,
  ]);

  useEffect(() => {
    if (!is_open) {
      set_priority("normal");
      set_show_from_mismatch(false);
      set_send_after_sender_switch(false);
      set_from_banner_dismissed(false);
      from_mismatch_ack_ref.current = false;
      pending_send_kind_ref.current = null;
    }
  }, [is_open]);

  useEffect(() => {
    attachment_session.reset();
  }, [is_open, original_email_id, attachment_session]);

  const handle_close = useCallback(() => {
    on_close();
  }, [on_close]);

  const handle_delete_draft = useCallback(async () => {
    if (save_draft_timeout.current) {
      clearTimeout(save_draft_timeout.current);
      save_draft_timeout.current = null;
    }

    has_sent_ref.current = true;

    const in_flight = pending_save_ref.current;

    if (in_flight) {
      await in_flight.catch(() => undefined);
    }

    const current_draft_id = draft_id_ref.current;

    if (current_draft_id) {
      const result = await delete_thread_draft(current_draft_id, thread_token);

      if (result.error) {
        has_sent_ref.current = false;
        set_show_delete_confirm(false);
        show_toast(t("common.failed_to_delete_draft"), "error");

        return;
      }

      set_draft_id(null);
      set_draft_version(1);
      last_saved_text.current = "";
    }

    if (message_editor_ref.current) {
      message_editor_ref.current.innerHTML = "";
    }
    set_reply_message("");
    set_attachments([]);
    set_show_delete_confirm(false);
    on_close();
  }, [
    t,
    thread_token,
    on_close,
    message_editor_ref,
    set_reply_message,
    set_attachments,
    set_draft_id,
    set_draft_version,
    last_saved_text,
    set_show_delete_confirm,
  ]);

  const get_total_attachments_size = useCallback(() => {
    return attachments.reduce((total, att) => total + att.size_bytes, 0);
  }, [attachments]);

  const handle_file_select = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const token = attachment_session.begin_read();

      try {
        const selected = event.target.files;

        if (!selected || selected.length === 0) return;

        const files = await prepare_image_attachments(Array.from(selected));

        if (!files) {
          if (file_input_ref.current) file_input_ref.current.value = "";

          return;
        }
        if (!attachment_session.is_current(token)) return;
        set_attachment_error(null);
        await ensure_attachment_limits();
        if (!attachment_session.is_current(token)) return;
        const new_attachments: Attachment[] = [];
        const current_total = get_total_attachments_size();
        let running_total = current_total;
        const taken_names = new Set(attachments.map((a) => a.name));
        const unstripped: string[] = [];

        for (let i = 0; i < files.length; i++) {
          const file = files[i];

          if (
            attachments.length + new_attachments.length >=
            MAX_ATTACHMENTS_PER_SEND
          ) {
            set_attachment_error(describe_too_many_attachments(t));
            break;
          }

          if (file.size > get_max_attachment_size()) {
            const rejection = describe_oversized_file(t, file.name, file.size);

            set_attachment_error(rejection.message);

            if (rejection.can_upgrade)
              prompt_attachment_upgrade(
                rejection.message,
                rejection.upgrade_plan_code,
              );
            continue;
          }

          if (running_total + file.size > get_max_total_attachments_size()) {
            set_attachment_error(describe_would_exceed_total(t, file.name));
            continue;
          }

          const mime_type = file.type || "application/octet-stream";

          const name = unique_attachment_name(file.name, taken_names);

          try {
            const raw = await read_file_bytes(file);
            const data = await apply_metadata_strip(
              raw,
              mime_type,
              preferences.strip_exif_on_compose,
              file.name,
              unstripped,
            );

            if (!attachment_session.is_current(token)) return;

            new_attachments.push({
              id: generate_attachment_id(),
              name,
              size: format_bytes(data.byteLength),
              size_bytes: data.byteLength,
              mime_type,
              data,
            });
            taken_names.add(name);
            running_total += data.byteLength;
          } catch (error) {
            if (!attachment_session.is_current(token)) return;
            if (import.meta.env.DEV) console.error(error);
            set_attachment_error(
              t("common.failed_to_read_named_file", { name: file.name }),
            );
          }
        }

        if (new_attachments.length > 0) {
          set_attachments((prev) => [...prev, ...new_attachments]);
          play_iconic_sound("upload");
        }

        if (unstripped.length > 0) {
          show_toast(
            t("common.metadata_not_removed", { names: unstripped.join(", ") }),
            "warning",
            5000,
          );
        }

        if (file_input_ref.current) {
          file_input_ref.current.value = "";
        }
      } finally {
        attachment_session.end_read(token);
      }
    },
    [
      attachments,
      attachment_session,
      get_total_attachments_size,
      preferences.strip_exif_on_compose,
      t,
    ],
  );

  const handle_files_drop = useCallback(
    async (dropped: File[]) => {
      const token = attachment_session.begin_read();

      try {
        const files = await prepare_image_attachments(dropped);

        if (!files) return 0;
        if (!attachment_session.is_current(token)) return 0;
        set_attachment_error(null);
        await ensure_attachment_limits();
        if (!attachment_session.is_current(token)) return 0;
        const new_attachments: Attachment[] = [];
        const current_total = get_total_attachments_size();
        let running_total = current_total;
        const taken_names = new Set(attachments.map((a) => a.name));
        const unstripped: string[] = [];

        for (const file of files) {
          if (
            attachments.length + new_attachments.length >=
            MAX_ATTACHMENTS_PER_SEND
          ) {
            set_attachment_error(describe_too_many_attachments(t));
            break;
          }

          if (file.size > get_max_attachment_size()) {
            const rejection = describe_oversized_file(t, file.name, file.size);

            set_attachment_error(rejection.message);

            if (rejection.can_upgrade)
              prompt_attachment_upgrade(
                rejection.message,
                rejection.upgrade_plan_code,
              );
            continue;
          }

          if (running_total + file.size > get_max_total_attachments_size()) {
            set_attachment_error(describe_would_exceed_total(t, file.name));
            continue;
          }

          const mime_type = file.type || "application/octet-stream";

          const name = unique_attachment_name(file.name, taken_names);

          try {
            const raw = await read_file_bytes(file);
            const data = await apply_metadata_strip(
              raw,
              mime_type,
              preferences.strip_exif_on_compose,
              file.name,
              unstripped,
            );

            if (!attachment_session.is_current(token)) return 0;

            new_attachments.push({
              id: generate_attachment_id(),
              name,
              size: format_bytes(data.byteLength),
              size_bytes: data.byteLength,
              mime_type,
              data,
            });
            taken_names.add(name);
            running_total += data.byteLength;
          } catch (error) {
            if (!attachment_session.is_current(token)) return 0;
            if (import.meta.env.DEV) console.error(error);
            set_attachment_error(
              t("common.failed_to_read_named_file", { name: file.name }),
            );
          }
        }

        if (new_attachments.length > 0) {
          set_attachments((prev) => [...prev, ...new_attachments]);
          play_iconic_sound("upload");
        }

        if (unstripped.length > 0) {
          show_toast(
            t("common.metadata_not_removed", { names: unstripped.join(", ") }),
            "warning",
            5000,
          );
        }

        return new_attachments.length;
      } finally {
        attachment_session.end_read(token);
      }
    },
    [
      attachments,
      attachment_session,
      get_total_attachments_size,
      preferences.strip_exif_on_compose,
      t,
    ],
  );

  files_drop_ref.current = handle_files_drop;

  const remove_attachment = useCallback((id: string) => {
    set_attachments((prev) => prev.filter((a) => a.id !== id));
    set_attachment_error(null);
  }, []);

  const trigger_file_select = useCallback(() => {
    file_input_ref.current?.click();
  }, []);

  const is_valid = reply_message.trim().length > 0;
  const can_send = is_valid && !is_sending;

  const public_key_option = use_public_key_option({
    sender_email: selected_sender?.email || user?.email,
    fields: carried_fields,
    preference: preferences.attach_public_key,
    choose: choose_public_key,
  });

  return {
    lane_viewer,
    lock_scope,
    pgp_override,
    toggle_pgp,
    t,
    reduce_motion,
    sender_options,
    selected_sender,
    set_selected_sender,
    ghost_mode,
    subject_value,
    set_edited_subject,
    reset_subject,
    is_editing_subject,
    set_is_editing_subject,
    subject_override,
    reply_subject,
    recipients,
    dispatch_recipients,
    inputs,
    set_inputs,
    show_cc,
    set_show_cc,
    show_bcc,
    set_show_bcc,
    contacts,
    reply_message,
    is_sending,
    error_message,
    set_error_message,
    is_minimized,
    set_is_minimized,
    is_expanded,
    set_is_expanded,
    attachments,
    attachment_error,
    set_attachment_error,
    show_quoted,
    set_show_quoted,
    include_quoted,
    set_include_quoted,
    quote_inlined,
    quote_unavailable,
    quote_withheld,
    quote_needs_confirmation,
    confirm_quote,
    is_quote_send_blocked,
    inline_quoted_text,
    draft_id,
    expires_at,
    set_expires_at,
    expiry_password,
    set_expiry_password,
    scheduled_time,
    set_scheduled_time,
    is_scheduling,
    draft_status,
    is_draft_unconfirmed: is_unconfirmed_draft(current_draft_fields()),
    last_saved_time,
    show_delete_confirm,
    set_show_delete_confirm,
    is_plain_text_mode,
    priority,
    set_priority,
    ...public_key_option,
    message_editor_ref,
    file_input_ref,
    attachments_scroll_ref,
    editor,
    active_formats,
    handle_drag_start,
    get_position_style,
    is_mac,
    is_mobile,
    build_quoted_content,
    exec_format_command,
    toggle_plain_text_mode,
    handle_template_select,
    handle_send,
    handle_scheduled_send,
    handle_close,
    handle_delete_draft,
    handle_file_select,
    handle_files_drop,
    remove_attachment,
    trigger_file_select,
    is_valid,
    can_send,
    is_external,
    recipient_email,
    original_subject,
    original_body,
    preferred_sender_id,
    handle_set_preferred,
    from_mismatch: {
      open: show_from_mismatch,
      received: received_on_address ?? "",
      selected: selected_sender?.email ?? "",
      can_use_received: !!from_mismatch_sender_match,
      on_cancel: handle_from_mismatch_cancel,
      on_send_anyway: handle_from_mismatch_send_anyway,
      on_use_received: handle_from_mismatch_use_received,
      banner_visible: from_banner_visible,
      on_banner_dismiss: handle_from_banner_dismiss,
      on_banner_use_received: handle_from_banner_use_received,
    },
  };
}
