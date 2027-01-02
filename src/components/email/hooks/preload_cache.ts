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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { DecryptedEmail } from "@/components/email/hooks/email_detail_types";
import type {
  ExternalContentReport,
  SanitizeResult,
} from "@/lib/html_sanitizer";
import type {
  ThreadReplySentEventDetail,
  ThreadReplyOptimisticEventDetail,
  ThreadReplyCancelledEventDetail,
  MailItemUpdatedEventDetail,
  ThreadDraftChangedEventDetail,
} from "@/hooks/mail_events";
import type { SenderTrustSource } from "@/lib/utils";

import { renderable_html_part } from "@/lib/message_markup";
import { get_email_username, is_system_email } from "@/lib/utils";
import { extract_reply_to } from "@/utils/reply_to";
import { get_mail_item } from "@/services/api/mail";
import {
  fetch_and_decrypt_thread_messages,
  resolve_reaction_emojis,
} from "@/services/thread_service";
import { record_plain_quote_basis } from "@/services/quote_basis_store";
import { received_reactions } from "@/services/received_reactions";
import { attach_reactions, start_reactions } from "@/services/reaction_preload";
import {
  try_decrypt_ratchet_body,
  resolve_inbound_pgp_body,
  pgp_body_source,
  has_inbound_pgp_block,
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
import {
  get_vault_from_memory,
  wait_for_keys_ready,
  are_keys_ready,
} from "@/services/crypto/memory_key_store";
import {
  get_draft_by_thread,
  type DraftWithContent,
} from "@/services/api/multi_drafts";
import { detect_unsubscribe_info } from "@/utils/unsubscribe_detector";
import {
  sealed_html_source,
  are_fields_sealed,
  has_sealed_details,
  sealed_timestamp,
  settle_sealed_fields,
} from "@/services/crypto/sealed_message_fields";
import { prevailing_sender_verification } from "@/services/crypto/envelope_verification";
import { shown_sender_verification } from "@/services/crypto/signed_from";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import { decrypt_mail_metadata } from "@/services/crypto/mail_metadata";
import { sent_copy_encryption_scope } from "@/services/crypto/sent_encryption_evidence";
import { pgp_body_end_to_end } from "@/services/crypto/internal_sender_authentication";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import {
  carried_sender_identity,
  is_untrusted_ratchet_body,
  plain_proof_for,
  sender_identity_field,
} from "@/components/email/shared/sender_identity_carry";
import { bounded_markup } from "@/lib/bounded_markup";
import {
  sanitize_html,
  sanitize_preview_html,
  is_html_content,
  has_rich_html,
  plain_text_to_html,
} from "@/lib/html_sanitizer";
import { get_image_proxy_url } from "@/lib/image_proxy";
import { envelope_shows_attachment } from "@/lib/embedded_images";
import { strip_remote_css_fetches } from "@/lib/html_sanitizer_css";
import { should_defer_proxied_images } from "@/lib/image_proxy_grant";
import { defer_proxied_images } from "@/lib/deferred_proxy_images";
import { contain_untrusted_html } from "@/lib/untrusted_sources";
import { is_any_lockdown_active } from "@/services/lockdown_store";
import { get_current_account } from "@/services/account_manager";
import {
  MAX_FRAME_HEIGHT_PX,
  set_cached_iframe_height,
  get_cached_iframe_height,
  email_viewer_measure_width,
} from "@/components/email/sandboxed_email_renderer";
import { EMAIL_BODY_CSS } from "@/lib/email_body_styles";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import { ignore_error } from "@/lib/ignore_error";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  earlier_thread_message_ids,
  extract_cid_references,
  resolve_cid_references,
  revoke_cid_blob_urls,
} from "@/lib/cid_resolver";
import { prefetch_attachment_meta } from "@/services/attachment_meta_cache";
import { prefetch_attachment_previews } from "@/services/attachment_preview_cache";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { build_body_preview, clip_code_points } from "@/utils/preview_text";
import { move_leading_footer_to_end } from "@/components/email/message_body_parts";
import {
  has_readable_body,
  include_opened_message,
} from "@/components/email/thread_message_merge";
import {
  evict_stale_cache_entries,
  get_preload_cache,
  get_preload_email_font_stack,
  get_preload_email_zoom,
  get_preload_generation,
  get_preload_in_flight,
  get_preload_account_epoch,
  invalidate_in_flight_preloads,
  claim_in_flight_preload,
  close_preload_ready_signal,
  is_preload_still_wanted,
  open_preload_ready_signal,
  peek_preloaded_email,
  register_speculative_preload,
  release_speculative_preload,
  type PreloadedCidHtml,
  type PreloadedEmail,
  type SpeculativePreload,
  type PreloadedSanitizedContent,
} from "@/components/email/hooks/preload_cache_store";
import { track_opened_preload } from "@/components/email/hooks/preload_opened";

