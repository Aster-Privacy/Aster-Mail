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
import {
  queue_email,
  queue_email_to_server,
  cancel_send,
  send_now,
  cancel_server_queued_email_with_reason,
  send_server_queued_immediately,
} from "./send_queue";
import type { UndoCancelResult } from "./undo_send_manager";
import { get_or_create_thread_token } from "./thread_service";
import {
  ensure_external_key_trust,
  settle_recipient_routes,
} from "./key_trust_consent";
import { carries_files } from "./outgoing_files";
import {
  describe_consent_block,
  ensure_post_quantum_consent,
} from "./post_quantum_consent";
import { check_reply_send } from "./reply_send_gate";
import { is_internal_recipient } from "./recipient_classification";
import {
  copy_recipient_lock_scope,
  hosted_recipients_shown_locked,
  type RecipientLockScope,
} from "./recipient_lock_state";
import { collect_settled_pgp_recipients } from "./settled_recipient_locks";
import { get_cached_preferences } from "./api/preferences";
import type { EncryptionOptions } from "./send_queue_types";

import { get_aster_footer } from "@/components/compose/compose_shared_core";
import { sanitize_outgoing_html } from "@/lib/html_sanitizer";
import { get_active_translations } from "@/lib/i18n/translations";
import { refuse_send_for_owner } from "@/services/compose_owner";
import {
  block_if_sending_limited,
  sending_limited_message,
} from "@/services/sending_state";
import { resolve_reply_prefix } from "@/lib/reply_defaults";
import { ignore_error } from "@/lib/ignore_error";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { hold_lane_arms } from "@/services/crypto/ratchet_verification_status";
import { same_address_ignoring_dots } from "@/utils/address_dots";
import {
  build_reply_subject as build_reply_subject_value,
  clamp_subject,
  strip_reply_prefix,
} from "@/lib/reply_subject";

export type MailActionType = "reply" | "reply_all" | "forward";

export interface OriginalEmail {
  sender_email: string;
  sender_name: string;
  subject: string;
  body: string;
  timestamp: string;
  cc?: string[];
  to?: string[];
}

export interface ReplyParams {
  original: OriginalEmail;
  subject?: string;
  message: string;
  reply_all?: boolean;
  to_recipients?: string[];
  cc_recipients?: string[];
  bcc_recipients?: string[];
  own_addresses?: string[];
  thread_token?: string;
  original_email_id?: string;
  expires_at?: string;
  force_pgp?: true;
  sender_email?: string;
  sender_alias_hash?: string;
  sender_display_name?: string;
  in_reply_to?: string;
  attachments?: import("@/components/compose/compose_shared").Attachment[];
  require_encryption?: boolean;
  is_plain_text?: boolean;
  priority?: OutgoingPriority;
  attach_public_key?: boolean;
  lock_scope?: RecipientLockScope | null;
  shown_locked?: string[];
  owner_account_id?: string | null;
}

export interface ForwardParams {
  original: OriginalEmail;
  recipients: string[];
  cc_recipients?: string[];
  bcc_recipients?: string[];
  message: string;
  prebuilt_content?: string;
  badge_html?: string;
  expires_at?: string;
  sender_email?: string;
  sender_alias_hash?: string;
  sender_display_name?: string;
  attachments?: import("@/components/compose/compose_shared").Attachment[];
  forward_original_mail_id?: string;
  require_encryption?: boolean;
  is_plain_text?: boolean;
  priority?: OutgoingPriority;
  attach_public_key?: boolean;
  lock_scope?: RecipientLockScope | null;
  owner_account_id?: string | null;
}

export interface MailActionResult {
  success: boolean;
  queued_id?: string;
  thread_token?: string;
  error?: string;
  is_server_queued?: boolean;
  owner_refused?: boolean;
}

export interface MailActionCallbacks {
  on_complete: (sent_id?: string) => void;
  on_cancel: () => void;
  on_error?: (error: string) => void;
  on_dispatch?: (thread_token: string | undefined) => void;
  lane_viewer?: string;
}

