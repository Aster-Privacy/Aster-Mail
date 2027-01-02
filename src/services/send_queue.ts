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
import { priority_request_field } from "@/services/mail_priority";
import type {
  EmailParams,
  QueueCallbacks,
  QueuedEmailInternal,
  QueuedEmail,
  ServerQueueEmailParams,
  ServerQueueCallbacks,
  ServerQueueResult,
} from "./send_queue_types";

import {
  undo_send_manager,
  type PendingSend,
  type QueueEmailOptions,
  type UndoCancelResult,
} from "./undo_send_manager";
import { type QueueEmailRequest } from "./api/undo_send";
import { assert_encryption_setting_known } from "./send_encryption_setting";
import { has_expiry_passed } from "./draft_send_options";
import { assert_expiry_keeps_encryption } from "./expiring_outside_send";
import { array_to_base64 } from "./crypto/envelope";
import { build_sent_encryption_evidence } from "./crypto/sent_encryption_evidence";
import {
  SendError,
  PostQuantumUnavailableError,
  assert_expiry_not_passed,
  create_error,
} from "./send_queue_types";
import {
  assert_required_encryption_keys,
  check_send_readiness_internal,
  execute_send,
  create_sent_envelope,
} from "./send_queue_encryption";
import {
  assert_required_encryption_expiry,
  resolve_client_send_id,
} from "./send_queue_execute";
import {
  build_signed_mime_payload,
  should_attach_signed_mime,
} from "./send_queue_signed_mime";
import {
  server_visible_subject,
  should_obscure_outer_subject,
} from "./pgp_protected_mime";
import {
  build_client_pgp_copies,
  CLIENT_COPY_PLACEHOLDER_BODY,
} from "./client_pgp_copies";
import { resolve_current_user } from "./current_identity";
import {
  classify_recipients,
  is_internal_recipient,
} from "./recipient_classification";
import { is_internal_email } from "./api/keys";
import {
  encrypt_attachments_with_private_bcc,
  encrypt_with_private_bcc,
  learn_own_addresses,
} from "./send_private_bcc";
import {
  account_keys_in_use,
  note_account_keys_reached,
} from "./account_key_standing";
import { attachment_first_contacts } from "./unconfirmed_recipient_keys";
import {
  plan_sealed_attachments,
  wipe_sealed_attachment_plan,
  type SealedAttachmentPlan,
} from "./crypto/attachment_crypto";

import {
  enqueue_action,
  durable_read,
  durable_write,
  durable_remove,
  type SendEmailPayload,
} from "@/native/offline_queue";
import { ignore_error } from "@/lib/ignore_error";
import { prepare_outgoing_html } from "@/lib/outgoing_trailing_blanks";
import { with_sendable_subject } from "@/lib/reply_subject";
import { device_traces_erased } from "@/lib/device_erase_latch";
import { emit_email_sent } from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { show_toast } from "@/components/toast/simple_toast";
import { refuse_send_for_owner } from "@/services/compose_owner";
import { is_sending_limited } from "@/services/sending_state";
import {
  extract_inline_images,
  type Attachment,
} from "@/components/compose/compose_shared_core";
import { format_bytes } from "@/lib/utils";
import { build_subject_bundle } from "@/utils/email_crypto";
import {
  build_sealed_details,
  sealed_sender_name,
} from "@/utils/sealed_message_details";
import { get_active_translations } from "@/lib/i18n/translations";
import { with_outgoing_public_key } from "@/services/public_key_attachment";

export type {
  SendErrorType,
  EncryptionOptions,
  EmailParams,
  QueueCallbacks,
  QueuedEmail,
  ServerQueueEmailParams,
  ServerQueueCallbacks,
  ServerQueueResult,
} from "./send_queue_types";

export { SendError } from "./send_queue_types";

export { execute_external_send } from "./send_queue_encryption";

const SEND_TURN_WAIT_LIMIT_MS = 10 * 60_000;

