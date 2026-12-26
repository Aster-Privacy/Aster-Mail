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
import type { DecryptedThreadMessage } from "@/types/thread";
import type {
  ExternalContentReport,
  ImageLoadMode,
} from "@/lib/html_sanitizer";
import type { PreloadedSanitizedContent } from "@/components/email/hooks/preload_cache";
import type { PhishingLevel } from "@/lib/phishing_analyzer";
import type { Ref } from "react";

import { useState, useMemo, useEffect, useRef } from "react";

import { resolve_content_blocking } from "./resolve_content_blocking";
import {
  extract_preview_html,
  move_leading_footer_to_end,
} from "./message_body_parts";
import {
  guard_body_step,
  readable_fallback_html,
} from "./message_body_fallback";

import { is_same_body } from "@/components/email/shared/preloaded_body";
import { pop_preloaded_thread_cid } from "@/components/email/hooks/preload_cache";
import {
  allows_remote_image_grant,
  effective_remote_image_mode,
  resolve_remote_content_preferences,
} from "@/lib/remote_content_policy";
import { honored_content_types } from "@/lib/remote_content_grants";
import {
  displayed_image_blocking_from_options,
  use_record_displayed_image_blocking,
} from "@/components/email/viewer_shared/external_content";
import { dispatch_iframe_ready } from "@/components/email/sandboxed_email_renderer";
import { is_ghost_email } from "@/stores/ghost_alias_store";
import {
  sanitize_html,
  is_html_content,
  has_rich_html,
  plain_text_to_html,
} from "@/lib/html_sanitizer";
import {
  html_has_renderable_content,
  readable_text_with_fallback,
  renderable_html_part,
} from "@/lib/message_markup";
import { has_sender_identity_doubt, is_system_email } from "@/lib/utils";
import { get_image_proxy_url } from "@/lib/image_proxy";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_date_format } from "@/hooks/use_date_format";
import { use_latched_by_id } from "@/hooks/use_latched_by_id";
import { use_email_translation } from "@/components/email/hooks/use_email_translation";
import { analyze_email_content } from "@/lib/phishing_analyzer";
import {
  extract_body_inline_refs,
  extract_cid_references,
  resolve_cid_references,
  revoke_cid_blob_urls,
} from "@/lib/cid_resolver";
import {
  RATCHET_UNDECRYPTABLE_SENTINEL,
  PGP_UNDECRYPTABLE_SENTINEL,
  is_ratchet_envelope,
  is_password_protected_body,
} from "@/utils/email_crypto";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";
import {
  is_lockdown_enabled,
  LOCKDOWN_CHANGED_EVENT,
} from "@/services/lockdown_store";
import { use_body_shown } from "@/services/quote_basis_store";
import { resolve_received_on_address } from "@/utils/delivered_to";
import { resolve_delivery_reply_address } from "@/components/email/delivery_reply_address";
import {
  normalize_alias_candidates,
  use_alias_delivery,
} from "@/hooks/use_alias_delivery";
import { use_auth_safe } from "@/contexts/auth_context";
import {
  trusted_sender_name,
  use_sender_trust,
} from "@/hooks/use_sender_trust";
import { use_image_domain_trust } from "@/hooks/use_image_domain_trust";
import { reply_to_header_value } from "@/utils/reply_to";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import { ignore_error } from "@/lib/ignore_error";
import {
  message_text_alternative,
  plain_view_html,
  resolve_plain_view,
} from "@/components/email/plain_view";
import {
  set_plain_view_override,
  use_plain_view_override,
} from "@/components/email/plain_view_store";
import { run_after_next_paint } from "@/lib/run_after_next_paint";
import { unopened_message_preview_key } from "@/components/email/unopened_message_notice";
import { build_collapsed_preview } from "@/utils/preview_text";

interface SanitizedContent {
  html: string;
  report: ExternalContentReport | null;
  body_background: string | undefined;
}

interface SanitizeJob {
  ready?: SanitizedContent;
  run?: () => SanitizedContent;
}

const PENDING_CONTENT: SanitizedContent = {
  html: "",
  report: null,
  body_background: undefined,
};

