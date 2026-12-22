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
import { api_client, type ApiResponse } from "./client";
import { is_session_failure, with_session_recovery } from "./session_recovery";

import {
  block_if_sending_limited,
  sending_limited_response,
} from "@/services/sending_state";
import { upload_timeout_ms } from "./upload_timeout";
import { with_send_verification } from "./send_verification";

import { get_active_translations } from "@/lib/i18n/translations";

export interface AttachmentRef {
  id: string;
  filename: string;
  content_type: string;
  size: number;
}

export interface QueueEmailRequest {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  delay_seconds?: number;
  is_e2e_encrypted?: boolean;
  internal_encrypted_body?: string;
  hosted_recipients?: string[];
  recipient_bodies?: Record<string, string>;
  encrypted_envelope?: string;
  envelope_nonce?: string;
  folder_token?: string;
  encrypted_metadata?: string;
  metadata_nonce?: string;
  attachment_ids?: string[];
  attachments?: Array<{
    encrypted_data: string;
    data_nonce: string;
    sender_encrypted_meta: string;
    sender_meta_nonce: string;
    recipient_encrypted_meta?: string;
    recipient_metas?: Record<string, string>;
    size_bytes: number;
  }>;
  thread_token?: string;
  reply_to_id?: string;
  sender_email?: string;
  sender_alias_hash?: string;
  sender_display_name?: string;
  forward_original_mail_id?: string;
  in_reply_to?: string;
  expires_at?: string;
  force_pgp?: boolean;
  pgp_recipients?: string[];
  signed_mime?: string;
  signed_mime_signature?: string;
  signed_mime_micalg?: string;
  external_pgp_bodies?: Record<string, string>;
  primary_only_signing?: boolean;
  client_send_id?: string;
  plain_text?: boolean;
  priority?: OutgoingPriority;
  obscure_subject?: boolean;
}

export interface QueueEmailResponse {
  queue_id: string;
  scheduled_send_time: string;
  can_cancel_until: string;
  delay_seconds: number;
}

export interface QueuedEmailStatus {
  queue_id: string;
  status: "pending" | "sending" | "sent" | "cancelled" | "failed";
  scheduled_send_time: string;
  can_cancel_until: string;
  recipient_count: number;
  subject_preview?: string;
  created_at: string;
  error_message?: string;
  failure_reason?: string;
  mail_item_id?: string;
}

export interface PendingEmailsResponse {
  emails: QueuedEmailStatus[];
  total_count: number;
}

function queue_payload_bytes(request: QueueEmailRequest): number {
  const attachment_bytes = (request.attachments ?? []).reduce(
    (total, attachment) => total + attachment.encrypted_data.length,
    0,
  );

  return (
    attachment_bytes +
    request.body.length +
    (request.internal_encrypted_body?.length ?? 0) +
    (request.encrypted_envelope?.length ?? 0) +
    (request.signed_mime?.length ?? 0)
  );
}

export async function queue_email(
  request: QueueEmailRequest,
): Promise<ApiResponse<QueueEmailResponse>> {
  const timeout = upload_timeout_ms(queue_payload_bytes(request));
  const response = await with_send_verification((captcha_token) =>
    with_session_recovery(() =>
      api_client.post<QueueEmailResponse>(
        "/mail/v1/undo_send/queue",
        { ...request, captcha_token },
        { timeout },
      ),
    ),
  );

  if (is_session_failure(response)) {
    return {
      ...response,
      error: get_active_translations().errors.session_expired_send,
    };
  }

  return response;
}

export async function cancel_email(
  queue_id: string,
): Promise<ApiResponse<{ success: boolean }>> {
  return api_client.delete<{ success: boolean }>(
    `/mail/v1/undo_send/${queue_id}`,
  );
}

export async function get_queued_email_status(
  queue_id: string,
): Promise<ApiResponse<QueuedEmailStatus>> {
  return api_client.get<QueuedEmailStatus>(
    `/mail/v1/undo_send/${queue_id}/status`,
  );
}

export async function get_pending_emails(): Promise<
  ApiResponse<PendingEmailsResponse>
> {
  return api_client.get<PendingEmailsResponse>("/mail/v1/undo_send/pending");
}

export async function send_queued_now(
  queue_id: string,
): Promise<ApiResponse<{ success: boolean }>> {
  if (block_if_sending_limited()) return sending_limited_response();

  return api_client.patch<{ success: boolean }>(
    `/mail/v1/undo_send/${queue_id}/send-now`,
    {},
  );
}

export const undo_send_api = {
  queue_email,
  cancel_email,
  get_status: get_queued_email_status,
  get_pending: get_pending_emails,
  send_now: send_queued_now,
};