class SendQueue {
  private queued_emails: QueuedEmailInternal[] = [];
  private send_mutex: Promise<void> = Promise.resolve();
  private error_handler: ((error: SendError) => void) | null = null;

  set_error_handler(handler: (error: SendError) => void): void {
    this.error_handler = handler;
  }

  private report_error(error: SendError): void {
    if (this.error_handler) {
      this.error_handler(error);
    }
  }

  private async with_send_lock(
    operation: () => Promise<void>,
    on_wait_expired: () => void,
  ): Promise<void> {
    let release: () => void;
    const acquire = new Promise<void>((resolve) => {
      release = resolve;
    });

    const previous = this.send_mutex;

    this.send_mutex = previous.then(() => acquire);

    let wait_timer: number | undefined;
    const has_turn = await Promise.race([
      previous.then(() => true),
      new Promise<boolean>((resolve) => {
        wait_timer = window.setTimeout(
          () => resolve(false),
          SEND_TURN_WAIT_LIMIT_MS,
        );
      }),
    ]);

    window.clearTimeout(wait_timer);

    try {
      if (has_turn) {
        await operation();
      } else {
        on_wait_expired();
      }
    } finally {
      release!();
    }
  }

  private fail_send(email: QueuedEmailInternal, error: SendError): void {
    this.report_error(error);
    if (email.callbacks.on_error) {
      email.callbacks.on_error(error);
    }
    email.callbacks.on_cancel();
    show_toast(
      error.message || get_active_translations().common.failed_to_send_email,
      "error",
    );
  }

  private fail_unsent(email: QueuedEmailInternal): void {
    this.fail_send(
      email,
      create_error(
        "send_failed",
        get_active_translations().common.failed_to_send_email,
      ),
    );
  }

  private normalize_error(err: unknown): SendError {
    if (err && typeof err === "object" && "type" in err && "message" in err) {
      return err as SendError;
    }
    if (err instanceof Error) {
      return create_error("send_failed", err.message);
    }

    return create_error(
      "send_failed",
      get_active_translations().common.unexpected_error,
    );
  }

  private refuse_for_owner(email: QueuedEmailInternal): boolean {
    const refusal = owner_refusal_for(email);

    if (!refusal) return false;
    email.callbacks.on_error?.(create_error("send_failed", refusal));
    show_toast(refusal, "info");

    return true;
  }

  private find_and_remove(id: string): QueuedEmailInternal | null {
    const index = this.queued_emails.findIndex((e) => e.id === id);

    if (index === -1) {
      return null;
    }

    return this.queued_emails.splice(index, 1)[0];
  }

  private async process_queued_email(id: string): Promise<void> {
    await this.with_send_lock(
      async () => {
        const current_email = this.find_and_remove(id);

        if (!current_email) {
          return;
        }

        if (this.refuse_for_owner(current_email)) return;

        try {
          const sent_id = await execute_send(current_email);

          invalidate_mail_stats();
          emit_email_sent();
          current_email.callbacks.on_complete(sent_id);
        } catch (err) {
          this.fail_send(current_email, this.normalize_error(err));
        }
      },
      () => {
        const waiting_email = this.find_and_remove(id);

        if (waiting_email) this.fail_unsent(waiting_email);
      },
    );
  }

