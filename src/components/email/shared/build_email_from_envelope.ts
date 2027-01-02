//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { bounded_markup } from "@/lib/bounded_markup";
import type { DecryptedEnvelope, UnsubscribeInfo } from "@/types/email";
import type { DecryptedThreadMessage } from "@/types/thread";

import { get_email_username } from "@/lib/utils";
import { is_html_content } from "@/lib/html_text";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  try_decrypt_ratchet_body,
  resolve_inbound_pgp_body,
  has_inbound_pgp_block,
  pgp_body_source,
  try_extract_mime_body,
  extract_subject_bundle,
  unwrap_bundle_html,
  is_ratchet_envelope,
  is_decrypted_ratchet_body,
  is_password_protected_body,
  is_ratchet_end_to_end_body,
  is_ratchet_sender_unconfirmed_body,
  is_ratchet_verified_body,
} from "@/utils/email_crypto";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";
import { detect_unsubscribe_info } from "@/utils/unsubscribe_detector";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import { build_body_preview } from "@/utils/preview_text";
import { ignore_error } from "@/lib/ignore_error";
import { record_plain_quote_basis } from "@/services/quote_basis_store";
import { received_reactions } from "@/services/received_reactions";
import {
  are_fields_sealed,
  has_sealed_details,
  sealed_html_source,
  sealed_timestamp,
  settle_sealed_fields,
} from "@/services/crypto/sealed_message_fields";
import { prevailing_sender_verification } from "@/services/crypto/envelope_verification";
import { shown_sender_verification } from "@/services/crypto/signed_from";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import {
  sent_copy_encryption_scope,
  type SentEncryptionScope,
} from "@/services/crypto/sent_encryption_evidence";
import {
  pgp_body_end_to_end,
  type MailOrigin,
} from "@/services/crypto/internal_sender_authentication";
import {
  carried_sender_identity,
  is_untrusted_ratchet_body,
  plain_proof_for,
  sender_identity_field,
  type SenderIdentityNoticeKind,
} from "@/components/email/shared/sender_identity_carry";

export interface ProcessedEnvelope {
  body_text: string;
  safe_html: string | undefined;
  unsubscribe_info: UnsubscribeInfo | undefined;
  e2e_verified: boolean;
  e2e_sender_bound: boolean;
  e2e_details_sealed?: boolean;
  body_was_encrypted?: boolean;
  sent_encryption_scope?: SentEncryptionScope;
  decrypted_content_tag?: string;
  sender_identity?: SenderIdentityNoticeKind;
}

function as_displayable(value: unknown): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  if (is_ratchet_envelope(value)) return undefined;

  return value;
}

function with_bounded_markup(processed: ProcessedEnvelope): ProcessedEnvelope {
  return {
    ...processed,
    body_text: bounded_markup(processed.body_text),
    safe_html: bounded_markup(processed.safe_html),
  };
}

function sent_scope_fields(
  envelope: DecryptedEnvelope,
  verified = false,
  sender_bound = false,
): Pick<
  ProcessedEnvelope,
  "e2e_verified" | "e2e_sender_bound" | "sent_encryption_scope"
> {
  const sent_encryption_scope = sent_copy_encryption_scope(envelope);

  return sent_encryption_scope
    ? { e2e_verified: true, e2e_sender_bound: true, sent_encryption_scope }
    : { e2e_verified: verified, e2e_sender_bound: sender_bound };
}

function encrypted_body_field(
  text: string,
): Pick<ProcessedEnvelope, "body_was_encrypted"> {
  return is_ratchet_envelope(text) || has_inbound_pgp_block(text)
    ? { body_was_encrypted: true }
    : {};
}

export function raw_envelope_body(
  envelope: DecryptedEnvelope,
  message_id?: string,
): ProcessedEnvelope {
  return {
    body_text:
      as_displayable(envelope?.body_text) ??
      as_displayable(envelope?.text_body) ??
      "",
    safe_html:
      as_displayable(envelope?.body_html) ??
      as_displayable(envelope?.html_body),
    unsubscribe_info: undefined,
    ...sent_scope_fields(envelope),
    ...encrypted_body_field(envelope?.body_text ?? envelope?.text_body ?? ""),
    ...sender_identity_field(
      carried_sender_identity(envelope, message_id, false),
    ),
  };
}

export async function process_envelope_body(
  envelope: DecryptedEnvelope,
  user_email?: string,
  message_id?: string,
  dkim_result?: string,
  created_at?: string,
  origin?: MailOrigin,
  source?: string,
): Promise<ProcessedEnvelope> {
  try {
    return with_bounded_markup(
      await resolve_envelope_body(
        envelope,
        user_email,
        message_id,
        dkim_result,
        created_at,
        origin,
        source,
      ),
    );
  } catch (caught) {
    ignore_error(
      "components/email/shared/build_email_from_envelope:process",
      caught,
    );

    return with_bounded_markup(raw_envelope_body(envelope, message_id));
  }
}

