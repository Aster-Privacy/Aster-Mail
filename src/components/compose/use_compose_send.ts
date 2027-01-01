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
import { outgoing_priority, type MailPriority } from "@/services/mail_priority";
import type { DecryptedContact } from "@/types/contacts";
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { useState, useRef, useCallback, useEffect, useId } from "react";

import {
  build_send_fingerprint,
  can_acquire_send_lock,
  forget_send,
  is_duplicate_send,
  is_repeat_send,
  record_send,
  is_attachment_set_incomplete,
} from "@/components/compose/send_lock";
import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { auto_save_recipients_to_contacts } from "@/services/contacts_auto_save";
import { should_auto_save_contacts } from "@/services/contacts_auto_save_gate";
import { log_contact_activity } from "@/services/api/contact_history";
import { get_or_create_thread_token } from "@/services/thread_service";
import {
  is_internal_recipient,
  RecipientLookupError,
} from "@/services/recipient_classification";
import { RecipientClassificationUnavailableError } from "@/services/send_queue_types";
import { draft_manager } from "@/services/crypto/encrypted_drafts";
import {
  create_scheduled_email,
  type ScheduledEmailContent,
} from "@/services/api/scheduled";
import { describe_sender_refusal } from "@/services/send_refusal";
import {
  emit_drafts_changed,
  emit_scheduled_changed,
} from "@/hooks/mail_events";
import { delete_draft } from "@/services/api/multi_drafts";
import { check_scheduled_send } from "@/services/scheduled_send_gate";
import { assert_expiry_keeps_encryption } from "@/services/expiring_outside_send";
import {
  show_toast,
  TOAST_DURATION_DEFAULT_MS,
} from "@/components/toast/simple_toast";
import { MAX_SUBJECT_LENGTH, subject_length } from "@/lib/reply_subject";
import {
  MAX_RECIPIENTS_PER_FIELD,
  MAX_RECIPIENTS_PER_SEND,
  recipient_limit_violation,
} from "@/lib/recipient_limits";
import {
  get_network_status,
  is_native_platform,
} from "@/native/capacitor_bridge";
import { enqueue_action } from "@/native/offline_queue";
import { array_to_base64 } from "@/services/crypto/envelope";
import {
  type Attachment,
  type RecipientsState,
  type EditDraftData,
  EVENT_DISPATCH_DELAY_MS,
} from "@/components/compose/compose_shared";
import {
  execute_internal_send,
  execute_mixed_send,
  execute_external_email_send,
  execute_external_account_email_send,
  type FailedSendData,
  type SendActionContext,
} from "@/components/compose/compose_send_actions";
import {
  ensure_external_key_trust,
  settle_recipient_routes,
} from "@/services/key_trust_consent";
import { carries_files } from "@/services/outgoing_files";
import { save_failed_send_as_draft } from "@/components/compose/compose_failed_send_draft";
import {
  has_expiry_passed,
  to_draft_send_options,
  unresolved_draft_options,
  draft_public_key_choice,
  with_draft_controls,
  type CarriedDraftFields,
  type MissingFiles,
} from "@/services/draft_send_options";
import {
  clear_confirmed_entries,
  confirm_missing_draft_options,
  is_same_draft_content,
  needs_draft_options_check,
  with_agreed_options,
  type AgreedDraftOptions,
  type DraftOptionsSend,
} from "@/services/draft_options_consent";
import { block_if_sending_limited } from "@/services/sending_state";
import {
  capture_send_owner,
  refuse_send_for_owner,
} from "@/services/compose_owner";
import { use_send_owner_snapshot } from "@/hooks/use_send_owner_snapshot";
import { attachments_to_draft_data } from "@/components/compose/compose_draft_helpers";
import { sanitize_header_value } from "@/services/pgp_protected_mime";
import { format_datetime_hint } from "@/utils/date_format";
import { user_facing_error } from "@/utils/user_facing_error";
import { ensure_post_quantum_consent } from "@/services/post_quantum_consent";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { hold_lane_arms } from "@/services/crypto/ratchet_verification_status";
import {
  find_locked_expiry_feature,
  prompt_expiry_upgrade,
} from "@/components/compose/expiry_plan_gate";
import {
  linked_sender_awaits_settings,
  linked_sender_lacks_protection,
} from "@/components/compose/linked_sender_gate";
import {
  collect_pgp_recipients,
  hosted_recipients_shown_locked,
  use_recipient_lock_scope,
  type RecipientLockScope,
} from "@/services/recipient_lock_state";
import { collect_settled_pgp_recipients } from "@/services/settled_recipient_locks";
import { resolve_attach_public_key } from "@/services/public_key_attachment";
import { is_unconfirmed_draft } from "@/services/draft_origin";

export interface UseComposeSendOptions {
  recipients: RecipientsState;
  subject: string;
  message: string;
  is_plain_text?: boolean;
  priority?: MailPriority;
  attachments: Attachment[];
  is_loading_forward_attachments?: boolean;
  quote_send_block?: () => "loading" | "confirm" | null;
  has_pending_attachment_reads?: () => boolean;
  contacts: DecryptedContact[];
  selected_sender: SenderOption | null;
  is_sender_pending?: () => boolean;
  has_external_recipients: boolean;
  expires_at: Date | null;
  expiry_password: string | null;
  scheduled_time: Date | null;
  pgp_state?: [
    boolean | null,
    React.Dispatch<React.SetStateAction<boolean | null>>,
  ];
  current_draft_fields?: () => CarriedDraftFields;
  clear_unresolved?: (cleared?: string) => void;
  missing_files?: () => MissingFiles | undefined;
  edit_draft?: EditDraftData | null;
  session_storage_key: string;
  enable_offline_queue?: boolean;
  on_close: () => void;
  on_draft_cleared?: () => void;
  reset_form: () => void;
  clear_all_errors: () => void;
  set_is_scheduling: (val: boolean) => void;
  is_sending_ref: React.MutableRefObject<boolean>;
  save_timer_ref: React.MutableRefObject<ReturnType<typeof setTimeout> | null>;
  draft_context_id_ref: React.MutableRefObject<string | null>;
  flush_input?: () => void;
  flush_recipients?: () => boolean;
}