  queue(email: EmailParams & QueueCallbacks, delay_ms: number): string | null {
    const readiness = check_send_readiness_internal();

    if (readiness.ready === false) {
      if (email.on_error) {
        email.on_error(readiness.error);
      }
      this.report_error(readiness.error);

      return null;
    }

    const owner_refusal = owner_refusal_for(email);

    if (owner_refusal) {
      email.on_error?.(create_error("send_failed", owner_refusal));

      return null;
    }

    const id = crypto.randomUUID();
    const scheduled_time = Date.now() + delay_ms;

    const timeout_id = window.setTimeout(() => {
      this.process_queued_email(id);
    }, delay_ms);

    this.queued_emails.push({
      id,
      to: email.to,
      cc: email.cc,
      bcc: email.bcc,
      subject: email.subject,
      envelope_subject: email.envelope_subject,
      body: email.body,
      thread_id: email.thread_id,
      sender_email: email.sender_email,
      sender_alias_hash: email.sender_alias_hash,
      sender_display_name: email.sender_display_name,
      encryption_options: email.encryption_options,
      recipient_keys: email.recipient_keys,
      expires_at: email.expires_at,
      expiry_password: email.expiry_password,
      secure_external: email.secure_external,
      attachments: email.attachments,
      forward_original_mail_id: email.forward_original_mail_id,
      in_reply_to: email.in_reply_to,
      force_pgp: email.force_pgp,
      pgp_recipients: email.pgp_recipients,
      post_quantum_grant: email.post_quantum_grant,
      client_send_id: email.client_send_id,
      is_plain_text: email.is_plain_text,
      priority: email.priority,
      owner_account_id: email.owner_account_id,
      scheduled_time,
      timeout_id,
      callbacks: {
        on_complete: email.on_complete,
        on_cancel: email.on_cancel,
        on_error: email.on_error,
      },
    });

    return id;
  }

  cancel(id: string): QueuedEmailInternal | null {
    const cancelled = this.find_and_remove(id);

    if (!cancelled) {
      return null;
    }

    window.clearTimeout(cancelled.timeout_id);

    return cancelled;
  }

  async send_now(id: string): Promise<boolean> {
    const current_email = this.find_and_remove(id);

    if (!current_email) {
      return false;
    }

    window.clearTimeout(current_email.timeout_id);

    await this.with_send_lock(
      async () => {
        if (this.refuse_for_owner(current_email)) return;

        try {
          const sent_id = await execute_send(current_email);

          invalidate_mail_stats();
          emit_email_sent();
          current_email.callbacks.on_complete(sent_id);
        } catch (err) {
          this.fail_send(current_email, this.normalize_error(err));
        }
      },
      () => this.fail_unsent(current_email),
    );

    return true;
  }

  get_queued(): QueuedEmailInternal | null {
    return this.queued_emails.length > 0 ? this.queued_emails[0] : null;
  }

  pending_count(): number {
    return this.queued_emails.length;
  }

  flush_all_now(): void {
    const pending = [...this.queued_emails];

    for (const email of pending) {
      window.clearTimeout(email.timeout_id);
      void this.process_queued_email(email.id);
    }
  }
}

export const send_queue = new SendQueue();

export function flush_pending_sends(): void {
  send_queue.flush_all_now();
}

export function pending_send_count(): number {
  return send_queue.pending_count();
}

function install_send_queue_unload_guards(): void {
  if (typeof window === "undefined") return;

  window.addEventListener("pagehide", () => {
    if (device_traces_erased()) return;
    send_queue.flush_all_now();
  });

  window.addEventListener("beforeunload", (event) => {
    if (device_traces_erased()) return;
    if (send_queue.pending_count() === 0) return;

    send_queue.flush_all_now();
    event.preventDefault();
    event.returnValue = "";
  });
}

install_send_queue_unload_guards();

export function check_send_readiness(): { ready: boolean; error?: string } {
  const result = check_send_readiness_internal();

  if (result.ready === false) {
    return { ready: false, error: result.error.message };
  }

  return { ready: true };
}

export function queue_email(
  email: EmailParams & {
    on_complete: (sent_id?: string) => void;
    on_cancel: () => void;
    on_error?: (error: string) => void;
  },
  delay_ms: number,
): string | null {
  const wrapped_error_handler = email.on_error
    ? (err: SendError) => email.on_error!(err.message)
    : undefined;

  return send_queue.queue(
    {
      ...email,
      body: prepare_outgoing_html(email.body),
      on_error: wrapped_error_handler,
    },
    delay_ms,
  );
}