async function with_lane_arm_hold(
  callbacks: MailActionCallbacks,
  run: (held: MailActionCallbacks) => Promise<MailActionResult>,
): Promise<MailActionResult> {
  const release = hold_lane_arms(callbacks.lane_viewer);
  const on_error = callbacks.on_error;
  const held: MailActionCallbacks = {
    ...callbacks,
    on_complete: (sent_id?: string) => {
      release();
      callbacks.on_complete(sent_id);
    },
    on_cancel: () => {
      release();
      callbacks.on_cancel();
    },
    on_error: (error: string) => {
      release();
      on_error?.(error);
    },
  };
  let seals_later = false;

  try {
    const result = await run(held);

    seals_later =
      result.success && !!result.queued_id && !result.is_server_queued;

    return result;
  } finally {
    if (!seals_later) release();
  }
}

function build_reply_subject(original_subject: string): string {
  return build_reply_subject_value(
    original_subject,
    resolve_reply_prefix(get_active_translations().mail.reply_subject_prefix),
  );
}

function normalize_address(value: string): string {
  return value.toLowerCase().trim();
}

export function build_reply_recipients(
  params: ReplyParams,
  current_user_email: string,
): { to: string[]; cc: string[] } {
  if (params.to_recipients) {
    return {
      to: params.to_recipients,
      cc: params.cc_recipients ?? [],
    };
  }

  const own_addresses = new Set(
    [current_user_email, ...(params.own_addresses ?? [])]
      .filter(Boolean)
      .map(normalize_address),
  );

  const is_own = (address: string): boolean =>
    own_addresses.has(normalize_address(address)) ||
    same_address_ignoring_dots(address, current_user_email);

  const sender_is_self = is_own(params.original.sender_email);

  const primary_recipient = sender_is_self
    ? (params.original.to?.[0] ?? params.original.sender_email)
    : params.original.sender_email;

  const to: string[] = [primary_recipient];
  const cc: string[] = [];
  const seen = new Set([normalize_address(primary_recipient)]);

  if (params.reply_all) {
    for (const addr of params.original.to ?? []) {
      const normalized = normalize_address(addr);

      if (!normalized || is_own(addr) || seen.has(normalized)) {
        continue;
      }

      seen.add(normalized);
      to.push(addr);
    }

    for (const addr of params.original.cc ?? []) {
      const normalized = normalize_address(addr);

      if (!normalized || is_own(addr) || seen.has(normalized)) {
        continue;
      }

      seen.add(normalized);
      cc.push(addr);
    }
  }

  return { to, cc };
}

function requires_encryption(explicit: boolean | undefined): boolean {
  return explicit ?? get_cached_preferences()?.require_encryption === true;
}

function reply_encryption_options(
  explicit: boolean | undefined,
): EncryptionOptions {
  const preferences = get_cached_preferences();
  const use_pgp = preferences?.encrypt_emails === true;
  const require_encryption = requires_encryption(explicit);

  return {
    auto_discover_keys: use_pgp || require_encryption,
    encrypt_emails: use_pgp,
    require_encryption,
    obscure_subject: preferences?.obscure_subject_when_encrypted === true,
  };
}

async function locked_outside_recipients(
  lock_scope: RecipientLockScope | null | undefined,
  recipients: string[],
  shown_locked: string[],
  pgp_override: boolean | null = null,
): Promise<string[]> {
  if (get_cached_preferences()?.show_encryption_indicators === false) {
    return [];
  }

  return collect_settled_pgp_recipients({
    lock_scope,
    recipients,
    shown_locked,
    pgp_override,
  });
}

function expiry_leaves_readable(
  expires_at: string | undefined,
  require_encryption: boolean | undefined,
  recipients: string[],
  pgp_recipients: string[],
): boolean {
  if (!expires_at) return false;
  if (pgp_recipients.length > 0) return true;

  return (
    requires_encryption(require_encryption) &&
    recipients.some((r) => !is_internal_recipient(r))
  );
}

