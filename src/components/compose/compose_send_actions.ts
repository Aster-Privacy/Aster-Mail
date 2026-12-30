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
import type { OutgoingPriority } from "@/services/mail_priority";
import type { TranslationKey } from "@/lib/i18n/types";
import type {
  Attachment,
  EditDraftData,
} from "@/components/compose/compose_shared";

import {
  undo_send_manager,
  store_pending_send_payload,
  peek_pending_send_payload,
  reopen_undone_send,
} from "@/hooks/use_undo_send";
import {
  MOBILE_COMPOSE_STASH_KEY,
  write_mobile_compose_stash,
} from "@/components/toast/undone_send_draft";
import {
  forget_queued_send_draft,
  mark_queued_send_delivered,
  remember_queued_send_draft,
  waiting_queued_send_draft_count,
} from "@/services/queued_send_drafts";
import {
  queue_email,
  queue_email_to_server,
  get_undo_send_delay_ms,
  execute_external_send,
} from "@/services/send_queue";
import { send_via_external_account } from "@/services/api/external_accounts";
import { external_sent_key } from "@/components/compose/external_sent_message";
import { prepare_external_account_send } from "@/components/compose/external_account_send_content";
import { dismiss_toast, show_toast } from "@/components/toast/simple_toast";
import { block_if_sending_limited } from "@/services/sending_state";
import { refuse_send_for_owner } from "@/services/compose_owner";
import {
  play_email_sent_sound,
  show_email_sent_toast,
} from "@/components/toast/email_sent_toast";
import {
  adjust_stats_drafts,
  invalidate_mail_stats,
} from "@/hooks/use_mail_stats";
import {
  emit_email_sent,
  emit_thread_reply_cancelled,
  emit_thread_reply_optimistic,
  emit_thread_reply_sent,
} from "@/hooks/mail_events";
import {
  add_pending_thread_reply,
  remove_pending_thread_reply,
  settle_pending_thread_reply,
} from "@/hooks/pending_thread_replies";
import { record_review_prompt_action } from "@/lib/review_prompt";
import {
  clear_pending_send_stash,
  set_pending_send_stash,
} from "@/components/compose/pending_send_stash";
import {
  find_locked_expiry_feature,
  prompt_expiry_upgrade,
} from "@/components/compose/expiry_plan_gate";
import type { CarriedDraftFields } from "@/services/draft_send_options";
import type { PostQuantumGrant } from "@/services/crypto/post_quantum_grant";
import { with_outgoing_public_key } from "@/services/public_key_attachment";

export interface SendActionContext {
  undo_send_enabled: boolean;
  undo_send_seconds: number;
  undo_send_period: string;
  message: string;
  is_plain_text?: boolean;
  session_storage_key: string;
  edit_draft?: EditDraftData | null;
  draft_fields?: CarriedDraftFields;
  on_close: () => void;
  on_draft_cleared?: () => void;
  reset_form: () => void;
  set_queued_email_id: (val: string | null) => void;
  log_activities?: (
    recipients: string[],
    subject: string,
  ) => void | Promise<void>;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  confirm_draft_deleted?: () => Promise<void>;
  limits_loaded?: boolean;
  is_feature_locked?: (feature_key: string) => boolean;
  on_send_failed?: (email_data: FailedSendData) => void | Promise<void>;
  get_kept_draft?: () => { id: string; version: number } | null;
  await_kept_draft?: () => Promise<{ id: string; version: number } | null>;
  persist_unsent_draft?: (
    email_data: FailedSendData,
  ) => Promise<{ id: string; version: number } | null>;
  echo_sender?: { name: string; email: string };
  defer_lane_release?: () => () => void;
  send_owner?: string | null;
}

interface ReplyEchoData {
  to: string[];
  cc?: string[];
  subject: string;
  body: string;
  thread_id?: string;
  attachments?: Attachment[];
}

interface ReplyEcho {
  thread_token: string;
  original_email_id?: string;
}

function refused_for_owner(ctx: SendActionContext): boolean {
  const refusal = refuse_send_for_owner(ctx.send_owner);

  if (!refusal) return false;
  show_toast(refusal, "info");

  return true;
}