export function cancel_send(id: string): QueuedEmail | null {
  const result = send_queue.cancel(id);

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    to: result.to,
    cc: result.cc,
    bcc: result.bcc,
    subject: result.subject,
    body: result.body,
    scheduled_time: result.scheduled_time,
    timeout_id: result.timeout_id,
    on_complete: result.callbacks.on_complete,
    on_cancel: result.callbacks.on_cancel,
    on_error: result.callbacks.on_error
      ? (msg: string) =>
          result.callbacks.on_error!(create_error("send_failed", msg))
      : undefined,
  };
}

export async function send_now(id: string): Promise<boolean> {
  return send_queue.send_now(id);
}

export function get_queued_email(): QueuedEmail | null {
  const result = send_queue.get_queued();

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    to: result.to,
    cc: result.cc,
    bcc: result.bcc,
    subject: result.subject,
    body: result.body,
    scheduled_time: result.scheduled_time,
    timeout_id: result.timeout_id,
    on_complete: result.callbacks.on_complete,
    on_cancel: result.callbacks.on_cancel,
    on_error: result.callbacks.on_error
      ? (msg: string) =>
          result.callbacks.on_error!(create_error("send_failed", msg))
      : undefined,
  };
}

const UNDO_SEND_MIN_SECONDS = 1;
const UNDO_SEND_MAX_SECONDS = 30;
const UNDO_SEND_DEFAULT_SECONDS = 10;

function clamp_undo_seconds(seconds: number): number {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return UNDO_SEND_DEFAULT_SECONDS;
  }

  return Math.min(
    Math.max(Math.round(seconds), UNDO_SEND_MIN_SECONDS),
    UNDO_SEND_MAX_SECONDS,
  );
}

export function parse_undo_send_period(period: string): number {
  if (!period || typeof period !== "string") {
    return UNDO_SEND_DEFAULT_SECONDS * 1000;
  }

  const match = period.match(/(\d+)\s*second/i);

  if (match) {
    const seconds = clamp_undo_seconds(parseInt(match[1], 10));

    return seconds * 1000;
  }

  return UNDO_SEND_DEFAULT_SECONDS * 1000;
}

export function get_undo_send_delay_ms(
  undo_enabled: boolean | undefined,
  undo_seconds: number | undefined,
  fallback_period?: string,
): number {
  if (undo_enabled === false) {
    return 0;
  }

  if (typeof undo_seconds === "number" && Number.isFinite(undo_seconds)) {
    if (undo_seconds <= 0) {
      return 0;
    }

    return clamp_undo_seconds(undo_seconds) * 1000;
  }

  if (fallback_period) {
    return parse_undo_send_period(fallback_period);
  }

  return UNDO_SEND_DEFAULT_SECONDS * 1000;
}

async function prepare_email_for_server_queue(
  email: ServerQueueEmailParams,
): Promise<{
  request: QueueEmailRequest;
  is_encrypted: boolean;
} | null> {
  const attachment_plans: SealedAttachmentPlan[] = [];

  try {
    return await prepare_email_with_plans(
      await with_outgoing_public_key(with_sendable_subject(email)),
      attachment_plans,
    );
  } finally {
    for (const plan of attachment_plans) {
      wipe_sealed_attachment_plan(plan);
    }
  }
}

