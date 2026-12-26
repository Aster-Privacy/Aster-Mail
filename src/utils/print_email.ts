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
import type { TranslationKey } from "@/lib/i18n/types";
import type { BlockedImageLabels } from "@/lib/blocked_image_placeholder";

import {
  is_html_content,
  sanitize_html,
  plain_text_to_html,
  type ImageLoadMode,
} from "@/lib/html_sanitizer";
import {
  create_deferred_image_session,
  defer_proxied_images,
  DEFERRED_BACKGROUND_ATTRIBUTE,
  DEFERRED_CSS_MARKER_FRAGMENT,
  DEFERRED_SRC_ATTRIBUTE,
  type DeferredImageSession,
} from "@/lib/deferred_proxy_images";
import { get_image_proxy_url } from "@/lib/image_proxy";
import { convert_plain_quote_html } from "@/lib/quoted_history_clean";
import { should_defer_proxied_images } from "@/lib/image_proxy_grant";
import { effective_remote_image_mode } from "@/lib/remote_content_policy";
import { active_granted_types } from "@/lib/remote_content_grants";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { is_native_platform } from "@/native/capacitor_bridge";
import { get_cached_preferences } from "@/services/api/preferences";
import { is_any_lockdown_active } from "@/services/lockdown_store";
import { is_lockdown_held } from "@/services/lockdown_pending";
import { strip_style_blocks } from "@/utils/strip_style_blocks";
import { print_page_css, run_web_print } from "@/utils/print_page";

type Translator = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

interface PrintEmailData {
  subject: string;
  sender: string;
  sender_email: string;
  to: Array<{ name?: string; email: string }>;
  cc?: Array<{ name?: string; email?: string }>;
  bcc?: Array<{ name?: string; email?: string }>;
  timestamp: string;
  body: string;
  message_id?: string;
}

function format_recipients(
  recipients: Array<{ name?: string; email?: string }>,
): string {
  return recipients
    .map((r) => (r.name ? `${r.name} <${r.email}>` : r.email || ""))
    .filter(Boolean)
    .join(", ");
}

function escape_html(text: string): string {
  const div = document.createElement("div");

  div.textContent = text;

  return div.innerHTML;
}

const FORBIDDEN_PRINT_SELECTOR =
  "script, iframe, frame, object, embed, form, link, meta, base, style, svg";

const URL_ATTRIBUTES = [
  "href",
  "src",
  "srcset",
  "action",
  "formaction",
  "xlink:href",
];

const PRINTABLE_DATA_MEDIA_TYPES = [
  "image/apng",
  "image/avif",
  "image/bmp",
  "image/gif",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/x-icon",
];

function print_blocked_image_labels(t: Translator): BlockedImageLabels {
  return {
    image: t("common.image_blocked"),
    tracking_pixel: t("common.tracking_pixel_blocked"),
  };
}

function is_blocked_image_placeholder(el: Element, name: string): boolean {
  return (
    name === "src" &&
    el.tagName === "IMG" &&
    el.getAttribute("data-blocked") === "true" &&
    el.classList.contains("blocked-remote-image") &&
    /^data:image\/svg\+xml,/.test(el.getAttribute("src") ?? "")
  );
}

function is_executable_url(value: string): boolean {
  const normalized = [...value]
    .filter((c) => c.charCodeAt(0) > 0x20 && c.charCodeAt(0) !== 0x7f)
    .join("")
    .toLowerCase();

  if (
    normalized.startsWith("javascript:") ||
    normalized.startsWith("vbscript:")
  ) {
    return true;
  }

  if (!normalized.startsWith("data:")) return false;

  const media_type = normalized.slice("data:".length).split(/[;,]/)[0];

  return !PRINTABLE_DATA_MEDIA_TYPES.includes(media_type);
}

const PRINT_IMAGE_WAIT_MS = 8000;

