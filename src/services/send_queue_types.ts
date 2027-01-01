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
import type {
  OutgoingPriority,
  PriorityHeader,
} from "@/services/mail_priority";
import type { SealedAttachmentManifestEntry } from "./crypto/attachment_crypto";
import type { SentEncryptionEvidence } from "./crypto/sent_encryption_evidence";
import type { RecipientKeyResult } from "@/utils/email_crypto";
import type { PendingSend } from "./undo_send_manager";

import { get_active_translations } from "@/lib/i18n/translations";
import { has_expiry_passed } from "@/services/draft_send_options";
import type { PostQuantumGrant } from "@/services/crypto/post_quantum_grant";

export type SendErrorType =
  | "vault_unavailable"
  | "encryption_failed"
  | "send_failed"
  | "rate_limited"
  | "recipient_error"
  | "post_quantum_unavailable"
  | "recipient_classification_unavailable";

export type SendErrorCode = "expiry_without_encryption" | "expiry_passed";

export class SendError extends Error {
  type: SendErrorType;
  status?: number;
  code?: SendErrorCode;

  constructor(
    message: string,
    type: SendErrorType = "send_failed",
    status?: number,
    code?: SendErrorCode,
  ) {
    super(message);
    this.type = type;
    this.status = status;
    this.code = code;
    this.name = "SendError";
  }
}

export class PostQuantumUnavailableError extends SendError {
  recipients: string[];
  downgraded: string[];
  unverified: string[];

  constructor(
    message: string,
    recipients: string[],
    downgraded: string[] = [],
    unverified: string[] = [],
  ) {
    super(message, "post_quantum_unavailable");
    this.recipients = recipients;
    this.downgraded = downgraded;
    this.unverified = unverified;
    this.name = "PostQuantumUnavailableError";
  }
}

export interface PostQuantumShortfall {
  missing: string[];
  downgraded: string[];
  unverified: string[];
}

export class RecipientClassificationUnavailableError extends SendError {
  recipients: string[];

  constructor(message: string, recipients: string[]) {
    super(message, "recipient_classification_unavailable");
    this.recipients = recipients;
    this.name = "RecipientClassificationUnavailableError";
  }
}

export function create_error(
  type: SendErrorType,
  message: string,
  status?: number,
  code?: SendErrorCode,
): SendError {
  return new SendError(message, type, status, code);
}

const EXPIRY_PASSED_STATUS = 422;

export function assert_expiry_not_passed(
  email: { expires_at?: string },
  delay_seconds = 0,
): void {
  const send_time = Date.now() + delay_seconds * 1000;

  if (!has_expiry_passed(email.expires_at, send_time)) return;

  throw create_error(
    "send_failed",
    get_active_translations().common.message_expiry_passed,
    EXPIRY_PASSED_STATUS,
    "expiry_passed",
  );
}

export function recipient_keys_unavailable_error(
  recipients: string[],
): SendError {
  return create_error(
    "encryption_failed",
    get_active_translations().errors.recipient_keys_unavailable.replace(
      "{{recipients}}",
      recipients.join(", "),
    ),
  );
}

export function post_quantum_shortfall_message({
  missing,
  downgraded,
  unverified,
}: PostQuantumShortfall): string {
  const errors = get_active_translations().errors;

  if (downgraded.length > 0) {
    return errors.post_quantum_downgraded.replace(
      "{{recipients}}",
      downgraded.join(", "),
    );
  }

  if (unverified.length > 0) {
    return errors.post_quantum_unverified.replace(
      "{{recipients}}",
      unverified.join(", "),
    );
  }

  return errors.post_quantum_unavailable.replace(
    "{{recipients}}",
    missing.join(", "),
  );
}

export function recipient_not_on_aster_message(recipients: string[]): string {
  return get_active_translations().errors.recipient_not_on_aster.replace(
    "{{recipients}}",
    recipients.join(", "),
  );
}

export function recipient_not_on_aster_error(recipients: string[]): SendError {
  return create_error(
    "encryption_failed",
    recipient_not_on_aster_message(recipients),
  );
}

export function format_time_remaining(resets_at: string): string {
  const reset_time = new Date(resets_at).getTime();
  const now = Date.now();
  const diff_ms = reset_time - now;

  if (diff_ms <= 0) return "a moment";

  const hours = Math.floor(diff_ms / 3600000);
  const minutes = Math.ceil((diff_ms % 3600000) / 60000);

  if (hours > 0) return `${hours}h ${minutes}m`;

  return `${minutes}m`;
}

export interface EncryptionOptions {
  auto_discover_keys: boolean;
  encrypt_emails: boolean;
  require_encryption: boolean;
  obscure_subject?: boolean;
}

export interface EmailParams {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  envelope_subject?: string;
  body: string;
  thread_id?: string;
  sender_email?: string;
  sender_alias_hash?: string;
  sender_display_name?: string;
  encryption_options?: EncryptionOptions;
  recipient_keys?: RecipientKeyResult[];
  expires_at?: string;
  expiry_password?: string;
  secure_external?: boolean;
  attachments?: import("@/components/compose/compose_shared").Attachment[];
  forward_original_mail_id?: string;
  in_reply_to?: string;
  force_pgp?: boolean;
  pgp_recipients?: string[];
  post_quantum_grant?: PostQuantumGrant;
  client_send_id?: string;
  sent_file_seed?: string;
  is_plain_text?: boolean;
  priority?: OutgoingPriority;
  attach_public_key?: boolean;
  owner_account_id?: string | null;
}

export interface QueueCallbacks {
  on_complete: (sent_id?: string) => void;
  on_cancel: () => void;
  on_error?: (error: SendError) => void;
}

export interface QueuedEmailInternal extends EmailParams {
  id: string;
  scheduled_time: number;
  timeout_id: number;
  callbacks: QueueCallbacks;
}

export interface QueuedEmail extends EmailParams {
  id: string;
  scheduled_time: number;
  timeout_id: number;
  on_complete: (sent_id?: string) => void;
  on_cancel: () => void;
  on_error?: (error: string) => void;
}

export interface MailEnvelope {
  version: number;
  subject: string;
  body_text: string;
  body_html?: string;
  from: { name: string; email: string };
  to: { name: string; email: string }[];
  cc: { name: string; email: string }[];
  bcc: { name: string; email: string }[];
  sent_at: string;
  sent_encryption?: SentEncryptionEvidence;
  attachment_manifest?: SealedAttachmentManifestEntry[];
  raw_headers?: PriorityHeader[];
}

export interface EncryptionResult {
  encrypted_body: string;
  is_encrypted: boolean;
  internal_encrypted_body?: string;
  recipient_bodies?: Record<string, string>;
}

export interface EnvelopeData {
  encrypted_envelope: string;
  envelope_nonce: string;
  folder_token: string;
  encrypted_metadata?: string;
  metadata_nonce?: string;
}

export type SendReadinessResult =
  { ready: true } | { ready: false; error: SendError };

export interface ServerQueueEmailParams extends EmailParams {
  thread_id?: string;
  server_attachments?: Array<{
    id: string;
    filename: string;
    content_type: string;
    size: number;
  }>;
}

export interface ServerQueueCallbacks {
  on_sent?: (sent_id?: string) => void;
  on_cancelled?: () => void;
  on_error_code?: (code: SendErrorCode) => void;
  on_error?: (error: string) => void;
}

export interface ServerQueueResult {
  queue_id: string;
  pending_send: PendingSend;
}