async function prepare_email_with_plans(
  email: ServerQueueEmailParams,
  attachment_plans: SealedAttachmentPlan[],
): Promise<{
  request: QueueEmailRequest;
  is_encrypted: boolean;
} | null> {
  const readiness = check_send_readiness_internal();

  if (readiness.ready === false) {
    throw readiness.error;
  }

  assert_expiry_not_passed(email);

  const all_recipients = [
    ...email.to,
    ...(email.cc || []),
    ...(email.bcc || []),
  ];

  await classify_recipients(all_recipients, { require_resolved: true });

  const hosted_recipients = all_recipients.filter(
    (recipient) =>
      !is_internal_email(recipient) && is_internal_recipient(recipient),
  );

  if (email.encryption_options?.require_encryption) {
    const outside_recipients = all_recipients.filter(
      (recipient) => !is_internal_recipient(recipient),
    );

    assert_required_encryption_expiry(email, outside_recipients);
    await assert_required_encryption_keys(
      outside_recipients,
      email.recipient_keys,
    );
  }

  await assert_expiry_keeps_encryption(
    email,
    all_recipients.filter((recipient) => !is_internal_recipient(recipient)),
  );

  const { processed_html: recipient_body, images: inline_images } =
    extract_inline_images(email.body);

  const inline_attachments: Attachment[] = inline_images.map((img) => ({
    id: img.id,
    name: img.filename,
    size: format_bytes(img.data.byteLength),
    size_bytes: img.data.byteLength,
    mime_type: img.mime_type,
    data: img.data,
    content_id: img.cid,
    is_inline: true,
  }));

  const body_for_encryption =
    inline_images.length > 0 ? recipient_body : email.body;
  const all_attachments = [...(email.attachments || []), ...inline_attachments];

  const current_user = await resolve_current_user();

  if (!current_user?.email) {
    throw new SendError(
      get_active_translations().errors.no_authenticated_account,
    );
  }
  const sender_email = email.sender_email || current_user.email;

  const first_contacts =
    all_attachments.length > 0
      ? await attachment_first_contacts(all_recipients, sender_email)
      : undefined;

  const attachment_plan =
    all_attachments.length > 0
      ? await plan_sealed_attachments(all_attachments)
      : null;

  if (attachment_plan) attachment_plans.push(attachment_plan);

  const bundled_body_for_recipient = build_subject_bundle(
    email.subject || "",
    body_for_encryption,
    attachment_plan?.manifest ?? [],
    build_sealed_details({
      from_name: sealed_sender_name(
        email.sender_display_name,
        email.sender_alias_hash,
        current_user.display_name,
      ),
      to: email.to,
      cc: email.cc,
    }),
  );

  const {
    encrypted_body,
    is_encrypted,
    internal_encrypted_body,
    recipient_bodies,
  } = await encrypt_with_private_bcc(
    bundled_body_for_recipient,
    { to: email.to, cc: email.cc, bcc: email.bcc },
    sender_email,
    email.post_quantum_grant,
  );

  const internal_copy_is_encrypted = is_encrypted || !!internal_encrypted_body;

  const outside_recipients = all_recipients.filter(
    (recipient) => !is_internal_recipient(recipient),
  );
  const obscure_subject = should_obscure_outer_subject({
    obscure_subject_preference: email.encryption_options?.obscure_subject,
    secure_external: email.secure_external,
  });
  const client_copies =
    is_encrypted ||
    email.secure_external ||
    email.expires_at ||
    email.expiry_password ||
    outside_recipients.length === 0
      ? undefined
      : await build_client_pgp_copies({
          outside_recipients,
          force_pgp: email.force_pgp,
          pgp_recipients: email.pgp_recipients,
          require_encryption: email.encryption_options?.require_encryption,
          encrypt_by_default: email.encryption_options?.encrypt_emails,
          obscure_subject,
          subject: email.subject || "",
          body: body_for_encryption,
          from: sender_email,
          to: email.to,
          cc: email.cc ?? [],
          bcc: email.bcc ?? [],
          attachments: all_attachments,
          is_plain_text: email.is_plain_text,
        });

  assert_encryption_setting_known({
    outside_recipients,
    client_copies,
    require_encryption: email.encryption_options?.require_encryption,
  });

  const internal_email: QueuedEmailInternal = {
    id: crypto.randomUUID(),
    to: email.to,
    cc: email.cc,
    bcc: email.bcc,
    subject: email.subject,
    envelope_subject: email.envelope_subject,
    body: email.body,
    sender_email: email.sender_email,
    sender_alias_hash: email.sender_alias_hash,
    sender_display_name: email.sender_display_name,
    attachments: email.attachments,
    priority: email.priority,
    scheduled_time: Date.now(),
    timeout_id: 0,
    callbacks: {
      on_complete: () => {},
      on_cancel: () => {},
    },
  };

  const envelope_data = await create_sent_envelope(
    internal_email,
    sender_email,
    build_sent_encryption_evidence({
      all_recipients,
      outside_recipients,
      client_copies,
      internal_copy_is_encrypted,
    }),
    attachment_plan?.manifest,
  );

  let effective_thread_id = email.thread_id;

  if (!effective_thread_id) {
    const random_bytes = crypto.getRandomValues(new Uint8Array(32));

    effective_thread_id = array_to_base64(random_bytes);
  }

  let encrypted_attachments;

  if (all_attachments.length > 0) {
    encrypted_attachments = await encrypt_attachments_with_private_bcc(
      all_attachments,
      { to: email.to, cc: email.cc, bcc: email.bcc },
      internal_copy_is_encrypted,
      client_copies !== undefined,
      attachment_plan?.session_keys,
      sender_email,
      first_contacts,
    );
  }

  if (attachment_plan) wipe_sealed_attachment_plan(attachment_plan);

  const request: QueueEmailRequest = {
    to: email.to,
    cc: email.cc,
    bcc: email.bcc,
    subject: server_visible_subject({
      subject: email.subject,
      is_encrypted,
      has_client_copies: client_copies !== undefined,
      obscure_subject,
    }),
    body: is_encrypted
      ? encrypted_body
      : client_copies
        ? CLIENT_COPY_PLACEHOLDER_BODY
        : body_for_encryption,
    is_e2e_encrypted: is_encrypted,
    internal_encrypted_body,
    ...(internal_copy_is_encrypted && hosted_recipients.length > 0
      ? { hosted_recipients }
      : {}),
    ...(internal_copy_is_encrypted && recipient_bodies
      ? { recipient_bodies }
      : {}),
    encrypted_envelope: envelope_data.encrypted_envelope,
    envelope_nonce: envelope_data.envelope_nonce,
    folder_token: envelope_data.folder_token,
    encrypted_metadata: envelope_data.encrypted_metadata,
    metadata_nonce: envelope_data.metadata_nonce,
    thread_token: effective_thread_id,
    sender_email: email.sender_email,
    sender_alias_hash: email.sender_alias_hash,
    sender_display_name: email.sender_display_name,
    attachments: encrypted_attachments,
    forward_original_mail_id: email.forward_original_mail_id,
    in_reply_to: email.in_reply_to,
    expires_at: email.expires_at,
    force_pgp: email.force_pgp,
    ...(email.pgp_recipients && email.pgp_recipients.length > 0
      ? { pgp_recipients: email.pgp_recipients }
      : {}),
    client_send_id: resolve_client_send_id(email.client_send_id),
    ...(email.is_plain_text ? { plain_text: true } : {}),
    ...priority_request_field(email.priority),
    ...(client_copies ? { external_pgp_bodies: client_copies } : {}),
    primary_only_signing: true,
    obscure_subject,
  };

  if (
    !client_copies &&
    should_attach_signed_mime({
      recipients: all_recipients,
      encrypt_emails: email.encryption_options?.encrypt_emails,
      require_encryption: email.encryption_options?.require_encryption,
      attachments: all_attachments,
      secure_external: email.secure_external,
    })
  ) {
    const signed = await build_signed_mime_payload({
      subject: email.subject || "",
      body: body_for_encryption,
      from: sender_email,
      to: email.to,
      cc: email.cc ?? [],
      bcc: email.bcc ?? [],
      attachments: all_attachments,
      obscure_subject,
      is_plain_text: email.is_plain_text,
    });

    if (signed) {
      request.signed_mime = signed.signed_mime;
      request.signed_mime_signature = signed.signed_mime_signature;
      request.signed_mime_micalg = signed.signed_mime_micalg;
    }
  }

  return { request, is_encrypted };
}