function blocked_by_plan(
  ctx: SendActionContext,
  email_data: { expires_at?: string; expiry_password?: string },
): boolean {
  if (!ctx.is_feature_locked) return false;

  const feature = find_locked_expiry_feature({
    expires_at: email_data.expires_at,
    expiry_password: email_data.expiry_password,
    limits_loaded: ctx.limits_loaded === true,
    is_feature_locked: ctx.is_feature_locked,
  });

  if (!feature) return false;

  prompt_expiry_upgrade(feature, ctx.t("settings.feature_requires_upgrade"));

  return true;
}

export interface FailedSendData {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  sender_email?: string;
  attachments?: Attachment[];
  expires_at?: string;
  expiry_password?: string;
}

function restore_failed_send(
  ctx: SendActionContext,
  email_data: FailedSendData,
) {
  if (!ctx.on_send_failed) return;
  void Promise.resolve(ctx.on_send_failed(email_data)).catch(() => undefined);
}

const BACKGROUND_SEND_TOAST_MS = 15 * 60_000;

export const OPTIONS_SAVE_WAIT_MS = 8_000;

type KeptDraft = { id: string; version: number } | null;

async function save_options_before_handoff(
  ctx: SendActionContext,
  email_data: FailedSendData,
): Promise<{ saved: Promise<KeptDraft> }> {
  const has_options = Boolean(
    email_data.expires_at || email_data.expiry_password,
  );
  const persist = ctx.persist_unsent_draft;

  if (!persist || !has_options) return { saved: Promise.resolve(null) };

  const saved = Promise.resolve()
    .then(() => persist(email_data))
    .catch(() => null);
  let wait_id: number | undefined;

  await Promise.race([
    saved,
    new Promise<void>((resolve) => {
      wait_id = window.setTimeout(resolve, OPTIONS_SAVE_WAIT_MS);
    }),
  ]);
  window.clearTimeout(wait_id);

  return { saved };
}

function attach_saved_draft(email_id: string, draft: KeptDraft) {
  const payload = draft ? peek_pending_send_payload(email_id) : undefined;

  if (payload && draft) {
    payload.draft_id = draft.id;
    payload.draft_version = draft.version;
  }
}

function track_saved_draft(queue_id: string, saved: Promise<KeptDraft>) {
  void saved.then((draft) => {
    attach_saved_draft(queue_id, draft);
    if (draft && tracked_queue_ids.has(queue_id)) {
      remember_queued_send_draft(queue_id, draft.id);
    }
  });
}

function compute_delay(ctx: SendActionContext) {
  const delay_ms = get_undo_send_delay_ms(
    ctx.undo_send_enabled,
    ctx.undo_send_seconds,
    ctx.undo_send_period,
  );

  return { delay_ms, delay_seconds: delay_ms / 1000 };
}

function save_and_close(
  ctx: SendActionContext,
  email_id: string,
  email_data: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    body?: string;
    sender_email?: string;
    expires_at?: string;
    expiry_password?: string;
    attachments?: Attachment[];
  },
) {
  store_pending_send_payload(email_id, {
    to: email_data.to,
    cc: email_data.cc,
    bcc: email_data.bcc,
    subject: email_data.subject,
    body: email_data.body ?? ctx.message,
    sender_email: email_data.sender_email,
    thread_token: ctx.edit_draft?.thread_token,
    draft_type: ctx.edit_draft?.draft_type,
    reply_to_id: ctx.edit_draft?.reply_to_id,
    rfc_message_id: ctx.edit_draft?.rfc_message_id,
    forward_from_id: ctx.edit_draft?.forward_from_id,
    expires_at: email_data.expires_at,
    expiry_password: email_data.expiry_password,
    ...ctx.draft_fields,
    attachments: email_data.attachments,
    restore_verbatim: true,
    is_plain_text: ctx.is_plain_text || undefined,
    draft_id: ctx.get_kept_draft?.()?.id,
    draft_version: ctx.get_kept_draft?.()?.version,
  });

  const saved_data = {
    to_recipients: email_data.to,
    cc_recipients: email_data.cc || [],
    bcc_recipients: email_data.bcc || [],
    subject: email_data.subject,
    message: ctx.message,
    is_plain_text: ctx.is_plain_text || undefined,
    expires_at: email_data.expires_at,
    expiry_password: email_data.expiry_password,
    ...ctx.draft_fields,
  };

  ctx.set_queued_email_id(email_id);
  set_pending_send_stash(ctx.session_storage_key, saved_data);

  ctx.reset_form();
  ctx.on_close();
  if (ctx.edit_draft && ctx.on_draft_cleared) {
    ctx.on_draft_cleared();
  }
}

