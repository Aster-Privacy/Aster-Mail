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
import type { Email } from "@/types/email";
import type { ExternalContentReport } from "@/lib/html_sanitizer";
import type { PreloadedSanitizedContent } from "@/components/email/hooks/preload_cache";
import type { PhishingLevel } from "@/lib/phishing_analyzer";

import {
  useMemo,
  useState,
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";

import {
  get_message_sender_identity,
  get_peer_identity_event,
  subscribe_message_sender_identity,
  subscribe_peer_identity_events,
} from "@/services/crypto/ratchet_verification_status";
import { confirm_internal_key_trust } from "@/services/key_trust_consent";
import {
  dismiss_sender_notice,
  shown_identity_fingerprint,
} from "@/services/crypto/dismiss_sender_notice";
import { show_toast } from "@/components/toast/simple_toast";
import { should_retry_cid, cid_retry_delay_ms } from "@/lib/cid_retry";
import { resolve_content_blocking } from "@/components/email/resolve_content_blocking";
import {
  effective_remote_image_mode,
  resolve_remote_content_preferences,
} from "@/lib/remote_content_policy";
import { pop_preloaded_cid } from "@/components/email/hooks/preload_cache";
import {
  displayed_image_blocking_from_options,
  use_record_displayed_image_blocking,
} from "@/components/email/viewer_shared/external_content";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { Separator } from "@/components/ui/separator";
import { UnsubscribeBanner } from "@/components/email/unsubscribe_banner";
import { CalendarInviteCard } from "@/components/email/banners/calendar_invite_card";
import { PurchaseDetailsBanner } from "@/components/email/banners/purchase_details_banner";
import { ShippingDetailsBanner } from "@/components/email/banners/shipping_details_banner";
import { VerificationCodeCard } from "@/components/email/banners/verification_code_card";
import { copied_code_message_from_reader } from "@/services/copied_code_read";
import { SendFailureBanner } from "@/components/email/banners/send_failure_banner";
import { extract_email_details } from "@/services/extraction/extractor";
import { ExternalContentBanner } from "@/components/email/external_content_banner";
import { ExpirationBanner } from "@/components/email/expiration_countdown";
import { detect_unsubscribe_info } from "@/utils/unsubscribe_detector";
import {
  sanitize_html,
  is_html_content,
  has_rich_html,
  plain_text_to_html,
} from "@/lib/html_sanitizer";
import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { SandboxedEmailRenderer } from "@/components/email/sandboxed_email_renderer";
import { TranslationBanner } from "@/components/email/banners/translation_banner";
import { SenderIdentityMark } from "@/components/email/banners/sender_identity_notice";
import { use_email_translation } from "@/components/email/hooks/use_email_translation";
import { analyze_email_content } from "@/lib/phishing_analyzer";
import {
  html_has_renderable_content,
  readable_text_with_fallback,
  renderable_html_part,
} from "@/lib/message_markup";
import { is_aster_trusted_sender, is_system_email } from "@/lib/utils";
import { get_image_proxy_url } from "@/lib/image_proxy";
import {
  is_lockdown_enabled,
  LOCKDOWN_CHANGED_EVENT,
} from "@/services/lockdown_store";
import { use_auth_safe } from "@/contexts/auth_context";
import {
  RATCHET_UNDECRYPTABLE_SENTINEL,
  PGP_UNDECRYPTABLE_SENTINEL,
  is_ratchet_envelope,
  is_password_protected_body,
} from "@/utils/email_crypto";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";
import { PgpPasswordProtectedMessage } from "@/components/email/pgp_password_prompt";
import { is_same_body } from "@/components/email/shared/preloaded_body";
import { EmailTag } from "@/components/ui/email_tag";
import { use_latched_by_id } from "@/hooks/use_latched_by_id";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import { use_sender_key_standing } from "@/components/email/hooks/use_sender_key_standing";
import { ignore_error } from "@/lib/ignore_error";
import {
  extract_cid_references,
  resolve_cid_references,
  revoke_cid_blob_urls,
} from "@/lib/cid_resolver";

interface EmailViewerContentProps {
  email: Email;
  external_content_mode?: "always" | "ask" | "never";
  on_external_content_detected?: (report: ExternalContentReport) => void;
  preloaded_sanitized?: PreloadedSanitizedContent;
}

export function EmailViewerContent({
  email,
  external_content_mode: external_content_mode_override,
  on_external_content_detected,
  preloaded_sanitized: preloaded_sanitized_prop,
}: EmailViewerContentProps) {
  const { t } = use_i18n();
  const peer_identity_event = useSyncExternalStore(
    subscribe_peer_identity_events,
    () => get_peer_identity_event(email.sender.email),
    () => null,
  );
  const shown_identity = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    let active = true;

    shown_identity.current = undefined;

    if (peer_identity_event) {
      shown_identity_fingerprint(email.sender.email).then((fingerprint) => {
        if (active) shown_identity.current = fingerprint;
      });
    }

    return () => {
      active = false;
    };
  }, [email.sender.email, peer_identity_event]);
  const sender_key_standing = use_sender_key_standing(
    email.sender.email,
    peer_identity_event?.event === "unreadable",
  );
  const message_sender_identity = useSyncExternalStore(
    subscribe_message_sender_identity,
    () => get_message_sender_identity(email.id),
    () => null,
  );
  const { preferences } = use_preferences();
  const auth = use_auth_safe();
  const [force_load_content, set_force_load_content] = useState(false);
  const [banner_dismissed, set_banner_dismissed] = useState(false);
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
  const email_body = email.body ?? "";
  const password_unlocked_body =
    password_unlock?.id === email.id && password_unlock.body === email_body
      ? password_unlock.text
      : null;
  const set_password_unlocked_body = (text: string) =>
    set_password_unlock({ id: email.id, body: email_body, text });
  const password_protected =
    is_password_protected_body(email_body) && password_unlocked_body === null;

  useEffect(() => {
    set_force_load_content(false);
    set_banner_dismissed(false);
  }, [email.id]);

  const preloaded_sanitized = use_latched_by_id(
    email.id,
    preloaded_sanitized_prop,
  );

  const unsubscribe_info = useMemo(() => {
    if (email.unsubscribe_info) {
      return email.unsubscribe_info;
    }

    return detect_unsubscribe_info(
      email.html_content,
      email.body || email.preview,
    );
  }, [email.unsubscribe_info, email.html_content, email.body, email.preview]);

  const raw_content = password_protected
    ? ""
    : (password_unlocked_body ??
      (renderable_html_part(email.html_content, email.body) ||
        email.body ||
        email.preview));

  const extraction = useMemo(
    () =>
      extract_email_details(
        email.subject ?? "",
        email.body ?? email.preview ?? "",
        email.html_content,
        email.sender.email,
        email.sender.name ?? "",
      ),
    [
      email.subject,
      email.body,
      email.preview,
      email.html_content,
      email.sender.email,
      email.sender.name,
    ],
  );

  const is_system = is_system_email({
    ...email,
    sender_identity: message_sender_identity,
  });
  const is_plain_text = !raw_content || !has_rich_html(raw_content);
  const is_literal_plain_text = !raw_content || !is_html_content(raw_content);

  const html_blocked =
    !is_literal_plain_text &&
    (preferences.html_rendering_mode === "plain_text" ||
      preferences.low_network_mode);

  const plain_text_html = useMemo(() => {
    if (!html_blocked) return null;

    return plain_text_to_html(
      readable_text_with_fallback(raw_content ?? "", email.body),
    );
  }, [html_blocked, raw_content, email.body]);

  const effective_content_mode = preferences.low_network_mode
    ? ("never" as const)
    : is_system
      ? ("always" as const)
      : (external_content_mode_override ??
        effective_remote_image_mode(preferences));
  const blocking_preferences = resolve_remote_content_preferences(preferences);
  const load_requested =
    force_load_content || external_content_mode_override === "always";

  const preloaded_is_renderable = useMemo(
    () =>
      !html_blocked &&
      !!preloaded_sanitized &&
      html_has_renderable_content(preloaded_sanitized.html),
    [html_blocked, preloaded_sanitized],
  );

  const uses_preloaded_content =
    preloaded_is_renderable &&
    password_unlocked_body === null &&
    !!preloaded_sanitized &&
    is_same_body(preloaded_sanitized.source, email) &&
    effective_content_mode !== "always" &&
    !lockdown_active &&
    !force_load_content;

  const content_sanitize_options = useMemo(() => {
    const resolved_blocking = resolve_content_blocking({
      lockdown_active,
      load_remote_content: load_requested,
      preferences: {
        block_remote_images: blocking_preferences.block_remote_images,
        block_remote_fonts: blocking_preferences.block_remote_fonts,
        block_remote_css: blocking_preferences.block_remote_css,
        block_tracking_pixels: blocking_preferences.block_tracking_pixels,
      },
    });

    return {
      external_content_mode: lockdown_active
        ? ("never" as const)
        : load_requested
          ? ("always" as const)
          : effective_content_mode,
      lockdown_mode: lockdown_active,
      content_blocking:
        is_system && !lockdown_active ? undefined : resolved_blocking,
    };
  }, [
    effective_content_mode,
    lockdown_active,
    load_requested,
    is_system,
    blocking_preferences.block_remote_images,
    blocking_preferences.block_remote_fonts,
    blocking_preferences.block_remote_css,
    blocking_preferences.block_tracking_pixels,
  ]);

  use_record_displayed_image_blocking(
    email.id,
    {
      lockdown_active,
      block_external_content: preferences.block_external_content,
      block_remote_images: preferences.block_remote_images,
      block_tracking_pixels: preferences.block_tracking_pixels,
      load_remote_images: preferences.load_remote_images,
    },
    html_blocked
      ? null
      : displayed_image_blocking_from_options(
          uses_preloaded_content
            ? {
                external_content_mode: is_system ? "always" : "ask",
                lockdown_mode: lockdown_active,
              }
            : content_sanitize_options,
        ),
  );

  const sanitize_result = useMemo(() => {
    if (html_blocked) {
      return {
        html: "",
        external_content: {
          has_remote_images: false,
          has_remote_fonts: false,
          has_remote_css: false,
          has_tracking_pixels: false,
          blocked_count: 0,
          blocked_items: [],
          cleaned_links: [],
        } as ExternalContentReport,
        body_background: undefined,
      };
    }

    if (preloaded_sanitized && uses_preloaded_content) {
      return {
        html: preloaded_sanitized.html,
        external_content: preloaded_sanitized.external_content,
        body_background: preloaded_sanitized.body_background,
      };
    }

    if (!is_html_content(raw_content)) {
      return {
        html: plain_text_to_html(raw_content),
        external_content: {
          has_remote_images: false,
          has_remote_fonts: false,
          has_remote_css: false,
          has_tracking_pixels: false,
          blocked_count: 0,
          blocked_items: [],
          cleaned_links: [],
        } as ExternalContentReport,
        body_background: undefined,
      };
    }

    return sanitize_html(raw_content, {
      external_content_mode: content_sanitize_options.external_content_mode,
      image_proxy_url: get_image_proxy_url(),
      sandbox_mode: true,
      lockdown_mode: content_sanitize_options.lockdown_mode,
      content_blocking: content_sanitize_options.content_blocking,
    });
  }, [
    html_blocked,
    preloaded_sanitized,
    raw_content,
    uses_preloaded_content,
    content_sanitize_options,
  ]);

  const show_banner = useMemo(() => {
    if (is_system || banner_dismissed || force_load_content) return false;

    return sanitize_result.external_content.blocked_count > 0;
  }, [
    is_system,
    sanitize_result.external_content,
    banner_dismissed,
    force_load_content,
  ]);

  useEffect(() => {
    if (
      on_external_content_detected &&
      sanitize_result.external_content.blocked_count > 0
    ) {
      on_external_content_detected(sanitize_result.external_content);
    }
  }, [sanitize_result.external_content, on_external_content_detected]);

  const cid_blob_urls_ref = useRef<string[]>([]);
  const cid_preload_consumed_ref = useRef<string | null>(null);
  const cid_retry_attempt_ref = useRef(0);
  const retry_timer_ref = useRef<number | null>(null);
  const [cid_retry, set_cid_retry] = useState(0);
  const attachment_keys_version = use_attachment_keys_version(email.id);

  const [cid_resolved, set_cid_resolved] = useState<{
    email_id: string;
    source: string;
    html: string;
  } | null>(() => {
    if (effective_content_mode === "always") return null;
    const preloaded = pop_preloaded_cid(email.id, email);

    if (preloaded) {
      cid_blob_urls_ref.current = preloaded.blob_urls;
      cid_preload_consumed_ref.current = raw_content;

      return {
        email_id: email.id,
        source: raw_content,
        html: preloaded.html,
      };
    }

    return null;
  });
  const cid_resolved_html =
    cid_resolved?.email_id === email.id && cid_resolved.source === raw_content
      ? cid_resolved.html
      : null;

  useEffect(() => {
    cid_retry_attempt_ref.current = 0;
    set_cid_retry(0);
  }, [email.id]);

  useEffect(() => {
    const consumed_body = cid_preload_consumed_ref.current;

    cid_preload_consumed_ref.current = null;
    if (consumed_body === raw_content) return;

    let cancelled = false;
    const resolving_email_id = email.id;

    const has_cid = extract_cid_references(sanitize_result.html).length > 0;

    if (!has_cid || preferences.low_network_mode) {
      revoke_cid_blob_urls(cid_blob_urls_ref.current);
      cid_blob_urls_ref.current = [];
      set_cid_resolved(null);

      return;
    }

    const preloaded =
      effective_content_mode !== "always" && password_unlocked_body === null
        ? pop_preloaded_cid(email.id, email)
        : null;

    if (preloaded) {
      revoke_cid_blob_urls(cid_blob_urls_ref.current);
      cid_blob_urls_ref.current = preloaded.blob_urls;
      set_cid_resolved({
        email_id: resolving_email_id,
        source: raw_content,
        html: preloaded.html,
      });

      return;
    }

    resolve_cid_references(sanitize_result.html, email.id)
      .then((result) => {
        if (cancelled) {
          revoke_cid_blob_urls(result.blob_urls);

          return;
        }
        revoke_cid_blob_urls(cid_blob_urls_ref.current);
        cid_blob_urls_ref.current = result.blob_urls;
        set_cid_resolved({
          email_id: resolving_email_id,
          source: raw_content,
          html: result.html,
        });

        if (
          result.records_unavailable &&
          should_retry_cid(cid_retry_attempt_ref.current)
        ) {
          const delay = cid_retry_delay_ms(cid_retry_attempt_ref.current);

          cid_retry_attempt_ref.current += 1;
          retry_timer_ref.current = window.setTimeout(() => {
            retry_timer_ref.current = null;
            set_cid_retry((value) => value + 1);
          }, delay);
        }
      })
      .catch((caught) =>
        ignore_error("components/email/email_viewer_content:update", caught),
      );

    return () => {
      cancelled = true;

      if (retry_timer_ref.current !== null) {
        window.clearTimeout(retry_timer_ref.current);
        retry_timer_ref.current = null;
      }
    };
  }, [
    sanitize_result.html,
    raw_content,
    email.id,
    preferences.low_network_mode,
    attachment_keys_version,
    cid_retry,
  ]);

  useEffect(() => {
    return () => {
      revoke_cid_blob_urls(cid_blob_urls_ref.current);
      cid_blob_urls_ref.current = [];
    };
  }, []);

  const effective_html = cid_resolved_html ?? sanitize_result.html;

  const [phishing_level, set_phishing_level] = useState<PhishingLevel>("safe");
  const [phishing_checked, set_phishing_checked] = useState(false);

  useEffect(() => {
    let cancelled = false;

    set_phishing_level("safe");
    set_phishing_checked(false);

    analyze_email_content(
      email.html_content ?? "",
      email.body ?? email.preview ?? "",
      email.sender.name ?? "",
      email.sender.email ?? "",
      !is_system,
    )
      .then((result) => {
        if (!cancelled) set_phishing_level(result.level);
      })
      .catch((caught) =>
        ignore_error("components/email/email_viewer_content:update", caught),
      )
      .finally(() => {
        if (!cancelled) set_phishing_checked(true);
      });

    return () => {
      cancelled = true;
    };
  }, [
    email.id,
    email.html_content,
    email.body,
    email.preview,
    email.sender.name,
    email.sender.email,
    is_system,
  ]);

  const is_ratchet_undecryptable =
    email.body === RATCHET_UNDECRYPTABLE_SENTINEL ||
    is_pending_decrypt_body(email.body) ||
    email.body === PGP_UNDECRYPTABLE_SENTINEL ||
    is_ratchet_envelope(email.body) ||
    is_ratchet_envelope(email.html_content) ||
    password_protected;

  const translation = use_email_translation({
    account_id,
    email_id: email.id,
    subject: email.subject ?? "",
    translatable:
      !is_ratchet_undecryptable &&
      phishing_checked &&
      phishing_level === "safe",
    awaiting_safety_check: !is_ratchet_undecryptable && !phishing_checked,
  });

  const display_subject =
    translation.status === "translated" &&
    !translation.showing_original &&
    translation.translated_subject
      ? translation.translated_subject
      : email.subject || t("mail.no_subject");

  const handle_load_remote = useCallback(() => {
    set_force_load_content(true);
  }, []);

  const handle_dismiss_banner = useCallback(() => {
    set_banner_dismissed(true);
  }, []);

  return (
    <>
      <SendFailureBanner
        className="mx-6 mt-4"
        send_error={email.send_error}
        send_status={email.send_status}
      />
      <VerificationCodeCard
        body_html={email.html_content}
        body_text={email.body}
        className="mx-6 mt-4"
        code={extraction.verification_code}
        email_id={email.id}
        read_target={copied_code_message_from_reader({
          id: email.id,
          is_read: email.is_read,
        })}
        sender_email={email.sender.email}
        sender_name={email.sender.name ?? undefined}
      />
      {unsubscribe_info.has_unsubscribe && !is_system && (
        <UnsubscribeBanner
          delivery={{}}
          sender_email={email.sender.email}
          sender_name={email.sender.name}
          unsubscribe_info={unsubscribe_info}
        />
      )}
      <CalendarInviteCard
        attachments={email.attachments}
        body={email.body}
        className="mx-6 mt-4"
        email_id={email.id}
        has_attachment={email.has_attachment}
        html_content={email.html_content}
        sender_email={email.sender.email}
      />
      {extraction.has_purchase_details && extraction.purchase && (
        <PurchaseDetailsBanner
          className="mx-6 mt-4"
          details={extraction.purchase}
          email_id={email.id}
        />
      )}
      {extraction.has_shipping_details && extraction.shipping && (
        <ShippingDetailsBanner
          className="mx-6 mt-4"
          details={extraction.shipping}
          sender_email={email.sender.email}
          sender_name={email.sender.name ?? undefined}
        />
      )}
      {email.expires_at && (
        <div className="px-6 pt-4">
          <ExpirationBanner expires_at={email.expires_at} />
        </div>
      )}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="flex items-start gap-4 mb-6">
          <ProfileAvatar
            clickable
            use_domain_logo
            email={email.sender.email}
            name={email.sender.name}
            sender_authenticated={is_aster_trusted_sender(email)}
            size="lg"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-semibold break-words text-txt-primary">
                {display_subject}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-medium text-txt-secondary">
                {email.sender.name}
              </p>
              {!peer_identity_event && (
                <SenderIdentityMark message={{ id: email.id }} />
              )}
              {is_system_email(email) && (
                <EmailTag
                  className="flex-shrink-0"
                  icon="info"
                  label={t("common.system")}
                  size="default"
                  tip={t("common.system_email_tip")}
                  variant="blue"
                />
              )}
            </div>
            <p className="text-sm text-txt-tertiary">{email.sender.email}</p>
            <p className="text-xs mt-2 text-txt-muted">{email.timestamp}</p>
          </div>
        </div>

        <Separator className="my-6" />

        <div>
          {peer_identity_event && !is_system && (
            <p
              className="mb-3 text-xs text-txt-tertiary"
              data-testid="sender-identity-notice"
              role="status"
            >
              {t(
                peer_identity_event.event === "downgraded"
                  ? "mail.sender_identity_downgraded"
                  : peer_identity_event.event !== "unreadable"
                    ? "mail.sender_identity_rotated"
                    : sender_key_standing === "retired"
                      ? "mail.sender_identity_retired"
                      : "mail.sender_identity_unreadable",
              )}
              {peer_identity_event.event === "unreadable" &&
                sender_key_standing === "current" && (
                  <button
                    className="ml-2 font-medium text-txt-secondary hover:text-txt-primary"
                    data-testid="sender-identity-trust"
                    type="button"
                    onClick={() => {
                      confirm_internal_key_trust(
                        [],
                        [email.sender.email],
                      ).catch(() => {
                        show_toast(t("mail.trust_new_key_failed"), "error");
                      });
                    }}
                  >
                    {t("mail.trust_new_key")}
                  </button>
                )}
              <button
                className="ml-2 font-medium text-txt-secondary hover:text-txt-primary"
                data-testid="sender-identity-dismiss"
                type="button"
                onClick={() => {
                  dismiss_sender_notice(
                    email.sender.email,
                    peer_identity_event.event,
                    shown_identity.current,
                  );
                }}
              >
                {t("common.dismiss")}
              </button>
            </p>
          )}
          {!peer_identity_event && message_sender_identity === "mismatch" && (
            <p
              className="mb-3 text-xs text-txt-tertiary"
              data-testid="message-sender-identity-notice"
              role="status"
            >
              {t("mail.sender_identity_mismatch")}
            </p>
          )}
          {show_banner && (
            <ExternalContentBanner
              blocked_content={sanitize_result.external_content}
              lockdown_active={lockdown_active}
              on_dismiss={handle_dismiss_banner}
              on_load={handle_load_remote}
            />
          )}
          <TranslationBanner
            download_bytes={translation.download_bytes}
            limited_quality={translation.limited_quality}
            on_show_original={translation.show_original}
            on_translate={translation.translate}
            showing_original={translation.showing_original}
            source_language={translation.source_language}
            status={translation.status}
            target_language={translation.target_language}
          />
          {password_protected ? (
            <PgpPasswordProtectedMessage
              body={email.body ?? ""}
              on_decrypted={set_password_unlocked_body}
            />
          ) : html_blocked ? (
            <SandboxedEmailRenderer
              is_literal_plain_text
              is_plain_text
              email_id={email.id}
              on_document_ready={translation.on_document_ready}
              sanitized_html={plain_text_html ?? ""}
            />
          ) : (
            <SandboxedEmailRenderer
              body_background={sanitize_result.body_background}
              email_id={email.id}
              is_literal_plain_text={is_literal_plain_text}
              is_plain_text={is_plain_text}
              load_remote_content={!lockdown_active && force_load_content}
              on_document_ready={translation.on_document_ready}
              sanitized_html={effective_html}
            />
          )}
        </div>
      </div>
    </>
  );
}