function owner_refusal_for(email: EmailParams): string | null {
  if (email.owner_account_id === undefined) return null;

  return refuse_send_for_owner(email.owner_account_id);
}

function refuse_server_queue_for_owner(
  email: EmailParams,
  callbacks: ServerQueueCallbacks,
): boolean {
  const refusal = owner_refusal_for(email);

  if (!refusal) return false;
  callbacks.on_error?.(refusal);

  return true;
}

export async function queue_email_to_server(
  email: ServerQueueEmailParams,
  delay_seconds: number,
  callbacks: ServerQueueCallbacks = {},
): Promise<ServerQueueResult | null> {
  try {
    if (refuse_server_queue_for_owner(email, callbacks)) return null;

    const prepared = await prepare_email_for_server_queue({
      ...email,
      body: prepare_outgoing_html(email.body),
    });

    if (!prepared) {
      return null;
    }

    if (refuse_server_queue_for_owner(email, callbacks)) return null;

    prepared.request.delay_seconds = delay_seconds;

    const delay = delay_seconds;
    const options: QueueEmailOptions = {
      rebuild_after_self_copy: async (addresses) => {
        const learned = await learn_own_addresses(
          addresses,
          email.sender_email || "",
        );

        if (learned === 0) return null;

        const rebuilt = await prepare_email_for_server_queue({
          ...email,
          body: prepare_outgoing_html(email.body),
        });

        if (!rebuilt) return null;
        rebuilt.request.delay_seconds = delay;

        return rebuilt.request;
      },
      on_sent: (sent_id?: string) => {
        invalidate_mail_stats();
        callbacks.on_sent?.(sent_id);
      },
      on_cancelled: callbacks.on_cancelled,
      on_error: callbacks.on_error,
    };

    assert_expiry_not_passed(email, delay);

    const keys_in_use = await account_keys_in_use([
      ...email.to,
      ...(email.cc ?? []),
      ...(email.bcc ?? []),
    ]);
    const pending_send = await undo_send_manager.queue_email(
      prepared.request,
      options,
    );

    if (!pending_send) {
      return null;
    }

    await note_account_keys_reached(keys_in_use);

    return {
      queue_id: pending_send.queue_id,
      pending_send,
    };
  } catch (err) {
    if (err instanceof PostQuantumUnavailableError) {
      throw err;
    }

    const error = err as SendError;

    if (error instanceof SendError && error.code) {
      callbacks.on_error_code?.(error.code);
    }
    callbacks.on_error?.(
      error.message || get_active_translations().errors.failed_queue_email,
    );

    return null;
  }
}