function keep_draft_for_tab_send(
  ctx: SendActionContext,
  email_id: string,
  email_data: FailedSendData,
) {
  if (!ctx.persist_unsent_draft) return;
  void ctx
    .persist_unsent_draft(email_data)
    .then((draft) => attach_saved_draft(email_id, draft))
    .catch(() => undefined);
}

const tracked_queue_ids = new Set<string>();

function track_queued_draft(ctx: SendActionContext, queue_id: string) {
  const known_draft_id = ctx.get_kept_draft?.()?.id;

  tracked_queue_ids.add(queue_id);
  remember_queued_send_draft(queue_id, known_draft_id);

  if (known_draft_id || !ctx.await_kept_draft) return;

  void ctx
    .await_kept_draft()
    .then((draft) => {
      if (draft && tracked_queue_ids.has(queue_id)) {
        remember_queued_send_draft(queue_id, draft.id);
      }
    })
    .catch(() => undefined);
}

function release_queued_draft(
  ctx: SendActionContext,
  queue_id: string | null,
  sent: boolean,
) {
  if (!sent) {
    if (queue_id) {
      tracked_queue_ids.delete(queue_id);
      forget_queued_send_draft(queue_id);
    }

    return;
  }

  if (!queue_id) {
    void ctx.confirm_draft_deleted?.();

    return;
  }

  tracked_queue_ids.delete(queue_id);
  mark_queued_send_delivered(queue_id);
  void Promise.resolve(ctx.confirm_draft_deleted?.())
    .catch(() => undefined)
    .then(() => {
      const was_waiting = waiting_queued_send_draft_count();

      forget_queued_send_draft(queue_id);
      if (waiting_queued_send_draft_count() < was_waiting) {
        adjust_stats_drafts(-1);
      }
    });
}

const reply_echoes = new Map<string, ReplyEcho>();

function echo_reply_in_thread(
  ctx: SendActionContext,
  reply_id: string,
  email_data: ReplyEchoData,
) {
  const thread_token = email_data.thread_id;

  if (!thread_token || !ctx.echo_sender) return;
  if (ctx.edit_draft?.draft_type !== "reply") return;

  const original_email_id = ctx.edit_draft.reply_to_id || undefined;

  reply_echoes.set(reply_id, { thread_token, original_email_id });
  emit_thread_reply_optimistic({
    thread_token,
    original_email_id,
    optimistic_id: reply_id,
    sender_name: ctx.echo_sender.name,
    sender_email: ctx.echo_sender.email,
    subject: email_data.subject,
    body: email_data.body,
    to_recipients: email_data.to.map((email) => ({ name: "", email })),
    cc_recipients: (email_data.cc ?? []).map((email) => ({ name: "", email })),
    attachments:
      email_data.attachments && email_data.attachments.length > 0
        ? email_data.attachments
        : undefined,
  });
}

function track_queued_reply(
  ctx: SendActionContext,
  reply_id: string,
  email_data: ReplyEchoData,
) {
  const thread_token = email_data.thread_id || ctx.edit_draft?.thread_token;

  if (thread_token) add_pending_thread_reply(thread_token, reply_id);
  echo_reply_in_thread(ctx, reply_id, email_data);
}

function settle_queued_reply(reply_id: string, sent_id?: string) {
  settle_pending_thread_reply(reply_id);

  const echo = reply_echoes.get(reply_id);

  if (!echo) return;
  reply_echoes.delete(reply_id);
  emit_thread_reply_sent({
    thread_token: echo.thread_token,
    original_email_id: echo.original_email_id,
    optimistic_id: reply_id,
    sent_id,
  });
}

function drop_queued_reply(reply_id: string) {
  remove_pending_thread_reply(reply_id);

  const echo = reply_echoes.get(reply_id);

  if (!echo) return;
  reply_echoes.delete(reply_id);
  emit_thread_reply_cancelled({
    optimistic_id: reply_id,
    thread_token: echo.thread_token,
  });
}

function clear_stash(ctx: SendActionContext) {
  clear_pending_send_stash(ctx.session_storage_key);
}

function dispatch_email_sent() {
  setTimeout(() => {
    emit_email_sent();
  }, 100);
}

function log_activities_for_sent(
  ctx: SendActionContext,
  email_data: { to: string[]; cc?: string[]; bcc?: string[]; subject: string },
) {
  if (!ctx.log_activities) return;
  const recipients = [
    ...email_data.to,
    ...(email_data.cc || []),
    ...(email_data.bcc || []),
  ];

  if (recipients.length === 0) return;
  void ctx.log_activities(recipients, email_data.subject);
}

