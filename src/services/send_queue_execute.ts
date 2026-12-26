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
import { resolve_current_user } from "./current_identity";
import { create_attachment } from "./api/attachments";
import { mark_thread_read } from "./api/mail";
import { send_external_email, send_simple_email } from "./api/send";
import { describe_send_refusal } from "./send_refusal";
import {
  encrypt_attachments_for_send,
  plan_sealed_attachments,
  prepare_external_attachments,
  wipe_sealed_attachment_plan,
  type SealedAttachmentPlan,
} from "./crypto/attachment_crypto";
import { array_to_base64 } from "./crypto/envelope";
import { encrypt_secure_message } from "./crypto/secure_message_crypto";
import { is_strong_message_password } from "./password_strength_score";
import { check_send_readiness_internal } from "./send_queue_body_encryption";
import {
  encrypt_attachments_with_private_bcc,
  encrypt_with_private_bcc,
  learn_own_addresses,
  SELF_COPY_REQUIRED_CODE,
  SelfCopyRequiredError,
} from "./send_private_bcc";
import { assert_encryption_setting_known } from "./send_encryption_setting";
import { attachment_first_contacts } from "./unconfirmed_recipient_keys";
import { read_self_addresses } from "./own_address_registry";
import { create_sent_envelope } from "./send_queue_envelope";
import { build_sent_encryption_evidence } from "./crypto/sent_encryption_evidence";
import { encrypt_with_ephemeral_key } from "./send_queue_ephemeral";
import {
  classify_recipients,
  is_internal_recipient,
} from "./recipient_classification";
import { is_internal_email } from "./api/keys";
import { is_listed_pgp_recipient } from "./recipient_lock_state";
import { assert_expiry_keeps_encryption } from "./expiring_outside_send";
import {
  build_client_pgp_copies,
  client_copy_attachments_too_large,
  CLIENT_COPY_ATTACHMENT_LIMIT_MB,
  CLIENT_COPY_PLACEHOLDER_BODY,
} from "./client_pgp_copies";
import {
  build_signed_mime_payload,
  should_attach_signed_mime,
} from "./send_queue_signed_mime";
import {
  server_visible_subject,
  should_obscure_outer_subject,
} from "./pgp_protected_mime";
import {
  SendError,
  assert_expiry_not_passed,
  create_error,
  type EmailParams,
  type QueuedEmailInternal,
} from "./send_queue_types";

import {
  build_subject_bundle,
  discover_external_recipient_keys,
} from "@/utils/email_crypto";
import {
  build_sealed_details,
  sealed_sender_name,
} from "@/utils/sealed_message_details";
import { format_bytes } from "@/lib/utils";
import { refuse_send_for_owner } from "@/services/compose_owner";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  extract_inline_images,
  type Attachment,
} from "@/components/compose/compose_shared_core";
import { ignore_error } from "@/lib/ignore_error";
import { with_sendable_subject } from "@/lib/reply_subject";
import {
  ascii_lower,
  next_char_table,
  next_hit_table,
  next_needle_table,
  table_lookup,
} from "@/lib/html_text";
import { is_js_whitespace } from "@/lib/linear_trim";

const CLIENT_SEND_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function resolve_client_send_id(
  ...candidates: (string | undefined)[]
): string {
  return (
    candidates.find(
      (candidate) => !!candidate && CLIENT_SEND_ID_PATTERN.test(candidate),
    ) ?? crypto.randomUUID()
  );
}

function assert_send_owner(email: Pick<EmailParams, "owner_account_id">): void {
  if (email.owner_account_id === undefined) return;

  const refusal = refuse_send_for_owner(email.owner_account_id);

  if (refusal) throw create_error("send_failed", refusal);
}