export async function cancel_server_queued_email(
  queue_id: string,
): Promise<boolean> {
  return undo_send_manager.cancel_send(queue_id);
}

export async function cancel_server_queued_email_with_reason(
  queue_id: string,
): Promise<UndoCancelResult> {
  return undo_send_manager.cancel_send_with_reason(queue_id);
}

export async function send_server_queued_immediately(
  queue_id: string,
): Promise<boolean> {
  const result = await undo_send_manager.send_immediately(queue_id);

  if (result) {
    invalidate_mail_stats();
  }

  return result;
}

export function get_server_pending_sends(): PendingSend[] {
  return undo_send_manager.get_pending_sends();
}

export function subscribe_to_server_sends(
  listener: (sends: PendingSend[]) => void,
): () => void {
  return undo_send_manager.subscribe(listener);
}

export function get_server_send_time_remaining(queue_id: string): number {
  return undo_send_manager.get_time_remaining(queue_id);
}

export function get_server_send_time_remaining_seconds(
  queue_id: string,
): number {
  return undo_send_manager.get_time_remaining_seconds(queue_id);
}

export function can_cancel_server_send(queue_id: string): boolean {
  return undo_send_manager.can_cancel(queue_id);
}

const FALLBACK_STORE_KEY = "aster_fallback_undo_sends";

interface PersistedFallbackSend {
  queue_id: string;
  scheduled_time: number;
  payload: SendEmailPayload;
}