export async function execute_internal_send(
  ctx: SendActionContext,
  email_data: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    body: string;
    sender_email?: string;
    expires_at?: string;
    attachments?: Attachment[];
    post_quantum_grant?: PostQuantumGrant;
    is_plain_text?: boolean;
    priority?: OutgoingPriority;
    thread_id?: string;
    in_reply_to?: string;
  },
): Promise<boolean> {
  if (refused_for_owner(ctx)) return false;
  if (block_if_sending_limited()) return false;
  if (blocked_by_plan(ctx, email_data)) return false;

  const { delay_ms, delay_seconds } = compute_delay(ctx);
  let handed_off = false;
  let reply_id: string | null = null;
  let server_queue_id: string | null = null;
  const settle_reply = (sent_id?: string) => {
    if (reply_id) settle_queued_reply(reply_id, sent_id);
  };
  const drop_reply = () => {
    if (reply_id) drop_queued_reply(reply_id);
  };

  if (delay_seconds > 0) {
    const { saved } = await save_options_before_handoff(ctx, email_data);
    const result = await queue_email_to_server(
      {
        ...email_data,
        owner_account_id: ctx.send_owner,
      },
      delay_seconds,
      {
        on_sent: (sent_id?: string) => {
          settle_reply(sent_id);
          release_queued_draft(ctx, server_queue_id, true);
          ctx.set_queued_email_id(null);
          clear_stash(ctx);
          invalidate_mail_stats();
          dispatch_email_sent();
          log_activities_for_sent(ctx, email_data);
          ctx.on_close();
          record_review_prompt_action();
          show_email_sent_toast(
            ctx.t("common.email_sent"),
            delay_seconds > 0,
            sent_id,
          );
        },
        on_cancelled: () => {
          drop_reply();
          release_queued_draft(ctx, server_queue_id, false);
          ctx.set_queued_email_id(null);
        },
        on_error: (error: string) => {
          drop_reply();
          release_queued_draft(ctx, server_queue_id, false);
          ctx.set_queued_email_id(null);
          show_toast(error, "error");
          if (handed_off) restore_failed_send(ctx, email_data);
        },
      },
    );

    if (!result) {
      return false;
    }

    server_queue_id = result.queue_id;
    track_queued_draft(ctx, result.queue_id);
    track_saved_draft(result.queue_id, saved);

    undo_send_manager.add({
      owner_account_id: ctx.send_owner ?? undefined,
      id: result.queue_id,
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body: email_data.body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      scheduled_time: Date.now() + delay_ms,
      total_seconds: delay_seconds,
      is_server_queued: true,
      server_queue_id: result.queue_id,
      optimistic_id: result.queue_id,
    });

    reply_id = result.queue_id;
    track_queued_reply(ctx, reply_id, email_data);
    handed_off = true;
    save_and_close(ctx, result.queue_id, email_data);

    return true;
  } else {
    const release_lane = ctx.defer_lane_release?.() ?? (() => undefined);
    const email_id = queue_email(
      {
        ...email_data,
        owner_account_id: ctx.send_owner,
        on_complete: (sent_id?: string) => {
          release_lane();
          settle_reply(sent_id);
          release_queued_draft(ctx, null, true);
          ctx.set_queued_email_id(null);
          clear_stash(ctx);
          dispatch_email_sent();
          log_activities_for_sent(ctx, email_data);
          record_review_prompt_action();
          show_email_sent_toast(ctx.t("common.email_sent"), false, sent_id);
        },
        on_cancel: () => {
          release_lane();
          drop_reply();
          ctx.set_queued_email_id(null);
        },
        on_error: (error: string) => {
          release_lane();
          drop_reply();
          ctx.set_queued_email_id(null);
          show_toast(error, "error");
          if (handed_off) restore_failed_send(ctx, email_data);
        },
      },
      0,
    );

    if (email_id === null) {
      release_lane();

      return false;
    }

    reply_id = email_id;
    track_queued_reply(ctx, reply_id, email_data);
    handed_off = true;
    save_and_close(ctx, email_id, email_data);

    return true;
  }
}

export const MIXED_SEND_MIN_DELAY_SECONDS = 1;