export async function execute_send(
  raw_email: QueuedEmailInternal,
): Promise<string | undefined> {
  const email = with_sendable_subject(raw_email);
  const attachment_plans: SealedAttachmentPlan[] = [];

  try {
    try {
      return await execute_send_with_plans(email, attachment_plans);
    } catch (caught) {
      if (
        caught instanceof SelfCopyRequiredError &&
        (await learn_own_addresses(
          caught.addresses,
          email.sender_email || (await resolve_current_user())?.email || "",
        )) > 0
      ) {
        for (const plan of attachment_plans.splice(0)) {
          wipe_sealed_attachment_plan(plan);
        }

        return await execute_send_with_plans(email, attachment_plans);
      }
      throw caught;
    }
  } finally {
    for (const plan of attachment_plans) {
      wipe_sealed_attachment_plan(plan);
    }
  }
}

async function execute_send_with_plans(
  email: QueuedEmailInternal,
  attachment_plans: SealedAttachmentPlan[],
): Promise<string | undefined> {
  const readiness = check_send_readiness_internal();

  if (readiness.ready === false) {
    throw readiness.error;
  }

  assert_expiry_not_passed(email);

  const current_user = await resolve_current_user();

  if (!current_user?.email) {
    throw new SendError(
      get_active_translations().errors.no_authenticated_account,
    );
  }
  const sender_email = email.sender_email || current_user.email;

  const all_recipients = [
    ...email.to,
    ...(email.cc || []),
    ...(email.bcc || []),
  ];

  await classify_recipients(all_recipients, { require_resolved: true });

  const expiry_outsiders = all_recipients.filter(
    (recipient) => !is_internal_recipient(recipient),
  );

  assert_required_encryption_expiry(email, expiry_outsiders);
  await assert_expiry_keeps_encryption(email, expiry_outsiders);

  const hosted_recipients = all_recipients.filter(
    (recipient) =>
      !is_internal_email(recipient) && is_internal_recipient(recipient),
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

  const body_for_recipient =
    inline_images.length > 0 ? recipient_body : email.body;
  const all_attachments = [...(email.attachments || []), ...inline_attachments];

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
    body_for_recipient,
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
          body: body_for_recipient,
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

  if (
    !is_encrypted &&
    outside_recipients.some(
      (recipient) =>
        is_listed_pgp_recipient(email.pgp_recipients, recipient) &&
        !Object.keys(client_copies ?? {}).some((copied) =>
          is_listed_pgp_recipient([copied], recipient),
        ),
    )
  ) {
    const errors = get_active_translations().errors;

    throw create_error(
      "encryption_failed",
      client_copy_attachments_too_large(all_attachments)
        ? errors.pgp_attachments_too_large.replace(
            "{{size}}",
            `${CLIENT_COPY_ATTACHMENT_LIMIT_MB} MB`,
          )
        : errors.failed_pgp_encrypt,
    );
  }

  const final_recipient_body = is_encrypted
    ? encrypted_body
    : client_copies
      ? CLIENT_COPY_PLACEHOLDER_BODY
      : body_for_recipient;
  const final_subject = server_visible_subject({
    subject: email.subject,
    is_encrypted,
    has_client_copies: client_copies !== undefined,
    obscure_subject,
  });

  const envelope_data = await create_sent_envelope(
    email,
    sender_email,
    build_sent_encryption_evidence({
      all_recipients,
      outside_recipients,
      client_copies,
      internal_copy_is_encrypted,
    }),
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

  const request: Parameters<typeof send_simple_email>[0] = {
    client_send_id: resolve_client_send_id(email.client_send_id, email.id),
    to: email.to,
    cc: email.cc,
    bcc: email.bcc,
    subject: final_subject,
    body: final_recipient_body,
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
    sender_email: email.sender_email,
    sender_alias_hash: email.sender_alias_hash,
    sender_display_name: email.sender_display_name,
    expires_at: email.expires_at,
    thread_token: effective_thread_id,
    attachments: encrypted_attachments,
    forward_original_mail_id: email.forward_original_mail_id,
    in_reply_to: email.in_reply_to,
    ...(email.is_plain_text ? { plain_text: true } : {}),
    ...priority_request_field(email.priority),
    ...(client_copies ? { external_pgp_bodies: client_copies } : {}),
    primary_only_signing: true,
    obscure_subject,
  };

  assert_send_owner(email);
  assert_expiry_not_passed(email);

  const result = await send_simple_email(request);

  if (!result.data?.success) {
    if (result.server_code === SELF_COPY_REQUIRED_CODE) {
      throw new SelfCopyRequiredError(read_self_addresses(result.details));
    }

    const refusal = describe_send_refusal(result);

    if (refusal) {
      throw create_error(refusal.kind, refusal.message, result.status);
    }
    throw create_error(
      "send_failed",
      result.error || get_active_translations().errors.failed_send_email,
      result.status,
    );
  }

  if (effective_thread_id) {
    mark_thread_read(effective_thread_id).catch((caught) =>
      ignore_error("services/send_queue_execute:execute_send", caught),
    );
  }

  return result.data.mail_item_id;
}

const SENT_COPY_ATTACHMENT_ATTEMPTS = 3;
const SENT_COPY_ATTACHMENT_RETRY_MS = 200;

async function create_attachment_with_retry(
  mail_item_id: string,
  payload: Parameters<typeof create_attachment>[1],
): Promise<void> {
  let last_error: unknown = null;

  for (let attempt = 0; attempt < SENT_COPY_ATTACHMENT_ATTEMPTS; attempt++) {
    try {
      await create_attachment(mail_item_id, payload);

      return;
    } catch (caught) {
      last_error = caught;

      if (attempt < SENT_COPY_ATTACHMENT_ATTEMPTS - 1) {
        await new Promise((resolve) =>
          setTimeout(resolve, SENT_COPY_ATTACHMENT_RETRY_MS * (attempt + 1)),
        );
      }
    }
  }

  throw last_error;
}

async function store_sent_copy_attachments(
  sent_copy_mail_item_id: string,
  attachments: Attachment[],
): Promise<void> {
  try {
    const encrypted_sender_attachments =
      await encrypt_attachments_for_send(attachments);

    for (let i = 0; i < encrypted_sender_attachments.length; i++) {
      const att = encrypted_sender_attachments[i];

      await create_attachment_with_retry(sent_copy_mail_item_id, {
        encrypted_data: att.encrypted_data,
        data_nonce: att.data_nonce,
        encrypted_meta: att.sender_encrypted_meta,
        meta_nonce: att.sender_meta_nonce,
        seq_num: i,
      });
    }
  } catch (caught) {
    ignore_error(
      "services/send_queue_execute:store_sent_copy_attachments",
      caught,
    );
  }
}

const SECURE_FOOTER_LINK = 'href="https://astermail.org"';

function is_line_terminator_code(code: number): boolean {
  return code === 10 || code === 13 || code === 0x2028 || code === 0x2029;
}

function skip_js_whitespace(value: string, index: number): number {
  let cursor = index;

  while (cursor < value.length && is_js_whitespace(value.charCodeAt(cursor))) {
    cursor += 1;
  }

  return cursor;
}

function line_break_end(lower: string, index: number): number {
  if (!lower.startsWith("<br", index)) return -1;

  let cursor = skip_js_whitespace(lower, index + 3);

  if (lower.charCodeAt(cursor) === 47) cursor += 1;

  return lower.charCodeAt(cursor) === 62 ? cursor + 1 : -1;
}

export function strip_secure_footer(body: string): string {
  const lower = ascii_lower(body);
  let start = lower.indexOf("<br");

  if (start === -1) return body;

  const length = body.length;
  const next_gt = next_char_table(body, (code) => code === 62);
  const next_line_end = next_char_table(body, is_line_terminator_code);
  const next_link = next_needle_table(lower, SECURE_FOOTER_LINK);
  const next_anchor_close = next_needle_table(lower, "</a>");
  const anchor_end = new Int32Array(length).fill(-1);
  const next_anchor = next_hit_table(length, (index) => {
    if (!lower.startsWith("<a", index)) return false;
    if (!is_js_whitespace(body.charCodeAt(index + 2))) return false;

    const gt = table_lookup(next_gt, index + 3);
    const link = table_lookup(next_link, index + 3);

    if (gt === -1 || link === -1 || link >= gt) return false;

    const close = table_lookup(next_anchor_close, gt + 1);

    if (close === -1) return false;

    const line_end = table_lookup(next_line_end, gt + 1);

    if (line_end !== -1 && line_end < close) return false;

    anchor_end[index] = close + 4;

    return true;
  });
  let result = "";
  let cursor = 0;

  while (start !== -1) {
    let end = -1;
    const first_end = line_break_end(lower, start);

    if (first_end !== -1) {
      const second_end = line_break_end(
        lower,
        skip_js_whitespace(body, first_end),
      );

      if (second_end !== -1) {
        const text_start = skip_js_whitespace(body, second_end);
        const anchor = table_lookup(next_anchor, text_start);
        const line_end = table_lookup(next_line_end, text_start);

        if (anchor !== -1 && (line_end === -1 || line_end > anchor)) {
          end = anchor_end[anchor];
        }
      }
    }

    if (end === -1) {
      start = lower.indexOf("<br", start + 1);
      continue;
    }

    result += body.slice(cursor, start);
    cursor = end;
    start = lower.indexOf("<br", end);
  }

  return cursor === 0 ? body : result + body.slice(cursor);
}

export function assert_required_encryption_expiry(
  email: Pick<
    EmailParams,
    "encryption_options" | "expires_at" | "expiry_password"
  >,
  outside_recipients: string[],
): void {
  if (!email.encryption_options?.require_encryption) return;
  if (!email.expires_at && !email.expiry_password) return;
  if (outside_recipients.length === 0) return;

  throw create_error(
    "encryption_failed",
    get_active_translations().common.expiry_no_pgp,
    undefined,
    "expiry_without_encryption",
  );
}

export async function assert_required_encryption_keys(
  recipients: string[],
  recipient_keys?: EmailParams["recipient_keys"],
): Promise<void> {
  if (recipients.length === 0) return;

  const keys =
    recipient_keys ??
    (await discover_external_recipient_keys(recipients, true))
      .recipients_with_keys;

  if (!keys || keys.length === 0) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.cannot_send_no_recipient_keys,
    );
  }

  const with_keys = new Set(
    keys
      .filter((r) => r.has_key && r.public_key)
      .map((r) => r.email.toLowerCase()),
  );
  const missing = recipients.filter((r) => !with_keys.has(r.toLowerCase()));

  if (missing.length > 0) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.cannot_send_no_keys.replace(
        "{{recipients}}",
        missing.join(", "),
      ),
    );
  }
}

