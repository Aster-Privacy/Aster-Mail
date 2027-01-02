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
import type { TranslationKey } from "@/lib/i18n";
import type { PhishingLevel } from "@/lib/phishing_analyzer";

import { useMemo, useEffect, useRef, useState } from "react";
import {
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
} from "@heroicons/react/24/solid";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";

import {
  SandboxedEmailRenderer,
  get_cached_iframe_height,
} from "@/components/email/sandboxed_email_renderer";
import { UNMEASURED_PLACEHOLDER_HEIGHT } from "@/components/email/sandboxed_email_renderer/helpers";
import {
  guard_body_step,
  readable_fallback_html,
} from "@/components/email/message_body_fallback";
import { TranslationBanner } from "@/components/email/banners/translation_banner";
import { use_email_translation } from "@/components/email/hooks/use_email_translation";
import { analyze_email_content } from "@/lib/phishing_analyzer";
import { ignore_error } from "@/lib/ignore_error";
import { run_after_next_paint } from "@/lib/run_after_next_paint";
import {
  sanitize_html,
  is_html_content,
  has_rich_html,
  plain_text_to_html,
  type ExternalContentReport,
  type SanitizeResult,
} from "@/lib/html_sanitizer";
import { html_to_preview_text } from "@/lib/html_text";
import {
  extract_preview_html,
  move_leading_footer_to_end,
} from "@/components/email/message_body_parts";
import { renderable_html_part } from "@/lib/message_markup";
import {
  has_sender_identity_doubt,
  is_aster_trusted_sender,
  is_system_email,
} from "@/lib/utils";
import {
  effective_remote_image_mode,
  resolve_remote_content_preferences,
} from "@/lib/remote_content_policy";
import { get_image_proxy_url } from "@/lib/image_proxy";
import { MessageBodySkeleton } from "@/components/email/message_body_skeleton";
import { MobileAttachmentRow } from "@/components/mobile/mobile_attachment_row";
import { MobileAttachmentLoadState } from "@/pages/mobile/mobile_attachment_load_state";
import { use_thread_message_attachment_state } from "@/pages/mobile/use_thread_message_attachments";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { stored_attachment_encryption } from "@/components/email/attachment_list/encryption_state";
import { use_changed_file_warning } from "@/hooks/use_changed_file_warning";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import { download_decrypted_attachment } from "@/services/crypto/attachment_crypto";
import { show_toast } from "@/components/toast/simple_toast";
import {
  attachment_error_key,
  download_attachment_by_id,
} from "@/utils/attachment_download";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import {
  SenderIdentityMark,
  SenderIdentityNotice,
} from "@/components/email/banners/sender_identity_notice";
import { AliasSenderNotice } from "@/components/email/banners/alias_sender_notice";
import { SenderTrustBanner } from "@/components/email/banners/sender_trust_banner";
import { RepeatedDeliveryNotice } from "@/components/email/banners/repeated_delivery_notice";
import {
  trusted_sender_name,
  use_sender_trust,
} from "@/hooks/use_sender_trust";
import { saved_contact_name } from "@/lib/sender_trust_store";
import { use_image_domain_trust } from "@/hooks/use_image_domain_trust";
import { reply_to_header_value } from "@/utils/reply_to";
import { use_preferences } from "@/contexts/preferences_context";
import {
  is_locked_attachment_error,
  show_locked_attachment_notice,
} from "@/utils/locked_attachment_notice";
import { note_attachment_opened } from "@/services/locked_attachment_store";
import { clip_with_ellipsis } from "@/utils/preview_text";
import {
  RATCHET_UNDECRYPTABLE_SENTINEL,
  PGP_UNDECRYPTABLE_SENTINEL,
  is_ratchet_envelope,
  is_password_protected_body,
} from "@/utils/email_crypto";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";
import { PgpPasswordProtectedMessage } from "@/components/email/pgp_password_prompt";
import {
  UnopenedMessageNotice,
  unopened_message_preview_key,
} from "@/components/email/unopened_message_notice";
import { use_unavailable_retry } from "@/components/email/use_unavailable_retry";
import { use_translatable_message } from "@/components/email/translation_request_store";
import {
  is_lockdown_enabled,
  LOCKDOWN_CHANGED_EVENT,
} from "@/services/lockdown_store";
import { use_body_shown } from "@/services/quote_basis_store";
import { use_auth_safe } from "@/contexts/auth_context";
import { SenderLogoBoundary } from "@/contexts/sender_logo_context";
import { resolve_received_on_address } from "@/utils/delivered_to";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import {
  normalize_alias_candidates,
  use_alias_delivery,
} from "@/hooks/use_alias_delivery";
import {
  message_text_alternative,
  plain_view_html,
  resolve_plain_view,
} from "@/components/email/plain_view";
import { use_plain_view_override } from "@/components/email/plain_view_store";
import { ForwardedViaLine } from "@/components/email/shared/forwarded_via_line";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
import { ThreadMessageActions } from "@/components/email/thread_message_actions";