export async function execute_mixed_send(
  ctx: SendActionContext,
  email_data: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    body: string;
    sender_email?: string;
    expires_at?: string;
    attachments?: Attachment[];
    post_quantum_grant?: PostQuantumGrant;
    priority?: OutgoingPriority;
    thread_id?: string;
    pgp_recipients?: string[];
  },
  pgp_enabled = false,
  pgp_override: boolean | null = null,
  require_encryption = false,
  obscure_subject = false,
): Promise<boolean> {
  if (refused_for_owner(ctx)) return false;
  if (block_if_sending_limited()) return false;
  if (blocked_by_plan(ctx, email_data)) return false;

  const { delay_ms, delay_seconds } = compute_delay(ctx);
  const queue_delay_seconds = Math.max(
    MIXED_SEND_MIN_DELAY_SECONDS,
    delay_seconds,
  );
  let handed_off = false;
  let reply_id: string | null = null;
  let server_queue_id: string | null = null;
  const settle_reply = (sent_id?: string) => {
    if (reply_id) settle_queued_reply(reply_id, sent_id);
  };
  const drop_reply = () => {
    if (reply_id) drop_queued_reply(reply_id);
  };

  const { saved } = await save_options_before_handoff(ctx, email_data);
  const result = await queue_email_to_server(
    {
      ...email_data,
      owner_account_id: ctx.send_owner,
      client_send_id: crypto.randomUUID(),
      encryption_options: {
        auto_discover_keys: pgp_enabled || require_encryption,
        encrypt_emails: pgp_enabled,
        require_encryption,
        obscure_subject,
      },
      ...(pgp_override !== null ? { force_pgp: pgp_override } : {}),
    },
    queue_delay_seconds,
    {
      on_sent: (sent_id?: string) => {
        settle_reply(sent_id);
        release_queued_draft(ctx, server_queue_id, true);
        ctx.set_queued_email_id(null);
        clear_stash(ctx);
        invalidate_mail_stats();
        dispatch_email_sent();
        log_activities_for_sent(ctx, email_data);
        ctx.on_close();
        record_review_prompt_action();
        show_email_sent_toast(
          ctx.t("common.email_sent"),
          delay_seconds > 0,
          sent_id,
        );
      },
      on_cancelled: () => {
        drop_reply();
        release_queued_draft(ctx, server_queue_id, false);
        ctx.set_queued_email_id(null);
      },
      on_error: (error: string) => {
        drop_reply();
        release_queued_draft(ctx, server_queue_id, false);
        ctx.set_queued_email_id(null);
        show_toast(error || ctx.t("common.failed_to_send_email"), "error");
        if (handed_off) restore_failed_send(ctx, email_data);
      },
    },
  );

  if (!result) {
    return false;
  }

  server_queue_id = result.queue_id;
  track_queued_draft(ctx, result.queue_id);
  track_saved_draft(result.queue_id, saved);

  if (delay_seconds > 0) {
    undo_send_manager.add({
      owner_account_id: ctx.send_owner ?? undefined,
      id: result.queue_id,
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body: email_data.body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      scheduled_time: Date.now() + delay_ms,
      total_seconds: delay_seconds,
      is_server_queued: true,
      server_queue_id: result.queue_id,
      optimistic_id: result.queue_id,
    });
  }

  reply_id = result.queue_id;
  track_queued_reply(ctx, reply_id, email_data);
  handed_off = true;
  save_and_close(ctx, result.queue_id, email_data);

  return true;
}