export interface ThreadMessageBlockProps {
  message: DecryptedThreadMessage;
  related_message_ids?: readonly string[];
  is_own_message: boolean;
  is_expanded: boolean;
  is_reply?: boolean;
  is_single_message?: boolean;
  is_last_in_thread?: boolean;
  is_last_displayed?: boolean;
  on_toggle: () => void;
  is_starred?: boolean;
  is_read?: boolean;
  on_star_toggle?: () => void;
  on_toggle_read?: () => void;
  on_reply?: (message: DecryptedThreadMessage) => void;
  on_reply_all?: (message: DecryptedThreadMessage) => void;
  on_forward?: (message: DecryptedThreadMessage) => void;
  on_archive?: (message: DecryptedThreadMessage) => void;
  on_trash?: (message: DecryptedThreadMessage) => void;
  on_print?: (message: DecryptedThreadMessage) => void;
  on_view_source?: (message: DecryptedThreadMessage) => void;
  on_report_phishing?: (message: DecryptedThreadMessage) => void;
  on_block_sender?: (message: DecryptedThreadMessage) => void;
  on_spam?: (message: DecryptedThreadMessage) => void;
  on_not_spam?: (message: DecryptedThreadMessage) => void;
  folders?: { id: string; name: string; color: string; depth?: number }[];
  message_folder_tokens?: string[];
  on_move_to_folder?: (
    message: DecryptedThreadMessage,
    folder_token: string,
  ) => void;
  external_content_mode?: ImageLoadMode;
  on_external_content_detected?: (report: ExternalContentReport) => void;
  force_dark_mode?: boolean;
  disable_auto_dark_mode?: boolean;
  on_toggle_dark_mode?: (value?: boolean) => void;
  show_inline_reply?: boolean;
  inline_reply_thread_token?: string;
  inline_reply_references?: string;
  inline_reply_is_external?: boolean;
  on_close_inline_reply?: () => void;
  inline_mode?: "reply" | "reply_all" | "forward";
  on_set_inline_mode?: (mode: "reply" | "reply_all" | "forward") => void;
  on_draft_saved?: (draft: {
    id: string;
    version: number;
    reply_to_id?: string;
    content: import("@/services/api/multi_drafts").DraftContent;
  }) => void;
  existing_draft?: {
    id: string;
    version: number;
    reply_to_id?: string;
    draft_type?: import("@/services/api/multi_drafts").DraftType;
    content: import("@/services/api/multi_drafts").DraftContent;
  } | null;
  preloaded_sanitized?: PreloadedSanitizedContent;
  size_bytes?: number;
  on_unsubscribe?: () => Promise<"success" | "manual">;
  on_manual_unsubscribed?: () => void;
  unsubscribe_url?: string;
  unsubscribe_sender?: string;
  loaded_content_types?: Set<string>;
  on_load_external_content?: (message_id: string, types: string[]) => void;
  island_ref?: Ref<HTMLDivElement>;
}

