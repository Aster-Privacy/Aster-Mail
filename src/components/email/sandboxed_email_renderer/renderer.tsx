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
import type { ImageViewerRequest } from "@/lib/email_image_viewer";
import { hides_scrollbars } from "@/lib/scrollbar_preference";

import {
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { AnimatePresence } from "framer-motion";

import * as dom_cleanup from "./dom_cleanup";
import { build_measurement_controls } from "./measurement_controls";
import { attach_iframe_interactions } from "./iframe_interactions";
import { has_designed_background } from "./designed_background";
import {
  has_centered_card_layout,
  has_style_block_background,
  has_table_layout_attribute,
} from "./layout_probe";
import {
  BODY_PADDING,
  CONTENT_READY_FALLBACK_MS,
  MAX_FRAME_RESTORES,
  REVEAL_HOLD_CAP_MS,
  SETTLE_REMEASURE_DELAYS_MS,
  LOADING_NOTICE_DELAY_MS,
  UNMEASURED_PLACEHOLDER_HEIGHT,
  MAX_FRAME_HEIGHT_PX,
  dispatch_iframe_ready,
  get_cached_iframe_height,
  link_hover_ink_for,
  link_ink_for,
  needs_settle_remeasure,
  resolve_backdrop_color,
  safe_hex,
} from "./helpers";

import { should_retry_cid, cid_retry_delay_ms } from "@/lib/cid_retry";
import {
  build_email_body_css,
  build_email_font_face_css,
  build_auto_dark_mode_css,
  build_email_body_ink,
  build_forced_dark_mode_css,
  FORCED_DARK_CANVAS,
  LINK_BUTTON_EXCLUDE,
  build_link_hover_css,
} from "@/lib/email_body_styles";
import {
  LINK_HOVER_VAR,
  LINK_INK_LAYER_ATTRIBUTE,
  LINK_INK_LAYER_CSS,
  mark_link_buttons,
  repair_email_contrast,
} from "@/lib/email_contrast_repair";
import { hex_to_rgba } from "@/lib/material_theme";
import {
  derive_rail_color,
  derive_visited_ink,
  normalize_hex,
  relative_luminance,
} from "@/lib/email_ink";
import {
  DEFAULT_BLOCKED_IMAGE_LABELS,
  paint_blocked_images,
  type BlockedImageLabels,
} from "@/lib/blocked_image_placeholder";
import { use_resolved_accent } from "@/lib/resolved_accent";
import { get_image_proxy_url } from "@/lib/image_proxy";
import { should_defer_proxied_images } from "@/lib/image_proxy_grant";
import {
  create_deferred_image_session,
  defer_proxied_images,
  type DeferredImageSession,
} from "@/lib/deferred_proxy_images";
import { build_proxied_content_csp } from "@/lib/email_content_csp";
import { email_font_src, preload_email_fonts } from "@/lib/email_font_sources";
import {
  build_font_face_css,
  get_email_font_stack,
  is_email_font_override,
  EMAIL_FONT_MATCH_APP_ID,
} from "@/lib/font_options";
import {
  extract_cid_references,
  resolve_cid_references,
  revoke_cid_blob_urls,
  strip_unresolved_cid_references,
} from "@/lib/cid_resolver";
import { apply_cid_image_patch } from "@/lib/cid_image_patch";
import { use_patched_document } from "./use_patched_document";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import {
  use_preferences,
  FONT_SIZE_DEFAULT,
  normalize_font_size_scale,
} from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { EmailImageViewer } from "@/components/email/email_image_viewer_modal";
import { connection_store } from "@/services/routing/connection_store";
import { is_any_lockdown_active } from "@/services/lockdown_store";
import { use_lockdown_held } from "@/hooks/use_lockdown_held";
import { PageLoadingNotice } from "@/components/common/page_loading_notice";
import { reveal_on_fonts_ready } from "@/components/email/reveal_on_fonts_ready";
import { ignore_error } from "@/lib/ignore_error";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

export interface SandboxedEmailRendererProps {
  sanitized_html: string;
  class_name?: string;
  is_plain_text?: boolean;
  is_literal_plain_text?: boolean;
  load_remote_content?: boolean;
  variant?: "desktop" | "mobile";
  force_dark_mode?: boolean;
  disable_auto_dark_mode?: boolean;
  on_effective_dark_mode?: (dark: boolean) => void;
  body_background?: string;
  email_id?: string;
  preserve_formatting?: boolean;
  on_document_ready?: (
    body: HTMLElement,
    request_remeasure: () => void,
    hold_reveal?: (until: Promise<void>) => void,
  ) => (() => void) | void;
}

export function SandboxedEmailRenderer({
  sanitized_html,
  class_name,
  is_plain_text = false,
  is_literal_plain_text,
  load_remote_content: load_remote_requested = false,
  variant: _variant = "desktop",
  force_dark_mode = false,
  disable_auto_dark_mode = false,
  on_effective_dark_mode,
  body_background,
  email_id,
  preserve_formatting = false,
  on_document_ready,
}: SandboxedEmailRendererProps) {
  const { t } = use_i18n();
  const image_blocked_label = t("common.image_blocked");
  const tracking_pixel_blocked_label = t("common.tracking_pixel_blocked");
  const { preferences } = use_preferences();
  const email_zoom = (
    normalize_font_size_scale(preferences.font_size_scale) / FONT_SIZE_DEFAULT
  ).toFixed(3);
  const [image_viewer, set_image_viewer] = useState<ImageViewerRequest | null>(
    null,
  );
  const viewer_fn_ref = useRef<((request: ImageViewerRequest) => void) | null>(
    null,
  );
  const base_zoom_ref = useRef(1);

  viewer_fn_ref.current = set_image_viewer;
  base_zoom_ref.current = parseFloat(email_zoom) || 1;
  const cached_height = email_id
    ? get_cached_iframe_height(email_id)
    : undefined;
  const [iframe_height, set_iframe_height] = useState(
    cached_height ? `${cached_height}px` : "0px",
  );
  const [height_ready, set_height_ready] = useState(!!cached_height);
  const [content_revealed, set_content_revealed] = useState(false);
  const [reveal_held, set_reveal_held] = useState(false);
  const hold_cap_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contrast_repair_ref = useRef({
    enabled: false,
    surface: "#121212",
    ink: "#e5e5e5",
    plain_body: false,
  });
  const prev_html_ref = useRef(sanitized_html);
  const iframe_ref = useRef<HTMLIFrameElement | null>(null);
  const doc_nonce_ref = useRef(0);
  const [frame_revision, set_frame_revision] = useState(0);
  const frame_restores_ref = useRef(0);
  const observer_ref = useRef<ResizeObserver | null>(null);
  const mutation_observer_ref = useRef<MutationObserver | null>(null);
  const raf_ref = useRef<number>(0);
  const reveal_cleanup_ref = useRef<(() => void) | null>(null);
  const has_fired_ready_ref = useRef(false);
  const lockdown_held = use_lockdown_held();
  const load_remote_content = load_remote_requested && !lockdown_held;
  const load_remote_ref = useRef(load_remote_content);
  const document_ready_cleanup_ref = useRef<(() => void) | null>(null);
  const remeasure_ref = useRef<(() => void) | null>(null);
  const settle_timers_ref = useRef<ReturnType<typeof setTimeout>[]>([]);
  const on_document_ready_ref = useRef(on_document_ready);
  const placeholder_cleanup_ref = useRef<(() => void) | null>(null);
  const image_session_ref = useRef<DeferredImageSession | null>(null);
  const placeholder_labels_ref = useRef<BlockedImageLabels>(
    DEFAULT_BLOCKED_IMAGE_LABELS,
  );

  on_document_ready_ref.current = on_document_ready;
  placeholder_labels_ref.current = {
    image: image_blocked_label,
    tracking_pixel: tracking_pixel_blocked_label,
  };

  load_remote_ref.current = load_remote_content;
  const [internal_cid_html, set_internal_cid_html] = useState<string | null>(
    null,
  );
  const internal_cid_blob_urls_ref = useRef<string[]>([]);
  const attachment_keys_version = use_attachment_keys_version(email_id);
  const stable_cid_html_ref = useRef<string | null>(null);
  const pending_revoke_ref = useRef<string[]>([]);
  const cid_retry_attempt_ref = useRef(0);
  const cid_retry_timer_ref = useRef<number | null>(null);
  const [cid_retry, set_cid_retry] = useState(0);
  const prev_email_id_ref = useRef(email_id);

  if (prev_email_id_ref.current !== email_id) {
    prev_email_id_ref.current = email_id;
    if (internal_cid_html !== null) set_internal_cid_html(null);
    stable_cid_html_ref.current = null;
    if (image_viewer !== null) set_image_viewer(null);
  }

  useEffect(() => {
    if (pending_revoke_ref.current.length > 0) {
      revoke_cid_blob_urls(pending_revoke_ref.current);
      pending_revoke_ref.current = [];
    }
  }, [internal_cid_html]);

  useEffect(() => {
    void preload_email_fonts();
  }, []);

  useEffect(() => {
    cid_retry_attempt_ref.current = 0;
    set_cid_retry(0);
  }, [email_id]);

  useEffect(() => {
    let cancelled = false;

    if (!email_id) {
      set_internal_cid_html(null);
      stable_cid_html_ref.current = null;

      return;
    }
    if (extract_cid_references(sanitized_html).length === 0) {
      set_internal_cid_html(null);
      stable_cid_html_ref.current = null;

      return;
    }

    resolve_cid_references(sanitized_html, email_id)
      .then((result) => {
        if (cancelled) {
          revoke_cid_blob_urls(result.blob_urls);

          return;
        }
        revoke_cid_blob_urls(pending_revoke_ref.current);
        pending_revoke_ref.current = internal_cid_blob_urls_ref.current;
        internal_cid_blob_urls_ref.current = result.blob_urls;
        stable_cid_html_ref.current = result.html;
        set_internal_cid_html(result.html);

        if (
          result.records_unavailable &&
          should_retry_cid(cid_retry_attempt_ref.current)
        ) {
          const delay = cid_retry_delay_ms(cid_retry_attempt_ref.current);

          cid_retry_attempt_ref.current += 1;
          cid_retry_timer_ref.current = window.setTimeout(() => {
            cid_retry_timer_ref.current = null;
            set_cid_retry((value) => value + 1);
          }, delay);
        }
      })
      .catch((caught) =>
        ignore_error(
          "components/email/sandboxed_email_renderer/renderer:email_zoom",
          caught,
        ),
      );

    return () => {
      cancelled = true;

      if (cid_retry_timer_ref.current !== null) {
        window.clearTimeout(cid_retry_timer_ref.current);
        cid_retry_timer_ref.current = null;
      }
    };
  }, [sanitized_html, email_id, attachment_keys_version, cid_retry]);

  useEffect(() => {
    return () => {
      revoke_cid_blob_urls(internal_cid_blob_urls_ref.current);
      revoke_cid_blob_urls(pending_revoke_ref.current);
      internal_cid_blob_urls_ref.current = [];
      pending_revoke_ref.current = [];
    };
  }, []);

  const has_pending_cids =
    !!email_id &&
    internal_cid_html === null &&
    extract_cid_references(sanitized_html).length > 0;
  const stable_html = has_pending_cids ? stable_cid_html_ref.current : null;
  const document_state = use_patched_document(
    internal_cid_html ?? stable_html ?? sanitized_html,
    email_id,
    has_pending_cids && !stable_html,
  );
  const resolved_html = document_state.html;
  const image_plan_ref = useRef(document_state.plan);

  image_plan_ref.current = document_state.plan;
  const prev_document_ref = useRef(resolved_html);
  const defer_images = should_defer_proxied_images();
  const display_html = useMemo(
    () =>
      defer_images
        ? defer_proxied_images(resolved_html, get_image_proxy_url())
        : resolved_html,
    [resolved_html, defer_images],
  );

  const resolved_accent = use_resolved_accent();
  const app_is_dark = resolved_accent.is_dark;
  const theme_text = normalize_hex(resolved_accent.text);
  const light_ink = !app_is_dark && theme_text ? theme_text : "#111827";
  const is_dark_theme = app_is_dark && !disable_auto_dark_mode;
  const is_html_email = !is_plain_text;
  const layout_flags = useMemo(() => {
    const layout_probe =
      sanitized_html.length > 65536
        ? sanitized_html.slice(0, 65536)
        : sanitized_html;
    const has_block_html =
      /<(div|p|table|tr|td|h[1-6]|ul|ol|li|blockquote)\b/i.test(layout_probe);
    const has_table_layout = /<table\b/i.test(layout_probe);
    const has_designed_bg = has_designed_background(
      layout_probe,
      body_background,
    );
    const has_style_block = has_style_block_background(layout_probe);
    const has_centered_card = has_centered_card_layout(layout_probe);
    const has_newsletter_layout =
      (has_table_layout &&
        (/style\s*=\s*["'][^"']*width\s*:\s*[456789]\d{2}px/i.test(
          layout_probe,
        ) ||
          has_table_layout_attribute(layout_probe) ||
          (layout_probe.match(/<table\b/gi)?.length ?? 0) > 2)) ||
      has_designed_bg ||
      has_style_block ||
      has_centered_card;
    const declares_light_scheme =
      /color-scheme\s*:\s*(?:light\s+only|only\s+light)\b/i.test(layout_probe);

    return {
      has_block_html,
      has_table_layout,
      has_newsletter_layout,
      declares_light_scheme,
    };
  }, [sanitized_html, body_background]);
  const {
    has_block_html,
    has_table_layout,
    has_newsletter_layout,
    declares_light_scheme,
  } = layout_flags;
  const literal_plain_text =
    (is_literal_plain_text ?? is_plain_text) && !has_block_html;
  const light_override_bg =
    disable_auto_dark_mode && app_is_dark ? "#ffffff" : "transparent";
  const forced_dark_canvas =
    force_dark_mode && !app_is_dark ? FORCED_DARK_CANVAS : "transparent";
  const plain_bg = force_dark_mode ? forced_dark_canvas : light_override_bg;
  const plain_body =
    !is_html_email || (!has_newsletter_layout && !declares_light_scheme);
  const dark_ink = plain_body
    ? "#ffffff"
    : app_is_dark && theme_text
      ? theme_text
      : "#e5e5e5";
  const plain_text_color =
    force_dark_mode || is_dark_theme ? dark_ink : light_ink;
  const simple_dark_html =
    is_dark_theme &&
    !force_dark_mode &&
    is_html_email &&
    !has_newsletter_layout &&
    !declares_light_scheme;
  const auto_dark_active =
    is_dark_theme && !force_dark_mode && (!is_html_email || simple_dark_html);
  useEffect(() => {
    on_effective_dark_mode?.(force_dark_mode || auto_dark_active);
  }, [force_dark_mode, auto_dark_active, on_effective_dark_mode]);
  const html_text_color =
    force_dark_mode || simple_dark_html ? dark_ink : light_ink;
  const html_bg = force_dark_mode
    ? forced_dark_canvas
    : simple_dark_html
      ? "transparent"
      : body_background || light_override_bg;
  const dyslexia_font_stack =
    "'OpenDyslexic','Google Sans Flex',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
  const email_font_id =
    preferences.email_font_choice ?? EMAIL_FONT_MATCH_APP_ID;
  const resolved_email_font_id =
    email_font_id === EMAIL_FONT_MATCH_APP_ID
      ? (preferences.font_choice ?? "default")
      : email_font_id;
  const base_font = preferences.dyslexia_font
    ? dyslexia_font_stack
    : get_email_font_stack(
        preferences.email_font_choice,
        preferences.font_choice,
      );
  const email_font_face_css = preferences.dyslexia_font
    ? ""
    : build_font_face_css(resolved_email_font_id);
  const email_font_override_css =
    !preferences.dyslexia_font &&
    is_email_font_override(preferences.email_font_choice)
      ? `html body, html body *:not(code):not(pre):not(kbd):not(samp) { font-family: ${base_font} !important; }`
      : "";

  const accent_hex = safe_hex(resolved_accent.accent);
  const body_ink_surface =
    force_dark_mode && !app_is_dark
      ? FORCED_DARK_CANVAS
      : force_dark_mode || simple_dark_html || (!is_html_email && is_dark_theme)
        ? (normalize_hex(resolved_accent.surface) ?? "#121212")
        : "#ffffff";
  const link_ink = link_ink_for(accent_hex, body_ink_surface);
  const link_hover_paint = link_hover_ink_for(link_ink, body_ink_surface);
  const link_visited_ink = derive_visited_ink(link_ink, body_ink_surface);
  const quote_rail_ink = derive_rail_color(accent_hex, body_ink_surface);

  const contrast_repair_active = force_dark_mode || auto_dark_active;

  contrast_repair_ref.current = {
    enabled: contrast_repair_active,
    surface: body_ink_surface,
    ink: dark_ink,
    plain_body,
  };

  const [contrast_ready, set_contrast_ready] = useState(
    !contrast_repair_active,
  );
  const prev_contrast_repair_ref = useRef(contrast_repair_active);

  if (prev_contrast_repair_ref.current !== contrast_repair_active) {
    prev_contrast_repair_ref.current = contrast_repair_active;
    set_contrast_ready(!contrast_repair_active);
  }

  const document_changed = prev_document_ref.current !== resolved_html;

  prev_document_ref.current = resolved_html;

  if (document_changed && prev_html_ref.current !== sanitized_html) {
    prev_html_ref.current = sanitized_html;
    const new_cached = email_id
      ? get_cached_iframe_height(email_id)
      : undefined;

    set_iframe_height(new_cached ? `${new_cached}px` : "0px");
    set_height_ready(!!new_cached);
    set_contrast_ready(!contrast_repair_active);
    set_content_revealed(false);
    set_reveal_held(false);
    has_fired_ready_ref.current = false;
  }

  const email_body_ink = build_email_body_ink(accent_hex, body_ink_surface);

  const link_underline_css = preferences.link_underlines
    ? `a${LINK_BUTTON_EXCLUDE}, a${LINK_BUTTON_EXCLUDE} * { text-decoration: underline !important; text-decoration-color: ${link_ink} !important; text-underline-offset: 2px; }`
    : "";

  const hover_paint = `var(${LINK_HOVER_VAR}, ${link_hover_paint})`;
  const link_hover_css = build_link_hover_css(hover_paint, link_ink);

  const quote_toggle_dark = force_dark_mode || auto_dark_active;
  const quote_toggle_surface = quote_toggle_dark
    ? body_ink_surface
    : (normalize_hex(body_background) ?? body_ink_surface);
  const quote_toggle_tone =
    relative_luminance(quote_toggle_surface) < 0.2
      ? "255, 255, 255"
      : "32, 33, 36";
  const quote_toggle_ink = `rgba(${quote_toggle_tone}, 0.86)`;
  const quote_toggle_bg = `rgba(${quote_toggle_tone}, 0.12)`;
  const quote_toggle_hover_bg = `rgba(${quote_toggle_tone}, 0.22)`;
  const quote_toggle_active_bg = `rgba(${quote_toggle_tone}, 0.3)`;
  const quote_toggle_css = `.aster-quote-toggle { display: flex !important; align-items: center !important; justify-content: center !important; position: relative !important; box-sizing: border-box !important; width: 28px !important; height: 16px !important; margin: 8px 0 6px !important; padding: 0 !important; list-style: none !important; font-size: 0 !important; line-height: 0 !important; background: ${quote_toggle_bg} !important; border: 0 !important; border-radius: 8px !important; color: ${quote_toggle_ink} !important; cursor: pointer !important; transition: background-color 0.12s ease, transform 0.08s ease !important; }
.aster-quote-toggle::after { content: "" !important; position: absolute !important; inset: -6px -4px !important; }
.aster-quote-toggle:active { background: ${quote_toggle_active_bg} !important; transform: scale(0.94) !important; }
.aster-quote-toggle::-webkit-details-marker { display: none !important; }
.aster-quote-toggle::marker { content: "" !important; }
.aster-quote-toggle:hover, .aster-quote-toggle.aster-quote-expanded, details[open] > .aster-quote-toggle { background: ${quote_toggle_hover_bg} !important; }
.aster-quote-toggle:focus { outline: none !important; }
.aster-quote-toggle:focus-visible { outline: 2px solid ${link_ink} !important; outline-offset: 1px !important; }
.aster-quote-toggle-dots { position: absolute !important; inset: 0 !important; width: auto !important; height: auto !important; margin: 0 !important; border-radius: 0 !important; background: radial-gradient(circle, currentColor 1.4px, transparent 1.9px) calc(50% - 6px) 50% / 6px 6px no-repeat, radial-gradient(circle, currentColor 1.4px, transparent 1.9px) 50% 50% / 6px 6px no-repeat, radial-gradient(circle, currentColor 1.4px, transparent 1.9px) calc(50% + 6px) 50% / 6px 6px no-repeat !important; box-shadow: none !important; transform: none !important; }
.aster-quoted-content { border-left-color: ${quote_rail_ink} !important; }`;

  const plain_dark_css = auto_dark_active
    ? build_auto_dark_mode_css(plain_text_color, link_ink, link_visited_ink)
    : "";
  const dark_mode_css = force_dark_mode
    ? build_forced_dark_mode_css(
        quote_rail_ink,
        link_ink,
        link_visited_ink,
        dark_ink,
      )
    : plain_dark_css;
  const forced_canvas_css =
    force_dark_mode && !app_is_dark
      ? `html { background-color: ${FORCED_DARK_CANVAS} !important; }`
      : "";

  const force_light_scheme =
    is_html_email && !force_dark_mode && !simple_dark_html;

  const simple_html = is_html_email && !has_table_layout;
  const html_body_style = simple_html
    ? `background-color:${html_bg};${auto_dark_active ? "" : `color:${html_text_color};`}padding:${BODY_PADDING};font-family:${base_font};font-size:14px;line-height:1.6;word-wrap:break-word`
    : `background-color:${html_bg};padding:${BODY_PADDING}`;
  const plain_body_style = `background-color:${plain_bg};color:${plain_text_color};padding:${BODY_PADDING};font-family:${base_font};font-size:14px;line-height:1.6;${literal_plain_text ? "white-space:pre-wrap;" : ""}word-wrap:break-word`;

  const iframe_css = build_email_body_css(
    accent_hex,
    base_font,
    email_body_ink,
    quote_toggle_dark,
  );

  const document_scheme: "dark" | "light" =
    !force_light_scheme && (force_dark_mode || auto_dark_active)
      ? "dark"
      : "light";
  const light_scheme_canvas =
    !html_bg || html_bg === "transparent" ? "#ffffff" : html_bg;
  const html_el_style = force_light_scheme
    ? ` style="background-color:${light_scheme_canvas}"`
    : document_scheme === "dark"
      ? ` style="color-scheme:dark !important"`
      : "";

  const is_tor_mode = (() => {
    const m = connection_store.get_method();

    return m === "tor" || m === "tor_snowflake";
  })();
  const is_lockdown_mode = lockdown_held || is_any_lockdown_active();
  const document_base = (() => {
    if (is_tor_mode) {
      const onion = connection_store.get_api_onion_url();

      if (!onion) return "about:blank";
      const host = onion.replace(/^https?:\/\//, "").replace(/\/+$/, "");

      return `http://${host}`;
    }

    return has_tauri_runtime()
      ? "https://app.astermail.org"
      : window.location.origin;
  })();
  const tor_csp =
    is_tor_mode || is_lockdown_mode
      ? `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data: blob:; style-src 'unsafe-inline'; font-src 'self' data:; media-src 'none'; object-src 'none'; frame-src 'none'; connect-src 'none'; script-src 'none'; base-uri 'self'; form-action 'none';">`
      : `<meta http-equiv="Content-Security-Policy" content="${build_proxied_content_csp(get_image_proxy_url(), `${document_base}/`)}">`;

  const { doc_nonce, body_font_face_css } = useMemo(() => {
    doc_nonce_ref.current += 1;

    return {
      doc_nonce: doc_nonce_ref.current,
      body_font_face_css: build_email_font_face_css(email_font_src),
    };
  }, [resolved_html, email_id, is_html_email]);

  const srcdoc_html = `<!DOCTYPE html>
<html${html_el_style} data-aster-doc-nonce="${doc_nonce}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="x-dns-prefetch-control" content="off">
${tor_csp}
${force_light_scheme ? `<meta name="color-scheme" content="light only">` : ""}
<base href="${document_base}/">
${contrast_repair_active ? `<style ${LINK_INK_LAYER_ATTRIBUTE}>${LINK_INK_LAYER_CSS}</style>` : ""}
<style>${body_font_face_css}</style>
<style>${iframe_css}</style>
<style>body{zoom:${email_zoom}}</style>
${preferences.dyslexia_font ? `<style>@font-face{font-family:'OpenDyslexic';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/OpenDyslexic-Regular.woff2') format('woff2');}@font-face{font-family:'OpenDyslexic';font-style:normal;font-weight:700;font-display:swap;src:url('/fonts/OpenDyslexic-Bold.woff2') format('woff2');}body, body *:not(code):not(pre):not(kbd):not(samp):not([style*="font-family"]):not(font){font-family:${dyslexia_font_stack};}</style>` : ""}
${force_light_scheme ? `<style>:root, html { color-scheme: light only !important; }</style>` : ""}
<style>${quote_toggle_css}</style>
<style>::selection { background: ${hex_to_rgba(link_ink, 0.35)}; }
.aster-quote-toggle, .aster-forwarded-collapse > summary, .remote-content-banner { -webkit-user-select: none !important; user-select: none !important; }</style>
${email_font_face_css ? `<style>${email_font_face_css}</style>` : ""}
${email_font_override_css ? `<style>${email_font_override_css}</style>` : ""}
${dark_mode_css ? `<style>${dark_mode_css}</style>` : ""}
${forced_canvas_css ? `<style>${forced_canvas_css}</style>` : ""}
${link_underline_css ? `<style>${link_underline_css}</style>` : ""}
${hides_scrollbars(preferences.hide_scrollbars) ? `<style>html, body { scrollbar-width: none !important; } html::-webkit-scrollbar, body::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }</style>` : ""}
<style>${link_hover_css}</style>
<style>a[href], a[href] * { -webkit-touch-callout: none !important; -webkit-user-drag: none !important; }</style>
<style>a img { cursor: pointer !important; } img[data-aster-viewable]:not([data-blocked='true']) { cursor: zoom-in !important; } img[data-blocked='true'] { cursor: default !important; pointer-events: none !important; } a img[data-blocked='true'] { cursor: pointer !important; pointer-events: auto !important; }</style>
</head>
<body style="${is_html_email ? html_body_style : plain_body_style}">${strip_unresolved_cid_references(display_html)}${email_font_override_css ? `<style>${email_font_override_css}</style>` : ""}</body>
</html>`;

  const collapse_forwarded_content = useCallback(
    (doc: Document) => dom_cleanup.collapse_forwarded_content(doc, t),
    [t],
  );

  const collapse_empty_block_runs = useCallback(
    (doc: Document) => dom_cleanup.collapse_empty_block_runs(doc),
    [],
  );

  const trim_leading_empty_blocks = useCallback(
    (doc: Document) => dom_cleanup.trim_leading_empty_blocks(doc),
    [],
  );

  const trim_trailing_empty_blocks = useCallback(
    (doc: Document) => dom_cleanup.trim_trailing_empty_blocks(doc),
    [],
  );

  const collapse_quoted_replies = useCallback(
    (doc: Document) => dom_cleanup.collapse_quoted_replies(doc, t),
    [t],
  );

  const unblock_remote_content = useCallback(
    (doc: Document) =>
      dom_cleanup.unblock_remote_content(doc, { defer_proxied: defer_images }),
    [defer_images],
  );

  const remeasure_after_image = useCallback(() => {
    remeasure_ref.current?.();
  }, []);

  useLayoutEffect(() => {
    const doc = iframe_ref.current?.contentDocument;

    if (
      !document_state.plan ||
      !doc?.body?.hasAttribute("data-aster-processed")
    ) {
      return;
    }
    apply_cid_image_patch(doc, document_state.plan, remeasure_after_image);
    remeasure_after_image();
  }, [document_state.plan, remeasure_after_image]);

  const handle_load = useCallback(() => {
    const iframe = iframe_ref.current;

    if (!iframe?.contentDocument?.body) return;
    if (iframe.contentDocument.body.hasAttribute("data-aster-processed")) {
      set_contrast_ready(true);
      remeasure_ref.current?.();

      return;
    }
    iframe.contentDocument.body.setAttribute("data-aster-processed", "1");

    if (observer_ref.current) {
      observer_ref.current.disconnect();
    }

    image_session_ref.current?.dispose();
    image_session_ref.current = defer_images
      ? create_deferred_image_session(get_image_proxy_url())
      : null;

    if (load_remote_ref.current) {
      unblock_remote_content(iframe.contentDocument);
    }

    image_session_ref.current?.hydrate(iframe.contentDocument);
    if (image_plan_ref.current) {
      apply_cid_image_patch(
        iframe.contentDocument,
        image_plan_ref.current,
        remeasure_after_image,
      );
    }
    placeholder_cleanup_ref.current?.();
    placeholder_cleanup_ref.current = paint_blocked_images(
      iframe.contentDocument,
      placeholder_labels_ref.current,
    );

    const doc_body = iframe.contentDocument.body;
    const has_rich_layout =
      doc_body.querySelector(
        "table[width], table[bgcolor], table[background], center, [class]:not(img)",
      ) !== null ||
      (doc_body.querySelector("table") !== null &&
        doc_body.querySelectorAll("table").length > 1);

    const forces_light = Array.from(
      iframe.contentDocument.querySelectorAll("style"),
    ).some(
      (s) =>
        s.textContent?.includes("color-scheme") &&
        s.textContent?.includes("light only"),
    );

    if (
      is_html_email &&
      (!doc_body.style.backgroundColor ||
        doc_body.style.backgroundColor === "transparent")
    ) {
      const first_el = doc_body.firstElementChild as HTMLElement | null;
      const detected_bg =
        first_el?.getAttribute("bgcolor") ||
        first_el?.style.backgroundColor ||
        (first_el?.tagName === "TABLE" || first_el?.tagName === "DIV"
          ? iframe.contentWindow?.getComputedStyle(first_el).backgroundColor
          : undefined);

      if (
        detected_bg &&
        detected_bg !== "transparent" &&
        detected_bg !== "rgba(0, 0, 0, 0)"
      ) {
        doc_body.style.backgroundColor = detected_bg;
        iframe.contentDocument.documentElement.style.backgroundColor =
          detected_bg;
      }
    }

    if (!has_rich_layout && !is_plain_text && !forces_light) {
      doc_body.classList.add("aster-simple");
    }

    collapse_forwarded_content(iframe.contentDocument);
    collapse_quoted_replies(iframe.contentDocument);
    dom_cleanup.convert_plain_quotes(iframe.contentDocument);
    dom_cleanup.reveal_orphaned_hidden_quotes(iframe.contentDocument);
    dom_cleanup.reveal_fully_hidden_content(iframe.contentDocument);
    if (!preserve_formatting) {
      collapse_empty_block_runs(iframe.contentDocument);
      if (
        is_plain_text ||
        !has_rich_layout ||
        dom_cleanup.has_aster_compose_markup(iframe.contentDocument)
      ) {
        trim_leading_empty_blocks(iframe.contentDocument);
        trim_trailing_empty_blocks(iframe.contentDocument);
      }
    } else if (dom_cleanup.has_aster_compose_markup(iframe.contentDocument)) {
      trim_leading_empty_blocks(iframe.contentDocument);
      trim_trailing_empty_blocks(iframe.contentDocument);
    }

    try {
      mark_link_buttons(iframe.contentDocument, iframe.contentWindow);
    } catch (caught) {
      ignore_error(
        "components/email/sandboxed_email_renderer/renderer:mark_link_buttons",
        caught,
      );
    }

    if (contrast_repair_ref.current.enabled) {
      try {
        repair_email_contrast(iframe.contentDocument, {
          surface: resolve_backdrop_color(
            iframe,
            contrast_repair_ref.current.surface,
          ),
          ink: contrast_repair_ref.current.ink,
          plain_body: contrast_repair_ref.current.plain_body,
          view: iframe.contentWindow,
        });
      } catch (caught) {
        ignore_error(
          "components/email/sandboxed_email_renderer/renderer:tor_csp",
          caught,
        );
      }
    }
    set_contrast_ready(true);

    const {
      measure_and_apply,
      update_height,
      update_height_if_deferred,
      reveal_content,
      attach_observer,
      notify_document_ready,
    } = build_measurement_controls({
      iframe,
      email_id,
      base_zoom_ref,
      document_ready_cleanup_ref,
      mutation_observer_ref,
      observer_ref,
      raf_ref,
      remeasure_ref,
      on_document_ready_ref,
      set_height_ready,
      set_iframe_height,
    });

    void doc_body.offsetHeight;
    reveal_cleanup_ref.current?.();
    reveal_cleanup_ref.current = reveal_on_fonts_ready(
      iframe.contentDocument.fonts,
      () => {
        reveal_content();
        set_content_revealed(true);
        attach_observer();

        const held_doc = iframe.contentDocument;

        notify_document_ready((until) => {
          const release = () => {
            if (hold_cap_ref.current) clearTimeout(hold_cap_ref.current);
            if (iframe.contentDocument !== held_doc) return;
            reveal_content();
            set_reveal_held(false);
          };

          set_reveal_held(true);
          if (hold_cap_ref.current) clearTimeout(hold_cap_ref.current);
          hold_cap_ref.current = setTimeout(release, REVEAL_HOLD_CAP_MS);
          void until.then(release);
        });
      },
      update_height,
    );

    const doc_for_settle = iframe.contentDocument;

    settle_timers_ref.current.forEach(clearTimeout);
    settle_timers_ref.current = needs_settle_remeasure(doc_body)
      ? SETTLE_REMEASURE_DELAYS_MS.map((delay) =>
          setTimeout(() => {
            if (iframe.contentDocument !== doc_for_settle) return;
            measure_and_apply();
          }, delay),
        )
      : [];

    const doc_at_load = iframe.contentDocument;
    const doc_fonts = doc_at_load.fonts;

    if (doc_fonts) {
      const remeasure_if_current_doc = () => {
        if (iframe.contentDocument === doc_at_load) update_height();
      };

      Promise.resolve(doc_fonts.ready)
        .then(remeasure_if_current_doc)
        .catch((caught) =>
          ignore_error(
            "components/email/sandboxed_email_renderer/renderer:remeasure_if_current_doc",
            caught,
          ),
        );
      doc_fonts.addEventListener?.("loadingdone", remeasure_if_current_doc);
    }

    attach_iframe_interactions(
      iframe,
      iframe.contentDocument,
      iframe.contentDocument.body,
      update_height_if_deferred,
      viewer_fn_ref,
    );
  }, [
    collapse_forwarded_content,
    collapse_quoted_replies,
    collapse_empty_block_runs,
    trim_leading_empty_blocks,
    trim_trailing_empty_blocks,
    unblock_remote_content,
    defer_images,
    preserve_formatting,
    is_plain_text,
    remeasure_after_image,
  ]);

  useEffect(() => {
    if (!load_remote_content) return;
    const iframe = iframe_ref.current;
    const doc = iframe?.contentDocument;

    if (!doc?.body) return;

    unblock_remote_content(doc);
    image_session_ref.current?.hydrate(doc);
    placeholder_cleanup_ref.current?.();
    placeholder_cleanup_ref.current = null;
  }, [load_remote_content, unblock_remote_content]);

  useEffect(() => {
    const doc = iframe_ref.current?.contentDocument;

    if (!placeholder_cleanup_ref.current || !doc?.body) return;
    placeholder_cleanup_ref.current();
    placeholder_cleanup_ref.current = paint_blocked_images(
      doc,
      placeholder_labels_ref.current,
    );
  }, [image_blocked_label, tracking_pixel_blocked_label]);

  useEffect(() => {
    return () => {
      placeholder_cleanup_ref.current?.();
      image_session_ref.current?.dispose();
      image_session_ref.current = null;
      observer_ref.current?.disconnect();
      mutation_observer_ref.current?.disconnect();
      if (raf_ref.current) cancelAnimationFrame(raf_ref.current);
      settle_timers_ref.current.forEach(clearTimeout);
      settle_timers_ref.current = [];
      reveal_cleanup_ref.current?.();
      if (hold_cap_ref.current) clearTimeout(hold_cap_ref.current);
      document_ready_cleanup_ref.current?.();
      document_ready_cleanup_ref.current = null;
    };
  }, []);

  const effective_bg = is_html_email ? html_bg : plain_bg;
  const frame_bg = force_light_scheme ? light_scheme_canvas : effective_bg;

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;

    const expected_nonce = String(doc_nonce);

    const poll = () => {
      if (cancelled) return;
      const doc = iframe_ref.current?.contentDocument;
      const body = doc?.body;
      const doc_matches =
        doc?.documentElement?.getAttribute("data-aster-doc-nonce") ===
        expected_nonce;

      if (doc_matches) {
        if (body?.hasAttribute("data-aster-processed")) return;
        if (
          doc &&
          body &&
          doc.readyState !== "loading" &&
          body.childNodes.length > 0
        ) {
          handle_load();

          return;
        }
      }
      attempts += 1;
      if (attempts < 100) {
        setTimeout(poll, 50);

        return;
      }
      if (body && body.childNodes.length > 0) {
        handle_load();

        return;
      }
      set_iframe_height((height) =>
        height === "0px" ? UNMEASURED_PLACEHOLDER_HEIGHT : height,
      );
      set_height_ready(true);
      set_content_revealed(true);
    };

    poll();

    return () => {
      cancelled = true;
    };
  }, [srcdoc_html, doc_nonce, handle_load]);

  useEffect(() => {
    frame_restores_ref.current = 0;
  }, [srcdoc_html]);

  const is_settling_ref = useRef(true);

  useEffect(() => {
    const restore_if_blank = () => {
      if (document.visibilityState !== "visible") return;
      if (is_settling_ref.current) return;
      if (frame_restores_ref.current >= MAX_FRAME_RESTORES) return;
      const iframe = iframe_ref.current;

      if (!iframe) return;
      const body = iframe.contentDocument?.body;

      if (body && body.childNodes.length > 0) return;
      frame_restores_ref.current += 1;
      set_frame_revision((revision) => revision + 1);
    };

    const handle_page_show = (event: PageTransitionEvent) => {
      if (event.persisted) restore_if_blank();
    };

    document.addEventListener("visibilitychange", restore_if_blank);
    window.addEventListener("pageshow", handle_page_show);

    return () => {
      document.removeEventListener("visibilitychange", restore_if_blank);
      window.removeEventListener("pageshow", handle_page_show);
    };
  }, []);

  useEffect(() => {
    if (contrast_ready) return;

    const timer = setTimeout(
      () => set_contrast_ready(true),
      CONTENT_READY_FALLBACK_MS,
    );

    return () => clearTimeout(timer);
  }, [contrast_ready, srcdoc_html]);

  const is_settling =
    !height_ready || !contrast_ready || !content_revealed || reveal_held;

  is_settling_ref.current = is_settling;

  useLayoutEffect(() => {
    if (is_settling || !email_id || has_fired_ready_ref.current) return;
    has_fired_ready_ref.current = true;
    dispatch_iframe_ready(email_id);
  }, [is_settling, email_id, srcdoc_html]);

  useEffect(() => {
    if (content_revealed) return;

    const timer = setTimeout(() => {
      set_iframe_height((height) =>
        height === "0px" ? UNMEASURED_PLACEHOLDER_HEIGHT : height,
      );
      set_height_ready(true);
      set_content_revealed(true);
      remeasure_ref.current?.();
    }, CONTENT_READY_FALLBACK_MS);

    return () => clearTimeout(timer);
  }, [content_revealed, srcdoc_html]);

  return (
    <>
      <AnimatePresence>
        {image_viewer && image_viewer.items[image_viewer.index] && (
          <EmailImageViewer
            request={image_viewer}
            t={t}
            on_change={set_image_viewer}
          />
        )}
      </AnimatePresence>
      <div
        className={`email-frame-container ${frame_bg && frame_bg !== "transparent" ? "email-frame-canvas" : ""} ${class_name || ""}`}
        style={{
          backgroundColor: is_settling ? "transparent" : effective_bg,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {is_settling && <PageLoadingNotice delay={LOADING_NOTICE_DELAY_MS} />}
        <iframe
          key={frame_revision}
          ref={(el) => {
            iframe_ref.current = el;
          }}
          data-message-frame=""
          referrerPolicy="no-referrer"
          sandbox="allow-same-origin allow-scripts"
          srcDoc={srcdoc_html}
          style={{
            border: "none",
            width: "100%",
            height: height_ready
              ? iframe_height
              : UNMEASURED_PLACEHOLDER_HEIGHT,
            maxHeight: `${MAX_FRAME_HEIGHT_PX}px`,
            overflow: "hidden",
            display: "block",
            opacity: is_settling ? 0 : 1,
            backgroundColor: frame_bg,
            colorScheme: document_scheme,
            touchAction: "pan-y",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
          title={t("mail.email_content")}
          onLoad={handle_load}
        />
      </div>
    </>
  );
}