export async function execute_external_email_send(
  ctx: SendActionContext,
  email_data: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    body: string;
    sender_email?: string;
    expires_at?: string;
    expiry_password?: string;
    secure_external?: boolean;
    attachments?: Attachment[];
    is_plain_text?: boolean;
    priority?: OutgoingPriority;
    thread_id?: string;
    pgp_recipients?: string[];
  },
  pgp_enabled = false,
  pgp_override: boolean | null = null,
  require_encryption = false,
  obscure_subject = false,
): Promise<boolean> {
  if (refused_for_owner(ctx)) return false;
  if (block_if_sending_limited()) return false;
  if (blocked_by_plan(ctx, email_data)) return false;

  const { delay_ms, delay_seconds } = compute_delay(ctx);

  const link_send = Boolean(
    email_data.secure_external || email_data.expires_at,
  );
  const use_pgp = pgp_enabled && !link_send;
  let handed_off = false;
  let reply_id: string | null = null;
  let server_queue_id: string | null = null;
  const settle_reply = (sent_id?: string) => {
    if (reply_id) settle_queued_reply(reply_id, sent_id);
  };
  const drop_reply = () => {
    if (reply_id) drop_queued_reply(reply_id);
  };
  const needs_encryption = require_encryption && !email_data.secure_external;

  const external_email_data = {
    ...email_data,
    owner_account_id: ctx.send_owner,
    client_send_id: crypto.randomUUID(),
    encryption_options: {
      auto_discover_keys: use_pgp || needs_encryption,
      encrypt_emails: use_pgp,
      require_encryption: needs_encryption,
      obscure_subject: obscure_subject && !link_send,
    },
    ...(pgp_override !== null && !email_data.secure_external
      ? { force_pgp: pgp_override }
      : {}),
  };

  if (delay_seconds > 0 && !link_send) {
    const result = await queue_email_to_server(
      external_email_data,
      delay_seconds,
      {
        on_sent: (sent_id?: string) => {
          settle_reply(sent_id);
          release_queued_draft(ctx, server_queue_id, true);
          ctx.set_queued_email_id(null);
          clear_stash(ctx);
          invalidate_mail_stats();
          dispatch_email_sent();
          log_activities_for_sent(ctx, email_data);
          ctx.on_close();
          record_review_prompt_action();
          show_email_sent_toast(ctx.t("common.email_sent"), true, sent_id);
        },
        on_cancelled: () => {
          drop_reply();
          release_queued_draft(ctx, server_queue_id, false);
          ctx.set_queued_email_id(null);
        },
        on_error: (error: string) => {
          drop_reply();
          release_queued_draft(ctx, server_queue_id, false);
          ctx.set_queued_email_id(null);
          show_toast(
            error || ctx.t("common.failed_to_send_external_email"),
            "error",
          );
          if (handed_off) restore_failed_send(ctx, email_data);
        },
      },
    );

    if (!result) {
      return false;
    }

    server_queue_id = result.queue_id;
    track_queued_draft(ctx, result.queue_id);

    undo_send_manager.add({
      owner_account_id: ctx.send_owner ?? undefined,
      id: result.queue_id,
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body: email_data.body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      scheduled_time: Date.now() + delay_ms,
      total_seconds: delay_seconds,
      is_external: true,
      is_server_queued: true,
      server_queue_id: result.queue_id,
      optimistic_id: result.queue_id,
    });

    reply_id = result.queue_id;
    track_queued_reply(ctx, reply_id, email_data);
    handed_off = true;
    save_and_close(ctx, result.queue_id, email_data);

    return true;
  } else if (delay_seconds > 0 && link_send) {
    const email_id = crypto.randomUUID();

    reply_id = email_id;

    await save_options_before_handoff(ctx, email_data);

    const timeout_id = window.setTimeout(async () => {
      if (!undo_send_manager.begin_tab_timer_send(email_id)) return;
      try {
        const sent_id = await execute_external_send(external_email_data, true);

        settle_reply(sent_id);
        await ctx.confirm_draft_deleted?.();
        undo_send_manager.remove(email_id);
        ctx.set_queued_email_id(null);
        clear_stash(ctx);
        dispatch_email_sent();
        log_activities_for_sent(ctx, email_data);
        ctx.on_close();
        record_review_prompt_action();
        show_email_sent_toast(ctx.t("common.email_sent"), true, sent_id);
      } catch (err) {
        drop_reply();
        undo_send_manager.remove(email_id);
        ctx.set_queued_email_id(null);
        show_toast(
          (err as Error).message ||
            ctx.t("common.failed_to_send_external_email"),
          "error",
        );
        restore_failed_send(ctx, email_data);
      }
    }, delay_ms);

    undo_send_manager.add({
      owner_account_id: ctx.send_owner ?? undefined,
      id: email_id,
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body: email_data.body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      scheduled_time: Date.now() + delay_ms,
      total_seconds: delay_seconds,
      timeout_id,
      is_external: true,
      optimistic_id: email_id,
      on_undo: () => {
        drop_reply();
      },
      on_send_immediately: async () => {
        window.clearTimeout(timeout_id);
        try {
          const sent_id = await execute_external_send(
            external_email_data,
            true,
          );

          settle_reply(sent_id);
          await ctx.confirm_draft_deleted?.();
          ctx.set_queued_email_id(null);
          clear_stash(ctx);
          dispatch_email_sent();
          log_activities_for_sent(ctx, email_data);
          ctx.on_close();
          record_review_prompt_action();
          show_email_sent_toast(ctx.t("common.email_sent"), true, sent_id);
        } catch (err) {
          drop_reply();
          ctx.set_queued_email_id(null);
          show_toast(
            (err as Error).message ||
              ctx.t("common.failed_to_send_external_email"),
            "error",
          );
          restore_failed_send(ctx, email_data);
        }
      },
    });

    track_queued_reply(ctx, email_id, email_data);
    save_and_close(ctx, email_id, email_data);
    keep_draft_for_tab_send(ctx, email_id, email_data);

    return false;
  } else {
    const sending_toast_id = show_toast(
      ctx.t("common.sending"),
      "info",
      BACKGROUND_SEND_TOAST_MS,
    );

    const restore_message = ctx.message;

    reply_id = crypto.randomUUID();
    track_queued_reply(ctx, reply_id, email_data);
    ctx.reset_form();
    ctx.on_close();
    if (ctx.edit_draft && ctx.on_draft_cleared) {
      ctx.on_draft_cleared();
    }

    try {
      const sent_id = await execute_external_send(external_email_data, true);

      dismiss_toast(sending_toast_id);
      settle_reply(sent_id);
      await ctx.confirm_draft_deleted?.();
      dispatch_email_sent();
      log_activities_for_sent(ctx, email_data);
      record_review_prompt_action();
      show_email_sent_toast(ctx.t("common.email_sent"), false, sent_id);
    } catch (err) {
      drop_reply();
      dismiss_toast(sending_toast_id);
      const msg = (err as Error).message;

      show_toast(
        msg === "pgp_encrypt_failed"
          ? ctx.t("errors.failed_pgp_encrypt")
          : msg || ctx.t("common.failed_to_send_external_email"),
        "error",
      );
      reopen_failed_send(ctx, email_data, restore_message);
    }

    return false;
  }
}