export {
  await_preloaded_email,
  claim_in_flight_preload,
  clear_preload_cache,
  consume_preloaded_email,
  delete_preloaded_email,
  get_preload_cache,
  get_preload_in_flight,
  get_preloaded_email,
  is_preload_busy,
  is_preloaded_email_fresh,
  mark_preload_stale,
  peek_preloaded_email,
  pop_preloaded_cid,
  pop_preloaded_thread_cid,
  PRELOAD_FRESH_MS,
  set_preload_email_font_px,
  set_preload_email_font_stack,
} from "@/components/email/hooks/preload_cache_store";
export type {
  PreloadedEmail,
  PreloadedSanitizedContent,
} from "@/components/email/hooks/preload_cache_store";

const EMPTY_EXTERNAL_CONTENT: ExternalContentReport = {
  has_remote_images: false,
  has_remote_fonts: false,
  has_remote_css: false,
  has_tracking_pixels: false,
  blocked_count: 0,
  blocked_items: [],
  cleaned_links: [],
};

const preload_cache = get_preload_cache();
const preload_in_flight = get_preload_in_flight();

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: (deadline: { timeRemaining: () => number }) => void,
    options?: { timeout: number },
  ) => number;
};

function next_idle(timeout_ms = 400): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const idle = (window as IdleWindow).requestIdleCallback;

  return new Promise((resolve) => {
    if (idle) {
      idle(() => resolve(), { timeout: timeout_ms });

      return;
    }

    window.setTimeout(() => resolve(), 0);
  });
}

function request_preload_thread(
  item: { thread_token?: string; is_trashed?: boolean; is_spam?: boolean },
  user_email?: string,
): ReturnType<typeof fetch_and_decrypt_thread_messages> {
  return fetch_and_decrypt_thread_messages(item.thread_token!, user_email, {
    is_trashed: !!item.is_trashed,
    is_spam: !!item.is_spam,
  });
}

async function request_preload_draft(
  thread_token: string,
): Promise<DraftWithContent | null> {
  if (!are_keys_ready()) {
    await wait_for_keys_ready();
  }

  const vault = get_vault_from_memory();

  if (!vault) return null;

  const draft_result = await get_draft_by_thread(thread_token, vault);

  return draft_result.data ?? null;
}

function revoke_entry_cid_urls(entry: PreloadedEmail): void {
  if (entry.cid_resolved) revoke_cid_blob_urls(entry.cid_resolved.blob_urls);
  for (const resolved of entry.thread_cid_resolved.values()) {
    if (resolved.blob_urls === entry.cid_resolved?.blob_urls) continue;
    revoke_cid_blob_urls(resolved.blob_urls);
  }
}

function invalidate_thread_in_preload_cache(
  thread_token: string,
  original_email_id?: string,
): void {
  invalidate_in_flight_preloads();
  for (const [key, cached] of preload_cache.entries()) {
    if (
      cached.mail_item.thread_token === thread_token ||
      (original_email_id && key === original_email_id)
    ) {
      preload_cache.set(key, { ...cached, is_stale: true });
    }
  }
}