async function build_fallback_payload(
  email: ServerQueueEmailParams,
): Promise<SendEmailPayload> {
  const attachments = (email.attachments || []).map((attachment) => ({
    name: attachment.name,
    data: array_to_base64(new Uint8Array(attachment.data)),
    type: attachment.mime_type,
  }));

  return {
    to: email.to,
    cc: email.cc,
    bcc: email.bcc,
    subject: email.subject,
    body: email.body,
    in_reply_to: email.in_reply_to,
    sender_email: email.sender_email,
    sender_alias_hash: email.sender_alias_hash,
    sender_display_name: email.sender_display_name,
    expires_at: email.expires_at,
    expiry_password: email.expiry_password,
    secure_external: email.secure_external,
    force_pgp: email.force_pgp,
    pgp_recipients: email.pgp_recipients,
    attachments: attachments.length > 0 ? attachments : undefined,
  };
}

async function read_fallback_store(): Promise<PersistedFallbackSend[]> {
  try {
    const raw = await durable_read(FALLBACK_STORE_KEY);

    if (!raw) return [];

    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function write_fallback_store(
  records: PersistedFallbackSend[],
): Promise<void> {
  if (records.length === 0) {
    await durable_remove(FALLBACK_STORE_KEY);

    return;
  }

  await durable_write(FALLBACK_STORE_KEY, JSON.stringify(records));
}

async function persist_fallback_send(
  queue_id: string,
  email: ServerQueueEmailParams,
  scheduled_time: number,
): Promise<void> {
  const payload = await build_fallback_payload(email);
  const records = await read_fallback_store();
  const filtered = records.filter((record) => record.queue_id !== queue_id);

  filtered.push({ queue_id, scheduled_time, payload });
  await write_fallback_store(filtered);
}

async function remove_fallback_send(queue_id: string): Promise<void> {
  const records = await read_fallback_store();

  await write_fallback_store(
    records.filter((record) => record.queue_id !== queue_id),
  );
}

export async function recover_fallback_sends(): Promise<void> {
  const records = await read_fallback_store();

  for (const record of records) {
    try {
      await enqueue_action("send_email", record.payload, record.queue_id);
      await remove_fallback_send(record.queue_id);
    } catch (caught) {
      ignore_error("send_queue:recover_fallback_sends", caught);
    }
  }
}

export async function send_email_with_undo(
  email: ServerQueueEmailParams & ServerQueueCallbacks,
  delay_seconds: number,
  use_server_queue: boolean = true,
): Promise<{ queue_id: string; is_server_queued: boolean } | null> {
  if (use_server_queue) {
    const result = await queue_email_to_server(email, delay_seconds, {
      on_sent: email.on_sent,
      on_cancelled: email.on_cancelled,
      on_error: email.on_error,
    });

    if (result) {
      return {
        queue_id: result.queue_id,
        is_server_queued: true,
      };
    }

    if (is_sending_limited() || has_expiry_passed(email.expires_at)) {
      return null;
    }
  }

  const delay_ms = delay_seconds * 1000;
  let queue_id: string | null = null;

  queue_id = queue_email(
    {
      ...email,
      on_complete: (sent_id?: string) => {
        if (queue_id) {
          void remove_fallback_send(queue_id);
        }
        email.on_sent?.(sent_id);
      },
      on_cancel: () => {
        if (queue_id) {
          void remove_fallback_send(queue_id);
        }
        email.on_cancelled?.();
      },
      on_error: email.on_error,
    },
    delay_ms,
  );

  if (!queue_id) {
    return null;
  }

  await persist_fallback_send(queue_id, email, Date.now() + delay_ms);

  return {
    queue_id,
    is_server_queued: false,
  };
}

export async function cancel_email_with_undo(
  queue_id: string,
  is_server_queued: boolean,
): Promise<boolean> {
  if (is_server_queued) {
    return cancel_server_queued_email(queue_id);
  }

  const result = cancel_send(queue_id);

  return result !== null;
}

export async function send_email_immediately_with_undo(
  queue_id: string,
  is_server_queued: boolean,
): Promise<void> {
  if (is_server_queued) {
    await send_server_queued_immediately(queue_id);

    return;
  }

  await send_now(queue_id);
}

export { undo_send_manager };

export type { PendingSend, QueueEmailOptions };