async function blocked_by_send_policy(
  recipients: string[],
  require_encryption: boolean | undefined,
  callbacks: MailActionCallbacks,
): Promise<MailActionResult | null> {
  const error = await check_reply_send(
    recipients,
    requires_encryption(require_encryption),
  );

  if (!error) return null;

  callbacks.on_error?.(error);

  return { success: false, error };
}

async function blocked_by_consent(
  ask: (recipients: string[]) => Promise<boolean>,
  recipients: string[],
  callbacks: MailActionCallbacks,
): Promise<MailActionResult | null> {
  try {
    if (await ask(recipients)) return null;
  } catch (err) {
    const error =
      err instanceof Error
        ? err.message
        : get_active_translations().errors.key_trust_check_failed;

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  callbacks.on_cancel?.();

  return { success: false };
}

export function server_queue_seconds(
  recipients: string[],
  delay_seconds: number,
  pgp_recipients: string[] = [],
): number {
  if (delay_seconds > 0) return delay_seconds;
  if (pgp_recipients.length > 0) return 1;

  return recipients.some((r) => !is_internal_recipient(r)) ? 1 : 0;
}

function refused_for_owner(
  owner_account_id: string | null | undefined,
  callbacks: MailActionCallbacks,
): MailActionResult | null {
  if (owner_account_id === undefined) return null;

  const error = refuse_send_for_owner(owner_account_id);

  if (!error) return null;
  callbacks.on_error?.(error);

  return { success: false, error, owner_refused: true };
}

function track_queue_errors(callbacks: MailActionCallbacks) {
  const reported: { error?: string } = {};

  return {
    on_error: (error: string) => {
      reported.error = error;
      callbacks.on_error?.(error);
    },
    fail: (fallback: string): MailActionResult => {
      if (reported.error !== undefined) {
        return { success: false, error: reported.error || fallback };
      }

      callbacks.on_error?.(fallback);

      return { success: false, error: fallback };
    },
  };
}

export function send_reply(
  params: ReplyParams,
  callbacks: MailActionCallbacks,
  undo_send_delay_ms: number = 0,
): Promise<MailActionResult> {
  return with_lane_arm_hold(callbacks, (held) =>
    dispatch_reply(params, held, undo_send_delay_ms),
  );
}

async function dispatch_reply(
  params: ReplyParams,
  callbacks: MailActionCallbacks,
  undo_send_delay_ms: number,
): Promise<MailActionResult> {
  const locks_at_start = copy_recipient_lock_scope(params.lock_scope);
  const refused_at_start = refused_for_owner(
    params.owner_account_id,
    callbacks,
  );

  if (refused_at_start) return refused_at_start;

  if (block_if_sending_limited()) {
    const error = sending_limited_message();

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  const { resolve_current_user } = await import("./current_identity");
  const current_user = await resolve_current_user();

  if (!current_user?.email) {
    const error = get_active_translations().errors.no_active_account;

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  const current_user_email = current_user.email;
  const { to: recipients, cc: cc_recipients } = build_reply_recipients(
    params,
    current_user_email,
  );

  if (recipients.length === 0) {
    const error = get_active_translations().errors.no_recipients;

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  const cc = cc_recipients.length > 0 ? cc_recipients : undefined;
  const bcc = params.bcc_recipients?.length ? params.bcc_recipients : undefined;
  const edited_subject =
    params.subject === undefined ? undefined : clamp_subject(params.subject);
  const subject =
    edited_subject ?? build_reply_subject(params.original.subject);
  const base_subject = strip_reply_prefix(
    edited_subject ?? params.original.subject,
    get_active_translations().mail.reply_subject_prefix,
  );
  const delay_seconds = Math.max(0, undo_send_delay_ms) / 1000;

  let thread_token = params.thread_token;

  if (params.original_email_id) {
    const resolved_token = await get_or_create_thread_token(
      params.original_email_id,
      params.thread_token,
    );

    if (resolved_token) {
      thread_token = resolved_token;
    }
  }

  const reply_recipients = [...recipients, ...(cc ?? []), ...(bcc ?? [])];
  const reply_shown_locked =
    params.shown_locked ??
    hosted_recipients_shown_locked(locks_at_start, reply_recipients, null);
  const reply_unrouted = await blocked_by_consent(
    settle_recipient_routes,
    reply_recipients,
    callbacks,
  );

  if (reply_unrouted) return reply_unrouted;

  const reply_blocked = await blocked_by_send_policy(
    reply_recipients,
    params.require_encryption,
    callbacks,
  );

  if (reply_blocked) return reply_blocked;

  const reply_untrusted = await blocked_by_consent(
    ensure_external_key_trust,
    reply_recipients,
    callbacks,
  );

  if (reply_untrusted) return reply_untrusted;

  const consent = await ensure_post_quantum_consent(
    reply_recipients,
    params.sender_email || current_user_email,
    {
      has_attachments: carries_files({
        body: params.message,
        attachments: params.attachments,
        attach_public_key: params.attach_public_key,
      }),
    },
  );

  if (!consent.proceed) {
    if (consent.blocked_by) {
      const message =
        consent.message ?? describe_consent_block(consent.blocked_by);

      callbacks.on_error?.(message);

      return { success: false, error: message };
    }

    callbacks.on_cancel?.();

    return { success: false };
  }

  const pgp_recipients = await locked_outside_recipients(
    params.lock_scope,
    reply_recipients,
    reply_shown_locked,
    params.force_pgp ?? null,
  );

  if (
    expiry_leaves_readable(
      params.expires_at,
      params.require_encryption,
      reply_recipients,
      pgp_recipients,
    )
  ) {
    const message = get_active_translations().common.expiry_no_pgp;

    callbacks.on_error?.(message);

    return { success: false, error: message };
  }

  const refused_before_send = refused_for_owner(
    params.owner_account_id,
    callbacks,
  );

  if (refused_before_send) return refused_before_send;

  callbacks.on_dispatch?.(thread_token);

  const reply_queue_seconds = server_queue_seconds(
    [...recipients, ...(cc ?? []), ...(bcc ?? [])],
    delay_seconds,
    pgp_recipients,
  );

  if (reply_queue_seconds > 0) {
    const queue_errors = track_queue_errors(callbacks);
    const result = await queue_email_to_server(
      {
        to: recipients,
        post_quantum_grant: consent.post_quantum_grant,
        cc,
        bcc,
        subject,
        envelope_subject: base_subject,
        body: params.message,
        thread_id: thread_token,
        in_reply_to: params.in_reply_to,
        ...(params.force_pgp ? { force_pgp: true } : {}),
        expires_at: params.expires_at,
        sender_email: params.sender_email,
        sender_alias_hash: params.sender_alias_hash,
        sender_display_name: params.sender_display_name,
        attachments: params.attachments,
        attach_public_key: params.attach_public_key,
        encryption_options: reply_encryption_options(params.require_encryption),
        pgp_recipients,
        is_plain_text: params.is_plain_text,
        priority: params.priority,
        owner_account_id: params.owner_account_id,
      },
      reply_queue_seconds,
      {
        on_sent: callbacks.on_complete,
        on_cancelled: callbacks.on_cancel,
        on_error: queue_errors.on_error,
      },
    );

    if (!result) {
      return queue_errors.fail(
        get_active_translations().errors.failed_queue_reply,
      );
    }

    return {
      success: true,
      queued_id: result.queue_id,
      thread_token,
      is_server_queued: true,
    };
  }

  const queued_id = queue_email(
    {
      to: recipients,
      cc,
      bcc,
      post_quantum_grant: consent.post_quantum_grant,
      subject,
      envelope_subject: base_subject,
      body: params.message,
      thread_id: thread_token,
      in_reply_to: params.in_reply_to,
      ...(params.force_pgp ? { force_pgp: true } : {}),
      expires_at: params.expires_at,
      sender_email: params.sender_email,
      sender_alias_hash: params.sender_alias_hash,
      sender_display_name: params.sender_display_name,
      attachments: params.attachments,
      attach_public_key: params.attach_public_key,
      encryption_options: reply_encryption_options(params.require_encryption),
      pgp_recipients,
      is_plain_text: params.is_plain_text,
      priority: params.priority,
      owner_account_id: params.owner_account_id,
      on_complete: callbacks.on_complete,
      on_cancel: callbacks.on_cancel,
      on_error: callbacks.on_error,
    },
    0,
  );

  if (!queued_id) {
    const error = get_active_translations().errors.failed_queue_reply;

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  return { success: true, queued_id, thread_token };
}

export function send_forward(
  params: ForwardParams,
  callbacks: MailActionCallbacks,
  undo_send_delay_ms: number = 0,
  show_aster_branding: boolean = true,
): Promise<MailActionResult> {
  return with_lane_arm_hold(callbacks, (held) =>
    dispatch_forward(params, held, undo_send_delay_ms, show_aster_branding),
  );
}

async function dispatch_forward(
  params: ForwardParams,
  callbacks: MailActionCallbacks,
  undo_send_delay_ms: number,
  show_aster_branding: boolean,
): Promise<MailActionResult> {
  const refused_at_start = refused_for_owner(
    params.owner_account_id,
    callbacks,
  );

  if (refused_at_start) return refused_at_start;

  if (block_if_sending_limited()) {
    const error = sending_limited_message();

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  if (params.recipients.length === 0) {
    const error = get_active_translations().errors.no_recipients;

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  const subject = params.original.subject
    .trim()
    .startsWith(get_active_translations().mail.forward_subject_prefix)
    ? params.original.subject
    : `${get_active_translations().mail.forward_subject_prefix} ${params.original.subject}`;

  const safe_name = (
    safe_sender_name(
      params.original.sender_name,
      params.original.sender_email,
    ) || params.original.sender_email
  )
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const safe_email = params.original.sender_email
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const safe_subject = params.original.subject
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const forwarded_header = params.prebuilt_content
    ? sanitize_outgoing_html(params.prebuilt_content)
    : `${get_active_translations().common.forwarded_message_header}<br>` +
      `${get_active_translations().common.from_label} ${safe_name} &lt;${safe_email}&gt;<br>` +
      `${get_active_translations().common.date_label} ${params.original.timestamp}<br>` +
      `${get_active_translations().common.subject_label} ${safe_subject}<br><br>` +
      sanitize_outgoing_html(params.original.body);

  const badge_block = params.badge_html ?? "";
  const full_body = params.message
    ? `${params.message}<br><br>${forwarded_header}${badge_block}${get_aster_footer(undefined, show_aster_branding)}`
    : `${forwarded_header}${badge_block}${get_aster_footer(undefined, show_aster_branding)}`;

  const delay_seconds = Math.max(0, undo_send_delay_ms) / 1000;

  const forward_recipients = [
    ...params.recipients,
    ...(params.cc_recipients ?? []),
    ...(params.bcc_recipients ?? []),
  ];
  const forward_shown_locked = hosted_recipients_shown_locked(
    params.lock_scope,
    forward_recipients,
    null,
  );
  const forward_unrouted = await blocked_by_consent(
    settle_recipient_routes,
    forward_recipients,
    callbacks,
  );

  if (forward_unrouted) return forward_unrouted;

  const forward_blocked = await blocked_by_send_policy(
    forward_recipients,
    params.require_encryption,
    callbacks,
  );

  if (forward_blocked) return forward_blocked;

  const forward_untrusted = await blocked_by_consent(
    ensure_external_key_trust,
    forward_recipients,
    callbacks,
  );

  if (forward_untrusted) return forward_untrusted;

  const { resolve_sending_address } = await import("./sending_address");
  const consent = await ensure_post_quantum_consent(
    forward_recipients,
    await resolve_sending_address(params.sender_email),
    {
      has_attachments: carries_files({
        body: full_body,
        attachments: params.attachments,
        attach_public_key: params.attach_public_key,
      }),
    },
  );

  if (!consent.proceed) {
    if (consent.blocked_by) {
      const message =
        consent.message ?? describe_consent_block(consent.blocked_by);

      callbacks.on_error?.(message);

      return { success: false, error: message };
    }

    callbacks.on_cancel?.();

    return { success: false };
  }

  const pgp_recipients = await locked_outside_recipients(
    params.lock_scope,
    forward_recipients,
    forward_shown_locked,
  );

  if (
    expiry_leaves_readable(
      params.expires_at,
      params.require_encryption,
      forward_recipients,
      pgp_recipients,
    )
  ) {
    const message = get_active_translations().common.expiry_no_pgp;

    callbacks.on_error?.(message);

    return { success: false, error: message };
  }

  const refused_before_send = refused_for_owner(
    params.owner_account_id,
    callbacks,
  );

  if (refused_before_send) return refused_before_send;

  const forward_queue_seconds = server_queue_seconds(
    [
      ...params.recipients,
      ...(params.cc_recipients ?? []),
      ...(params.bcc_recipients ?? []),
    ],
    delay_seconds,
    pgp_recipients,
  );

  if (forward_queue_seconds > 0) {
    const queue_errors = track_queue_errors(callbacks);
    const result = await queue_email_to_server(
      {
        to: params.recipients,
        post_quantum_grant: consent.post_quantum_grant,
        cc: params.cc_recipients,
        bcc: params.bcc_recipients,
        subject,
        envelope_subject: params.original.subject,
        body: full_body,
        expires_at: params.expires_at,
        sender_email: params.sender_email,
        sender_alias_hash: params.sender_alias_hash,
        sender_display_name: params.sender_display_name,
        attachments: params.attachments,
        attach_public_key: params.attach_public_key,
        forward_original_mail_id: params.forward_original_mail_id,
        encryption_options: reply_encryption_options(params.require_encryption),
        pgp_recipients,
        is_plain_text: params.is_plain_text,
        priority: params.priority,
        owner_account_id: params.owner_account_id,
      },
      forward_queue_seconds,
      {
        on_sent: callbacks.on_complete,
        on_cancelled: callbacks.on_cancel,
        on_error: queue_errors.on_error,
      },
    );

    if (!result) {
      return queue_errors.fail(
        get_active_translations().errors.failed_queue_forward,
      );
    }

    return {
      success: true,
      queued_id: result.queue_id,
      is_server_queued: true,
    };
  }

  const queued_id = queue_email(
    {
      to: params.recipients,
      post_quantum_grant: consent.post_quantum_grant,
      cc: params.cc_recipients,
      bcc: params.bcc_recipients,
      subject,
      envelope_subject: params.original.subject,
      body: full_body,
      expires_at: params.expires_at,
      sender_email: params.sender_email,
      sender_alias_hash: params.sender_alias_hash,
      sender_display_name: params.sender_display_name,
      attachments: params.attachments,
      attach_public_key: params.attach_public_key,
      forward_original_mail_id: params.forward_original_mail_id,
      encryption_options: reply_encryption_options(params.require_encryption),
      pgp_recipients,
      is_plain_text: params.is_plain_text,
      priority: params.priority,
      owner_account_id: params.owner_account_id,
      on_complete: callbacks.on_complete,
      on_cancel: callbacks.on_cancel,
      on_error: callbacks.on_error,
    },
    0,
  );

  if (!queued_id) {
    const error = get_active_translations().errors.failed_queue_forward;

    callbacks.on_error?.(error);

    return { success: false, error };
  }

  return { success: true, queued_id };
}

export async function cancel_mail_action(
  queued_id: string,
): Promise<UndoCancelResult> {
  if (cancel_send(queued_id) !== null) {
    return "cancelled";
  }

  try {
    return await cancel_server_queued_email_with_reason(queued_id);
  } catch (caught) {
    ignore_error("services/mail_actions:cancel_mail_action", caught);

    return "failed";
  }
}

export async function send_mail_now(queued_id: string): Promise<void> {
  const sent_locally = await send_now(queued_id).catch(() => false);

  if (sent_locally) {
    return;
  }

  await send_server_queued_immediately(queued_id).catch((caught) =>
    ignore_error("services/mail_actions:send_mail_now", caught),
  );
}