function apply_thread_draft_to_preload_cache(
  thread_token: string,
  draft: DraftWithContent | null,
): void {
  for (const [key, cached] of preload_cache.entries()) {
    if (cached.mail_item.thread_token !== thread_token) continue;

    preload_cache.set(key, { ...cached, thread_draft: draft });
  }
}

if (typeof window !== "undefined") {
  window.addEventListener(MAIL_EVENTS.THREAD_DRAFT_CHANGED, ((
    event: CustomEvent<ThreadDraftChangedEventDetail>,
  ) => {
    if (!event.detail) return;

    apply_thread_draft_to_preload_cache(
      event.detail.thread_token,
      event.detail.draft,
    );
  }) as EventListener);

  window.addEventListener(MAIL_EVENTS.THREAD_REPLY_SENT, ((
    event: CustomEvent<ThreadReplySentEventDetail>,
  ) => {
    if (event.detail) {
      invalidate_thread_in_preload_cache(
        event.detail.thread_token,
        event.detail.original_email_id,
      );
    }
  }) as EventListener);

  window.addEventListener(MAIL_EVENTS.THREAD_REPLY_OPTIMISTIC, ((
    event: CustomEvent<ThreadReplyOptimisticEventDetail>,
  ) => {
    const detail = event.detail;

    if (!detail) return;

    const optimistic_msg: DecryptedThreadMessage = {
      id: detail.optimistic_id,
      item_type: "sent",
      sender_name: detail.sender_name,
      sender_email: detail.sender_email,
      subject: detail.subject,
      body: detail.body,
      html_content: detail.body,
      timestamp: new Date().toISOString(),
      is_read: true,
      is_starred: false,
      is_deleted: false,
      is_external: false,
      is_sending: true,
      to_recipients: detail.to_recipients,
      cc_recipients: detail.cc_recipients ?? [],
    };

    for (const [key, cached] of preload_cache.entries()) {
      if (
        cached.mail_item.thread_token === detail.thread_token ||
        (detail.original_email_id && key === detail.original_email_id)
      ) {
        const already_has = cached.thread_messages.some(
          (m) => m.id === detail.optimistic_id,
        );

        preload_cache.set(key, {
          ...cached,
          thread_draft: null,
          thread_signature: undefined,
          thread_messages: already_has
            ? cached.thread_messages
            : [...cached.thread_messages, optimistic_msg],
        });
      }
    }
  }) as EventListener);

  window.addEventListener(MAIL_EVENTS.THREAD_REPLY_CANCELLED, ((
    event: CustomEvent<ThreadReplyCancelledEventDetail>,
  ) => {
    const detail = event.detail;

    if (!detail) return;

    for (const [key, cached] of preload_cache.entries()) {
      if (cached.mail_item.thread_token === detail.thread_token) {
        preload_cache.set(key, {
          ...cached,
          thread_signature: undefined,
          thread_messages: cached.thread_messages.filter(
            (m) => m.id !== detail.optimistic_id,
          ),
        });
      }
    }
  }) as EventListener);

  window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, ((
    event: CustomEvent<MailItemUpdatedEventDetail>,
  ) => {
    const detail = event.detail;

    if (!detail) return;

    const cached = preload_cache.get(detail.id);

    if (!cached) return;

    const has_read_change = detail.is_read !== undefined;
    const has_star_change = detail.is_starred !== undefined;
    const has_pin_change = detail.is_pinned !== undefined;
    const has_metadata_change =
      detail.encrypted_metadata !== undefined &&
      detail.metadata_nonce !== undefined;
    const has_tags_change = detail.tags !== undefined;
    const has_unrepresentable_change =
      detail.is_archived !== undefined ||
      detail.is_trashed !== undefined ||
      detail.is_spam !== undefined ||
      detail.snoozed_until !== undefined;

    if (has_unrepresentable_change) {
      invalidate_in_flight_preloads();
      preload_cache.set(detail.id, { ...cached, is_stale: true });

      return;
    }

    if (
      !has_read_change &&
      !has_star_change &&
      !has_pin_change &&
      !has_metadata_change &&
      !has_tags_change
    ) {
      return;
    }

    preload_cache.set(detail.id, {
      ...cached,
      email: {
        ...cached.email,
        ...(has_read_change && { is_read: detail.is_read! }),
        ...(has_star_change && { is_starred: detail.is_starred! }),
      },
      mail_item: {
        ...cached.mail_item,
        ...(has_read_change && { is_read: detail.is_read }),
        ...(has_star_change && { is_starred: detail.is_starred }),
        ...(has_pin_change && { is_pinned: detail.is_pinned }),
        ...(has_tags_change && {
          tag_tokens: detail.tags!.map((tag) => tag.id),
        }),
        ...(has_pin_change &&
          cached.mail_item.metadata && {
            metadata: {
              ...cached.mail_item.metadata,
              is_pinned: detail.is_pinned!,
            },
          }),
        ...(has_metadata_change && {
          encrypted_metadata: detail.encrypted_metadata,
          metadata_nonce: detail.metadata_nonce,
        }),
      },
      thread_signature: undefined,
      thread_messages: cached.thread_messages.map((message) =>
        message.id === detail.id
          ? {
              ...message,
              ...(has_read_change && { is_read: detail.is_read! }),
              ...(has_star_change && { is_starred: detail.is_starred! }),
            }
          : message,
      ),
    });
  }) as EventListener);
}