async function resolve_envelope_body(
  envelope: DecryptedEnvelope,
  user_email?: string,
  message_id?: string,
  dkim_result?: string,
  created_at?: string,
  origin?: MailOrigin,
  source?: string,
): Promise<ProcessedEnvelope> {
  let resolved_html = envelope.body_html || envelope.html_body || undefined;

  if (resolved_html && /^content-type\s*:/im.test(resolved_html)) {
    resolved_html = try_extract_mime_body(resolved_html) || undefined;
  }

  if (is_ratchet_envelope(resolved_html)) {
    resolved_html = undefined;
  }
  const resolved_text = envelope.body_text ?? envelope.text_body ?? "";

  let body_text = user_email
    ? await try_decrypt_ratchet_body(
        resolved_text,
        user_email,
        envelope.from.email,
        message_id,
        created_at,
      )
    : resolved_text;

  const plain_proof = plain_proof_for(
    envelope,
    message_id,
    resolved_text,
    body_text,
  );

  if (is_pending_decrypt_body(body_text)) {
    record_plain_quote_basis(message_id, plain_proof);

    return {
      body_text,
      safe_html: undefined,
      unsubscribe_info: undefined,
      e2e_verified: false,
      e2e_sender_bound: false,
      body_was_encrypted: true,
    };
  }

  const ratchet_verified = is_ratchet_verified_body(
    resolved_text,
    body_text,
    message_id,
  );
  const sender_unconfirmed = is_ratchet_sender_unconfirmed_body(
    resolved_text,
    body_text,
    message_id,
  );
  const identity = sender_identity_field(
    carried_sender_identity(
      envelope,
      message_id,
      is_untrusted_ratchet_body(resolved_text, body_text, message_id),
    ),
  );

  const ratchet_end_to_end = is_ratchet_end_to_end_body(
    resolved_text,
    body_text,
    message_id,
  );

  resolved_html = sealed_html_source(
    resolved_html,
    is_decrypted_ratchet_body(resolved_text, body_text),
  );
  body_text = pgp_body_source(body_text, resolved_html, resolved_text);
  const pre_pgp_text = body_text;
  const encrypted_body = is_ratchet_envelope(resolved_text)
    ? { body_was_encrypted: true }
    : encrypted_body_field(pre_pgp_text);

  const pgp = await resolve_inbound_pgp_body(
    body_text,
    envelope.from?.email,
    message_id,
    plain_proof,
  );

  body_text = pgp.body;

  const settle_pgp_verification = () => {
    if (!pgp.decrypted || !pgp.sender_verification) return;
    envelope.sender_verification = prevailing_sender_verification(
      envelope.sender_verification,
      shown_sender_verification(pgp, envelope),
    );
  };

  if (is_password_protected_body(body_text)) {
    settle_pgp_verification();

    return {
      body_text,
      safe_html: undefined,
      unsubscribe_info: undefined,
      e2e_verified: ratchet_end_to_end,
      e2e_sender_bound: ratchet_verified,
      ...identity,
      ...encrypted_body,
    };
  }

  const verification = sent_scope_fields(
    envelope,
    ratchet_end_to_end || pgp_body_end_to_end(pgp, origin),
    ratchet_verified || pgp.verified === true,
  );

  const pre_mime_text = body_text;

  body_text = try_extract_mime_body(body_text);
  const mime_extracted = body_text !== pre_mime_text;

  const bundle = extract_subject_bundle(body_text);

  if (bundle.subject !== null) {
    body_text = bundle.body;
    if (!envelope.subject) {
      envelope.subject = bundle.subject;
    }
  }

  const fields_sealed = are_fields_sealed(
    bundle,
    ratchet_verified,
    pgp.verified === true,
  );

  settle_sealed_fields(
    envelope,
    bundle,
    fields_sealed,
    message_id,
    source,
    sender_unconfirmed,
  );
  settle_pgp_verification();
  const e2e_details_sealed = has_sealed_details(bundle, fields_sealed);

  const pgp_was_decrypted = body_text !== pre_pgp_text;
  const html_has_pgp =
    has_inbound_pgp_block(resolved_html ?? "") && pgp_was_decrypted;
  const text_had_pgp = has_inbound_pgp_block(pre_pgp_text) && pgp_was_decrypted;
  const content_is_html = is_html_content(body_text);
  const decrypted_is_html =
    (html_has_pgp || text_had_pgp) && pgp_was_decrypted && content_is_html;
  let safe_html: string | undefined =
    mime_extracted && content_is_html
      ? body_text
      : html_has_pgp || text_had_pgp
        ? decrypted_is_html
          ? body_text
          : undefined
        : resolved_html;

  if (is_ratchet_envelope(safe_html)) {
    safe_html = undefined;
  }

  if (
    is_ratchet_envelope(resolved_text) &&
    !is_ratchet_envelope(body_text) &&
    !safe_html
  ) {
    safe_html = body_text;
  }

  const html_bundle = unwrap_bundle_html(safe_html);

  safe_html = html_bundle.html;
  if (html_bundle.subject !== null && !envelope.subject) {
    envelope.subject = html_bundle.subject;
  }

  let unsubscribe: UnsubscribeInfo | null | undefined;

  try {
    unsubscribe = detect_unsubscribe_info(resolved_html || "", body_text, {
      list_unsubscribe: envelope.list_unsubscribe,
      list_unsubscribe_post: envelope.list_unsubscribe_post,
      dkim_result,
    });
  } catch (caught) {
    ignore_error(
      "components/email/shared/build_email_from_envelope:unsubscribe",
      caught,
    );
  }

  return {
    body_text,
    safe_html,
    unsubscribe_info: unsubscribe ?? undefined,
    ...verification,
    ...identity,
    ...encrypted_body,
    e2e_details_sealed,
    ...(pgp.decrypted_content_tag
      ? { decrypted_content_tag: pgp.decrypted_content_tag }
      : {}),
  };
}