function has_deferred_images(container: HTMLElement): boolean {
  if (
    container.querySelector(
      `[${DEFERRED_SRC_ATTRIBUTE}],[${DEFERRED_BACKGROUND_ATTRIBUTE}],[style*="${DEFERRED_CSS_MARKER_FRAGMENT}"]`,
    )
  ) {
    return true;
  }

  return Array.from(container.querySelectorAll("style")).some((el) =>
    (el.textContent || "").includes(DEFERRED_CSS_MARKER_FRAGMENT),
  );
}

export function start_print_images(
  container: HTMLElement,
): DeferredImageSession | null {
  if (!should_defer_proxied_images()) return null;
  if (!has_deferred_images(container)) return null;

  const session = create_deferred_image_session(get_image_proxy_url());

  session.hydrate(container);

  return session;
}

export async function wait_for_print_images(
  session: DeferredImageSession,
  container: HTMLElement,
  limit_ms: number = PRINT_IMAGE_WAIT_MS,
): Promise<void> {
  let timer = 0;
  const limit = new Promise<void>((resume) => {
    timer = window.setTimeout(resume, limit_ms);
  });
  const ready = session.settled().then(async () => {
    await Promise.all(
      Array.from(container.querySelectorAll("img"), (img) =>
        img.complete || typeof img.decode !== "function"
          ? undefined
          : img.decode().catch(() => undefined),
      ),
    );
  });

  await Promise.race([ready, limit]);
  window.clearTimeout(timer);
}

function print_when_images_are_ready(
  session: DeferredImageSession,
  container: HTMLElement,
  cleanup: () => void,
): void {
  const proceed = () => {
    if (!container.isConnected) {
      cleanup();

      return;
    }

    run_web_print(cleanup);
  };

  wait_for_print_images(session, container).then(proceed, proceed);
}

export function set_print_content(container: HTMLElement, html: string): void {
  const source = should_defer_proxied_images()
    ? defer_proxied_images(html, get_image_proxy_url())
    : html;
  const doc = new DOMParser().parseFromString(source, "text/html");

  doc.body
    .querySelectorAll(FORBIDDEN_PRINT_SELECTOR)
    .forEach((el) => el.remove());

  doc.body.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();

      if (name.startsWith("on")) {
        el.removeAttribute(attr.name);
        continue;
      }

      if (
        URL_ATTRIBUTES.includes(name) &&
        is_executable_url(attr.value) &&
        !is_blocked_image_placeholder(el, name)
      ) {
        el.removeAttribute(attr.name);
      }
    }
  });

  container.replaceChildren(
    ...Array.from(doc.body.childNodes, (node) =>
      document.importNode(node, true),
    ),
  );
}

function expand_collapsed_sections(root: HTMLElement): void {
  root.querySelectorAll<HTMLDetailsElement>("details").forEach((details) => {
    details.open = true;
    details.removeAttribute("aria-hidden");
  });

  root
    .querySelectorAll<HTMLElement>(
      ".aster-forwarded-collapse, .aster-quoted-content",
    )
    .forEach((el) => {
      el.style.display = "";
      el.removeAttribute("aria-hidden");
      el.removeAttribute("hidden");
    });

  root.querySelectorAll<HTMLElement>("summary").forEach((el) => {
    el.remove();
  });
}

export function resolve_print_external_content_mode(): ImageLoadMode {
  const preferences = get_cached_preferences();

  if (!preferences) return "never";

  return effective_remote_image_mode(preferences);
}

const NO_PRINT_GRANTS: ReadonlySet<string> = new Set();

const REMOTE_LOAD_ATTRIBUTES = ["src", "srcset", "background", "poster"];

const REMOTE_URL_PATTERN = /^\s*(https?:|\/\/)/i;