interface SanitizeJob {
  ready?: SanitizeResult;
  run?: () => SanitizeResult;
}

const EMPTY_EXTERNAL_CONTENT: ExternalContentReport = {
  has_remote_images: false,
  has_remote_fonts: false,
  has_remote_css: false,
  has_tracking_pixels: false,
  blocked_count: 0,
  blocked_items: [],
  cleaned_links: [],
};

const PENDING_CONTENT: SanitizeResult = {
  html: "",
  external_content: EMPTY_EXTERNAL_CONTENT,
  body_background: undefined,
};

export function format_safe_date(
  timestamp: string | number | undefined,
  formatter: (date: Date) => string,
): string {
  if (!timestamp) return "";
  const date = new Date(timestamp);

  if (isNaN(date.getTime())) return "";

  return formatter(date);
}

export function MobileThreadMessage(
  props: Parameters<typeof MobileThreadMessageContent>[0],
) {
  return (
    <SenderLogoBoundary allowed={sender_logo_auth_ok(props.message)}>
      <MobileThreadMessageContent {...props} />
    </SenderLogoBoundary>
  );
}

function MobileThreadMessageContent({
  message,
  is_expanded,
  is_own_message,
  load_remote_content,
  on_toggle,
  on_reply,
  on_forward,
  on_open_menu,
  on_external_content_detected,
  on_image_domain_offered,
  format_detail,
  t,
  force_dark_mode,
  is_unsolicited = false,
  disable_auto_dark_mode,
}: {
  message: DecryptedThreadMessage;
  is_expanded: boolean;
  is_own_message: boolean;
  load_remote_content: boolean;
  on_image_domain_offered?: (domain: string | null, message_id: string) => void;
  on_toggle: () => void;
  on_reply: (msg: DecryptedThreadMessage) => void;
  on_forward: (msg: DecryptedThreadMessage) => void;
  on_open_menu: (msg: DecryptedThreadMessage) => void;
  on_external_content_detected?: (
    report: ExternalContentReport,
    message_id: string,
  ) => void;
  format_detail: (date: Date) => string;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  force_dark_mode?: boolean;
  is_unsolicited?: boolean;
  disable_auto_dark_mode?: boolean;
}) {
  const { preferences } = use_preferences();
  const auth = use_auth_safe();
  const user_id = auth?.user?.id ?? null;
  const account_id = auth?.current_account_id ?? "";
  const [lockdown_active, set_lockdown_active] = useState(() =>
    is_lockdown_enabled(account_id),
  );

  useEffect(() => {
    const update = () =>
      set_lockdown_active(is_lockdown_enabled(auth?.current_account_id ?? ""));

    window.addEventListener(LOCKDOWN_CHANGED_EVENT, update);
    window.addEventListener("storage", update);

    return () => {
      window.removeEventListener(LOCKDOWN_CHANGED_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, [auth?.current_account_id]);

  const [password_unlock, set_password_unlock] = useState<{
    id: string;
    body: string;
    text: string;
  } | null>(null);
  const password_unlocked_body =
    password_unlock?.id === message.id && password_unlock.body === message.body
      ? password_unlock.text
      : null;
  const set_password_unlocked_body = (text: string) =>
    set_password_unlock({ id: message.id, body: message.body, text });
  const password_protected =
    is_password_protected_body(message.body) && password_unlocked_body === null;

  const clean_body = useMemo(() => {
    if (password_unlocked_body !== null) {
      return password_unlocked_body;
    }

    const html_part = renderable_html_part(message.html_content, message.body);

    if (html_part && !is_ratchet_envelope(html_part)) {
      return move_leading_footer_to_end(html_part);
    }

    return message.body;
  }, [message.body, message.html_content, password_unlocked_body]);

  const is_decrypt_pending = is_pending_decrypt_body(message.body);
  const has_plaintext_body =
    !password_protected &&
    !is_decrypt_pending &&
    !!message.body &&
    message.body !== RATCHET_UNDECRYPTABLE_SENTINEL &&
    message.body !== PGP_UNDECRYPTABLE_SENTINEL &&
    !is_ratchet_envelope(message.body);
  const is_ratchet_undecryptable =
    !has_plaintext_body &&
    !is_decrypt_pending &&
    (message.body === RATCHET_UNDECRYPTABLE_SENTINEL ||
      message.body === PGP_UNDECRYPTABLE_SENTINEL ||
      is_ratchet_envelope(message.body) ||
      is_ratchet_envelope(message.html_content));

  use_unavailable_retry(message.id, !!message.payload_unavailable);
  use_translatable_message(
    message.id,
    !password_protected &&
      !is_decrypt_pending &&
      !is_ratchet_undecryptable &&
      !message.payload_unavailable &&
      !message.is_deleted &&
      message.item_type !== "draft" &&
      !!(message.body || message.html_content),
  );

  const plain_view_override = use_plain_view_override(message.id);
  const has_text_alternative = useMemo(
    () =>
      guard_body_step(
        "pages/mobile/mobile_thread_message:text_alternative",
        () =>
          message_text_alternative({
            body: message.body,
            html_content: message.html_content,
            text_part: message.text_part,
          }) !== undefined,
        () => false,
      ),
    [message.body, message.html_content, message.text_part],
  );
  const plain_view = resolve_plain_view({
    has_html:
      !password_protected &&
      !is_ratchet_undecryptable &&
      is_html_content(clean_body),
    has_text_alternative,
    prefer_plain_text: preferences.prefer_plain_text === true,
    override: plain_view_override,
  });

  const unopened_preview_key = unopened_message_preview_key(message);
  const collapsed_preview = useMemo(() => {
    if (password_protected) {
      return t("mail.pgp_password_protected_title");
    }
    if (is_decrypt_pending) return "";
    if (unopened_preview_key) return t(unopened_preview_key);

    if (
      clean_body === RATCHET_UNDECRYPTABLE_SENTINEL ||
      clean_body === PGP_UNDECRYPTABLE_SENTINEL
    ) {
      return t("mail.encrypted_message_unavailable");
    }
    const plain = html_to_preview_text(extract_preview_html(clean_body), 600)
      .replace(/\s+/g, " ")
      .trim();

    return clip_with_ellipsis(plain, 60);
  }, [
    clean_body,
    is_decrypt_pending,
    password_protected,
    t,
    unopened_preview_key,
  ]);

  const is_system = is_system_email(message);
  const is_trusted_sender = is_aster_trusted_sender(message);
  const raw_sender_name = message.display_sender_name ?? message.sender_name;
  const show_sender_email =
    message.display_sender_email ?? message.sender_email;
  const reply_to_address = useMemo(
    () => reply_to_header_value(message.raw_headers),
    [message.raw_headers],
  );
  const evaluated_trust = use_sender_trust(
    {
      ...message,
      reply_to: reply_to_address,
      e2e_sender_bound: !!message.e2e_sender_bound,
    },
    { shown_name: raw_sender_name, shown_email: show_sender_email },
  );
  const sender_trust =
    (message.item_type === "received" || has_sender_identity_doubt(message)) &&
    !is_own_message
      ? evaluated_trust
      : null;
  const marks_hidden = sender_trust?.show_identity_marks === false;
  const show_sender_name = trusted_sender_name(
    sender_trust,
    raw_sender_name,
    t("common.unknown_sender"),
  );
  const shown_address = sender_trust ? sender_trust.address : show_sender_email;
  const received_on_address = useMemo(
    () =>
      message.item_type === "received"
        ? resolve_received_on_address(message)
        : undefined,
    [message],
  );

  const alias_candidates_key = useMemo(
    () =>
      message.item_type === "received"
        ? normalize_alias_candidates([
            received_on_address,
            ...(message.to_recipients?.map((r) => r.email) ?? []),
            ...(message.cc_recipients?.map((r) => r.email) ?? []),
          ])
        : "",
    [
      message.item_type,
      message.to_recipients,
      message.cc_recipients,
      received_on_address,
    ],
  );
  const alias_delivery = use_alias_delivery(undefined, alias_candidates_key);

  const is_body_visible =
    is_expanded &&
    !message.is_deleted &&
    !password_protected &&
    !is_ratchet_undecryptable;

  const { offered_domain, loads_images } = use_image_domain_trust(
    message,
    sender_trust,
    lockdown_active,
    is_body_visible,
  );

  useEffect(() => {
    on_image_domain_offered?.(offered_domain, message.id);
  }, [offered_domain, message.id, on_image_domain_offered]);

  const sanitize_job = useMemo((): SanitizeJob => {
    const fallback_content = (): SanitizeResult => ({
      html: readable_fallback_html(clean_body, message.body),
      external_content: EMPTY_EXTERNAL_CONTENT,
      body_background: undefined,
    });

    const build_sanitize_job = (): SanitizeJob => {
      if (plain_view) {
        return {
          ready: {
            html: plain_view_html(clean_body, {
              body: message.body,
              html_content: message.html_content,
              text_part: message.text_part,
            }),
            external_content: EMPTY_EXTERNAL_CONTENT,
            body_background: undefined,
          },
        };
      }

      if (!is_html_content(clean_body)) {
        return {
          ready: {
            html: plain_text_to_html(clean_body),
            external_content: EMPTY_EXTERNAL_CONTENT,
            body_background: undefined,
          },
        };
      }

      const sanitize = (): SanitizeResult =>
        sanitize_html(clean_body, {
          external_content_mode: lockdown_active
            ? "never"
            : is_system
              ? "always"
              : effective_remote_image_mode(preferences),
          image_proxy_url: get_image_proxy_url(),
          sandbox_mode: true,
          lockdown_mode: lockdown_active,
          content_blocking: lockdown_active
            ? {
                block_remote_images: true,
                block_remote_fonts: true,
                block_remote_css: true,
                block_tracking_pixels: true,
              }
            : is_system
              ? undefined
              : {
                  ...resolve_remote_content_preferences(preferences),
                  ...(loads_images && { block_remote_images: false }),
                },
        });

      return {
        run: () =>
          guard_body_step(
            "pages/mobile/mobile_thread_message:sanitize",
            sanitize,
            fallback_content,
          ),
      };
    };

    return guard_body_step(
      "pages/mobile/mobile_thread_message:sanitize",
      build_sanitize_job,
      () => ({ ready: fallback_content() }),
    );
  }, [
    clean_body,
    message.body,
    message.html_content,
    message.text_part,
    plain_view,
    is_system,
    preferences,
    lockdown_active,
    loads_images,
  ]);

  const [deferred_content, set_deferred_content] = useState<{
    job: SanitizeJob;
    content: SanitizeResult;
  } | null>(null);
  const shown_message_ref = useRef<string | null>(null);
  const same_render_ref = useRef<{
    job: SanitizeJob;
    content: SanitizeResult;
  } | null>(null);

  const ready_content = useMemo((): SanitizeResult | null => {
    if (sanitize_job.ready) return sanitize_job.ready;
    if (deferred_content?.job === sanitize_job) return deferred_content.content;
    if (same_render_ref.current?.job === sanitize_job) {
      return same_render_ref.current.content;
    }
    if (!is_body_visible) return PENDING_CONTENT;
    if (shown_message_ref.current !== message.id) return null;

    const content = sanitize_job.run!();

    same_render_ref.current = { job: sanitize_job, content };

    return content;
  }, [sanitize_job, deferred_content, is_body_visible, message.id]);

  const is_sanitize_pending = ready_content === null || is_decrypt_pending;

  useEffect(() => {
    if (!is_sanitize_pending || is_decrypt_pending || !sanitize_job.run) return;
    const run = sanitize_job.run;

    return run_after_next_paint(() => {
      set_deferred_content({ job: sanitize_job, content: run() });
    });
  }, [is_decrypt_pending, is_sanitize_pending, sanitize_job]);

  if (ready_content && is_body_visible) {
    shown_message_ref.current = message.id;
  }

  use_body_shown(
    message.id,
    ready_content !== null &&
      is_body_visible &&
      (has_plaintext_body || password_unlocked_body !== null) &&
      !is_ratchet_undecryptable,
  );

  const sanitize_result = ready_content ?? PENDING_CONTENT;
  const pending_body_height = is_sanitize_pending
    ? get_cached_iframe_height(message.id)
    : undefined;

  const sanitized_html = sanitize_result.html;

  const translation_enabled = preferences.translate_incoming !== "off";

  const { confirm_changed_file, changed_file_dialog } =
    use_changed_file_warning();
  const [found_unverified_ids, set_found_unverified_ids] = useState<
    ReadonlySet<string>
  >(() => new Set());
  const [downloading_attachment_id, set_downloading_attachment_id] = useState<
    string | null
  >(null);
  const {
    attachments,
    load: attachment_load,
    retry: retry_attachments,
  } = use_thread_message_attachment_state(
    message.id,
    message.is_sending !== true,
    t("common.encrypted_attachment"),
    plain_view ? undefined : sanitized_html,
    message.decrypted_content_tag,
    is_own_message || message.item_type === "sent",
    message.envelope_source,
  );

  use_attachment_keys_version(message.id);
  const is_unverified_row = (att: (typeof attachments)[number]): boolean =>
    !!att.is_unverified || found_unverified_ids.has(att.id);
  const stored_files_encryption =
    attachments.length > 0 &&
    !attachments.some((att) => att.data || is_unverified_row(att))
      ? stored_attachment_encryption({
          mail_item_id: message.id,
          row_seqs: attachments.map((att) => att.seq_num ?? -1),
          envelope_source: message.envelope_source,
          is_external: message.is_external,
          has_recipient_key: message.has_recipient_key,
          is_received: message.item_type === "received",
          e2e_verified: !!message.e2e_verified,
          sent_encryption_scope: message.sent_encryption_scope,
        })
      : undefined;
  const files_label = stored_files_encryption?.label;
  const [phishing_level, set_phishing_level] = useState<PhishingLevel>("safe");
  const [phishing_checked, set_phishing_checked] = useState(false);

  useEffect(() => {
    if (!translation_enabled) {
      set_phishing_level("safe");
      set_phishing_checked(false);

      return;
    }

    let cancelled = false;

    set_phishing_level("safe");
    set_phishing_checked(false);

    analyze_email_content(
      message.html_content ?? "",
      message.body ?? "",
      message.sender_name ?? "",
      message.sender_email ?? "",
      !is_system,
    )
      .then((result) => {
        if (!cancelled) set_phishing_level(result.level);
      })
      .catch((caught) =>
        ignore_error("pages/mobile/mobile_thread_message:analyze", caught),
      )
      .finally(() => {
        if (!cancelled) set_phishing_checked(true);
      });

    return () => {
      cancelled = true;
    };
  }, [
    translation_enabled,
    message.id,
    message.html_content,
    message.body,
    message.sender_name,
    message.sender_email,
    is_system,
  ]);

  const translation = use_email_translation({
    account_id,
    email_id: message.id,
    subject: message.subject ?? "",
    translatable:
      !is_ratchet_undecryptable &&
      message.is_spam !== true &&
      message.item_type !== "draft" &&
      phishing_checked &&
      phishing_level === "safe",
    awaiting_safety_check:
      translation_enabled &&
      !is_ratchet_undecryptable &&
      message.is_spam !== true &&
      message.item_type !== "draft" &&
      !phishing_checked,
  });

  useEffect(() => {
    if (
      is_expanded &&
      (loads_images || sanitize_result.external_content.blocked_count > 0) &&
      on_external_content_detected
    ) {
      on_external_content_detected(
        sanitize_result.external_content,
        message.id,
      );
    }
  }, [
    is_expanded,
    loads_images,
    message.id,
    sanitize_result.external_content,
    on_external_content_detected,
  ]);

  if (message.is_deleted) {
    return (
      <div className="px-4 py-3 text-[14px] italic text-[var(--text-muted)]">
        {t("mail.message_deleted")}
      </div>
    );
  }

  const reaction_chips = !!message.reactions?.length && (
    <ThreadMessageActions reactions_only message={message} />
  );

  if (!is_expanded) {
    return (
      <>
        <div
          className="cursor-pointer transition-colors active:bg-[color:var(--aster-island-press)]"
          role="button"
          tabIndex={0}
          onClick={on_toggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              on_toggle();
            }
          }}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="shrink-0">
              <ProfileAvatar
                use_domain_logo
                email={show_sender_email}
                name={show_sender_name}
                plain={marks_hidden}
                sender_authenticated={!marks_hidden && is_trusted_sender}
                size="sm"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="flex min-w-0 flex-1 items-center gap-1.5">
                  <span
                    className={`truncate text-[14px] ${
                      message.is_read
                        ? "text-[var(--text-secondary)]"
                        : "font-semibold text-[var(--text-primary)]"
                    }`}
                  >
                    {show_sender_name}
                  </span>
                  <SenderIdentityMark show_mismatch message={message} />
                </span>
                <span className="shrink-0 text-[11px] tabular-nums text-[var(--text-muted)]">
                  {format_safe_date(message.timestamp, format_detail)}
                </span>
              </div>
              <p className="truncate text-[13px] text-[var(--text-muted)]">
                {collapsed_preview}
              </p>
            </div>
            <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
              <button
                aria-label={t("common.more")}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] active:opacity-70"
                style={{
                  background:
                    "color-mix(in srgb, var(--text-primary) 7%, transparent)",
                }}
                type="button"
                onClick={() => on_open_menu(message)}
              >
                <EllipsisHorizontalIcon className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
        {reaction_chips}
      </>
    );
  }

  return (
    <div>
      <div
        className="flex items-start gap-3 px-4 py-3 cursor-pointer"
        role="button"
        tabIndex={0}
        onClick={on_toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            on_toggle();
          }
        }}
      >
        <div className="shrink-0">
          <ProfileAvatar
            use_domain_logo
            email={show_sender_email}
            name={show_sender_name}
            plain={marks_hidden}
            sender_authenticated={!marks_hidden && is_trusted_sender}
            size="md"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="flex min-w-0 flex-1 items-center gap-1.5">
              <span className="truncate text-[15px] font-semibold text-[var(--text-primary)]">
                {show_sender_name}
              </span>
              <SenderIdentityMark message={message} />
            </span>
            <div
              className="flex shrink-0 items-center gap-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label={t("common.more")}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] active:opacity-70"
                style={{
                  background:
                    "color-mix(in srgb, var(--text-primary) 7%, transparent)",
                }}
                type="button"
                onClick={() => on_open_menu(message)}
              >
                <EllipsisHorizontalIcon className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
          {is_own_message ? (
            <p className="-mt-0.5 text-[12px] leading-tight text-[var(--text-muted)]">
              {t("mail.to_label")}{" "}
              {message.to_recipients?.length || message.cc_recipients?.length
                ? [
                    ...(message.to_recipients ?? []),
                    ...(message.cc_recipients ?? []),
                  ]
                    .map(
                      (r) => saved_contact_name(r.email) || r.name || r.email,
                    )
                    .join(", ")
                : t("mail.unknown_recipient")}
            </p>
          ) : (
            <p className="-mt-0.5 break-all text-[12px] leading-tight text-[var(--text-muted)]">
              <bdi>{shown_address}</bdi>
            </p>
          )}
          {!is_own_message && (
            <ForwardedViaLine
              className="block truncate text-[12px] leading-tight text-[var(--text-muted)]"
              sender={message}
            />
          )}
          {received_on_address && (
            <p className="truncate text-[12px] leading-tight text-[var(--text-muted)]">
              {t("mail.received_on_prefix", { address: received_on_address })}
            </p>
          )}
          {alias_delivery && (
            <div className="mt-0.5 flex">
              <AliasDeliveryTag
                className="max-w-[12rem]"
                delivery={alias_delivery}
              />
            </div>
          )}
          <div className="flex items-center gap-1">
            <span className="text-[11px] leading-tight tabular-nums text-[var(--text-muted)]">
              {format_safe_date(message.timestamp, format_detail)}
            </span>
          </div>
        </div>
      </div>

      <SenderTrustBanner className="mx-4 mb-3" trust={sender_trust} />
      <RepeatedDeliveryNotice className="mx-4 mb-3" message_id={message.id} />
      <SenderIdentityNotice className="mx-4 mb-3" message={message} />
      <AliasSenderNotice
        className="mx-4 mb-3"
        is_unsolicited={is_unsolicited}
        message={message}
        received_on_address={received_on_address}
        trust={sender_trust}
      />

      <div className={`overflow-hidden ${is_system ? "pt-2 pb-1" : ""}`}>
        {message.payload_unavailable || message.decrypt_failed ? (
          <UnopenedMessageNotice message={message} />
        ) : password_protected ? (
          <PgpPasswordProtectedMessage
            body={message.body}
            className="px-4 py-3"
            on_decrypted={set_password_unlocked_body}
          />
        ) : is_ratchet_undecryptable ? (
          <p className="px-4 py-3 text-[14px] italic text-[var(--text-muted)]">
            {t("mail.encrypted_message_unavailable")}
          </p>
        ) : (
          <>
            <div className="px-4">
              <TranslationBanner
                download_bytes={translation.download_bytes}
                limited_quality={translation.limited_quality}
                on_show_original={translation.show_original}
                on_translate={translation.translate}
                showing_original={translation.showing_original}
                source_language={translation.source_language}
                spacing_class="pb-4"
                status={translation.status}
                target_language={translation.target_language}
              />
            </div>
            {is_sanitize_pending ? (
              <MessageBodySkeleton
                height={
                  pending_body_height
                    ? `${pending_body_height}px`
                    : UNMEASURED_PLACEHOLDER_HEIGHT
                }
              />
            ) : (
              <SandboxedEmailRenderer
                body_background={sanitize_result.body_background}
                disable_auto_dark_mode={disable_auto_dark_mode}
                email_id={message.id}
                force_dark_mode={force_dark_mode}
                is_plain_text={plain_view || !has_rich_html(clean_body)}
                load_remote_content={
                  !plain_view && !lockdown_active && load_remote_content
                }
                on_document_ready={translation.on_document_ready}
                sanitized_html={sanitized_html}
                variant="mobile"
              />
            )}
          </>
        )}
      </div>

      <MobileAttachmentLoadState
        count={message.attachment_count ?? 0}
        load={attachment_load}
        on_retry={retry_attachments}
      />

      {attachments.length > 0 && (
        <div className="space-y-2 px-4 pb-3">
          {(files_label === "outside" || files_label === "end_to_end") && (
            <div
              className="flex items-center text-[13px] text-txt-muted"
              data-encrypted={files_label === "end_to_end"}
              data-outside-encrypted={files_label === "outside"}
            >
              <EncryptionInfoDropdown
                context="attachments"
                description_key={
                  files_label === "outside"
                    ? "common.files_outside_encrypted"
                    : undefined
                }
                e2e_verified={!!stored_files_encryption?.files_e2e_verified}
                has_pq_protection={false}
                has_recipient_key={message.has_recipient_key}
                heading_key={
                  files_label === "outside"
                    ? "common.files_outside_encrypted_label"
                    : undefined
                }
                is_external={message.is_external}
                is_received={message.item_type === "received"}
                label={
                  files_label === "outside"
                    ? t("common.files_outside_encrypted_label")
                    : t("common.end_to_end_encrypted_label")
                }
                sent_encryption_scope={message.sent_encryption_scope}
                show_cipher={files_label === "end_to_end"}
                size={13}
              />
            </div>
          )}
          {attachments.map((att) => (
            <MobileAttachmentRow
              key={att.id}
              content_type={att.content_type}
              filename={att.filename}
              is_downloading={downloading_attachment_id === att.id}
              is_unverified={is_unverified_row(att)}
              on_download={async () => {
                if (downloading_attachment_id) return;
                if (att.data) {
                  await download_decrypted_attachment(
                    att.data,
                    att.filename,
                    att.content_type,
                  );

                  return;
                }
                set_downloading_attachment_id(att.id);

                try {
                  const downloaded = await download_attachment_by_id(
                    att.id,
                    message.id,
                    message.envelope_source,
                    confirm_changed_file,
                  );

                  if (!downloaded) return;
                  if (downloaded.is_unverified && !is_unverified_row(att)) {
                    set_found_unverified_ids((ids) => new Set(ids).add(att.id));
                    show_toast(t("common.file_unverified_desc"), "info");
                  }
                  note_attachment_opened(user_id, att.id);
                } catch (error) {
                  if (is_locked_attachment_error(error)) {
                    show_locked_attachment_notice(t, user_id, att.id);
                  } else {
                    show_toast(t(attachment_error_key(error)), "error");
                  }
                } finally {
                  set_downloading_attachment_id(null);
                }
              }}
              size={att.size}
            />
          ))}
        </div>
      )}

      {changed_file_dialog}
      {reaction_chips}

      <div className="flex items-center gap-2 px-4 pb-4">
        <button
          className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-[var(--aster-radius-control)] text-[15px] font-medium text-[var(--accent-fg,#ffffff)] transition-opacity active:opacity-80"
          style={{ background: "var(--accent-color, #3b82f6)" }}
          type="button"
          onClick={() => on_reply(message)}
        >
          <ArrowUturnLeftIcon className="h-[18px] w-[18px] shrink-0 rtl:-scale-x-100" />
          <span className="truncate">{t("mail.reply")}</span>
        </button>
        <button
          className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-[var(--aster-radius-control)] text-[15px] font-medium text-[var(--text-primary)] transition-opacity active:opacity-80"
          style={{ background: "var(--aster-field-bg)" }}
          type="button"
          onClick={() => on_forward(message)}
        >
          <ArrowUturnRightIcon className="h-[18px] w-[18px] shrink-0 rtl:-scale-x-100" />
          <span className="truncate">{t("mail.forward")}</span>
        </button>
      </div>
    </div>
  );
}