export interface UseComposeSendReturn {
  queued_email_id: string | null;
  set_queued_email_id: (val: string | null) => void;
  is_sending: boolean;
  lane_viewer: string;
  handle_send: () => Promise<void>;
  handle_scheduled_send: () => Promise<void>;
  pgp_enabled: boolean;
  pgp_override: boolean | null;
  toggle_pgp: () => void;
  lock_scope: RecipientLockScope;
}

export function use_compose_send({
  recipients,
  subject,
  message,
  is_plain_text = false,
  priority = "normal",
  attachments,
  is_loading_forward_attachments,
  quote_send_block,
  has_pending_attachment_reads,
  contacts,
  selected_sender,
  is_sender_pending,
  has_external_recipients,
  expires_at,
  expiry_password,
  scheduled_time,
  pgp_state,
  current_draft_fields,
  clear_unresolved,
  missing_files,
  edit_draft,
  session_storage_key,
  enable_offline_queue = false,
  on_close,
  on_draft_cleared,
  reset_form,
  clear_all_errors,
  set_is_scheduling,
  is_sending_ref,
  save_timer_ref,
  draft_context_id_ref,
  flush_input,
  flush_recipients,
}: UseComposeSendOptions): UseComposeSendReturn {
  const { t } = use_i18n();
  const { vault, user } = use_auth();
  const { preferences, has_loaded_from_server } = use_preferences();
  const auto_save_contacts = should_auto_save_contacts({
    preferences,
    has_loaded_from_server,
  });
  const { limits, is_feature_locked } = use_plan_limits();

  const opened_owner = use_send_owner_snapshot(user?.id);
  const [queued_email_id, set_queued_email_id] = useState<string | null>(null);
  const [is_sending, set_is_sending] = useState(false);
  const lane_viewer = useId();
  const own_pgp_state = useState<boolean | null>(null);
  const [pgp_override, set_pgp_override] = pgp_state ?? own_pgp_state;
  const pgp_enabled = pgp_override ?? preferences.encrypt_emails;
  const lock_scope = use_recipient_lock_scope();
  const toggle_pgp = useCallback(
    () => set_pgp_override((prev) => (prev === true ? null : true)),
    [set_pgp_override],
  );
  const last_send_time_ref = useRef<number>(0);
  const send_lock_started_at_ref = useRef(0);
  const handle_send_ref = useRef<() => Promise<void>>(async () => {});
  const handle_scheduled_send_ref = useRef<() => Promise<void>>(async () => {});
  const is_mounted_ref = useRef(true);

  useEffect(() => {
    is_mounted_ref.current = true;

    return () => {
      is_mounted_ref.current = false;
    };
  }, []);

  const log_activities = useCallback(
    (recipients: string[], subject: string) => {
      if (recipients.length === 0) return;
      const lookup = new Map<string, string>();

      for (const c of contacts) {
        for (const e of c.emails || []) {
          if (e) lookup.set(e.toLowerCase(), c.id);
        }
      }

      const seen = new Set<string>();

      for (const r of recipients) {
        const id = lookup.get(r.toLowerCase());

        if (id && !seen.has(id)) {
          seen.add(id);
          log_contact_activity(id, "email_sent", undefined, subject).catch(
            (e) => {
              if (import.meta.env.DEV) console.error(e);
            },
          );
        }
      }
    },
    [contacts],
  );

  const restore_failed_send_to_drafts = useCallback(
    async (
      failed: FailedSendData,
      kept_draft: { id: string; version: number } | null,
      owner_account_id: string | null,
    ) => {
      if (!vault) return;

      const { saved, held } = await save_failed_send_as_draft(
        draft_manager,
        vault,
        failed,
        kept_draft,
        edit_draft,
        is_plain_text,
        owner_account_id ?? undefined,
      );

      if (held) {
        show_toast(t("common.draft_held_for_account"), "info");
      } else if (!saved) {
        show_toast(t("common.failed_to_save"), "error");
      }
    },
    [vault, edit_draft, is_plain_text, t],
  );

  const build_send_context = useCallback(
    (): SendActionContext => ({
      undo_send_enabled: preferences.undo_send_enabled ?? true,
      undo_send_seconds: preferences.undo_send_seconds,
      undo_send_period: preferences.undo_send_period,
      message,
      is_plain_text,
      session_storage_key,
      edit_draft,
      on_close,
      on_draft_cleared,
      reset_form,
      set_queued_email_id,
      log_activities,
      t,
      limits_loaded: limits !== null,
      is_feature_locked,
    }),
    [
      preferences.undo_send_enabled,
      preferences.undo_send_seconds,
      preferences.undo_send_period,
      message,
      is_plain_text,
      session_storage_key,
      edit_draft,
      on_close,
      on_draft_cleared,
      reset_form,
      log_activities,
      t,
      limits,
      is_feature_locked,
    ],
  );

  const options_check_pending_ref = useRef(false);
  const is_changed_rerun_ref = useRef(false);
  const agreed_options_ref = useRef<AgreedDraftOptions | null>(null);

  const saved_draft_context = useCallback(() => {
    const context_id = draft_context_id_ref.current;

    return context_id ? draft_manager.get_context(context_id) : undefined;
  }, [draft_context_id_ref]);

  const find_options_check = useCallback(
    (owner: string | null | undefined): DraftOptionsSend | null => {
      const context = saved_draft_context();
      const fields = current_draft_fields?.();
      const unresolved = unresolved_draft_options(fields);
      const unconfirmed_origin = is_unconfirmed_draft(fields)
        ? {
            from: selected_sender?.email ?? user?.email,
            to: recipients.to,
            cc: recipients.cc,
            bcc: recipients.bcc,
            files: attachments.map((attachment) => attachment.name),
          }
        : undefined;

      if (!context?.id && unresolved.length === 0 && !unconfirmed_origin) {
        return null;
      }

      const files = missing_files?.();
      const check = {
        draft_id: context?.id ?? "",
        expires_at,
        expiry_password,
        known: context?.id
          ? with_agreed_options(
              context.known_options,
              context.id,
              agreed_options_ref.current,
            )
          : undefined,
        owner,
        unresolved,
        ...(files ? { missing_files: files } : {}),
        ...(unconfirmed_origin ? { unconfirmed_origin } : {}),
      };

      return needs_draft_options_check(check) ? check : null;
    },
    [
      saved_draft_context,
      expires_at,
      expiry_password,
      current_draft_fields,
      missing_files,
      recipients,
      attachments,
      selected_sender,
      user,
    ],
  );

  const draft_content_ref = useRef<readonly unknown[]>([]);

  draft_content_ref.current = [
    message,
    subject,
    recipients.to.join("\n"),
    recipients.cc.join("\n"),
    recipients.bcc.join("\n"),
    attachments,
    selected_sender?.id,
    selected_sender?.email,
    expires_at?.getTime(),
    expiry_password,
    scheduled_time?.getTime(),
    pgp_override,
    is_plain_text,
    priority,
  ];

  const confirm_draft_options = useCallback(
    async (
      check: DraftOptionsSend,
      on_checking: (is_checking: boolean) => void,
      rerun: () => Promise<void>,
    ): Promise<boolean> => {
      const context_id = draft_context_id_ref.current;
      const content = draft_content_ref.current;
      let agreed: AgreedDraftOptions | null = null;

      options_check_pending_ref.current = true;

      try {
        const is_confirmed = await confirm_missing_draft_options({
          ...check,
          on_checking,
          on_agreed: (kinds) => {
            agreed = { draft_id: check.draft_id, kinds };
          },
        });

        if (!is_confirmed) return false;
      } finally {
        options_check_pending_ref.current = false;
      }

      if (!is_mounted_ref.current) return false;
      if (draft_context_id_ref.current !== context_id) return false;

      const owner_refusal = refuse_send_for_owner(check.owner);

      if (owner_refusal) {
        show_toast(owner_refusal, "info");

        return false;
      }

      if (clear_unresolved) clear_confirmed_entries(check, clear_unresolved);
      flush_input?.();

      if (flush_recipients?.()) return false;

      if (
        is_same_draft_content(content, draft_content_ref.current) &&
        unresolved_draft_options(current_draft_fields?.()).length === 0
      ) {
        return true;
      }

      if (is_changed_rerun_ref.current) {
        show_toast(t("common.message_changed_before_send"), "info");

        return false;
      }

      is_changed_rerun_ref.current = true;
      agreed_options_ref.current = agreed;

      try {
        await rerun();
      } finally {
        is_changed_rerun_ref.current = false;
        agreed_options_ref.current = null;
      }

      return false;
    },
    [
      draft_context_id_ref,
      current_draft_fields,
      clear_unresolved,
      flush_input,
      flush_recipients,
      t,
    ],
  );

  const handle_send = useCallback(async () => {
    if (options_check_pending_ref.current) return;

    const send_owner = capture_send_owner(
      draft_manager,
      draft_context_id_ref.current,
      opened_owner(),
    );

    if (
      !can_acquire_send_lock(
        {
          held: is_sending_ref.current,
          started_at: send_lock_started_at_ref.current,
        },
        Date.now(),
      )
    )
      return;

    if (
      recipients.to.length + recipients.cc.length + recipients.bcc.length ===
      0
    )
      return;

    if (!user) {
      show_toast(t("errors.session_expired_send"), "error");

      return;
    }

    if (block_if_sending_limited()) return;

    const owner_refusal = refuse_send_for_owner(send_owner);

    if (owner_refusal) {
      show_toast(owner_refusal, "info");

      return;
    }

    if (has_expiry_passed(expires_at)) {
      show_toast(t("common.message_expiry_passed"), "error");

      return;
    }

    if (is_sender_pending?.()) {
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
        locked_by_choice: pgp_override === true,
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

    if (has_pending_attachment_reads?.()) {
      show_toast(t("common.loading"), "info");
      return;
    }

    if (is_attachment_set_incomplete(is_loading_forward_attachments)) {
      show_toast(t("mail.attaching_original_files"), "info");

      return;
    }

    const quote_block = quote_send_block?.() ?? null;

    if (quote_block) {
      show_toast(
        quote_block === "loading"
          ? t("common.loading")
          : t("mail.quote_check_recipients"),
        "info",
      );

      return;
    }

    const stripped_body = (() => {
      const doc = new DOMParser().parseFromString(message, "text/html");

      return (doc.body.textContent ?? "").replace(/\s+/g, " ").trim();
    })();

    const has_inline_image = /<img\b/i.test(message);

    if (
      !stripped_body &&
      !subject.trim() &&
      attachments.length === 0 &&
      !has_inline_image
    ) {
      show_toast(t("common.empty_body_error"), "error");

      return;
    }

    if (subject_length(subject) > MAX_SUBJECT_LENGTH) {
      show_toast(t("common.subject_too_long"), "error");

      return;
    }

    const recipient_violation = recipient_limit_violation(
      recipients.to,
      recipients.cc,
      recipients.bcc,
    );

    if (recipient_violation) {
      show_toast(
        recipient_violation === "field"
          ? t("common.too_many_recipients_in_field", {
              max: MAX_RECIPIENTS_PER_FIELD,
            })
          : t("common.too_many_recipients_in_message", {
              max: MAX_RECIPIENTS_PER_SEND,
            }),
        "error",
      );

      return;
    }

    const locked_expiry_feature = find_locked_expiry_feature({
      expires_at,
      expiry_password,
      limits_loaded: limits !== null,
      is_feature_locked,
    });

    if (locked_expiry_feature) {
      prompt_expiry_upgrade(
        locked_expiry_feature,
        t("settings.feature_requires_upgrade"),
      );

      return;
    }

    const options_check = find_options_check(send_owner);

    if (options_check) {
      if (
        !(await confirm_draft_options(options_check, set_is_sending, () =>
          handle_send_ref.current(),
        ))
      ) {
        return;
      }

      if (has_expiry_passed(expires_at)) {
        show_toast(t("common.message_expiry_passed"), "error");

        return;
      }
    }

    const saved_fields = with_draft_controls(current_draft_fields?.(), {
      force_pgp: pgp_override === true,
      scheduled_at: scheduled_time,
    });

    const now = Date.now();

    if (is_repeat_send(last_send_time_ref.current, now)) return;

    const send_fingerprint = build_send_fingerprint(
      [...recipients.to, ...recipients.cc, ...recipients.bcc],
      subject,
      stripped_body,
      JSON.stringify({
        account: user.email.trim().toLowerCase(),
        sender: (selected_sender?.email || user.email).trim().toLowerCase(),
        external_account:
          selected_sender?.type === "external" ? selected_sender.id : undefined,
        attachments: attachments.map((a) => `${a.name}:${a.data.byteLength}`),
      }),
    );

    if (is_duplicate_send(send_fingerprint, now)) {
      show_toast(t("common.duplicate_send_blocked"), "error");

      return;
    }

    is_sending_ref.current = true;
    send_lock_started_at_ref.current = now;
    set_is_sending(true);
    last_send_time_ref.current = now;
    record_send(send_fingerprint, now);

    const attach_public_key = await resolve_attach_public_key(
      draft_public_key_choice(saved_fields),
      preferences.attach_public_key,
      selected_sender?.email || user.email,
    );
    const public_key_flag = attach_public_key
      ? { attach_public_key: true }
      : {};

    const all_recipients = [
      ...recipients.to,
      ...recipients.cc,
      ...recipients.bcc,
    ];
    const shown_locked = hosted_recipients_shown_locked(
      lock_scope,
      all_recipients,
      pgp_override,
    );

    if (save_timer_ref.current) {
      clearTimeout(save_timer_ref.current);
      save_timer_ref.current = null;
    }

    clear_all_errors();

    if (enable_offline_queue && is_native_platform()) {
      let network_status: { connected: boolean };

      try {
        network_status = await get_network_status();
      } catch {
        network_status = { connected: true };
      }

      let offline_refusal = network_status.connected
        ? null
        : expiry_password
          ? t("common.offline_password_protected_unavailable")
          : expires_at &&
              preferences.require_encryption === true &&
              [...recipients.to, ...recipients.cc, ...recipients.bcc].some(
                (r) => !is_internal_recipient(r),
              )
            ? t("common.expiry_no_pgp")
            : null;
      let offline_pgp_recipients: string[] = [];

      if (!network_status.connected && !offline_refusal) {
        try {
          const outside_recipients = all_recipients.filter(
            (r) => !is_internal_recipient(r),
          );

          offline_pgp_recipients = preferences.show_encryption_indicators
            ? [
                ...collect_pgp_recipients(
                  lock_scope,
                  outside_recipients,
                  pgp_override,
                ),
                ...shown_locked,
              ]
            : [];

          await assert_expiry_keeps_encryption(
            {
              expires_at: expires_at?.toISOString(),
              force_pgp: pgp_override ?? undefined,
              pgp_recipients: offline_pgp_recipients,
            },
            outside_recipients,
          );
        } catch (error) {
          if (import.meta.env.DEV) console.error(error);
          offline_refusal = user_facing_error(
            error,
            t("common.failed_to_queue_offline"),
          );
        }
      }

      if (offline_refusal) {
        show_toast(offline_refusal, "error");
        last_send_time_ref.current = 0;
        forget_send(send_fingerprint);
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;
        set_is_sending(false);

        return;
      }

      if (!network_status.connected) {
        try {
          const offline_attachments =
            attachments.length > 0
              ? attachments.map((a) => ({
                  name: a.name,
                  data: array_to_base64(new Uint8Array(a.data)),
                  type: a.mime_type,
                }))
              : undefined;

          await enqueue_action("send_email", {
            ...public_key_flag,
            ...(pgp_override !== null ? { force_pgp: pgp_override } : {}),
            ...(offline_pgp_recipients.length > 0
              ? { pgp_recipients: offline_pgp_recipients }
              : {}),
            to: recipients.to,
            cc: recipients.cc.length > 0 ? recipients.cc : undefined,
            bcc: recipients.bcc.length > 0 ? recipients.bcc : undefined,
            subject: sanitize_header_value(subject),
            body: message,
            in_reply_to:
              edit_draft?.draft_type === "reply"
                ? edit_draft.rfc_message_id
                : undefined,
            sender_email:
              selected_sender?.type !== "primary"
                ? selected_sender?.email
                : undefined,
            sender_alias_hash:
              selected_sender?.type !== "primary"
                ? selected_sender?.address_hash
                : undefined,
            sender_display_name:
              sanitize_header_value(
                (selected_sender?.type && selected_sender.type !== "primary"
                  ? selected_sender.display_name
                  : user?.display_name) || "",
              ) || undefined,
            expires_at: expires_at?.toISOString(),
            attachments: offline_attachments,
          });

          show_toast(t("common.offline_email_queued"), "info");

          if (draft_context_id_ref.current) {
            await draft_manager.await_pending_save(
              draft_context_id_ref.current,
            );
            await draft_manager.delete_draft(draft_context_id_ref.current);
            draft_manager.clear_context(draft_context_id_ref.current);
            draft_context_id_ref.current = null;
          }

          reset_form();
          on_close();

          if (edit_draft && on_draft_cleared) {
            on_draft_cleared();
          }
        } catch (error) {
          if (import.meta.env.DEV) console.error(error);
          show_toast(t("common.failed_to_queue_offline"), "error");
          last_send_time_ref.current = 0;
          forget_send(send_fingerprint);
        } finally {
          is_sending_ref.current = false;
          send_lock_started_at_ref.current = 0;
          set_is_sending(false);
        }

        return;
      }
    }

    let compose_released = false;

    const keep_unsent_message = async () => {
      last_send_time_ref.current = 0;
      forget_send(send_fingerprint);

      const open_draft_id = draft_context_id_ref.current;

      if (compose_released || !open_draft_id || !vault) return;

      const open_context = draft_manager.get_context(open_draft_id);

      if (!open_context || open_context.is_deleted) return;

      let kept = false;
      let held = false;

      try {
        const result = await draft_manager.save_draft(
          open_draft_id,
          {
            to_recipients: recipients.to,
            cc_recipients: recipients.cc,
            bcc_recipients: recipients.bcc,
            subject,
            message,
            is_plain_text: is_plain_text || undefined,
            from_email: selected_sender?.email,
            attachments:
              attachments.length > 0
                ? attachments_to_draft_data(attachments)
                : undefined,
            ...to_draft_send_options(expires_at, expiry_password),
            ...saved_fields,
          },
          vault,
        );

        kept = result.success;
        held = result.held === true;
      } catch {
        kept = false;
      }

      if (held) {
        show_toast(t("common.draft_held_for_account"), "info");
      } else if (!kept) {
        show_toast(t("common.save_failed"), "error");
      }
    };

    const release_lane = hold_lane_arms(lane_viewer);
    let lane_seals_later = false;

    try {
      const pending_draft_id = draft_context_id_ref.current;

      if (pending_draft_id) {
        draft_manager.drop_queued_saves(pending_draft_id);
      }

      const pending_context = pending_draft_id
        ? draft_manager.get_context(pending_draft_id)
        : undefined;
      let kept_draft = pending_context?.id
        ? { id: pending_context.id, version: pending_context.version }
        : null;
      let draft_deleted = false;

      const note_kept_draft = () => {
        const open_context = pending_draft_id
          ? draft_manager.get_context(pending_draft_id)
          : undefined;

        if (open_context && !open_context.is_deleted) {
          kept_draft = open_context.id
            ? { id: open_context.id, version: open_context.version }
            : null;
        }
      };

      const kept_draft_settled = pending_draft_id
        ? draft_manager
            .await_pending_save(pending_draft_id)
            .then(note_kept_draft)
            .catch(() => undefined)
        : Promise.resolve();

      const persist_unsent_draft = async (failed: FailedSendData) => {
        if (!vault || !pending_draft_id || draft_deleted) return null;
        if (!preferences.auto_save_drafts && !kept_draft) return null;

        const result = await draft_manager
          .save_draft(
            pending_draft_id,
            {
              to_recipients: failed.to,
              cc_recipients: failed.cc ?? [],
              bcc_recipients: failed.bcc ?? [],
              subject: failed.subject,
              message: failed.body,
              is_plain_text: is_plain_text || undefined,
              from_email: selected_sender?.email,
              attachments:
                failed.attachments && failed.attachments.length > 0
                  ? attachments_to_draft_data(failed.attachments)
                  : undefined,
              ...to_draft_send_options(expires_at, expiry_password),
              ...saved_fields,
            },
            vault,
          )
          .catch(() => null);

        if (!result?.success || !result.id || draft_deleted) return null;

        kept_draft = {
          id: result.id,
          version: result.version ?? kept_draft?.version ?? 1,
        };

        return kept_draft;
      };

      const confirm_draft_deleted = async () => {
        draft_deleted = true;
        if (!pending_draft_id) return;
        if (draft_manager.get_context(pending_draft_id)) {
          await draft_manager.delete_draft(pending_draft_id);
          draft_manager.clear_context(pending_draft_id);
        } else if (kept_draft) {
          await delete_draft(kept_draft.id).catch(() => undefined);
          emit_drafts_changed();
        }
        if (draft_context_id_ref.current === pending_draft_id) {
          draft_context_id_ref.current = null;
        }
      };

      let thread_id: string | undefined;

      if (edit_draft?.draft_type === "reply" && edit_draft.reply_to_id) {
        const resolved_token = await get_or_create_thread_token(
          edit_draft.reply_to_id,
          edit_draft.thread_token,
        );

        if (resolved_token) {
          thread_id = resolved_token;
        }
      } else if (
        edit_draft?.draft_type === "reply" &&
        edit_draft.thread_token
      ) {
        thread_id = edit_draft.thread_token;
      }

      const email_data = {
        ...public_key_flag,
        to: recipients.to,
        cc: recipients.cc.length > 0 ? recipients.cc : undefined,
        bcc: recipients.bcc.length > 0 ? recipients.bcc : undefined,
        subject: sanitize_header_value(subject),
        body: message,
        thread_id,
        in_reply_to:
          edit_draft?.draft_type === "reply"
            ? edit_draft.rfc_message_id
            : undefined,
        sender_email:
          selected_sender?.type !== "primary"
            ? selected_sender?.email
            : undefined,
        sender_alias_hash:
          selected_sender?.type !== "primary"
            ? selected_sender?.address_hash
            : undefined,
        sender_display_name:
          sanitize_header_value(
            (selected_sender?.type && selected_sender.type !== "primary"
              ? selected_sender.display_name
              : user?.display_name) || "",
          ) || undefined,
        expires_at: expires_at?.toISOString(),
        expiry_password: expiry_password || undefined,
        secure_external: expiry_password ? true : undefined,
        attachments: attachments.length > 0 ? attachments : undefined,
        is_plain_text: is_plain_text || undefined,
        priority: outgoing_priority(priority),
      };

      if (auto_save_contacts && all_recipients.length > 0) {
        const existing_emails = new Set(
          contacts.flatMap((c) =>
            (c.emails ?? [])
              .map((e) => e?.toLowerCase())
              .filter((e): e is string => Boolean(e)),
          ),
        );

        void auto_save_recipients_to_contacts(all_recipients, {
          enabled: auto_save_contacts,
          known_emails: existing_emails,
          own_addresses: user?.email ? [user.email] : [],
        });
      }

      const base_ctx = build_send_context();
      const release_compose = () => {
        compose_released = true;

        if (save_timer_ref.current) {
          clearTimeout(save_timer_ref.current);
          save_timer_ref.current = null;
        }
      };
      const ctx: SendActionContext = {
        ...base_ctx,
        send_owner,
        draft_fields: saved_fields,
        reset_form: () => {
          release_compose();
          base_ctx.reset_form();
        },
        on_close: () => {
          release_compose();
          base_ctx.on_close();
        },
        confirm_draft_deleted,
        defer_lane_release: () => {
          lane_seals_later = true;

          return release_lane;
        },
        on_send_failed: (failed: FailedSendData) => {
          note_kept_draft();

          return restore_failed_send_to_drafts(
            { ...failed, ...saved_fields },
            draft_deleted ? null : kept_draft,
            send_owner,
          );
        },
        get_kept_draft: () => {
          note_kept_draft();

          return draft_deleted ? null : kept_draft;
        },
        await_kept_draft: async () => {
          await kept_draft_settled;
          note_kept_draft();

          return draft_deleted ? null : kept_draft;
        },
        persist_unsent_draft,
        echo_sender: {
          name:
            selected_sender?.display_name ||
            user?.display_name ||
            user?.username ||
            "",
          email:
            selected_sender && selected_sender.type !== "primary"
              ? selected_sender.email
              : user?.email || "",
        },
      };

      if (selected_sender?.type === "external") {
        const sent = await execute_external_account_email_send(ctx, email_data);

        if (sent) {
          await confirm_draft_deleted();
        } else if (!compose_released) {
          void keep_unsent_message();
        }

        return;
      }

      if (!(await settle_recipient_routes(all_recipients))) {
        void keep_unsent_message();

        return;
      }

      const has_external = all_recipients.some(
        (r) => !is_internal_recipient(r),
      );
      const internal_recipients = all_recipients.filter((r) =>
        is_internal_recipient(r),
      );
      const is_mixed = has_external && internal_recipients.length > 0;
      const pgp_recipients = preferences.show_encryption_indicators
        ? await collect_settled_pgp_recipients({
            lock_scope,
            recipients: all_recipients,
            shown_locked,
            pgp_override,
          })
        : [];

      if (is_mixed && email_data.secure_external) {
        show_toast(t("common.password_needs_outside_recipients_only"), "error");
        void keep_unsent_message();

        return;
      }

      if (
        email_data.expires_at &&
        !email_data.expiry_password &&
        (pgp_recipients.length > 0 ||
          (has_external && preferences.require_encryption === true))
      ) {
        show_toast(t("common.expiry_no_pgp"), "error");
        void keep_unsent_message();

        return;
      }

      if (is_mixed) {
        let key_trusted = false;

        try {
          key_trusted = await ensure_external_key_trust(all_recipients);
        } catch (error) {
          show_toast(
            readable_error(error, t("errors.key_trust_check_failed")),
            "error",
          );
        }

        if (!key_trusted) {
          void keep_unsent_message();

          return;
        }

        const mixed_consent = await ensure_post_quantum_consent(
          internal_recipients,
          email_data.sender_email || user?.email,
          { has_attachments: carries_files(email_data) },
        );

        if (!mixed_consent.proceed) {
          void keep_unsent_message();

          if (mixed_consent.blocked_by)
            show_toast(
              mixed_consent.message ?? t(mixed_consent.blocked_by),
              "error",
            );

          return;
        }

        const mixed_sent = await execute_mixed_send(
          ctx,
          {
            ...email_data,
            post_quantum_grant: mixed_consent.post_quantum_grant,
            pgp_recipients,
          },
          pgp_enabled,
          pgp_override,
          preferences.require_encryption === true,
          preferences.obscure_subject_when_encrypted === true,
        );

        if (!mixed_sent && !compose_released) {
          void keep_unsent_message();
        }

        return;
      }

      if (has_external || email_data.secure_external) {
        let key_trusted = false;

        try {
          key_trusted = await ensure_external_key_trust(all_recipients);
        } catch (error) {
          show_toast(
            readable_error(error, t("errors.key_trust_check_failed")),
            "error",
          );
        }

        if (!key_trusted) {
          void keep_unsent_message();

          return;
        }

        const external_sent = await execute_external_email_send(
          ctx,
          { ...email_data, pgp_recipients },
          pgp_enabled,
          pgp_override,
          preferences.require_encryption === true,
          preferences.obscure_subject_when_encrypted === true,
        );

        if (!external_sent && !compose_released) {
          void keep_unsent_message();
        }

        return;
      }

      const consent = await ensure_post_quantum_consent(
        all_recipients,
        email_data.sender_email || user?.email,
        { has_attachments: carries_files(email_data) },
      );

      if (!consent.proceed) {
        void keep_unsent_message();

        if (consent.blocked_by) {
          show_toast(consent.message ?? t(consent.blocked_by), "error");
        }

        return;
      }

      const internal_sent = await execute_internal_send(ctx, {
        ...email_data,
        post_quantum_grant: consent.post_quantum_grant,
      });

      if (!internal_sent && !compose_released) {
        void keep_unsent_message();
      }
    } catch (error) {
      if (
        error instanceof RecipientLookupError ||
        error instanceof RecipientClassificationUnavailableError
      ) {
        show_toast(error.message, "error", TOAST_DURATION_DEFAULT_MS, {
          label: t("common.retry"),
          on_click: () => {
            if (!is_mounted_ref.current) return;
            flush_input?.();
            if (flush_recipients?.()) return;
            void handle_send_ref.current();
          },
        });
      } else {
        show_toast(
          readable_error(error, t("common.failed_to_send_email")),
          "error",
        );
      }
      void keep_unsent_message();
    } finally {
      if (!lane_seals_later) release_lane();
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      set_is_sending(false);
    }
  }, [
    lane_viewer,
    recipients,
    subject,
    message,
    is_plain_text,
    priority,
    user,
    contacts,
    clear_all_errors,
    vault,
    build_send_context,
    restore_failed_send_to_drafts,
    reset_form,
    on_close,
    edit_draft,
    on_draft_cleared,
    expires_at,
    expiry_password,
    has_external_recipients,
    enable_offline_queue,
    selected_sender,
    is_sender_pending,
    attachments,
    is_loading_forward_attachments,
    quote_send_block,
    has_pending_attachment_reads,
    auto_save_contacts,
    preferences.require_encryption,
    preferences.obscure_subject_when_encrypted,
    preferences.show_encryption_indicators,
    pgp_enabled,
    pgp_override,
    lock_scope,
    limits,
    is_feature_locked,
    opened_owner,
    t,
    find_options_check,
    confirm_draft_options,
    flush_input,
    flush_recipients,
    current_draft_fields,
    scheduled_time,
  ]);

  handle_send_ref.current = handle_send;

  const schedule_gate_pending_ref = useRef(false);

  const handle_scheduled_send = useCallback(async () => {
    if (
      schedule_gate_pending_ref.current ||
      options_check_pending_ref.current
    ) {
      return;
    }

    if (
      !can_acquire_send_lock(
        {
          held: is_sending_ref.current,
          started_at: send_lock_started_at_ref.current,
        },
        Date.now(),
      )
    )
      return;

    if (
      recipients.to.length + recipients.cc.length + recipients.bcc.length ===
        0 ||
      !user ||
      !vault ||
      !scheduled_time
    )
      return;

    if (block_if_sending_limited()) return;

    const scheduled_owner = capture_send_owner(
      draft_manager,
      draft_context_id_ref.current,
      opened_owner(),
    );
    const scheduled_owner_refusal = refuse_send_for_owner(scheduled_owner);

    if (scheduled_owner_refusal) {
      show_toast(scheduled_owner_refusal, "info");

      return;
    }

    if (is_sender_pending?.()) {
      show_toast(t("common.loading"), "info");

      return;
    }

    if (selected_sender?.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }

    if (has_pending_attachment_reads?.()) {
      show_toast(t("common.loading"), "info");
      return;
    }

    if (is_attachment_set_incomplete(is_loading_forward_attachments)) {
      show_toast(t("mail.attaching_original_files"), "info");

      return;
    }

    const quote_block = quote_send_block?.() ?? null;

    if (quote_block) {
      show_toast(
        quote_block === "loading"
          ? t("common.loading")
          : t("mail.quote_check_recipients"),
        "info",
      );

      return;
    }

    if (attachments.length > 0) {
      show_toast(t("common.scheduled_no_attachments"), "error");

      return;
    }

    if (selected_sender?.type === "external") {
      show_toast(t("common.scheduled_connected_account"), "error");

      return;
    }

    if (expires_at || expiry_password) {
      show_toast(t("common.scheduled_no_expiry"), "error");

      return;
    }

    const scheduled_stripped_body = (() => {
      const doc = new DOMParser().parseFromString(message, "text/html");

      return (doc.body.textContent ?? "").replace(/\s+/g, " ").trim();
    })();

    if (
      !scheduled_stripped_body &&
      !subject.trim() &&
      !/<img\b/i.test(message)
    ) {
      show_toast(t("common.empty_body_error"), "error");

      return;
    }

    if (subject_length(subject) > MAX_SUBJECT_LENGTH) {
      show_toast(t("common.subject_too_long"), "error");

      return;
    }

    const scheduled_recipient_violation = recipient_limit_violation(
      recipients.to,
      recipients.cc,
      recipients.bcc,
    );

    if (scheduled_recipient_violation) {
      show_toast(
        scheduled_recipient_violation === "field"
          ? t("common.too_many_recipients_in_field", {
              max: MAX_RECIPIENTS_PER_FIELD,
            })
          : t("common.too_many_recipients_in_message", {
              max: MAX_RECIPIENTS_PER_SEND,
            }),
        "error",
      );

      return;
    }

    const options_check = find_options_check(scheduled_owner);

    if (
      options_check &&
      !(await confirm_draft_options(options_check, set_is_scheduling, () =>
        handle_scheduled_send_ref.current(),
      ))
    ) {
      return;
    }

    const scheduled_sender_email =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.email
        : user.email;
    schedule_gate_pending_ref.current = true;
    let scheduled_gate: Awaited<ReturnType<typeof check_scheduled_send>>;

    try {
      scheduled_gate = await check_scheduled_send(
        [...recipients.to, ...recipients.cc, ...recipients.bcc],
        scheduled_sender_email,
        scheduled_time,
        preferences.require_encryption === true,
        preferences.show_encryption_indicators ? lock_scope : null,
        pgp_override,
      );
    } catch {
      show_toast(t("common.failed_to_schedule_email"), "error");

      return;
    } finally {
      schedule_gate_pending_ref.current = false;
    }

    if (!scheduled_gate.proceed) {
      if (scheduled_gate.blocked_by) {
        show_toast(
          scheduled_gate.message ?? t(scheduled_gate.blocked_by),
          "error",
        );
      }

      return;
    }

    is_sending_ref.current = true;
    send_lock_started_at_ref.current = Date.now();
    set_is_scheduling(true);

    if (save_timer_ref.current) {
      clearTimeout(save_timer_ref.current);
      save_timer_ref.current = null;
    }

    clear_all_errors();

    let scheduled_thread_id: string | undefined;

    if (edit_draft?.draft_type === "reply" && edit_draft.reply_to_id) {
      let resolved_token: string | null;

      try {
        resolved_token = await get_or_create_thread_token(
          edit_draft.reply_to_id,
          edit_draft.thread_token,
        );
      } catch {
        show_toast(t("common.failed_to_schedule_email"), "error");
        set_is_scheduling(false);
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;

        return;
      }

      if (resolved_token) {
        scheduled_thread_id = resolved_token;
      }
    } else if (edit_draft?.draft_type === "reply" && edit_draft.thread_token) {
      scheduled_thread_id = edit_draft.thread_token;
    }

    const content: ScheduledEmailContent = {
      to_recipients: recipients.to,
      cc_recipients: recipients.cc,
      bcc_recipients: recipients.bcc,
      subject,
      body: message,
      scheduled_at: scheduled_time.toISOString(),
      ...(edit_draft?.draft_type === "reply" && edit_draft.rfc_message_id
        ? { in_reply_to: edit_draft.rfc_message_id }
        : {}),
      ...(scheduled_thread_id ? { thread_id: scheduled_thread_id } : {}),
      ...(edit_draft?.draft_type === "reply" && edit_draft.reply_to_id
        ? { reply_to_id: edit_draft.reply_to_id }
        : {}),
      ...(is_plain_text ? { is_plain_text: true } : {}),
      ...(selected_sender && selected_sender.type !== "primary"
        ? {
            from: {
              name: selected_sender.display_name || "",
              email: selected_sender.email,
            },
          }
        : {}),
    };

    if (auto_save_contacts) {
      void auto_save_recipients_to_contacts(
        [...recipients.to, ...recipients.cc, ...recipients.bcc],
        {
          enabled: auto_save_contacts,
          own_addresses: user?.email ? [user.email] : [],
        },
      );
    }

    const late_owner_refusal = refuse_send_for_owner(scheduled_owner);

    if (late_owner_refusal) {
      show_toast(late_owner_refusal, "info");
      set_is_scheduling(false);
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;

      return;
    }

    try {
      const response = await create_scheduled_email(vault, content, {
        sender_alias_hash:
          selected_sender && selected_sender.type !== "primary"
            ? selected_sender.address_hash
            : undefined,
        sender_email: scheduled_sender_email,
        sender_display_name:
          selected_sender && selected_sender.type !== "primary"
            ? selected_sender.display_name || undefined
            : user.display_name || undefined,
        post_quantum_grant: scheduled_gate.post_quantum_grant,
      });

      if (response.error) {
        show_toast(
          describe_sender_refusal(response) ??
            t("common.failed_to_schedule_email"),
          "error",
        );
        set_is_scheduling(false);
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;

        return;
      }

      if (draft_context_id_ref.current) {
        await draft_manager.await_pending_save(draft_context_id_ref.current);
        await draft_manager.delete_draft(draft_context_id_ref.current);
        draft_manager.clear_context(draft_context_id_ref.current);
        draft_context_id_ref.current = null;
      }

      reset_form();
      on_close();
      show_toast(
        `${t("mail.scheduled_for")} ${format_datetime_hint(scheduled_time, true)}`,
        "success",
      );

      if (edit_draft && on_draft_cleared) {
        on_draft_cleared();
      }

      if (outgoing_priority(priority)) {
        show_toast(t("common.scheduled_no_priority"), "info");
      }

      if (
        await resolve_attach_public_key(
          draft_public_key_choice(current_draft_fields?.()),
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
      show_toast(
        readable_error(error, t("common.failed_to_schedule_email")),
        "error",
      );
    } finally {
      set_is_scheduling(false);
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
    }
  }, [
    recipients,
    subject,
    message,
    scheduled_time,
    vault,
    user,
    attachments,
    is_sender_pending,
    has_pending_attachment_reads,
    is_loading_forward_attachments,
    quote_send_block,
    clear_all_errors,
    reset_form,
    on_close,
    edit_draft,
    on_draft_cleared,
    auto_save_contacts,
    preferences.require_encryption,
    preferences.show_encryption_indicators,
    preferences.attach_public_key,
    pgp_override,
    lock_scope,
    selected_sender,
    expires_at,
    expiry_password,
    is_plain_text,
    priority,
    opened_owner,
    t,
    find_options_check,
    confirm_draft_options,
  ]);

  handle_scheduled_send_ref.current = handle_scheduled_send;

  return {
    queued_email_id,
    set_queued_email_id,
    is_sending,
    lane_viewer,
    handle_send,
    handle_scheduled_send,
    pgp_enabled,
    pgp_override,
    toggle_pgp,
    lock_scope,
  };
}