export function use_thread_message_block(props: ThreadMessageBlockProps) {
  const {
    message,
    is_own_message,
    is_expanded,
    is_single_message = false,
    is_last_in_thread = false,
    external_content_mode,
    on_external_content_detected,
    preloaded_sanitized: preloaded_sanitized_prop,
    loaded_content_types: granted_content_types,
    related_message_ids,
  } = props;
  const related_ids_key = (related_message_ids ?? [])
    .filter((id) => id !== message.id)
    .join(",");

  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const auth = use_auth_safe();
  const account_id = auth?.current_account_id ?? "";
  const { format_email_detail } = use_date_format();
  const [viewing_source, set_viewing_source] = useState(false);
  const [wrap_source, set_wrap_source] = useState(false);
  const [show_details_modal, set_show_details_modal] = useState(false);
  const [unsub_state, set_unsub_state] = useState<
    "idle" | "loading" | "manual" | "done"
  >("idle");
  const preloaded_sanitized = use_latched_by_id(
    message.id,
    preloaded_sanitized_prop,
  );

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
  const is_decrypt_pending = is_pending_decrypt_body(message.body);

  const clean_body = useMemo(() => {
    if (password_unlocked_body !== null) {
      return password_unlocked_body;
    }

    return guard_body_step(
      "components/email/use_thread_message_block:clean_body",
      () => {
        const html_part = renderable_html_part(
          message.html_content,
          message.body,
        );

        if (html_part && !is_ratchet_envelope(html_part)) {
          return move_leading_footer_to_end(html_part);
        }

        return message.body;
      },
      () => message.html_content || message.body || "",
    );
  }, [message.body, message.html_content, password_unlocked_body]);
  const has_reported_external_content = useRef(false);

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
    return guard_body_step(
      "components/email/use_thread_message_block:collapsed_preview",
      () => {
        return build_collapsed_preview(extract_preview_html(clean_body));
      },
      () => "",
    );
  }, [
    clean_body,
    is_decrypt_pending,
    password_protected,
    t,
    unopened_preview_key,
  ]);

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

  const is_body_visible =
    message.is_deleted !== true &&
    (is_expanded || is_last_in_thread || is_single_message);

  const is_system = is_system_email(message);
  const is_ghost_sender = is_ghost_email(message.sender_email);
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
  const show_sender_name = trusted_sender_name(
    sender_trust,
    raw_sender_name,
    t("common.unknown_sender"),
  );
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
  const alias_delivery = use_alias_delivery(
    message.item_type === "received" ? message.routing_token : undefined,
    alias_candidates_key,
  );
  const delivered_to_address =
    (message.item_type === "received"
      ? resolve_delivery_reply_address(message.routing_token)
      : undefined) ??
    received_on_address ??
    alias_delivery?.address;
  const has_plaintext_body =
    !password_protected &&
    !!message.body &&
    !is_decrypt_pending &&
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
  const html_blocked =
    is_html_content(clean_body) &&
    (preferences.html_rendering_mode === "plain_text" ||
      preferences.low_network_mode);
  const plain_view_override = use_plain_view_override(message.id);
  const has_text_alternative = useMemo(
    () =>
      guard_body_step(
        "components/email/use_thread_message_block:text_alternative",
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
  const can_toggle_plain_view =
    !password_protected &&
    !is_ratchet_undecryptable &&
    !html_blocked &&
    is_html_content(clean_body);
  const plain_view = resolve_plain_view({
    has_html: can_toggle_plain_view,
    has_text_alternative,
    prefer_plain_text: preferences.prefer_plain_text === true,
    override: plain_view_override,
  });
  const toggle_plain_view = () =>
    set_plain_view_override(message.id, !plain_view);
  const rich_html_source = message.html_content || message.body;
  const is_plain_text = useMemo(
    () =>
      guard_body_step(
        "components/email/use_thread_message_block:is_plain_text",
        () => !rich_html_source || !has_rich_html(rich_html_source),
        () => true,
      ),
    [rich_html_source],
  );

  const translation_enabled = preferences.translate_incoming !== "off";

  const [phishing_level, set_phishing_level] = useState<PhishingLevel>("safe");
  const [phishing_checked, set_phishing_checked] = useState(false);

  useEffect(() => {
    if (!translation_enabled || !is_body_visible) {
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
        ignore_error(
          "components/email/use_thread_message_block:update",
          caught,
        ),
      )
      .finally(() => {
        if (!cancelled) set_phishing_checked(true);
      });

    return () => {
      cancelled = true;
    };
  }, [
    translation_enabled,
    is_body_visible,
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
      is_body_visible &&
      !is_ratchet_undecryptable &&
      message.is_spam !== true &&
      message.item_type !== "draft" &&
      phishing_checked &&
      phishing_level === "safe",
    awaiting_safety_check:
      translation_enabled &&
      is_body_visible &&
      !is_ratchet_undecryptable &&
      message.is_spam !== true &&
      message.item_type !== "draft" &&
      !phishing_checked,
  });

  useEffect(() => {
    if (is_ratchet_undecryptable) {
      dispatch_iframe_ready(message.id);
    }
  }, [is_ratchet_undecryptable, message.id]);

  const base_image_mode: ImageLoadMode = is_system
    ? "always"
    : effective_remote_image_mode(preferences);
  const blocking_preferences = resolve_remote_content_preferences(preferences);

  const load_remote_content =
    !lockdown_active && external_content_mode === "always";

  const image_grant_allowed =
    is_system || allows_remote_image_grant(preferences);
  const { offered_domain: offered_image_domain, loads_images } =
    use_image_domain_trust(
      message,
      sender_trust,
      lockdown_active,
      is_body_visible,
    );
  const loaded_content_types = useMemo(() => {
    const types = honored_content_types(
      granted_content_types,
      image_grant_allowed,
    );

    return loads_images ? new Set([...types, "image" as const]) : types;
  }, [granted_content_types, image_grant_allowed, loads_images]);
  const has_loaded_types = loaded_content_types.size > 0;

  const preloaded_check = useMemo((): {
    renderable: boolean;
    failure?: unknown;
  } => {
    if (!preloaded_sanitized) return { renderable: false };

    try {
      return {
        renderable: html_has_renderable_content(preloaded_sanitized.html),
      };
    } catch (failure) {
      return { renderable: false, failure: failure ?? new Error() };
    }
  }, [preloaded_sanitized]);

  const uses_preloaded_content =
    preloaded_check.renderable &&
    password_unlocked_body === null &&
    !!preloaded_sanitized &&
    is_same_body(preloaded_sanitized.source, message) &&
    base_image_mode !== "always" &&
    !load_remote_content &&
    !has_loaded_types;

  const content_sanitize_options = useMemo(() => {
    const resolved_blocking = resolve_content_blocking({
      lockdown_active,
      load_remote_content,
      loaded_content_types,
      preferences: {
        block_remote_images: blocking_preferences.block_remote_images,
        block_remote_fonts: blocking_preferences.block_remote_fonts,
        block_remote_css: blocking_preferences.block_remote_css,
        block_tracking_pixels: blocking_preferences.block_tracking_pixels,
      },
    });

    return {
      external_content_mode: lockdown_active
        ? ("never" as ImageLoadMode)
        : load_remote_content
          ? ("always" as ImageLoadMode)
          : base_image_mode,
      lockdown_mode: lockdown_active,
      content_blocking:
        is_system && !lockdown_active ? undefined : { ...resolved_blocking },
    };
  }, [
    is_system,
    base_image_mode,
    load_remote_content,
    loaded_content_types,
    lockdown_active,
    blocking_preferences.block_remote_images,
    blocking_preferences.block_remote_fonts,
    blocking_preferences.block_remote_css,
    blocking_preferences.block_tracking_pixels,
  ]);

  use_record_displayed_image_blocking(
    message.id,
    {
      lockdown_active,
      block_external_content: preferences.block_external_content,
      block_remote_images: preferences.block_remote_images,
      block_tracking_pixels: preferences.block_tracking_pixels,
      load_remote_images: preferences.load_remote_images,
    },
    "failure" in preloaded_check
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

  const sanitize_job = useMemo((): SanitizeJob => {
    if (!is_body_visible || plain_view) {
      return {
        ready: { html: "", report: null, body_background: undefined },
      };
    }

    const fallback_content = (): SanitizedContent => ({
      html: readable_fallback_html(clean_body, message.body),
      report: null,
      body_background: undefined,
    });

    const build_sanitize_job = (): SanitizeJob => {
      if ("failure" in preloaded_check) throw preloaded_check.failure;

      if (preloaded_sanitized && uses_preloaded_content) {
        const report: ExternalContentReport | null =
          preloaded_sanitized.external_content.blocked_count > 0
            ? preloaded_sanitized.external_content
            : null;

        return {
          ready: {
            html: preloaded_sanitized.html,
            report,
            body_background: preloaded_sanitized.body_background,
          },
        };
      }

      if (!is_html_content(clean_body)) {
        return {
          ready: {
            html: plain_text_to_html(clean_body),
            report: null,
            body_background: undefined,
          },
        };
      }

      const sanitize = (): SanitizedContent => {
        const result = sanitize_html(clean_body, {
          external_content_mode: content_sanitize_options.external_content_mode,
          image_proxy_url: get_image_proxy_url(),
          sandbox_mode: true,
          lockdown_mode: content_sanitize_options.lockdown_mode,
          content_blocking: content_sanitize_options.content_blocking,
        });

        const report: ExternalContentReport | null =
          result.external_content.blocked_count > 0
            ? result.external_content
            : null;

        return {
          html: result.html,
          report,
          body_background: result.body_background,
        };
      };

      return {
        run: () =>
          guard_body_step(
            "components/email/use_thread_message_block:sanitized_content",
            sanitize,
            fallback_content,
          ),
      };
    };

    return guard_body_step(
      "components/email/use_thread_message_block:sanitized_content",
      build_sanitize_job,
      () => ({ ready: fallback_content() }),
    );
  }, [
    is_body_visible,
    plain_view,
    preloaded_sanitized,
    clean_body,
    message.id,
    message.body,
    preloaded_check,
    uses_preloaded_content,
    content_sanitize_options,
  ]);

  const [deferred_content, set_deferred_content] = useState<{
    job: SanitizeJob;
    content: SanitizedContent;
  } | null>(null);
  const shown_message_ref = useRef<{ id: string; is_sending: boolean } | null>(
    null,
  );

  const ready_content = useMemo((): SanitizedContent | null => {
    if (sanitize_job.ready) return sanitize_job.ready;
    if (deferred_content?.job === sanitize_job) return deferred_content.content;
    const shown = shown_message_ref.current;

    if (shown && (shown.id === message.id || shown.is_sending)) {
      return sanitize_job.run!();
    }

    return null;
  }, [sanitize_job, deferred_content, message.id]);

  const is_sanitize_pending = ready_content === null || is_decrypt_pending;

  useEffect(() => {
    if (!is_sanitize_pending || is_decrypt_pending || !sanitize_job.run) return;
    const run = sanitize_job.run;

    return run_after_next_paint(() => {
      set_deferred_content({ job: sanitize_job, content: run() });
    });
  }, [is_decrypt_pending, is_sanitize_pending, sanitize_job]);

  if (ready_content && is_body_visible) {
    shown_message_ref.current = {
      id: message.id,
      is_sending: message.is_sending === true,
    };
  }

  use_body_shown(
    message.id,
    ready_content !== null &&
      is_body_visible &&
      (has_plaintext_body || password_unlocked_body !== null) &&
      !is_ratchet_undecryptable,
  );

  const sanitized_content = ready_content ?? PENDING_CONTENT;

  useEffect(() => {
    if (
      !is_system &&
      sanitized_content.report &&
      sanitized_content.report.blocked_count > 0 &&
      on_external_content_detected &&
      !has_reported_external_content.current
    ) {
      has_reported_external_content.current = true;
      on_external_content_detected(sanitized_content.report);
    }
  }, [is_system, sanitized_content.report, on_external_content_detected]);

  useEffect(() => {
    has_reported_external_content.current = false;
  }, [message.id]);

  const cid_blob_urls_ref = useRef<string[]>([]);
  const cid_preload_consumed_ref = useRef<string | null>(null);
  const attachment_keys_version = use_attachment_keys_version(message.id);
  const [cid_failed, set_cid_failed] = useState(false);

  const [cid_resolved, set_cid_resolved] = useState<{
    source: string;
    html: string;
  } | null>(() => {
    if (!is_expanded || base_image_mode === "always") return null;
    const preloaded = pop_preloaded_thread_cid(message.id, message);

    if (preloaded) {
      cid_blob_urls_ref.current = preloaded.blob_urls;
      cid_preload_consumed_ref.current = clean_body;

      return { source: clean_body, html: preloaded.html };
    }

    return null;
  });
  const cid_resolved_html =
    cid_resolved?.source === clean_body ? cid_resolved.html : null;

  useEffect(() => {
    if (is_sanitize_pending) return;
    const consumed_body = cid_preload_consumed_ref.current;

    cid_preload_consumed_ref.current = null;
    if (consumed_body === clean_body) return;

    let cancelled = false;

    set_cid_failed(false);

    const has_cid = guard_body_step(
      "components/email/use_thread_message_block:cid_references",
      () => extract_cid_references(sanitized_content.html).length > 0,
      () => false,
    );

    if (
      !has_cid ||
      !is_expanded ||
      message.is_sending === true ||
      preferences.low_network_mode
    ) {
      revoke_cid_blob_urls(cid_blob_urls_ref.current);
      cid_blob_urls_ref.current = [];
      set_cid_resolved(null);

      return;
    }

    const preloaded =
      base_image_mode !== "always" && password_unlocked_body === null
        ? pop_preloaded_thread_cid(message.id, message)
        : null;

    if (preloaded) {
      revoke_cid_blob_urls(cid_blob_urls_ref.current);
      cid_blob_urls_ref.current = preloaded.blob_urls;
      set_cid_resolved({ source: clean_body, html: preloaded.html });

      return;
    }

    resolve_cid_references(
      sanitized_content.html,
      message.id,
      "blob",
      related_ids_key ? related_ids_key.split(",") : [],
    )
      .then((result) => {
        if (cancelled) {
          revoke_cid_blob_urls(result.blob_urls);

          return;
        }
        revoke_cid_blob_urls(cid_blob_urls_ref.current);
        cid_blob_urls_ref.current = result.blob_urls;
        set_cid_resolved({ source: clean_body, html: result.html });
        set_cid_failed(result.unresolved > 0 || !!result.records_unavailable);
      })
      .catch((caught) => {
        if (!cancelled) set_cid_failed(true);
        ignore_error(
          "components/email/use_thread_message_block:update",
          caught,
        );
      });

    return () => {
      cancelled = true;
    };
  }, [
    is_sanitize_pending,
    sanitized_content.html,
    clean_body,
    message.id,
    is_expanded,
    preferences.low_network_mode,
    attachment_keys_version,
    related_ids_key,
  ]);

  useEffect(() => {
    return () => {
      revoke_cid_blob_urls(cid_blob_urls_ref.current);
      cid_blob_urls_ref.current = [];
    };
  }, []);

  const effective_html = cid_resolved_html ?? sanitized_content.html;

  const show_as_text = html_blocked || plain_view;

  const inline_refs = useMemo(() => {
    if (
      show_as_text ||
      cid_failed ||
      message.is_sending === true ||
      preferences.low_network_mode
    ) {
      return undefined;
    }

    return guard_body_step(
      "components/email/use_thread_message_block:inline_refs",
      () =>
        extract_body_inline_refs(
          sanitized_content.html,
          is_own_message || message.item_type === "sent",
        ),
      () => undefined,
    );
  }, [
    show_as_text,
    cid_failed,
    message.is_sending,
    preferences.low_network_mode,
    sanitized_content.html,
    is_own_message,
    message.item_type,
  ]);

  const plain_text_html = useMemo(() => {
    if (plain_view) {
      return guard_body_step(
        "components/email/use_thread_message_block:plain_view_html",
        () =>
          plain_view_html(clean_body, {
            body: message.body,
            html_content: message.html_content,
            text_part: message.text_part,
          }),
        () => readable_fallback_html(clean_body, message.body),
      );
    }
    if (!html_blocked) return null;

    return guard_body_step(
      "components/email/use_thread_message_block:plain_text_html",
      () =>
        plain_text_to_html(
          readable_text_with_fallback(clean_body, message.body),
        ),
      () => readable_fallback_html(clean_body, message.body),
    );
  }, [
    html_blocked,
    plain_view,
    clean_body,
    message.body,
    message.html_content,
    message.text_part,
  ]);

  const name = is_own_message ? t("common.me") : show_sender_name;
  const can_collapse = !is_single_message && !is_last_in_thread;

  return {
    t,
    auth,
    format_email_detail,
    viewing_source,
    set_viewing_source,
    wrap_source,
    set_wrap_source,
    show_details_modal,
    set_show_details_modal,
    unsub_state,
    set_unsub_state,
    set_password_unlocked_body,
    password_protected,
    clean_body,
    collapsed_preview,
    lockdown_active,
    image_grant_allowed,
    offered_image_domain,
    is_system,
    is_ghost_sender,
    show_sender_name,
    show_sender_email,
    sender_trust,
    received_on_address,
    alias_delivery,
    delivered_to_address,
    is_ratchet_undecryptable,
    is_plain_text,
    translation,
    load_remote_content,
    sanitized_content,
    is_sanitize_pending,
    is_decrypt_pending,
    effective_html,
    show_as_text,
    plain_view,
    can_toggle_plain_view,
    toggle_plain_view,
    plain_text_html,
    name,
    can_collapse,
    inline_refs,
  };
}