function presanitize(
  html_content: string | undefined,
  body: string,
  sender: SenderTrustSource,
): PreloadedSanitizedContent {
  const source = { html_content, body };
  const raw = move_leading_footer_to_end(
    renderable_html_part(html_content, body) || body,
  );
  const is_plain = !raw || !has_rich_html(raw);
  const is_system = is_system_email(sender);

  if (!is_html_content(raw)) {
    return {
      source,
      html: plain_text_to_html(raw),
      is_plain_text: true,
      external_content: EMPTY_EXTERNAL_CONTENT,
    };
  }

  const result: SanitizeResult = sanitize_html(raw, {
    external_content_mode: is_system ? "always" : "ask",
    image_proxy_url: get_image_proxy_url(),
    sandbox_mode: true,
    lockdown_mode: is_any_lockdown_active(),
  });

  return {
    source,
    html: result.html,
    body_background: result.body_background,
    is_plain_text: is_plain,
    external_content: result.external_content,
  };
}

let measure_container: HTMLDivElement | null = null;

function premeasure_height(
  email_id: string,
  sanitized_html: string,
  is_plain_text: boolean,
  body_background?: string,
): void {
  if (get_cached_iframe_height(email_id) !== undefined) return;

  const email_zoom = get_preload_email_zoom();
  const email_font_stack = get_preload_email_font_stack();

  if (!measure_container || !document.body.contains(measure_container)) {
    measure_container = document.createElement("div");
    measure_container.style.cssText =
      "position:fixed;left:-20000px;top:0;pointer-events:none;visibility:hidden;overflow:hidden;height:0";
    document.body.appendChild(measure_container);
  }

  const viewer_width = Math.max(400, email_viewer_measure_width());

  const wrapper = document.createElement("div");
  const shadow = wrapper.attachShadow({ mode: "open" });

  wrapper.style.cssText = `width:${viewer_width}px;position:absolute;left:0;top:0`;

  const body_style = is_plain_text
    ? `margin:0;padding:16px 20px;font-family:${email_font_stack};font-size:14px;line-height:1.6;white-space:pre-wrap;word-wrap:break-word;zoom:${email_zoom}`
    : `margin:0;padding:8px 16px 8px 16px;background-color:${body_background || "transparent"};zoom:${email_zoom}`;

  const contained_html = strip_remote_css_fetches(
    contain_untrusted_html(sanitize_preview_html(sanitized_html)),
  );
  const measured_html = should_defer_proxied_images()
    ? defer_proxied_images(contained_html, get_image_proxy_url())
    : contained_html;

  shadow.innerHTML =
    `<style>${EMAIL_BODY_CSS}</style>` +
    `<div style="${body_style}">${measured_html}</div>`;

  measure_container.appendChild(wrapper);

  const content = shadow.querySelector("div");
  const rect = content ? content.getBoundingClientRect() : null;
  const content_zoom = parseFloat(email_zoom) || 1;
  const scaled_scroll_height = content
    ? Math.min(content.scrollHeight, content.scrollHeight * content_zoom)
    : 0;
  const height = content
    ? Math.min(
        Math.max(rect?.height ?? 0, scaled_scroll_height) + 8,
        MAX_FRAME_HEIGHT_PX,
      )
    : 0;

  measure_container.removeChild(wrapper);

  if (height > 0) {
    set_cached_iframe_height(email_id, height);
  }
}