function reopen_failed_send(
  ctx: SendActionContext,
  email_data: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    body: string;
    sender_email?: string;
    expires_at?: string;
    expiry_password?: string;
    attachments?: Attachment[];
  },
  message: string,
) {
  const failed_id = `failed_${Date.now()}`;
  const body = email_data.body || message;

  if (ctx.session_storage_key === MOBILE_COMPOSE_STASH_KEY) {
    write_mobile_compose_stash(
      {
        to_recipients: email_data.to,
        cc_recipients: email_data.cc || [],
        bcc_recipients: email_data.bcc || [],
        subject: email_data.subject,
        message: body,
        expires_at: email_data.expires_at,
        expiry_password: email_data.expiry_password,
        ...ctx.draft_fields,
      },
      ctx.send_owner ?? undefined,
    );
  }

  reopen_undone_send(
    failed_id,
    {
      id: failed_id,
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      scheduled_time: Date.now(),
      total_seconds: 0,
      is_external: true,
      owner_account_id: ctx.send_owner ?? undefined,
    },
    {
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      draft_type: ctx.edit_draft?.draft_type,
      reply_to_id: ctx.edit_draft?.reply_to_id,
      rfc_message_id: ctx.edit_draft?.rfc_message_id,
      forward_from_id: ctx.edit_draft?.forward_from_id,
      expires_at: email_data.expires_at,
      expiry_password: email_data.expiry_password,
      ...ctx.draft_fields,
      attachments: email_data.attachments,
      restore_verbatim: true,
      is_plain_text: ctx.is_plain_text || undefined,
      draft_id: ctx.get_kept_draft?.()?.id,
      draft_version: ctx.get_kept_draft?.()?.version,
    },
  );
}

