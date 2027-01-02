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
import type { DecryptedThreadMessage, ThreadContext } from "@/types/thread";
import type {
  MailItem,
  ReactionSummary,
  ThreadWithMessages,
} from "@/services/api/mail";
import type { ThreadMessageItem } from "@/services/api/mail_threads";
import type { SenderVerificationStatus } from "@/types/email";

import { bounded_markup } from "@/lib/bounded_markup";
import {
  get_thread_messages,
  create_thread,
  link_mail_to_thread,
  list_mail_items,
  get_mail_item,
} from "./api/mail";
import {
  get_vault_from_memory,
  wait_for_keys_ready,
} from "./crypto/memory_key_store";
import { array_to_base64 } from "./crypto/envelope";
import {
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "./crypto/ratchet_manager";
import { decrypt_mail_metadata } from "./crypto/mail_metadata";
import {
  decrypt_thread_content_cached,
  recall_thread_content,
  decrypt_thread_metadata_cached,
  ciphertext_fingerprint,
  get_cached_reaction,
  reaction_cache_generation,
  reaction_cache_key,
  recall_reaction,
  remember_reaction,
  type CachedReaction,
  type ThreadMessageContent,
} from "./thread_decrypt_cache";

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import {
  carried_sender_identity,
  is_unbound_envelope,
  plain_proof_for,
  sender_identity_field,
  stronger_sender_identity,
} from "@/components/email/shared/sender_identity_carry";
import { get_active_translations } from "@/lib/i18n/translations";
import { is_html_content } from "@/lib/html_text";
import { HASH_ALG } from "@/services/crypto/constants";
import { record_plain_quote_basis } from "@/services/quote_basis_store";
import {
  try_extract_mime_body,
  RATCHET_UNDECRYPTABLE_SENTINEL,
  RATCHET_PENDING_SENTINEL,
  settle_ratchet_attempt,
  extract_subject_bundle,
  unwrap_bundle_html,
  is_ratchet_envelope,
  is_password_protected_body,
  resolve_inbound_pgp_body,
  has_inbound_pgp_block,
  is_quoted_inbound_pgp,
  server_sent_at,
} from "@/utils/email_crypto";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import { pgp_body_end_to_end } from "@/services/crypto/internal_sender_authentication";
import { filter_locked_mail_items } from "@/services/locked_folders";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import { is_reaction_payload_body } from "@/lib/reaction_payload";
import { received_reactions } from "@/services/received_reactions";
import { compare_timestamps_asc } from "@/utils/email_timestamp";
import {
  settle_within,
  settle_within_served_time,
  REACTION_PAINT_WAIT_MS,
  THREAD_MESSAGE_DECRYPT_DEADLINE_MS,
} from "@/services/load_deadline";
import { has_readable_body } from "@/components/email/thread_message_merge";
import {
  capture_decrypt_readiness,
  settle_decrypt_failure,
  settle_decrypt_success,
} from "@/services/crypto/decrypt_readiness";
import {
  get_message_sender_identity,
  is_end_to_end_ratchet_plaintext,
  is_only_sender_unconfirmed,
  is_trusted_ratchet_plaintext,
} from "@/services/crypto/ratchet_verification_status";
import {
  are_fields_sealed,
  has_sealed_details,
  sealed_html_source,
  settle_sealed_fields,
} from "@/services/crypto/sealed_message_fields";
import { prevailing_sender_verification } from "@/services/crypto/envelope_verification";
import { shown_sender_verification } from "@/services/crypto/signed_from";
import {
  as_sent_encryption_scope,
  sent_copy_encryption_scope,
} from "@/services/crypto/sent_encryption_evidence";
import { sender_text_alternative } from "@/components/email/plain_view";
import {
  THREAD_PAGE_SIZE,
  older_cursor_from_response,
} from "@/services/thread_older_pages";

interface DecryptedEnvelope {
  sender_verification?: SenderVerificationStatus;
  subject: string;
  body_text: string;
  body_html?: string;
  text_body?: string;
  html_body?: string;
  from: { name: string; email: string };
  to: { name: string; email: string }[];
  cc: { name: string; email: string }[];
  bcc: { name: string; email: string }[];
  sent_at: string;
  raw_headers?: { name: string; value: string }[];
}

const pending_reactions = new Map<string, Promise<CachedReaction | null>>();

function load_reaction(
  mail_item_id: string,
  our_email: string,
  owner: string | null,
): Promise<CachedReaction | null> {
  const known = recall_reaction(mail_item_id, our_email);

  if (known) return Promise.resolve(known);

  const generation = reaction_cache_generation();
  const key = [generation, owner, our_email.toLowerCase(), mail_item_id].join(
    "|",
  );
  let task = pending_reactions.get(key);

  if (!task) {
    task = decrypt_reaction_body(
      mail_item_id,
      our_email,
      owner,
      generation,
    ).finally(() => pending_reactions.delete(key));
    pending_reactions.set(key, task);
  }

  return task;
}

async function decrypt_reaction_body(
  mail_item_id: string,
  our_email: string,
  owner: string | null,
  generation: number,
): Promise<CachedReaction | null> {
  try {
    const response = await get_mail_item(mail_item_id);

    if (response.error || !response.data) return null;

    const item = response.data;
    const cache_key = reaction_cache_key(
      mail_item_id,
      our_email,
      item.encrypted_envelope,
      item.envelope_nonce,
    );
    const cached = get_cached_reaction(cache_key);

    if (cached) return cached;

    const envelope = await decrypt_mail_envelope<DecryptedEnvelope>(
      item.encrypted_envelope,
      item.envelope_nonce,
      item.id,
    );

    if (!envelope) return null;

    let body_content = envelope.body_text || envelope.text_body || "";
    let reactor_email = item.item_type === "sent" ? our_email : undefined;

    if (body_content.startsWith("{") && is_ratchet_envelope(body_content)) {
      const ratchet_env = parse_ratchet_envelope(body_content);

      if (!ratchet_env) return null;

      let vault = get_vault_from_memory();

      if (!vault) {
        await wait_for_keys_ready();
        vault = get_vault_from_memory();
      }

      if (!vault) return null;

      const decrypted = await decrypt_ratchet_message(
        our_email,
        envelope.from.email,
        ratchet_env,
        vault,
        mail_item_id,
        server_sent_at(item.created_at),
        owner,
      );

      if (!decrypted) return null;

      body_content = decrypted;
      if (
        !is_unbound_envelope(envelope) &&
        is_trusted_ratchet_plaintext(decrypted, mail_item_id)
      ) {
        reactor_email = envelope.from.email;
      }
    }

    const parsed = JSON.parse(body_content) as {
      aster_reaction?: boolean;
      emoji?: string;
    };

    if (!parsed.aster_reaction || !parsed.emoji) return null;

    const reaction = { emoji: parsed.emoji, reactor_email };

    if (reactor_email && generation === reaction_cache_generation()) {
      remember_reaction(cache_key, reaction);
    }

    return reaction;
  } catch {
    return null;
  }
}

export async function resolve_reaction_emojis(
  messages: DecryptedThreadMessage[],
  our_email?: string,
  captured_owner?: string | null,
): Promise<void> {
  if (!our_email) return;

  const owner =
    captured_owner !== undefined
      ? captured_owner
      : await capture_session_owner();

  const unresolved = new Map<string, ReactionSummary>();

  for (const msg of messages) {
    for (const reaction of msg.reactions ?? []) {
      if (!reaction.emoji && reaction.source === "internal") {
        unresolved.set(reaction.reaction_mail_item_id, reaction);
      }
    }
  }

  if (!unresolved.size) return;

  const resolved = new Map<string, CachedReaction>();

  await Promise.all(
    Array.from(unresolved.keys()).map(async (mail_item_id) => {
      const decrypted = await load_reaction(mail_item_id, our_email, owner);

      if (decrypted) resolved.set(mail_item_id, decrypted);
    }),
  );

  if (!resolved.size) return;

  for (const msg of messages) {
    if (!msg.reactions?.length) continue;

    msg.reactions = msg.reactions.map((reaction) => {
      const match = resolved.get(reaction.reaction_mail_item_id);

      return match
        ? {
            ...reaction,
            emoji: match.emoji,
            reactor_email: match.reactor_email,
          }
        : reaction;
    });
  }
}

export async function generate_thread_token(
  identity_key: string,
  original_email_id: string,
): Promise<string> {
  const material = new TextEncoder().encode(
    identity_key + "thread:" + original_email_id,
  );
  const hash = await crypto.subtle.digest(HASH_ALG, material);

  return array_to_base64(new Uint8Array(hash));
}

export function get_thread_context_from_email(
  email: MailItem,
): ThreadContext | null {
  if (!email.thread_token) return null;

  return {
    thread_token: email.thread_token,
    original_email_id: email.id,
  };
}

async function resolve_our_email(
  our_email?: string,
): Promise<string | undefined> {
  if (our_email) return our_email;

  try {
    const { get_current_account } = await import("@/services/account_manager");
    const account = await get_current_account();

    return account?.user.email || undefined;
  } catch {
    return undefined;
  }
}

function thread_recipient_key(
  msg: ThreadMessageItem,
): Pick<DecryptedThreadMessage, "has_recipient_key"> {
  return typeof msg.has_recipient_key === "boolean"
    ? { has_recipient_key: msg.has_recipient_key }
    : {};
}

const pending_envelopes = new Set<string>();

async function open_thread_envelope<T extends DecryptedEnvelope>(
  msg: Pick<ThreadMessageItem, "id" | "encrypted_envelope" | "envelope_nonce">,
): Promise<{ envelope: T | null; retry_later: boolean }> {
  const readiness_before = capture_decrypt_readiness();
  const envelope = await decrypt_mail_envelope<T>(
    msg.encrypted_envelope,
    msg.envelope_nonce,
    msg.id,
  );

  if (envelope) {
    if (pending_envelopes.delete(msg.id)) settle_decrypt_success(msg.id);

    return { envelope, retry_later: false };
  }

  const retry_later =
    settle_decrypt_failure(msg.id, readiness_before) === "pending";

  if (retry_later) pending_envelopes.add(msg.id);
  else pending_envelopes.delete(msg.id);

  return { envelope: null, retry_later };
}

function unopened_message_fields(
  is_temporary: boolean,
): Pick<
  DecryptedThreadMessage,
  "subject" | "body" | "payload_unavailable" | "decrypt_failed"
> {
  const { common } = get_active_translations();

  return is_temporary
    ? {
        subject: common.message_temporarily_unavailable,
        body: "",
        payload_unavailable: true,
      }
    : { subject: common.unable_to_decrypt, body: "", decrypt_failed: true };
}

async function decode_thread_envelope(
  msg: ThreadMessageItem,
  our_email: string | undefined,
  owner: string | null,
): Promise<{
  value: ThreadMessageContent | null;
  cacheable: boolean;
  retry_later?: boolean;
}> {
  const { envelope, retry_later } = await open_thread_envelope<
    DecryptedEnvelope & { attachment_keys?: unknown }
  >(msg);

  if (!envelope) return { value: null, cacheable: false, retry_later };

  const sent_encryption_scope = sent_copy_encryption_scope(envelope);
  let resolved_html: string | undefined =
    envelope.body_html ?? envelope.html_body;

  if (resolved_html && /^content-type\s*:/im.test(resolved_html)) {
    resolved_html = try_extract_mime_body(resolved_html) || undefined;
  }
  if (is_ratchet_envelope(resolved_html)) {
    resolved_html = undefined;
  }
  const resolved_text = envelope.body_text ?? envelope.text_body ?? "";
  let body_content =
    has_inbound_pgp_block(resolved_text) ||
    !resolved_html ||
    is_ratchet_envelope(resolved_text)
      ? resolved_text
      : resolved_html;
  const quoted_html_pgp =
    body_content !== resolved_text &&
    is_quoted_inbound_pgp(resolved_text, body_content);
  const stored_body = body_content;
  let body_decrypted = false;
  let body_was_encrypted = is_ratchet_envelope(resolved_text);
  let e2e_verified = false;
  let ratchet_sealed = false;
  let ratchet_untrusted = false;
  let sender_unconfirmed = false;
  let pgp_sender_bound = false;
  let pgp_signature: Parameters<typeof shown_sender_verification>[0] = {};
  let pgp_content_tag: string | undefined;

  if (our_email && body_content.startsWith("{")) {
    const ratchet_env = parse_ratchet_envelope(body_content);

    if (ratchet_env) {
      body_was_encrypted = true;
      const readiness_before = capture_decrypt_readiness();
      let vault = get_vault_from_memory();

      if (!vault) {
        await wait_for_keys_ready();
        vault = get_vault_from_memory();
      }

      if (vault) {
        const ratchet_vault = vault;
        const decrypted = await settle_ratchet_attempt(
          msg.id,
          readiness_before,
          () =>
            decrypt_ratchet_message(
              our_email,
              envelope.from.email,
              ratchet_env,
              ratchet_vault,
              msg.id,
              server_sent_at(msg.created_at),
              owner,
            ),
        );

        if (
          decrypted &&
          decrypted !== RATCHET_PENDING_SENTINEL &&
          decrypted !== RATCHET_UNDECRYPTABLE_SENTINEL
        ) {
          body_content = decrypted;
          body_decrypted = true;
          e2e_verified = is_end_to_end_ratchet_plaintext(decrypted, msg.id);
          ratchet_sealed = is_trusted_ratchet_plaintext(decrypted, msg.id);
          ratchet_untrusted = !ratchet_sealed;
          sender_unconfirmed = is_only_sender_unconfirmed(decrypted, msg.id);
        } else {
          body_content = decrypted || RATCHET_UNDECRYPTABLE_SENTINEL;
        }
      } else {
        settle_decrypt_failure(msg.id, {
          ...readiness_before,
          keys_settled: false,
        });
        body_content = RATCHET_PENDING_SENTINEL;
      }
    }
  }

  let pgp_unresolved = false;

  const plain_proof = plain_proof_for(
    envelope,
    msg.id,
    stored_body,
    body_content,
  );

  if (!quoted_html_pgp && has_inbound_pgp_block(body_content)) {
    body_was_encrypted = true;
    const resolved = await resolve_inbound_pgp_body(
      body_content,
      envelope.from?.email,
      msg.id,
      plain_proof,
    );

    body_content = resolved.body;
    pgp_unresolved = !resolved.decrypted && !body_decrypted;
    body_decrypted = body_decrypted || resolved.decrypted;
    e2e_verified = e2e_verified || pgp_body_end_to_end(resolved, msg);
    pgp_sender_bound = resolved.verified;
    if (resolved.decrypted) {
      pgp_signature = resolved;
      pgp_content_tag = resolved.decrypted_content_tag;
    }
  } else {
    record_plain_quote_basis(msg.id, plain_proof);
  }

  const password_protected = is_password_protected_body(body_content);
  const pre_mime = body_content;

  body_content = password_protected
    ? body_content
    : try_extract_mime_body(body_content);
  const mime_extracted = body_content !== pre_mime;

  if (body_decrypted) {
    body_content = body_content.trim();
  }

  const subject_bundle = extract_subject_bundle(body_content);

  if (subject_bundle.subject !== null) {
    body_content = subject_bundle.body;
    if (!envelope.subject) {
      envelope.subject = subject_bundle.subject;
    }
  }

  const fields_sealed = are_fields_sealed(
    subject_bundle,
    ratchet_sealed,
    pgp_sender_bound,
  );
  const envelope_source = envelope_source_id(msg);
  const attachments_sealed = settle_sealed_fields(
    envelope,
    subject_bundle,
    fields_sealed,
    msg.id,
    envelope_source,
    sender_unconfirmed,
  );

  const content_is_html = is_html_content(body_content);
  const html_had_pgp =
    resolved_html?.includes("-----BEGIN PGP MESSAGE-----") ?? false;
  let effective_html: string | undefined =
    (body_decrypted || mime_extracted) && content_is_html
      ? body_content
      : (html_had_pgp || has_inbound_pgp_block(resolved_text)) && body_decrypted
        ? undefined
        : sealed_html_source(
            resolved_html,
            ratchet_sealed || ratchet_untrusted,
          );

  if (is_ratchet_envelope(effective_html) || password_protected) {
    effective_html = undefined;
  }

  const html_bundle = unwrap_bundle_html(effective_html);

  effective_html = bounded_markup(html_bundle.html);
  if (html_bundle.subject !== null && !envelope.subject) {
    envelope.subject = html_bundle.subject;
  }

  const shown_verification = prevailing_sender_verification(
    envelope.sender_verification,
    shown_sender_verification(pgp_signature, envelope),
  );

  const value: ThreadMessageContent = {
    sender_name:
      envelope.from?.name || envelope.from?.email?.split("@")[0] || "",
    sender_email: envelope.from?.email || "",
    ...(resolve_forwarding_display(envelope.from, envelope.raw_headers, msg) ??
      {}),
    subject: envelope.subject,
    body: bounded_markup(body_content),
    html_content: effective_html,
    text_part:
      body_decrypted || ratchet_sealed
        ? undefined
        : sender_text_alternative(effective_html, resolved_text),
    sent_at: envelope.sent_at,
    e2e_verified: e2e_verified || sent_encryption_scope !== undefined,
    e2e_sender_bound:
      ratchet_sealed || pgp_sender_bound || sent_encryption_scope !== undefined,
    e2e_details_sealed: has_sealed_details(subject_bundle, fields_sealed),
    ...(body_was_encrypted ? { body_was_encrypted } : {}),
    ...sender_identity_field(
      carried_sender_identity(envelope, msg.id, ratchet_untrusted),
    ),
    ...(sent_encryption_scope ? { sent_encryption_scope } : {}),
    ...(shown_verification ? { sender_verification: shown_verification } : {}),
    ...(pgp_content_tag ? { decrypted_content_tag: pgp_content_tag } : {}),
    to_recipients: envelope.to || [],
    cc_recipients: envelope.cc || [],
    bcc_recipients: envelope.bcc || [],
    raw_headers: envelope.raw_headers,
    attachment_keys: envelope.attachment_keys,
    ...(envelope_source ? { envelope_source } : {}),
    ...(attachments_sealed
      ? { sealed_attachment_manifest: subject_bundle.attachment_manifest }
      : {}),
    ...(!fields_sealed && sender_unconfirmed
      ? { unconfirmed_attachment_list: subject_bundle.attachment_manifest }
      : {}),
  };
  const cacheable =
    !pgp_unresolved &&
    body_content !== RATCHET_UNDECRYPTABLE_SENTINEL &&
    body_content !== RATCHET_PENDING_SENTINEL &&
    has_readable_body(value);

  return { value, cacheable };
}

export function resolve_thread_trash_flag(
  message_flag: boolean | undefined,
  options?: { is_trashed?: boolean },
): boolean {
  if (typeof message_flag === "boolean") return message_flag;

  return options?.is_trashed === true;
}

export function thread_response_signature(
  thread_data: ThreadWithMessages,
  our_email: string | undefined,
  options?: { is_trashed?: boolean; is_spam?: boolean; limit?: number },
): string {
  return ciphertext_fingerprint(
    JSON.stringify([
      our_email ?? "",
      options?.is_trashed === true,
      options?.is_spam === true,
      options?.limit ?? null,
      thread_data.messages,
    ]),
  );
}

function has_unresolved_reactions(messages: DecryptedThreadMessage[]): boolean {
  return messages.some((msg) =>
    (msg.reactions ?? []).some(
      (reaction) => !reaction.emoji && reaction.source === "internal",
    ),
  );
}

const THREAD_PARTIAL_REPORT_MS = 600;

export interface ThreadDecryptProgress {
  messages: DecryptedThreadMessage[];
  pending: number;
}

function visible_in_order(
  messages: DecryptedThreadMessage[],
): DecryptedThreadMessage[] {
  return messages
    .filter((msg) => !is_reaction_payload_body(msg.body))
    .sort((a, b) => compare_timestamps_asc(a.timestamp, b.timestamp));
}

export function late_thread_message(
  msg: ThreadMessageItem,
  options?: { is_trashed?: boolean; is_spam?: boolean },
): DecryptedThreadMessage {
  return {
    id: msg.id,
    item_type: msg.item_type as "received" | "sent" | "draft",
    sender_name: get_active_translations().common.unknown_sender,
    sender_email: "",
    subject: get_active_translations().common.message_temporarily_unavailable,
    body: "",
    payload_unavailable: true,
    html_content: undefined,
    timestamp: msg.created_at,
    is_read: msg.metadata?.is_read ?? false,
    is_starred: msg.metadata?.is_starred ?? false,
    is_deleted: false,
    is_trashed: resolve_thread_trash_flag(msg.is_trashed, options),
    is_external: msg.is_external ?? false,
    system_origin: msg.system_origin,
    ...thread_recipient_key(msg),
    send_status: msg.send_status ?? msg.metadata?.send_status,
    send_error: msg.send_error,
    encrypted_metadata: msg.encrypted_metadata,
    metadata_nonce: msg.metadata_nonce,
    metadata_version: msg.metadata_version,
    is_spam: msg.is_spam,
    routing_token: msg.routing_token,
    reactions: received_reactions(msg.reactions),
  };
}

export function report_thread_progress<T extends DecryptedThreadMessage>(
  decrypts: Promise<T>[],
  on_partial?: (partial: ThreadDecryptProgress) => void,
): Promise<T[]> {
  if (!on_partial || decrypts.length < 2) return Promise.all(decrypts);

  const settled: T[] = [];
  let report_timer: ReturnType<typeof setTimeout> | undefined;

  const report_settled = () => {
    report_timer = undefined;
    const pending = decrypts.length - settled.length;

    if (pending > 0) {
      on_partial({ messages: visible_in_order([...settled]), pending });
    }
  };

  return Promise.all(
    decrypts.map((decrypt) =>
      decrypt.then((result) => {
        settled.push(result);
        report_timer ??= setTimeout(report_settled, THREAD_PARTIAL_REPORT_MS);

        return result;
      }),
    ),
  ).finally(() => clearTimeout(report_timer));
}

export async function fetch_and_decrypt_thread_messages(
  thread_token: string,
  our_email_hint?: string,
  options?: {
    is_trashed?: boolean;
    is_spam?: boolean;
    limit?: number;
    unchanged_signature?: string;
    before?: string;
    on_partial?: (partial: ThreadDecryptProgress) => void;
  },
): Promise<{
  messages: DecryptedThreadMessage[];
  thread_data: ThreadWithMessages | null;
  truncated: boolean;
  signature?: string;
  unchanged?: boolean;
  older_cursor?: string | null;
}> {
  const owner = await capture_session_owner();
  const our_email = await resolve_our_email(our_email_hint);
  const response = await get_thread_messages(thread_token, {
    is_trashed: options?.is_trashed,
    is_spam: options?.is_spam,
    newest_first: true,
    page_size: THREAD_PAGE_SIZE,
    before: options?.before,
  });

  if (response.error || !response.data) {
    return { messages: [], thread_data: null, truncated: false };
  }

  const thread_data = response.data;
  const older_cursor = older_cursor_from_response(thread_data);
  const signature = thread_response_signature(thread_data, our_email, options);

  if (
    options?.unchanged_signature &&
    options.unchanged_signature === signature
  ) {
    return {
      messages: [],
      thread_data,
      truncated: false,
      signature,
      unchanged: true,
      older_cursor,
    };
  }

  let complete = true;
  const all_messages = thread_data.messages.filter((msg) => !msg.is_reaction);
  let messages_to_decrypt = all_messages;
  let truncated = false;

  if (options?.limit !== undefined && all_messages.length > options.limit) {
    const head_count = options.limit - 1;
    const head = all_messages.slice(0, head_count);
    const tail = all_messages[all_messages.length - 1];

    messages_to_decrypt = [...head, tail];
    truncated = true;
  }

  const decrypted_messages: DecryptedThreadMessage[] = [];
  const cache_user = our_email ?? "";

  const decrypt_message = async (msg: ThreadMessageItem) => {
    const payload_unavailable = msg.payload_unavailable === true;
    let is_temporary = payload_unavailable;

    if (payload_unavailable) complete = false;

    const reacted = {
      reactions: received_reactions(msg.reactions),
    } as DecryptedThreadMessage;
    const reactions_ready = reacted.reactions?.length
      ? resolve_reaction_emojis([reacted], our_email, owner)
      : null;

    const [content, decrypted_metadata] = await Promise.all([
      payload_unavailable
        ? Promise.resolve(
            recall_thread_content(msg.id, thread_token, cache_user),
          )
        : decrypt_thread_content_cached(
            msg,
            thread_token,
            cache_user,
            async () => {
              const decoded = await decode_thread_envelope(
                msg,
                our_email,
                owner,
              );

              if (!decoded.cacheable) complete = false;
              if (decoded.retry_later) is_temporary = true;

              return decoded;
            },
          ),
      msg.encrypted_metadata && msg.metadata_nonce
        ? decrypt_thread_metadata_cached(msg, cache_user, () =>
            decrypt_mail_metadata(
              msg.encrypted_metadata!,
              msg.metadata_nonce!,
              msg.metadata_version,
            ),
          )
        : Promise.resolve(msg.metadata ?? null),
    ]);

    if (reactions_ready) {
      await settle_within(
        reactions_ready,
        REACTION_PAINT_WAIT_MS,
        () => undefined,
      );
    }

    if (!content) {
      complete = false;

      return {
        id: msg.id,
        item_type: msg.item_type as "received" | "sent" | "draft",
        sender_name: get_active_translations().common.unknown_sender,
        sender_email: "",
        ...unopened_message_fields(is_temporary),
        html_content: undefined,
        timestamp: msg.created_at,
        is_read: decrypted_metadata?.is_read ?? false,
        is_starred: decrypted_metadata?.is_starred ?? false,
        is_deleted: false,
        is_trashed: resolve_thread_trash_flag(msg.is_trashed, options),
        is_external: msg.is_external ?? false,
        system_origin: msg.system_origin,
        ...thread_recipient_key(msg),
        sender_verified_domain: msg.sender_verified
          ? msg.sender_verified_domain
          : undefined,
        sender_aligned: msg.sender_aligned,
        send_status: msg.send_status ?? decrypted_metadata?.send_status,
        send_error: msg.send_error,
        encrypted_metadata: msg.encrypted_metadata,
        metadata_nonce: msg.metadata_nonce,
        metadata_version: msg.metadata_version,
        spf_result: msg.spf_result,
        dkim_result: msg.dkim_result,
        dmarc_result: msg.dmarc_result,
        spam_score: msg.spam_score,
        spam_signals: msg.spam_signals,
        is_spam: msg.is_spam,
        routing_token: msg.routing_token,
        reactions: reacted.reactions,
      };
    }

    return {
      id: msg.id,
      item_type: msg.item_type as "received" | "sent" | "draft",
      sender_name: content.sender_name,
      sender_email: content.sender_email,
      ...(content.display_sender_email !== undefined
        ? {
            display_sender_name: content.display_sender_name,
            display_sender_email: content.display_sender_email,
            forwarding_service: content.forwarding_service,
          }
        : {}),
      subject: content.subject,
      body: content.body,
      html_content: content.html_content,
      text_part: content.text_part,
      timestamp: content.sent_at || msg.created_at,
      is_read: decrypted_metadata?.is_read ?? false,
      is_starred: decrypted_metadata?.is_starred ?? false,
      attachment_count: decrypted_metadata?.attachment_count,
      is_deleted: false,
      is_trashed: resolve_thread_trash_flag(msg.is_trashed, options),
      is_external: msg.is_external ?? false,
      system_origin: msg.system_origin,
      ...thread_recipient_key(msg),
      e2e_verified: content.e2e_verified,
      e2e_sender_bound: content.e2e_sender_bound,
      e2e_details_sealed: content.e2e_details_sealed,
      body_was_encrypted: content.body_was_encrypted,
      ...(content.envelope_source
        ? { envelope_source: content.envelope_source }
        : {}),
      ...sender_identity_field(
        stronger_sender_identity(
          content.sender_identity,
          get_message_sender_identity(msg.id),
        ),
      ),
      ...(content.sender_verification
        ? { sender_verification: content.sender_verification }
        : {}),
      ...(content.decrypted_content_tag
        ? { decrypted_content_tag: content.decrypted_content_tag }
        : {}),
      ...(as_sent_encryption_scope(content.sent_encryption_scope)
        ? { sent_encryption_scope: content.sent_encryption_scope }
        : {}),
      sender_verified_domain: msg.sender_verified
        ? msg.sender_verified_domain
        : undefined,
      sender_aligned: msg.sender_aligned,
      send_status: msg.send_status ?? decrypted_metadata?.send_status,
      send_error: msg.send_error,
      encrypted_metadata: msg.encrypted_metadata,
      metadata_nonce: msg.metadata_nonce,
      metadata_version: msg.metadata_version,
      to_recipients: content.to_recipients,
      cc_recipients: content.cc_recipients,
      bcc_recipients: content.bcc_recipients,
      raw_headers: content.raw_headers,
      spf_result: msg.spf_result,
      dkim_result: msg.dkim_result,
      dmarc_result: msg.dmarc_result,
      spam_score: msg.spam_score,
      spam_signals: msg.spam_signals,
      is_spam: msg.is_spam,
      message_group_id: msg.message_group_id,
      routing_token: msg.routing_token,
      reactions: reacted.reactions,
    };
  };
  const decrypt_promises = messages_to_decrypt.map((msg) =>
    settle_within_served_time<DecryptedThreadMessage>(
      decrypt_message(msg),
      THREAD_MESSAGE_DECRYPT_DEADLINE_MS,
      () => {
        complete = false;

        return late_thread_message(msg, options);
      },
    ),
  );
  const results = await report_thread_progress(
    decrypt_promises,
    options?.on_partial,
  );

  decrypted_messages.push(...visible_in_order(results));

  await resolve_reaction_emojis(decrypted_messages, our_email, owner);

  return {
    messages: decrypted_messages,
    thread_data,
    truncated,
    older_cursor,
    ...(complete && !has_unresolved_reactions(decrypted_messages)
      ? { signature }
      : {}),
  };
}

export async function fetch_and_decrypt_virtual_group(
  ids: string[],
  our_email_hint?: string,
): Promise<DecryptedThreadMessage[]> {
  const owner = await capture_session_owner();
  const our_email = await resolve_our_email(our_email_hint);
  const response = await list_mail_items({ ids });

  if (response.error || !response.data) {
    return [];
  }

  const visible_items = filter_locked_mail_items(
    response.data.items.filter((item) => !item.is_spam && !item.is_reaction),
  );

  const decrypt_promises = visible_items.map(async (item) => {
    const payload_unavailable = item.payload_unavailable === true;
    const [{ envelope, retry_later }, decrypted_metadata] = await Promise.all([
      payload_unavailable
        ? Promise.resolve({ envelope: null, retry_later: true })
        : open_thread_envelope<DecryptedEnvelope>(item),
      item.encrypted_metadata && item.metadata_nonce
        ? decrypt_mail_metadata(
            item.encrypted_metadata,
            item.metadata_nonce,
            item.metadata_version,
          )
        : Promise.resolve(item.metadata ?? null),
    ]);

    if (!envelope) {
      return {
        id: item.id,
        item_type: item.item_type as "received" | "sent" | "draft",
        sender_name: get_active_translations().common.unknown_sender,
        sender_email: "",
        ...unopened_message_fields(retry_later),
        html_content: undefined,
        timestamp: item.created_at,
        is_read: decrypted_metadata?.is_read ?? false,
        is_starred: decrypted_metadata?.is_starred ?? false,
        is_deleted: false,
        is_trashed: item.is_trashed,
        is_external: item.is_external ?? false,
        system_origin: item.system_origin,
        sender_verified_domain: item.sender_verified
          ? item.sender_verified_domain
          : undefined,
        sender_aligned: item.sender_aligned,
        send_status: item.send_status ?? decrypted_metadata?.send_status,
        send_error: item.send_error,
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
        metadata_version: item.metadata_version,
        routing_token: item.routing_token,
        reactions: received_reactions(item.reactions),
        spf_result: item.spf_result,
        dkim_result: item.dkim_result,
        dmarc_result: item.dmarc_result,
      };
    }

    const sent_encryption_scope = sent_copy_encryption_scope(envelope);
    let resolved_html: string | undefined =
      envelope.body_html ?? envelope.html_body;

    if (resolved_html && /^content-type\s*:/im.test(resolved_html)) {
      resolved_html = try_extract_mime_body(resolved_html) || undefined;
    }
    if (is_ratchet_envelope(resolved_html)) {
      resolved_html = undefined;
    }
    const resolved_text = envelope.body_text ?? envelope.text_body ?? "";
    let body_content =
      has_inbound_pgp_block(resolved_text) ||
      !resolved_html ||
      is_ratchet_envelope(resolved_text)
        ? resolved_text
        : resolved_html;
    const quoted_html_pgp =
      body_content !== resolved_text &&
      is_quoted_inbound_pgp(resolved_text, body_content);
    const stored_body = body_content;
    let body_decrypted = false;
    let body_was_encrypted = is_ratchet_envelope(resolved_text);
    let e2e_verified = false;
    let ratchet_sealed = false;
    let ratchet_untrusted = false;
    let sender_unconfirmed = false;
    let pgp_sender_bound = false;
    let pgp_signature: Parameters<typeof shown_sender_verification>[0] = {};
    let pgp_content_tag: string | undefined;

    if (our_email && body_content.startsWith("{")) {
      const ratchet_env = parse_ratchet_envelope(body_content);

      if (ratchet_env) {
        body_was_encrypted = true;
        const readiness_before = capture_decrypt_readiness();
        let vault = get_vault_from_memory();

        if (!vault) {
          await wait_for_keys_ready();
          vault = get_vault_from_memory();
        }

        if (vault) {
          const ratchet_vault = vault;
          const decrypted = await settle_ratchet_attempt(
            item.id,
            readiness_before,
            () =>
              decrypt_ratchet_message(
                our_email,
                envelope.from.email,
                ratchet_env,
                ratchet_vault,
                item.id,
                server_sent_at(item.created_at),
                owner,
              ),
          );

          if (
            decrypted &&
            decrypted !== RATCHET_PENDING_SENTINEL &&
            decrypted !== RATCHET_UNDECRYPTABLE_SENTINEL
          ) {
            body_content = decrypted;
            body_decrypted = true;
            e2e_verified = is_end_to_end_ratchet_plaintext(decrypted, item.id);
            ratchet_sealed = is_trusted_ratchet_plaintext(decrypted, item.id);
            ratchet_untrusted = !ratchet_sealed;
            sender_unconfirmed = is_only_sender_unconfirmed(decrypted, item.id);
          } else {
            body_content = decrypted || RATCHET_UNDECRYPTABLE_SENTINEL;
          }
        } else {
          settle_decrypt_failure(item.id, {
            ...readiness_before,
            keys_settled: false,
          });
          body_content = RATCHET_PENDING_SENTINEL;
        }
      }
    }

    const plain_proof = plain_proof_for(
      envelope,
      item.id,
      stored_body,
      body_content,
    );

    if (!quoted_html_pgp && has_inbound_pgp_block(body_content)) {
      body_was_encrypted = true;
      const resolved = await resolve_inbound_pgp_body(
        body_content,
        envelope.from?.email,
        item.id,
        plain_proof,
      );

      body_content = resolved.body;
      body_decrypted = body_decrypted || resolved.decrypted;
      e2e_verified = e2e_verified || pgp_body_end_to_end(resolved, item);
      pgp_sender_bound = resolved.verified;
      if (resolved.decrypted) {
        pgp_signature = resolved;
        pgp_content_tag = resolved.decrypted_content_tag;
      }
    } else {
      record_plain_quote_basis(item.id, plain_proof);
    }

    const password_protected = is_password_protected_body(body_content);
    const pre_mime = body_content;

    body_content = password_protected
      ? body_content
      : try_extract_mime_body(body_content);
    const mime_extracted = body_content !== pre_mime;

    if (body_decrypted) {
      body_content = body_content.trim();
    }

    const subject_bundle = extract_subject_bundle(body_content);

    if (subject_bundle.subject !== null) {
      body_content = subject_bundle.body;
      if (!envelope.subject) {
        envelope.subject = subject_bundle.subject;
      }
    }

    const fields_sealed = are_fields_sealed(
      subject_bundle,
      ratchet_sealed,
      pgp_sender_bound,
    );

    const envelope_source = envelope_source_id(item);

    settle_sealed_fields(
      envelope,
      subject_bundle,
      fields_sealed,
      item.id,
      envelope_source,
      sender_unconfirmed,
    );

    const content_is_html = is_html_content(body_content);
    const html_had_pgp =
      resolved_html?.includes("-----BEGIN PGP MESSAGE-----") ?? false;
    let effective_html: string | undefined =
      (body_decrypted || mime_extracted) && content_is_html
        ? body_content
        : (html_had_pgp || has_inbound_pgp_block(resolved_text)) &&
            body_decrypted
          ? undefined
          : sealed_html_source(
              resolved_html,
              ratchet_sealed || ratchet_untrusted,
            );

    if (is_ratchet_envelope(effective_html) || password_protected) {
      effective_html = undefined;
    }

    const html_bundle = unwrap_bundle_html(effective_html);

    effective_html = bounded_markup(html_bundle.html);
    if (html_bundle.subject !== null && !envelope.subject) {
      envelope.subject = html_bundle.subject;
    }

    const shown_verification = prevailing_sender_verification(
      envelope.sender_verification,
      shown_sender_verification(pgp_signature, envelope),
    );

    return {
      id: item.id,
      item_type: item.item_type as "received" | "sent" | "draft",
      sender_name:
        envelope.from?.name || envelope.from?.email?.split("@")[0] || "",
      sender_email: envelope.from?.email || "",
      ...(resolve_forwarding_display(
        envelope.from,
        envelope.raw_headers,
        item,
      ) ?? {}),
      subject: envelope.subject,
      body: bounded_markup(body_content),
      html_content: effective_html,
      text_part:
        body_decrypted || ratchet_sealed
          ? undefined
          : sender_text_alternative(effective_html, resolved_text),
      timestamp: envelope.sent_at || item.message_ts || item.created_at,
      is_read: decrypted_metadata?.is_read ?? false,
      is_starred: decrypted_metadata?.is_starred ?? false,
      is_deleted: false,
      is_trashed: item.is_trashed,
      is_external: item.is_external ?? false,
      system_origin: item.system_origin,
      e2e_verified: e2e_verified || sent_encryption_scope !== undefined,
      e2e_sender_bound:
        ratchet_sealed ||
        pgp_sender_bound ||
        sent_encryption_scope !== undefined,
      e2e_details_sealed: has_sealed_details(subject_bundle, fields_sealed),
      ...(body_was_encrypted ? { body_was_encrypted } : {}),
      ...(envelope_source ? { envelope_source } : {}),
      ...sender_identity_field(
        carried_sender_identity(envelope, item.id, ratchet_untrusted),
      ),
      ...(sent_encryption_scope ? { sent_encryption_scope } : {}),
      ...(shown_verification
        ? { sender_verification: shown_verification }
        : {}),
      ...(pgp_content_tag ? { decrypted_content_tag: pgp_content_tag } : {}),
      sender_verified_domain: item.sender_verified
        ? item.sender_verified_domain
        : undefined,
      sender_aligned: item.sender_aligned,
      send_status: item.send_status ?? decrypted_metadata?.send_status,
      send_error: item.send_error,
      encrypted_metadata: item.encrypted_metadata,
      metadata_nonce: item.metadata_nonce,
      metadata_version: item.metadata_version,
      to_recipients: envelope.to || [],
      cc_recipients: envelope.cc || [],
      bcc_recipients: envelope.bcc || [],
      raw_headers: envelope.raw_headers,
      message_group_id: item.message_group_id,
      routing_token: item.routing_token,
      reactions: received_reactions(item.reactions),
      spf_result: item.spf_result,
      dkim_result: item.dkim_result,
      dmarc_result: item.dmarc_result,
    };
  });

  const decrypted = await Promise.all(decrypt_promises);
  const results = decrypted.filter(
    (msg) => !is_reaction_payload_body(msg.body),
  );

  results.sort((a, b) => compare_timestamps_asc(a.timestamp, b.timestamp));

  await resolve_reaction_emojis(results, our_email, owner);

  return results;
}

export function get_thread_message_count(
  messages: DecryptedThreadMessage[],
): number {
  return messages.filter((m) => !m.is_deleted).length;
}

export function get_latest_expanded_id(
  messages: DecryptedThreadMessage[],
): string | null {
  const visible_messages = messages.filter((m) => !m.is_deleted);

  if (visible_messages.length === 0) return null;

  return visible_messages[visible_messages.length - 1].id;
}

export async function get_or_create_thread_token(
  original_email_id: string,
  existing_thread_token?: string,
): Promise<string | null> {
  if (existing_thread_token) {
    return existing_thread_token;
  }

  const server_thread_token = await read_server_thread_token(original_email_id);

  if (server_thread_token) {
    return server_thread_token;
  }

  if (!get_vault_from_memory()) {
    await wait_for_keys_ready();
  }

  if (!get_vault_from_memory()) return null;

  const material = new TextEncoder().encode(
    "astermail-thread:" + original_email_id,
  );
  const hash = await crypto.subtle.digest(HASH_ALG, material);
  const thread_token = array_to_base64(new Uint8Array(hash));

  const create_result = await create_thread({
    thread_token,
    encrypted_meta: "",
    meta_nonce: "",
  });

  if (create_result.error && !create_result.error.includes("already exists")) {
    return null;
  }

  const link_result = await link_mail_to_thread(
    original_email_id,
    thread_token,
  );

  if (link_result.error) {
    return read_server_thread_token(original_email_id);
  }

  return thread_token;
}

async function read_server_thread_token(
  mail_item_id: string,
): Promise<string | null> {
  try {
    const result = await get_mail_item(mail_item_id);

    return result.data?.thread_token || null;
  } catch {
    return null;
  }
}
