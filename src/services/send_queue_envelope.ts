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
import { priority_headers } from "@/services/mail_priority";
import DOMPurify from "dompurify";

import { count_embedded_images } from "@/lib/embedded_images";

import {
  array_to_base64,
  encrypt_envelope_with_bytes,
} from "./crypto/envelope";
import { encrypt_mail_metadata } from "./crypto/mail_metadata";
import {
  get_passphrase_bytes,
  get_passphrase_from_memory,
  get_vault_from_memory,
} from "./crypto/memory_key_store";
import {
  seal_sent_envelope_when_enabled,
  with_own_signature,
} from "./crypto/sent_copy_seal";
import type { SentEncryptionEvidence } from "./crypto/sent_encryption_evidence";
import { zero_uint8_array } from "./crypto/secure_memory";
import {
  encrypt_envelope_v2,
  envelope_v2_write_key,
  wipe_envelope_v2_keys,
} from "./crypto/envelope_v2";
import { is_level2_admitted } from "./crypto/vault_level2";
import type { EncryptedVault } from "./crypto/key_manager_core";
import { plain_text_to_html } from "./send_queue_recipients";
import {
  SendError,
  create_error,
  type EnvelopeData,
  type MailEnvelope,
  type QueuedEmailInternal,
} from "./send_queue_types";

import { type MailItemMetadata } from "@/types/email";
import { HASH_ALG } from "@/services/crypto/constants";
import { get_active_translations } from "@/lib/i18n/translations";
import { repair_comment_markup } from "@/lib/html_sanitizer_utils";
import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";

export function has_html_tag_probe(body: string): boolean {
  const last_close = body.lastIndexOf(">");

  if (last_close < 2) return false;

  for (
    let index = body.indexOf("<");
    index !== -1 && index + 2 <= last_close;
    index = body.indexOf("<", index + 1)
  ) {
    const code = body.charCodeAt(index + 1);

    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) return true;
  }

  return false;
}

const PLAIN_TEXT_FORBIDDEN_TAGS = [
  "embed",
  "iframe",
  "noscript",
  "object",
  "script",
  "style",
  "template",
];

async function encrypt_stored_envelope(
  envelope: MailEnvelope,
  vault: EncryptedVault,
  passphrase_bytes: Uint8Array,
): Promise<{ encrypted: string; nonce: string }> {
  const data_kek = is_level2_admitted() ? envelope_v2_write_key(vault) : null;

  if (data_kek) {
    try {
      return await encrypt_envelope_v2(envelope, data_kek);
    } finally {
      wipe_envelope_v2_keys([data_kek]);
    }
  }

  return encrypt_envelope_with_bytes(envelope, passphrase_bytes);
}
export async function create_sent_envelope(
  email: QueuedEmailInternal,
  sender_email: string,
  sent_encryption?: SentEncryptionEvidence,
): Promise<EnvelopeData> {
  const vault = get_vault_from_memory();
  const passphrase_bytes = get_passphrase_bytes();

  if (!vault || !vault.identity_key) {
    throw create_error(
      "vault_unavailable",
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  if (!passphrase_bytes) {
    throw create_error(
      "vault_unavailable",
      get_active_translations().errors.session_expired_send,
    );
  }

  const body_is_plain_text = !has_html_tag_probe(email.body);

  const plain_body_text = body_is_plain_text
    ? email.body
    : (() => {
        if (typeof DOMParser === "undefined") return "";

        try {
          return outgoing_html_to_plain_text(
            DOMPurify.sanitize(repair_comment_markup(email.body), {
              FORBID_TAGS: PLAIN_TEXT_FORBIDDEN_TAGS,
            }),
          ).trim();
        } catch {
          return "";
        }
      })();

  const priority_header_list = priority_headers(email.priority);
  const envelope: MailEnvelope = {
    version: 1,
    subject: email.envelope_subject || email.subject,
    body_text: plain_body_text,
    body_html: body_is_plain_text ? plain_text_to_html(email.body) : email.body,
    from: { name: "", email: sender_email },
    to: email.to.map((e) => ({ name: "", email: e })),
    cc: (email.cc || []).map((e) => ({ name: "", email: e })),
    bcc: (email.bcc || []).map((e) => ({ name: "", email: e })),
    sent_at: new Date().toISOString(),
    ...(sent_encryption ? { sent_encryption } : {}),
    ...(priority_header_list.length > 0
      ? { raw_headers: priority_header_list }
      : {}),
  };

  try {
    const vault_passphrase = get_passphrase_from_memory();
    const sealed = await seal_sent_envelope_when_enabled(
      envelope,
      vault.identity_key,
      vault_passphrase,
    );
    const { encrypted, nonce } = sealed
      ? {
          encrypted: sealed.encrypted_envelope,
          nonce: sealed.envelope_nonce,
        }
      : await encrypt_stored_envelope(
          await with_own_signature(
            envelope,
            vault.identity_key,
            vault_passphrase,
          ),
          vault,
          passphrase_bytes,
        );

    zero_uint8_array(passphrase_bytes);

    const encoder = new TextEncoder();
    const folder_material = encoder.encode(vault.identity_key + "folder:sent");
    const folder_hash = await crypto.subtle.digest(HASH_ALG, folder_material);

    const attachment_count =
      (email.attachments?.length ?? 0) + count_embedded_images(email.body);
    const metadata: MailItemMetadata = {
      is_read: true,
      is_starred: false,
      is_pinned: false,
      is_trashed: false,
      is_archived: false,
      is_spam: false,
      size_bytes: new TextEncoder().encode(email.body).length,
      has_attachments: attachment_count > 0,
      attachment_count,
      message_ts: new Date().toISOString(),
      item_type: "sent",
    };

    const encrypted_metadata_result = await encrypt_mail_metadata(metadata);

    return {
      encrypted_envelope: encrypted,
      envelope_nonce: nonce,
      folder_token: array_to_base64(new Uint8Array(folder_hash)),
      encrypted_metadata: encrypted_metadata_result?.encrypted_metadata,
      metadata_nonce: encrypted_metadata_result?.metadata_nonce,
    };
  } catch (err) {
    zero_uint8_array(passphrase_bytes);
    if ((err as SendError).type) {
      throw err;
    }
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.failed_encrypt_envelope,
    );
  }
}