export async function execute_external_account_email_send(
  ctx: SendActionContext,
  email_data: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    body: string;
    sender_email?: string;
    sender_alias_hash?: string;
    sender_display_name?: string;
    attachments?: Attachment[];
    in_reply_to?: string;
    attach_public_key?: boolean;
  },
): Promise<boolean> {
  if (refused_for_owner(ctx)) return false;
  if (block_if_sending_limited()) return false;

  if (!email_data.sender_alias_hash) {
    show_toast(ctx.t("common.external_account_token_missing"), "error");

    return false;
  }

  const { delay_ms, delay_seconds } = compute_delay(ctx);

  const account_token = email_data.sender_alias_hash;

  const outgoing = await with_outgoing_public_key(email_data);
  const { body: external_body, attachments: external_attachments } =
    prepare_external_account_send(
      email_data.body,
      outgoing.attachments,
      ctx.is_plain_text,
    );

  if (delay_seconds > 0) {
    const email_id = crypto.randomUUID();

    const timeout_id = window.setTimeout(async () => {
      if (!undo_send_manager.begin_tab_timer_send(email_id)) return;
      try {
        const result = await send_via_external_account(
          account_token,
          email_data.to,
          email_data.cc || [],
          email_data.bcc || [],
          email_data.subject,
          external_body,
          external_attachments,
          email_data.in_reply_to,
          ctx.is_plain_text,
          email_data.sender_display_name,
        );

        undo_send_manager.remove(email_id);
        ctx.set_queued_email_id(null);

        if (result.data?.success) {
          await ctx.confirm_draft_deleted?.();
          clear_stash(ctx);
          dispatch_email_sent();
          log_activities_for_sent(ctx, email_data);
          ctx.on_close();
          show_toast(
            ctx.t(external_sent_key(result.data, "common.email_sent")),
            "success",
          );
          record_review_prompt_action();
        } else {
          show_toast(
            result.error || ctx.t("common.failed_to_send_email"),
            "error",
          );
          restore_failed_send(ctx, email_data);
        }
      } catch (err) {
        undo_send_manager.remove(email_id);
        ctx.set_queued_email_id(null);
        show_toast(
          (err as Error).message || ctx.t("common.failed_to_send_via_external"),
          "error",
        );
        restore_failed_send(ctx, email_data);
      }
    }, delay_ms);

    undo_send_manager.add({
      owner_account_id: ctx.send_owner ?? undefined,
      id: email_id,
      to: email_data.to,
      cc: email_data.cc,
      bcc: email_data.bcc,
      subject: email_data.subject,
      body: email_data.body,
      sender_email: email_data.sender_email,
      thread_token: ctx.edit_draft?.thread_token,
      scheduled_time: Date.now() + delay_ms,
      total_seconds: delay_seconds,
      timeout_id,
      is_external: true,
      on_send_immediately: async () => {
        window.clearTimeout(timeout_id);
        try {
          const result = await send_via_external_account(
            account_token,
            email_data.to,
            email_data.cc || [],
            email_data.bcc || [],
            email_data.subject,
            external_body,
            external_attachments,
            email_data.in_reply_to,
            ctx.is_plain_text,
            email_data.sender_display_name,
          );

          ctx.set_queued_email_id(null);

          if (result.data?.success) {
            await ctx.confirm_draft_deleted?.();
            clear_stash(ctx);
            dispatch_email_sent();
            log_activities_for_sent(ctx, email_data);
            ctx.on_close();
            show_toast(
              ctx.t(external_sent_key(result.data, "common.email_sent")),
              "success",
            );
            record_review_prompt_action();
          } else {
            show_toast(
              result.error || ctx.t("common.failed_to_send_email"),
              "error",
            );
            restore_failed_send(ctx, email_data);
          }
        } catch (err) {
          ctx.set_queued_email_id(null);
          show_toast(
            (err as Error).message ||
              ctx.t("common.failed_to_send_via_external"),
            "error",
          );
          restore_failed_send(ctx, email_data);
        }
      },
    });

    save_and_close(ctx, email_id, email_data);
    keep_draft_for_tab_send(ctx, email_id, email_data);

    return false;
  }

  try {
    const result = await send_via_external_account(
      account_token,
      email_data.to,
      email_data.cc || [],
      email_data.bcc || [],
      email_data.subject,
      external_body,
      external_attachments,
      email_data.in_reply_to,
      ctx.is_plain_text,
      email_data.sender_display_name,
    );

    if (!result.data?.success) {
      show_toast(result.error || ctx.t("common.failed_to_send_email"), "error");

      return false;
    }

    play_email_sent_sound();

    show_toast(
      ctx.t(external_sent_key(result.data, "common.email_sent")),
      "success",
    );
    record_review_prompt_action();
    dispatch_email_sent();
    log_activities_for_sent(ctx, email_data);

    ctx.reset_form();
    ctx.on_close();
    if (ctx.edit_draft && ctx.on_draft_cleared) {
      ctx.on_draft_cleared();
    }

    return true;
  } catch (err) {
    show_toast(
      (err as Error).message || ctx.t("common.failed_to_send_via_external"),
      "error",
    );

    return false;
  }
}