export async function preload_email_detail(
  target_id: string,
  user_email?: string,
  force?: boolean,
  conversation_grouping?: boolean,
  speculative?: SpeculativePreload,
): Promise<void> {
  if (!force) {
    const existing = peek_preloaded_email(target_id, user_email);

    if (
      existing &&
      existing.conversation_grouping === (conversation_grouping !== false)
    ) {
      return;
    }
  }
  if (preload_in_flight.has(target_id)) {
    return speculative
      ? preload_in_flight.get(target_id)
      : claim_in_flight_preload(target_id);
  }
  if (speculative) register_speculative_preload(target_id, speculative);
  const started_generation = get_preload_generation();
  const started_account_epoch = get_preload_account_epoch();
  const started_at = Date.now();

  const signal_ready = open_preload_ready_signal(target_id);
  const settle_opened = track_opened_preload(target_id, started_generation);
  let task: Promise<void> | undefined;

  task = (async () => {
    try {
      const owner = await capture_session_owner();
      const response = await get_mail_item(target_id);

      if (response.error || !response.data) return;

      const item = response.data;
      const early_reactions = start_reactions(
        item.reactions,
        user_email,
        owner,
      );
      const metadata_request =
        !item.metadata && item.encrypted_metadata && item.metadata_nonce
          ? decrypt_mail_metadata(
              item.encrypted_metadata,
              item.metadata_nonce,
              item.metadata_version,
            )
          : Promise.resolve(item.metadata ?? null);

      metadata_request.catch(() => {});

      const thread_request =
        conversation_grouping !== false && item.thread_token && are_keys_ready()
          ? request_preload_thread(item, user_email)
          : null;
      const draft_request = item.thread_token
        ? request_preload_draft(item.thread_token)
        : Promise.resolve(null);

      thread_request?.catch(() => {});
      draft_request.catch(() => {});

      const envelope = await decrypt_mail_envelope(
        item.encrypted_envelope,
        item.envelope_nonce,
        item.id,
      );

      if (!envelope) return;

      const decrypted_metadata = await metadata_request;

      if (decrypted_metadata) {
        item.metadata = decrypted_metadata;
      }

      let resolved_html = envelope.body_html ?? envelope.html_body ?? undefined;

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
            item.id,
            item.created_at,
            owner,
          )
        : resolved_text;

      const plain_proof = plain_proof_for(
        envelope,
        item.id,
        resolved_text,
        body_text,
      );

      if (is_pending_decrypt_body(body_text)) {
        record_plain_quote_basis(item.id, plain_proof);

        return;
      }

      const sent_encryption_scope = sent_copy_encryption_scope(envelope);
      const ratchet_sealed = is_ratchet_verified_body(
        resolved_text,
        body_text,
        item.id,
      );
      const sender_unconfirmed = is_ratchet_sender_unconfirmed_body(
        resolved_text,
        body_text,
        item.id,
      );
      const sender_identity = carried_sender_identity(
        envelope,
        item.id,
        is_untrusted_ratchet_body(resolved_text, body_text, item.id),
      );

      resolved_html = sealed_html_source(
        resolved_html,
        is_decrypted_ratchet_body(resolved_text, body_text),
      );
      body_text = pgp_body_source(body_text, resolved_html, resolved_text);
      const pre_pgp_text = body_text;
      const body_was_encrypted =
        is_ratchet_envelope(resolved_text) ||
        has_inbound_pgp_block(pre_pgp_text);
      const pgp = await resolve_inbound_pgp_body(
        body_text,
        envelope.from?.email,
        item.id,
        plain_proof,
      );

      body_text = pgp.body;
      const e2e_sender_bound =
        ratchet_sealed || sent_encryption_scope !== undefined || pgp.verified;
      const e2e_verified =
        pgp_body_end_to_end(pgp, item) ||
        e2e_sender_bound ||
        is_ratchet_end_to_end_body(resolved_text, pre_pgp_text, item.id);

      const password_protected = is_password_protected_body(body_text);
      const pre_mime_text = body_text;

      body_text = password_protected
        ? body_text
        : try_extract_mime_body(body_text);
      const mime_extracted = body_text !== pre_mime_text;

      const subject_bundle = password_protected
        ? { subject: null, body: body_text }
        : extract_subject_bundle(body_text);

      if (subject_bundle.subject !== null) {
        body_text = subject_bundle.body;
        if (!envelope.subject) {
          envelope.subject = subject_bundle.subject;
        }
      }

      const fields_sealed = are_fields_sealed(
        subject_bundle,
        ratchet_sealed,
        pgp.verified === true,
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
      const attachment_meta_ready = prefetch_attachment_meta([target_id]);
      const e2e_details_sealed = has_sealed_details(
        subject_bundle,
        fields_sealed,
      );

      const pgp_was_decrypted = body_text !== pre_pgp_text;
      const html_has_pgp =
        has_inbound_pgp_block(resolved_html ?? "") && pgp_was_decrypted;
      const text_had_pgp =
        has_inbound_pgp_block(pre_pgp_text) && pgp_was_decrypted;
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

      if (is_ratchet_envelope(safe_html) || password_protected) {
        safe_html = undefined;
      }

      const html_bundle = unwrap_bundle_html(safe_html);

      safe_html = bounded_markup(html_bundle.html);
      if (!password_protected) body_text = bounded_markup(body_text);
      if (html_bundle.subject !== null && !envelope.subject) {
        envelope.subject = html_bundle.subject;
      }

      const unsubscribe_info = detect_unsubscribe_info(
        resolved_html || "",
        body_text,
        {
          list_unsubscribe: envelope.list_unsubscribe,
          list_unsubscribe_post: envelope.list_unsubscribe_post,
        },
      );

      const forwarding = resolve_forwarding_display(
        envelope.from,
        envelope.raw_headers,
        item,
      );

      const preload_reply_to = extract_reply_to(envelope.raw_headers);
      const shown_verification = prevailing_sender_verification(
        envelope.sender_verification,
        shown_sender_verification(pgp.decrypted ? pgp : {}, envelope),
      );
      const sender_verification = shown_verification
        ? { sender_verification: shown_verification }
        : {};
      const decrypted: DecryptedEmail = {
        id: item.id,
        sender: envelope.from.name || get_email_username(envelope.from.email),
        sender_email: envelope.from.email,
        ...(forwarding ?? {}),
        is_external: item.is_external,
        system_origin: item.system_origin,
        ...sender_identity_field(sender_identity),
        e2e_verified,
        e2e_sender_bound,
        e2e_details_sealed,
        body_was_encrypted,
        sent_encryption_scope,
        ...sender_verification,
        sender_verified_domain: item.sender_verified
          ? item.sender_verified_domain
          : undefined,
        sender_aligned: item.sender_aligned,
        send_status: item.send_status,
        send_error: item.send_error,
        raw_headers: envelope.raw_headers,
        reply_to: preload_reply_to
          ? { name: preload_reply_to.name, email: preload_reply_to.email }
          : undefined,
        subject: envelope.subject || "",
        preview: password_protected
          ? ""
          : clip_code_points(
              build_body_preview(body_text, safe_html ?? ""),
              200,
            ),
        timestamp: new Date(envelope.sent_at || item.created_at).toLocaleString(
          app_locale(),
          { timeZone: get_display_time_zone() },
        ),
        is_read: item.is_read ?? decrypted_metadata?.is_read ?? false,
        is_starred: decrypted_metadata?.is_starred ?? false,
        has_attachment:
          envelope_shows_attachment(
            decrypted_metadata?.has_attachments,
            envelope,
          ) || (pgp.decrypted_attachments?.length ?? 0) > 0,
        thread_count: 1,
        body: body_text,
        html_content: safe_html,
        to: envelope.to || [],
        cc: envelope.cc || [],
        bcc: envelope.bcc || [],
        replies: [],
        attachments: [],
        labels: [],
        unsubscribe_info,
      };

      const single_message: DecryptedThreadMessage = {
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
        is_read: item.is_read ?? decrypted_metadata?.is_read ?? false,
        is_starred: decrypted_metadata?.is_starred ?? false,
        is_deleted: false,
        is_trashed: item.is_trashed,
        is_external: item.is_external,
        system_origin: item.system_origin,
        e2e_verified,
        e2e_sender_bound,
        e2e_details_sealed,
        body_was_encrypted,
        ...(envelope_source ? { envelope_source } : {}),
        sent_encryption_scope,
        ...sender_verification,
        ...sender_identity_field(sender_identity),
        sender_verified_domain: item.sender_verified
          ? item.sender_verified_domain
          : undefined,
        sender_aligned: item.sender_aligned,
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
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
        ...(pgp.decrypted_content_tag
          ? { decrypted_content_tag: pgp.decrypted_content_tag }
          : {}),
      };

      const is_current = () =>
        get_preload_generation() === started_generation &&
        get_preload_account_epoch() === started_account_epoch;

      await attach_reactions(single_message, early_reactions);

      if (is_current() && has_readable_body(single_message)) {
        settle_opened({
          mail_item: item,
          email: decrypted,
          thread_messages: [{ ...single_message }],
          thread_draft: null,
          current_user_email: user_email || "",
          current_user_name: "",
          vault_account_epoch: started_account_epoch,
          thread_sanitized: new Map(),
          thread_cid_resolved: new Map(),
          time: started_at,
          is_stale: false,
          conversation_grouping: conversation_grouping !== false,
        });
      }

      const reactions_ready = resolve_reaction_emojis(
        [single_message],
        user_email,
        owner,
      );

      let thread_messages: DecryptedThreadMessage[] = [single_message];
      let thread_signature: string | undefined;

      if (conversation_grouping !== false && item.thread_token) {
        const thread_result = await (thread_request ??
          request_preload_thread(item, user_email));

        thread_messages = include_opened_message(
          thread_result.messages,
          single_message,
        );
        thread_signature = thread_result.signature;
      }

      await reactions_ready;

      const thread_draft = await draft_request;

      let current_user_name = "";

      try {
        const account = await get_current_account();

        if (account) {
          current_user_name = account.user.display_name || account.user.email;
        }
      } catch (caught) {
        ignore_error("components/email/hooks/preload_cache:task", caught);
      }

      await attachment_meta_ready;
      await prefetch_attachment_meta(thread_messages.map((msg) => msg.id));

      if (!is_current()) return;

      if (
        thread_messages.some(
          (message) =>
            message.payload_unavailable ||
            message.decrypt_failed ||
            is_pending_decrypt_body(message.body),
        )
      ) {
        return;
      }

      const thread_sanitized = new Map<string, PreloadedSanitizedContent>();
      const thread_cid_resolved = new Map<string, PreloadedCidHtml>();
      const old_entry = preload_cache.get(target_id);

      if (old_entry) revoke_entry_cid_urls(old_entry);

      preload_cache.set(target_id, {
        mail_item: item,
        email: decrypted,
        thread_messages,
        ...(thread_signature ? { thread_signature } : {}),
        thread_draft,
        current_user_email: user_email || "",
        current_user_name,
        vault_account_epoch: started_account_epoch,
        thread_sanitized,
        thread_cid_resolved,
        time: started_at,
        is_stale: false,
        conversation_grouping: conversation_grouping !== false,
      });
      evict_stale_cache_entries();
      signal_ready();

      if (!speculative?.skip_previews) {
        void prefetch_attachment_previews(target_id);
      }

      const idle_while_wanted = async (): Promise<boolean> => {
        if (!(await is_preload_still_wanted(target_id))) return false;
        await next_idle();

        return is_preload_still_wanted(target_id);
      };

      for (const msg of thread_messages) {
        if (!has_readable_body(msg)) continue;
        if (!(await idle_while_wanted())) return;
        thread_sanitized.set(
          msg.id,
          presanitize(msg.html_content, msg.body, msg),
        );
      }

      const thread_target = thread_sanitized.get(target_id);

      if (!thread_target && !(await idle_while_wanted())) return;

      const main_sanitized =
        thread_target ?? presanitize(safe_html, body_text, single_message);

      void next_idle(1500).then(() => {
        if (speculative?.skip_previews) return;
        if (speculative && !speculative.is_wanted()) return;
        premeasure_height(
          target_id,
          main_sanitized.html,
          main_sanitized.is_plain_text,
          main_sanitized.body_background,
        );
      });

      let cid_resolved: PreloadedCidHtml | undefined;
      const resolved_cids = new Map<string, PreloadedCidHtml>();

      await Promise.allSettled(
        thread_messages.map(async (msg) => {
          const sanitized = thread_sanitized.get(msg.id);

          if (!sanitized) return;
          if (extract_cid_references(sanitized.html).length === 0) return;
          try {
            const result = await resolve_cid_references(
              sanitized.html,
              msg.id,
              "blob",
              earlier_thread_message_ids(thread_messages, msg.id),
            );

            if (result.unresolved > 0) {
              revoke_cid_blob_urls(result.blob_urls);

              return;
            }
            if (result.blob_urls.length > 0) {
              resolved_cids.set(msg.id, {
                source: sanitized.source,
                html: result.html,
                blob_urls: result.blob_urls,
              });
              if (msg.id === target_id) {
                cid_resolved = {
                  source: sanitized.source,
                  html: result.html,
                  blob_urls: result.blob_urls,
                };
              }
            }
          } catch (caught) {
            ignore_error("components/email/hooks/preload_cache:task", caught);
          }
        }),
      );

      const entry = preload_cache.get(target_id);

      if (entry?.thread_cid_resolved !== thread_cid_resolved) {
        for (const resolved of resolved_cids.values())
          revoke_cid_blob_urls(resolved.blob_urls);

        return;
      }

      for (const [msg_id, resolved] of resolved_cids) {
        thread_cid_resolved.set(msg_id, resolved);
      }
      if (cid_resolved) entry.cid_resolved = cid_resolved;
    } catch (caught) {
      ignore_error("components/email/hooks/preload_cache:task", caught);
    } finally {
      if (preload_in_flight.get(target_id) === task) {
        release_speculative_preload(target_id);
        preload_in_flight.delete(target_id);
        close_preload_ready_signal(target_id);
      }
      signal_ready();
      settle_opened(null);
    }
  })();

  preload_in_flight.set(target_id, task);

  return task;
}