export function build_preview_text(
  body_text: string,
  safe_html: string | undefined,
): string {
  if (is_password_protected_body(body_text)) return "";

  return build_body_preview(body_text, safe_html ?? "");
}

export function build_single_thread_message(
  item: {
    id: string;
    item_type: string;
    message_ts?: string;
    created_at: string;
    encrypted_envelope?: string;
    envelope_nonce?: string;
    is_external: boolean;
    is_trashed?: boolean;
    is_spam?: boolean;
    system_origin?: boolean;
    sender_verified?: boolean;
    sender_verified_domain?: string;
    sender_aligned?: boolean;
    has_recipient_key?: boolean;
    encrypted_metadata?: string;
    metadata_nonce?: string;
    message_group_id?: string;
    routing_token?: string;
    reactions?: DecryptedThreadMessage["reactions"];
    spf_result?: string;
    dkim_result?: string;
    dmarc_result?: string;
  },
  envelope: DecryptedEnvelope,
  body_text: string,
  safe_html: string | undefined,
  decrypted_metadata: {
    is_read?: boolean;
    is_starred?: boolean;
    attachment_count?: number;
  } | null,
  e2e_verified = false,
  sent_encryption_scope?: SentEncryptionScope,
  e2e_sender_bound = false,
  e2e_details_sealed = false,
  decrypted_content_tag?: string,
  sender_identity?: SenderIdentityNoticeKind,
  body_was_encrypted?: boolean,
): DecryptedThreadMessage {
  const envelope_source = envelope_source_id(item);
  const forwarding = resolve_forwarding_display(
    envelope.from,
    envelope.raw_headers,
    item,
  );

  return {
    id: item.id,
    item_type: item.item_type as "received" | "sent" | "draft",
    sender_name:
      envelope.from.name ||
      get_email_username(envelope.from.email) ||
      get_active_translations().common.unknown_sender,
    sender_email: envelope.from.email || "",
    ...(forwarding ?? {}),
    subject: envelope.subject || "",
    body: body_text || "",
    html_content: safe_html,
    timestamp: sealed_timestamp(
      envelope,
      e2e_details_sealed,
      item.message_ts || item.created_at,
    ),
    is_read: decrypted_metadata?.is_read ?? false,
    is_starred: decrypted_metadata?.is_starred ?? false,
    attachment_count: decrypted_metadata?.attachment_count,
    is_deleted: false,
    is_trashed: item.is_trashed,
    is_external: item.is_external,
    is_spam: item.is_spam,
    system_origin: item.system_origin,
    e2e_verified,
    e2e_sender_bound,
    e2e_details_sealed,
    ...(body_was_encrypted ? { body_was_encrypted } : {}),
    ...(envelope_source ? { envelope_source } : {}),
    ...(sent_encryption_scope ? { sent_encryption_scope } : {}),
    ...(decrypted_content_tag ? { decrypted_content_tag } : {}),
    ...sender_identity_field(sender_identity),
    sender_verified_domain: item.sender_verified
      ? item.sender_verified_domain
      : undefined,
    sender_aligned: item.sender_aligned,
    has_recipient_key: item.has_recipient_key,
    encrypted_metadata: item.encrypted_metadata,
    metadata_nonce: item.metadata_nonce,
    to_recipients: envelope.to || [],
    cc_recipients: envelope.cc || [],
    bcc_recipients: envelope.bcc || [],
    raw_headers: envelope.raw_headers,
    sender_verification: envelope.sender_verification,
    message_group_id: item.message_group_id,
    routing_token: item.routing_token,
    reactions: received_reactions(item.reactions),
    spf_result: item.spf_result,
    dkim_result: item.dkim_result,
    dmarc_result: item.dmarc_result,
  };
}