export async function execute_external_send(
  raw_email: EmailParams,
  acknowledge_server_readable: boolean = true,
): Promise<string | undefined> {
  const email = with_sendable_subject(raw_email);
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

  if (!email.secure_external || !email.expiry_password) {
    assert_required_encryption_expiry(email, all_recipients);
    await assert_expiry_keeps_encryption(email, all_recipients);
  }

  const { processed_html: smtp_body, images: inline_images } =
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

  const smtp_attachments = [
    ...(email.attachments || []),
    ...inline_attachments,
  ];

  let body_to_send = inline_images.length > 0 ? smtp_body : email.body;

  const encryption_opts = email.encryption_options;

  if (encryption_opts) {
    if (!email.recipient_keys && encryption_opts.auto_discover_keys) {
      await load_openpgp();
    }

    try {
      let recipient_keys = email.recipient_keys;

      if (!recipient_keys && encryption_opts.auto_discover_keys) {
        const discovery_result = await discover_external_recipient_keys(
          all_recipients,
          true,
        );

        recipient_keys = discovery_result.recipients_with_keys;
      }

      if (recipient_keys && recipient_keys.length > 0) {
        const recipients_with_keys = new Set(
          recipient_keys.map((r) => r.email.toLowerCase()),
        );
        const recipients_without_keys = all_recipients.filter(
          (r) => !recipients_with_keys.has(r.toLowerCase()),
        );

        if (encryption_opts.require_encryption) {
          if (recipients_without_keys.length > 0) {
            throw create_error(
              "encryption_failed",
              get_active_translations().errors.cannot_send_no_keys.replace(
                "{{recipients}}",
                recipients_without_keys.join(", "),
              ),
            );
          }
        }
      } else if (encryption_opts.require_encryption) {
        throw create_error(
          "encryption_failed",
          get_active_translations().errors.cannot_send_no_recipient_keys,
        );
      }
    } catch (enc_err) {
      if (
        (enc_err as SendError).type === "encryption_failed" &&
        encryption_opts.require_encryption
      ) {
        throw enc_err;
      }
      if (!encryption_opts.require_encryption) {
        body_to_send = inline_images.length > 0 ? smtp_body : email.body;
      } else {
        throw enc_err;
      }
    }
  }

  const is_secure_external = Boolean(
    email.secure_external && email.expiry_password,
  );

  let secure_message;

  if (is_secure_external && email.expiry_password) {
    if (!is_strong_message_password(email.expiry_password)) {
      throw new SendError(
        get_active_translations().errors.message_password_too_weak,
      );
    }

    const secure_attachments = smtp_attachments.map((a) => ({
      filename: a.name,
      content_type: a.mime_type,
      data: new Uint8Array(a.data),
      content_id: a.content_id,
    }));

    const secure_body = strip_secure_footer(body_to_send);
    const encrypted_secure = await encrypt_secure_message(
      email.expiry_password,
      { subject: email.subject, body: secure_body },
      secure_attachments,
    );

    secure_message = {
      kdf_salt: encrypted_secure.kdf_salt,
      kdf_version: encrypted_secure.kdf_version,
      auth_proof: encrypted_secure.auth_proof,
      kem_ciphertext: encrypted_secure.kem_ciphertext,
      encrypted_kem_seed: encrypted_secure.encrypted_kem_seed,
      kem_seed_nonce: encrypted_secure.kem_seed_nonce,
      encrypted_subject: encrypted_secure.encrypted_subject,
      encrypted_body: encrypted_secure.encrypted_body,
      attachments_bundle:
        encrypted_secure.encrypted_attachments_bundle ?? undefined,
    };
  }

  const signed_mime_attached = should_attach_signed_mime({
    recipients: all_recipients,
    encrypt_emails: encryption_opts?.encrypt_emails,
    require_encryption: encryption_opts?.require_encryption,
    attachments: smtp_attachments,
    secure_external: is_secure_external,
  });

  const obscure_outer_subject = should_obscure_outer_subject({
    obscure_subject_preference: encryption_opts?.obscure_subject,
    secure_external: is_secure_external,
  });

  const current_user = await resolve_current_user();

  if (!current_user?.email) {
    throw new SendError(
      get_active_translations().errors.no_authenticated_account,
    );
  }
  const sender_email = email.sender_email || current_user.email;

  const client_copies =
    is_secure_external || email.expires_at || email.expiry_password
      ? undefined
      : await build_client_pgp_copies({
          outside_recipients: all_recipients,
          force_pgp: email.force_pgp,
          pgp_recipients: email.pgp_recipients,
          require_encryption: encryption_opts?.require_encryption,
          encrypt_by_default: encryption_opts?.encrypt_emails,
          obscure_subject: obscure_outer_subject,
          subject: email.subject || "",
          body: body_to_send,
          from: sender_email,
          to: email.to,
          cc: email.cc ?? [],
          bcc: email.bcc ?? [],
          attachments: smtp_attachments,
          is_plain_text: email.is_plain_text,
        });

  assert_encryption_setting_known({
    outside_recipients: all_recipients,
    client_copies,
    require_encryption: encryption_opts?.require_encryption,
    is_password_protected: is_secure_external,
  });

  const ephemeral_subject = is_secure_external
    ? "[secure message]"
    : server_visible_subject({
        subject: email.subject,
        is_encrypted: false,
        has_client_copies: client_copies !== undefined,
        obscure_subject: obscure_outer_subject,
      });
  const ephemeral_body = is_secure_external
    ? "[secure message]"
    : client_copies
      ? CLIENT_COPY_PLACEHOLDER_BODY
      : body_to_send;

  const encrypted = await encrypt_with_ephemeral_key(
    { to: email.to, cc: email.cc, bcc: email.bcc },
    ephemeral_subject,
    ephemeral_body,
  );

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
    client_copies
      ? build_sent_encryption_evidence({
          all_recipients,
          outside_recipients: all_recipients,
          client_copies,
          internal_copy_is_encrypted: true,
        })
      : undefined,
  );

  let external_attachments;

  if (!is_secure_external && !client_copies && smtp_attachments.length > 0) {
    external_attachments = prepare_external_attachments(smtp_attachments);
  }

  const external_request: Parameters<typeof send_external_email>[0] = {
    client_send_id: resolve_client_send_id(email.client_send_id),
    encrypted_recipients: encrypted.encrypted_recipients,
    encrypted_subject: encrypted.encrypted_subject,
    encrypted_body: encrypted.encrypted_body,
    ephemeral_key: encrypted.ephemeral_key,
    nonce: encrypted.nonce,
    encrypted_envelope: envelope_data.encrypted_envelope,
    envelope_nonce: envelope_data.envelope_nonce,
    sender_email: email.sender_email,
    sender_alias_hash: email.sender_alias_hash,
    sender_display_name: email.sender_display_name,
    folder_token: envelope_data.folder_token,
    encrypted_metadata: envelope_data.encrypted_metadata,
    metadata_nonce: envelope_data.metadata_nonce,
    acknowledge_server_readable,
    expires_at: email.expires_at,
    expiry_password: is_secure_external ? undefined : email.expiry_password,
    attachments: is_secure_external ? undefined : external_attachments,
    secure_message,
    force_pgp: is_secure_external ? undefined : email.force_pgp,
    ...(!is_secure_external &&
    !email.expiry_password &&
    email.pgp_recipients &&
    email.pgp_recipients.length > 0
      ? { pgp_recipients: email.pgp_recipients }
      : {}),
    in_reply_to: email.in_reply_to,
    ...(email.is_plain_text && !is_secure_external ? { plain_text: true } : {}),
    ...priority_request_field(email.priority),
    ...(client_copies ? { external_pgp_bodies: client_copies } : {}),
    primary_only_signing: true,
    ...(is_secure_external ? {} : { obscure_subject: obscure_outer_subject }),
  };

  if (signed_mime_attached && !client_copies) {
    const signed = await build_signed_mime_payload({
      subject: email.subject || "",
      body: body_to_send,
      from: sender_email,
      to: email.to,
      cc: email.cc ?? [],
      bcc: email.bcc ?? [],
      attachments: smtp_attachments,
      obscure_subject: obscure_outer_subject,
      is_plain_text: email.is_plain_text,
    });

    if (signed) {
      external_request.signed_mime = signed.signed_mime;
      external_request.signed_mime_signature = signed.signed_mime_signature;
      external_request.signed_mime_micalg = signed.signed_mime_micalg;
    }
  }

  let effective_thread_id = email.thread_id;

  if (!effective_thread_id) {
    const random_bytes = crypto.getRandomValues(new Uint8Array(32));

    effective_thread_id = array_to_base64(random_bytes);
  }

  external_request.thread_token = effective_thread_id;

  assert_send_owner(email);
  assert_expiry_not_passed(email);

  const result = await send_external_email(external_request);

  if (!result.data?.success) {
    const refusal = describe_send_refusal(result);

    if (refusal) {
      throw create_error(refusal.kind, refusal.message, result.status);
    }
    throw create_error(
      "send_failed",
      result.error || get_active_translations().errors.failed_send_external,
      result.status,
    );
  }

  if (result.data.mail_item_id && smtp_attachments.length > 0) {
    void store_sent_copy_attachments(
      result.data.mail_item_id,
      smtp_attachments,
    );
  }

  if (effective_thread_id) {
    mark_thread_read(effective_thread_id).catch((caught) =>
      ignore_error("services/send_queue_execute:execute_external_send", caught),
    );
  }

  return result.data.mail_item_id;
}