export const REMOTE_STYLE_URL_PATTERN = /url\(\s*(?:["']\s*)?(https?:|\/\/)/i;

export function print_granted_types(
  message_id: string | undefined,
): ReadonlySet<string> {
  return message_id ? active_granted_types(message_id) : NO_PRINT_GRANTS;
}

function has_remote_srcset(value: string): boolean {
  return value
    .split(",")
    .some((candidate) => REMOTE_URL_PATTERN.test(candidate));
}

function strip_remote_loads(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");

  doc.body.querySelectorAll("*").forEach((el) => {
    for (const name of REMOTE_LOAD_ATTRIBUTES) {
      const value = el.getAttribute(name);

      if (value === null) continue;

      const remote =
        name === "srcset"
          ? has_remote_srcset(value)
          : REMOTE_URL_PATTERN.test(value);

      if (remote) el.removeAttribute(name);
    }

    const style = el.getAttribute("style");

    if (style && REMOTE_STYLE_URL_PATTERN.test(style)) {
      el.removeAttribute("style");
    }
  });

  return doc.body.innerHTML;
}

export function format_body(
  body: string,
  external_content_mode: ImageLoadMode = resolve_print_external_content_mode(),
  blocked_image_labels?: BlockedImageLabels,
  granted_types: ReadonlySet<string> = NO_PRINT_GRANTS,
): string {
  if (is_html_content(body)) {
    const lockdown = is_lockdown_held() || is_any_lockdown_active();
    const mode: ImageLoadMode = lockdown ? "never" : external_content_mode;
    const granted = mode === "ask" ? granted_types : NO_PRINT_GRANTS;
    const sanitized = sanitize_html(body, {
      external_content_mode: mode,
      image_proxy_url: lockdown ? undefined : get_image_proxy_url(),
      sandbox_mode: false,
      contained_layout: true,
      lockdown_mode: lockdown,
      blocked_image_labels,
      content_blocking:
        mode === "ask"
          ? {
              block_remote_images: !granted.has("image"),
              block_remote_fonts: !granted.has("font"),
              block_remote_css: !granted.has("css"),
              block_tracking_pixels: !granted.has("tracking_pixel"),
            }
          : undefined,
    }).html;
    const printable = strip_style_blocks(sanitized);

    if (mode === "always" || granted.size > 0) {
      return convert_plain_quote_html(printable);
    }

    return convert_plain_quote_html(strip_remote_loads(printable));
  }

  return convert_plain_quote_html(plain_text_to_html(body));
}

const PRINT_ROOT_STYLES = `
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: #1a1a1a;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
`;

export const PRINT_BODY_CONTAINMENT =
  "position: relative; overflow: hidden; overflow: clip; isolation: isolate;";

const PRINT_CONTENT_STYLES = `
  #aster-print-root .ap-header * { margin: 0; padding: 0; box-sizing: border-box; }
  #aster-print-root .ap-header {
    border-bottom: 1px solid #e5e5e5;
    padding-bottom: 20px;
    margin-bottom: 24px;
    page-break-inside: avoid;
  }
  #aster-print-root .ap-subject {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #111;
  }
  #aster-print-root .ap-meta {
    display: flex;
    margin-bottom: 6px;
    font-size: 13px;
  }
  #aster-print-root .ap-label {
    width: 60px;
    flex-shrink: 0;
    color: #666;
    font-weight: 500;
  }
  #aster-print-root .ap-value {
    color: #333;
    word-break: break-word;
  }
  #aster-print-root .ap-body {
    font-size: 14px;
    line-height: 1.6;
    ${PRINT_BODY_CONTAINMENT}
  }
  #aster-print-root .ap-body p { margin-bottom: 1em; }
  #aster-print-root .ap-body img { max-width: 100%; height: auto; }
  #aster-print-root .ap-body a { color: #0066cc; }
  #aster-print-root .ap-body blockquote {
    border-left: 3px solid #e5e5e5;
    padding-left: 12px;
    margin: 12px 0;
    color: #666;
  }
  #aster-print-root .ap-body pre,
  #aster-print-root .ap-body code {
    background: #f5f5f5;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: "SF Mono", Monaco, "Courier New", monospace;
    font-size: 13px;
  }
  #aster-print-root .ap-body pre {
    padding: 12px;
    overflow-x: auto;
    white-space: pre-wrap;
    word-wrap: break-word;
  }
  #aster-print-root .ap-body ul,
  #aster-print-root .ap-body ol {
    margin-left: 1.5em;
    margin-bottom: 1em;
  }
  #aster-print-root .ap-body li { margin-bottom: 0.25em; }
  #aster-print-root .ap-body table {
    border-collapse: collapse;
    margin-bottom: 1em;
  }
  #aster-print-root .ap-body td,
  #aster-print-root .ap-body th {
    border: 1px solid #ddd;
    padding: 8px;
  }
  #aster-print-root .ap-thread-msg {
    margin-bottom: 24px;
  }
  #aster-print-root .ap-msg-header {
    border-bottom: 1px solid #eee;
    padding-bottom: 12px;
    margin-bottom: 16px;
    page-break-inside: avoid;
  }
  #aster-print-root .ap-msg-header * { margin: 0; padding: 0; box-sizing: border-box; }
  #aster-print-root .ap-divider {
    border: none;
    border-top: 1px solid #e5e5e5;
    margin: 24px 0;
  }
`;

const print_styles_web = (): string => `
  #aster-print-root { display: none; }
  @media print {
    html, body {
      height: auto !important;
      overflow: visible !important;
      overflow-y: visible !important;
    }
    #root { display: none !important; }
    body > *:not(#aster-print-root):not(#aster-print-styles) { display: none !important; }
    #aster-print-root {
      display: block !important;
      position: static !important;
      overflow: visible !important;
      ${PRINT_ROOT_STYLES}
    }
    ${print_page_css("0.5in", "#aster-print-root")}
    ${PRINT_CONTENT_STYLES}
  }
`;

const PRINT_STYLES_NATIVE = `
  body.aster-native-print {
    background: #fff !important;
    height: auto !important;
    overflow: visible !important;
  }
  body.aster-native-print > *:not(#aster-print-root):not(#aster-print-styles) { display: none !important; }
  body.aster-native-print #aster-print-root {
    display: block !important;
    position: static !important;
    overflow: visible !important;
    ${PRINT_ROOT_STYLES}
  }
  ${PRINT_CONTENT_STYLES}
`;

function print_sender(name: string, address: string): string {
  const shown = safe_sender_name(name, address);

  return shown
    ? `${escape_html(shown)} &lt;${escape_html(address)}&gt;`
    : escape_html(address);
}

function build_print_body(
  email: PrintEmailData,
  t: Translator,
  external_content_mode: ImageLoadMode,
): string {
  const to_formatted = format_recipients(email.to);
  const cc_formatted = email.cc ? format_recipients(email.cc) : "";
  const bcc_formatted = email.bcc ? format_recipients(email.bcc) : "";
  const formatted_body = format_body(
    email.body,
    external_content_mode,
    print_blocked_image_labels(t),
    print_granted_types(email.message_id),
  );

  let html = `<div class="ap-header">
    <div class="ap-subject">${escape_html(email.subject || t("common.print_no_subject"))}</div>
    <div class="ap-meta">
      <span class="ap-label">${escape_html(t("common.print_from"))}</span>
      <span class="ap-value">${print_sender(email.sender, email.sender_email)}</span>
    </div>
    <div class="ap-meta">
      <span class="ap-label">${escape_html(t("common.print_to"))}</span>
      <span class="ap-value">${escape_html(to_formatted)}</span>
    </div>`;

  if (cc_formatted) {
    html += `<div class="ap-meta">
      <span class="ap-label">${escape_html(t("common.print_cc"))}</span>
      <span class="ap-value">${escape_html(cc_formatted)}</span>
    </div>`;
  }

  if (bcc_formatted) {
    html += `<div class="ap-meta">
      <span class="ap-label">${escape_html(t("common.print_bcc"))}</span>
      <span class="ap-value">${escape_html(bcc_formatted)}</span>
    </div>`;
  }

  html += `<div class="ap-meta">
      <span class="ap-label">${escape_html(t("common.print_date"))}</span>
      <span class="ap-value">${escape_html(email.timestamp)}</span>
    </div>
  </div>
  <div class="ap-body">${formatted_body}</div>`;

  return html;
}

async function trigger_native_print(name: string): Promise<void> {
  const { WebviewPrint } = await import("capacitor-webview-print");

  await WebviewPrint.print({ name });
}

export interface PrintThreadMessage {
  sender: string;
  sender_email: string;
  timestamp: string;
  body: string;
  to_recipients?: Array<{ name?: string; email: string }>;
  cc_recipients?: Array<{ name?: string; email?: string }>;
  bcc_recipients?: Array<{ name?: string; email?: string }>;
  message_id?: string;
}

export interface PrintThreadData {
  subject: string;
  messages: PrintThreadMessage[];
}

function build_thread_message_html(
  msg: PrintThreadMessage,
  t: Translator,
  external_content_mode: ImageLoadMode,
): string {
  const formatted_body = format_body(
    msg.body,
    external_content_mode,
    print_blocked_image_labels(t),
    print_granted_types(msg.message_id),
  );
  const to_formatted = msg.to_recipients
    ? format_recipients(msg.to_recipients)
    : "";
  const cc_formatted = msg.cc_recipients
    ? format_recipients(msg.cc_recipients)
    : "";
  const bcc_formatted = msg.bcc_recipients
    ? format_recipients(msg.bcc_recipients)
    : "";

  let html = `<div class="ap-thread-msg">
    <div class="ap-msg-header">
      <div class="ap-meta">
        <span class="ap-label">${escape_html(t("common.print_from"))}</span>
        <span class="ap-value">${print_sender(msg.sender, msg.sender_email)}</span>
      </div>`;

  if (to_formatted) {
    html += `<div class="ap-meta">
        <span class="ap-label">${escape_html(t("common.print_to"))}</span>
        <span class="ap-value">${escape_html(to_formatted)}</span>
      </div>`;
  }

  if (cc_formatted) {
    html += `<div class="ap-meta">
        <span class="ap-label">${escape_html(t("common.print_cc"))}</span>
        <span class="ap-value">${escape_html(cc_formatted)}</span>
      </div>`;
  }

  if (bcc_formatted) {
    html += `<div class="ap-meta">
        <span class="ap-label">${escape_html(t("common.print_bcc"))}</span>
        <span class="ap-value">${escape_html(bcc_formatted)}</span>
      </div>`;
  }

  html += `<div class="ap-meta">
        <span class="ap-label">${escape_html(t("common.print_date"))}</span>
        <span class="ap-value">${escape_html(msg.timestamp)}</span>
      </div>
    </div>
    <div class="ap-body">${formatted_body}</div>
  </div>`;

  return html;
}

function build_print_thread_body(
  data: PrintThreadData,
  t: Translator,
  external_content_mode: ImageLoadMode,
): string {
  let html = `<div class="ap-header">
    <div class="ap-subject">${escape_html(data.subject || t("common.print_no_subject"))}</div>
  </div>`;

  html += data.messages
    .map((msg) => build_thread_message_html(msg, t, external_content_mode))
    .join('<hr class="ap-divider">');

  return html;
}

export function print_thread(
  data: PrintThreadData,
  t: Translator,
  external_content_mode: ImageLoadMode = resolve_print_external_content_mode(),
): void {
  document.getElementById("aster-print-root")?.remove();
  document.getElementById("aster-print-styles")?.remove();

  const native = is_native_platform();
  const style_el = document.createElement("style");

  style_el.id = "aster-print-styles";
  style_el.textContent = native ? PRINT_STYLES_NATIVE : print_styles_web();
  document.head.appendChild(style_el);

  const container = document.createElement("div");

  container.id = "aster-print-root";
  set_print_content(
    container,
    build_print_thread_body(data, t, external_content_mode),
  );
  expand_collapsed_sections(container);
  document.body.appendChild(container);

  const image_session = native ? null : start_print_images(container);

  const cleanup = () => {
    image_session?.dispose();
    document.body.classList.remove("aster-native-print");
    container.remove();
    style_el.remove();
  };

  if (native) {
    document.body.classList.add("aster-native-print");
    requestAnimationFrame(() => {
      trigger_native_print(
        data.subject || t("common.print_email_title"),
      ).finally(() => {
        setTimeout(cleanup, 500);
      });
    });

    return;
  }

  if (image_session) {
    print_when_images_are_ready(image_session, container, cleanup);

    return;
  }

  run_web_print(cleanup);
}

export function setup_thread_print_intercept(
  get_thread_data: () => PrintThreadData | null,
  t: Translator,
  get_external_content_mode: () => ImageLoadMode = resolve_print_external_content_mode,
): () => void {
  let cleanup_fn: (() => void) | null = null;

  const handle_before_print = () => {
    if (document.getElementById("aster-print-root")) return;

    const data = get_thread_data();

    if (!data || data.messages.length === 0) return;

    const native = is_native_platform();
    const style_el = document.createElement("style");

    style_el.id = "aster-print-styles";
    style_el.textContent = native ? PRINT_STYLES_NATIVE : print_styles_web();
    document.head.appendChild(style_el);

    const container = document.createElement("div");

    container.id = "aster-print-root";
    set_print_content(
      container,
      build_print_thread_body(data, t, get_external_content_mode()),
    );
    expand_collapsed_sections(container);
    document.body.appendChild(container);

    if (native) {
      document.body.classList.add("aster-native-print");
    }

    const image_session = native ? null : start_print_images(container);

    cleanup_fn = () => {
      image_session?.dispose();
      document.body.classList.remove("aster-native-print");
      container.remove();
      style_el.remove();
      cleanup_fn = null;
    };
  };

  const handle_after_print = () => {
    if (cleanup_fn) {
      cleanup_fn();
    }
  };

  window.addEventListener("beforeprint", handle_before_print);
  window.addEventListener("afterprint", handle_after_print);

  return () => {
    window.removeEventListener("beforeprint", handle_before_print);
    window.removeEventListener("afterprint", handle_after_print);
    if (cleanup_fn) cleanup_fn();
  };
}

export function print_email(
  email: PrintEmailData,
  t: Translator,
  external_content_mode: ImageLoadMode = resolve_print_external_content_mode(),
): void {
  document.getElementById("aster-print-root")?.remove();
  document.getElementById("aster-print-styles")?.remove();

  const native = is_native_platform();
  const style_el = document.createElement("style");

  style_el.id = "aster-print-styles";
  style_el.textContent = native ? PRINT_STYLES_NATIVE : print_styles_web();
  document.head.appendChild(style_el);

  const container = document.createElement("div");

  container.id = "aster-print-root";
  set_print_content(
    container,
    build_print_body(email, t, external_content_mode),
  );
  expand_collapsed_sections(container);
  document.body.appendChild(container);

  const image_session = native ? null : start_print_images(container);

  const cleanup = () => {
    image_session?.dispose();
    document.body.classList.remove("aster-native-print");
    container.remove();
    style_el.remove();
  };

  if (native) {
    document.body.classList.add("aster-native-print");
    requestAnimationFrame(() => {
      trigger_native_print(
        email.subject || t("common.print_email_title"),
      ).finally(() => {
        setTimeout(cleanup, 500);
      });
    });

    return;
  }

  if (image_session) {
    print_when_images_are_ready(image_session, container, cleanup);

    return;
  }

  run_web_print(cleanup);
}
