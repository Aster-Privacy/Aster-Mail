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
import { lift_data_images } from "@/lib/data_image_lift";
import type { UnsubscribeInfo } from "@/types/email";
import type { TranslationKey } from "@/lib/i18n/types";

import {
  proxy_unsubscribe,
  type ProxyUnsubscribeParams,
} from "@/services/api/subscriptions";
import { confirm_unsubscribe } from "@/components/modals/unsubscribe_confirmation_modal";
import { is_js_whitespace, trim_start_index } from "@/lib/linear_trim";
import { unquoted_html, unquoted_text } from "@/lib/strip_reply_quotes";

export type UnsubscribeErrorCode =
  | "no_method"
  | "invalid_address"
  | "cancelled";

export class UnsubscribeError extends Error {
  code: UnsubscribeErrorCode;
  i18n_key: TranslationKey;
  constructor(code: UnsubscribeErrorCode) {
    super(code);
    this.code = code;
    this.i18n_key =
      code === "no_method"
        ? "errors.no_unsubscribe_method"
        : code === "invalid_address"
          ? "errors.invalid_unsubscribe_address"
          : "mail.unsubscribe_failed";
  }
}

const HREF_VALUE_PATTERN = /href=["']([^"']*)["']/gi;
const ANCHOR_PATTERN = /<a([^<>]*)>([^<]*)<\/a>/gi;
const ANCHOR_TEXT_PATTERN = /unsubscribe|opt[\s-]?out/i;
const TEXT_URL_PATTERN = /https?:\/\/[^\s]+/gi;
const TEXT_URL_KEYWORD_PATTERN = /unsubscribe|opt-?out/i;

function contains_in_order(value: string, first: string, second: string) {
  const first_index = value.indexOf(first);

  return (
    first_index !== -1 &&
    value.indexOf(second, first_index + first.length) !== -1
  );
}

const EXPLICIT_UNSUBSCRIBE_HREF_TESTS: ((href: string) => boolean)[] = [
  (href) => href.includes("unsubscribe"),
  (href) => /opt-?out/.test(href),
];

const UNSUBSCRIBE_HREF_TESTS: ((href: string) => boolean)[] = [
  ...EXPLICIT_UNSUBSCRIBE_HREF_TESTS,
  (href) => contains_in_order(href, "remove", "list"),
  (href) => contains_in_order(href, "manage", "preferences"),
  (href) => contains_in_order(href, "email", "preferences"),
  (href) => contains_in_order(href, "subscription", "settings"),
];

const UNSUBSCRIBE_TEXT_PATTERNS = [
  /unsubscribe/i,
  /opt[\s-]?out/i,
  /stop\s+receiving/i,
  /remove\s+(from|me)/i,
  /manage\s+(?:email\s+)?preferences/i,
  /update\s+(?:your\s+)?subscription/i,
];

const HTML_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&#38;": "&",
  "&#x26;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&nbsp;": " ",
};

function decode_html_entities(url: string): string {
  return url
    .replace(
      /&(?:amp|#38|#x26|lt|gt|quot|#39|#x27|nbsp);/gi,
      (entity) => HTML_ENTITIES[entity.toLowerCase()] ?? entity,
    )
    .trim();
}

function first_valid_link(candidates: string[]): string | null {
  for (const candidate of candidates) {
    const url = candidate ? decode_html_entities(candidate) : "";

    if (url && is_valid_url(url)) {
      return url;
    }
  }

  return null;
}

function is_valid_url(url: string): boolean {
  try {
    const parsed = new URL(url);

    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function extract_mailto_from_header(header: string): string | null {
  const mailto_match = header.match(/mailto:([^>,\s]+)/i);

  if (mailto_match) {
    return mailto_match[1];
  }

  return null;
}

function is_bracketed_link_code(code: number): boolean {
  return code !== 0x3e && !is_js_whitespace(code);
}

function http_scheme_length(value: string, at: number): number {
  for (const scheme of ["https://", "http://"]) {
    if (value.length - at < scheme.length) continue;

    let matched = true;

    for (let offset = 0; offset < scheme.length; offset += 1) {
      const expected = scheme.charCodeAt(offset);
      const actual = value.charCodeAt(at + offset);
      const folded = actual >= 0x41 && actual <= 0x5a ? actual | 0x20 : actual;

      if (folded !== expected) {
        matched = false;
        break;
      }
    }

    if (matched) return scheme.length;
  }

  return 0;
}

export function bracketed_http_links(header: string): string[] {
  const links: string[] = [];
  let run_start = -1;
  let run_end = -1;
  let close = -1;
  let open = header.indexOf("<");

  while (open !== -1) {
    const scheme_start = trim_start_index(header, is_js_whitespace, open + 1);
    const scheme_length = http_scheme_length(header, scheme_start);
    let next_search = open + 1;

    if (scheme_length > 0) {
      const target_start = scheme_start + scheme_length;

      if (target_start < run_start || target_start >= run_end) {
        run_start = target_start;
        run_end = trim_start_index(header, is_bracketed_link_code, run_start);
        close = trim_start_index(header, is_js_whitespace, run_end);
      }

      if (run_end > target_start && header.charCodeAt(close) === 0x3e) {
        links.push(header.slice(scheme_start, run_end));
        next_search = close + 1;
      }
    }

    open = header.indexOf("<", next_search);
  }

  return links;
}

function extract_http_links_from_header(header: string): string[] {
  const bracketed = bracketed_http_links(header).filter(is_valid_url);

  if (bracketed.length > 0) {
    return bracketed;
  }

  return [...header.matchAll(/(https?:\/\/[^,\s>]+)/gi)]
    .map((match) => match[1])
    .filter(is_valid_url);
}

function extract_http_from_header(header: string): string | null {
  return extract_http_links_from_header(header)[0] ?? null;
}

function is_https_url(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

export const ONE_CLICK_POST_VALUE = "List-Unsubscribe=One-Click";

export function is_one_click_post_header(value?: string | null): boolean {
  return value?.trim().toLowerCase() === ONE_CLICK_POST_VALUE.toLowerCase();
}

function is_dkim_acceptable(dkim_result?: string | null): boolean {
  const normalized = dkim_result?.trim().toLowerCase();

  return !normalized || normalized === "pass";
}

function find_body_unsubscribe_link(
  raw_html_content?: string,
  raw_text_content?: string,
): string | null {
  const html_content = raw_html_content && unquoted_html(raw_html_content);
  const text_content = raw_text_content && unquoted_text(raw_text_content);

  if (html_content) {
    const hrefs = [...html_content.matchAll(HREF_VALUE_PATTERN)].map(
      (match) => match[1],
    );

    for (const is_unsubscribe_href of UNSUBSCRIBE_HREF_TESTS) {
      const link = first_valid_link(
        hrefs.filter((href) => is_unsubscribe_href(href.toLowerCase())),
      );

      if (link) {
        return link;
      }
    }

    for (const anchor of html_content.matchAll(ANCHOR_PATTERN)) {
      if (!ANCHOR_TEXT_PATTERN.test(anchor[2])) {
        continue;
      }

      const href_match = anchor[1].match(/href=["']([^"']+)["']/i);
      const url = href_match ? decode_html_entities(href_match[1]) : "";

      if (url && is_valid_url(url)) {
        return url;
      }
    }
  }

  if (text_content) {
    const all_urls = text_content.match(TEXT_URL_PATTERN) || [];
    const link = first_valid_link(
      all_urls.filter((raw_url) =>
        TEXT_URL_KEYWORD_PATTERN.test(raw_url.replace(/^https?:\/\/./i, "")),
      ),
    );

    if (link) {
      return link;
    }

    for (const pattern of UNSUBSCRIBE_TEXT_PATTERNS) {
      if (pattern.test(text_content)) {
        const all_urls = text_content.match(/https?:\/\/[^\s]+/g) || [];

        for (const raw_url of all_urls) {
          const lowered = raw_url.toLowerCase();

          if (lowered.includes("unsubscribe") || lowered.includes("opt")) {
            const url = decode_html_entities(raw_url);

            if (is_valid_url(url)) {
              return url;
            }
          }
        }
      }
    }
  }

  return null;
}

function has_header_unsubscribe_target(header: string): boolean {
  return (
    extract_mailto_from_header(header) !== null ||
    extract_http_links_from_header(header).length > 0
  );
}

function is_explicit_unsubscribe_url(url: string): boolean {
  const lowered = url.toLowerCase();

  return EXPLICIT_UNSUBSCRIBE_HREF_TESTS.some((test) => test(lowered));
}

function has_explicit_body_unsubscribe_link(
  raw_html_content?: string,
  raw_text_content?: string,
): boolean {
  const html_content = raw_html_content && unquoted_html(raw_html_content);
  const text_content = raw_text_content && unquoted_text(raw_text_content);

  if (html_content) {
    for (const match of html_content.matchAll(HREF_VALUE_PATTERN)) {
      const url = decode_html_entities(match[1]);

      if (is_explicit_unsubscribe_url(url) && is_valid_url(url)) {
        return true;
      }
    }

    for (const anchor of html_content.matchAll(ANCHOR_PATTERN)) {
      if (!ANCHOR_TEXT_PATTERN.test(anchor[2])) continue;

      const href_match = anchor[1].match(/href=["']([^"']+)["']/i);
      const url = href_match ? decode_html_entities(href_match[1]) : "";

      if (url && is_valid_url(url)) {
        return true;
      }
    }
  }

  if (text_content) {
    for (const raw_url of text_content.match(TEXT_URL_PATTERN) || []) {
      if (
        TEXT_URL_KEYWORD_PATTERN.test(raw_url.replace(/^https?:\/\/./i, "")) &&
        is_valid_url(decode_html_entities(raw_url))
      ) {
        return true;
      }
    }
  }

  return false;
}

export function is_mailing_list_mail(
  info: UnsubscribeInfo,
  html_content?: string,
  text_content?: string,
): boolean {
  if (
    info.list_unsubscribe_header &&
    has_header_unsubscribe_target(info.list_unsubscribe_header)
  ) {
    return true;
  }
  if (!info.has_unsubscribe) return false;
  if (
    info.unsubscribe_link &&
    is_explicit_unsubscribe_url(info.unsubscribe_link)
  ) {
    return true;
  }

  return has_explicit_body_unsubscribe_link(html_content, text_content);
}

export function detect_unsubscribe_info(
  html_content?: string,
  text_content?: string,
  headers?: {
    list_unsubscribe?: string;
    list_unsubscribe_post?: string;
    dkim_result?: string | null;
  },
): UnsubscribeInfo {
  const result: UnsubscribeInfo = {
    has_unsubscribe: false,
    method: "none",
  };
  let body_link_resolved = false;
  let body_link: string | null = null;

  const resolve_body_link = (): string | null => {
    if (!body_link_resolved) {
      body_link = find_body_unsubscribe_link(
        html_content && lift_data_images(html_content).html,
        text_content && lift_data_images(text_content).html,
      );
      body_link_resolved = true;
    }

    return body_link;
  };

  if (headers?.list_unsubscribe) {
    result.list_unsubscribe_header = headers.list_unsubscribe;

    const mailto = extract_mailto_from_header(headers.list_unsubscribe);
    const http_links = extract_http_links_from_header(headers.list_unsubscribe);
    const https_link = http_links.find(is_https_url);
    const post_declared = is_one_click_post_header(
      headers.list_unsubscribe_post,
    );

    if (post_declared) {
      result.list_unsubscribe_post = ONE_CLICK_POST_VALUE;
    }

    if (
      post_declared &&
      https_link &&
      is_dkim_acceptable(headers.dkim_result)
    ) {
      result.has_unsubscribe = true;
      result.method = "one-click";
      result.unsubscribe_link = https_link;

      if (mailto) {
        result.unsubscribe_mailto = mailto;
      }

      const page_url = resolve_body_link();

      if (page_url) {
        result.unsubscribe_page_url = page_url;
      }
    } else if (mailto) {
      result.has_unsubscribe = true;
      result.method = "mailto";
      result.unsubscribe_mailto = mailto;

      if (!post_declared && http_links[0]) {
        result.unsubscribe_page_url = http_links[0];
      }
    } else if (http_links[0] && !post_declared) {
      result.has_unsubscribe = true;
      result.method = "link";
      result.unsubscribe_link = http_links[0];
      result.unsubscribe_page_url = http_links[0];
    }

    if (result.has_unsubscribe) {
      return result;
    }
  }

  const fallback_link = resolve_body_link();

  if (fallback_link) {
    result.has_unsubscribe = true;
    result.method = "link";
    result.unsubscribe_link = fallback_link;
    result.unsubscribe_page_url = fallback_link;
  }

  return result;
}

export function unsubscribe_info_from_stored(stored: {
  unsubscribe_link?: string;
  list_unsubscribe_header?: string;
  list_unsubscribe_post?: string;
}): UnsubscribeInfo {
  const detected = detect_unsubscribe_info(undefined, undefined, {
    list_unsubscribe: stored.list_unsubscribe_header,
    list_unsubscribe_post: stored.list_unsubscribe_post,
  });

  if (detected.has_unsubscribe) {
    return detected;
  }

  if (
    stored.unsubscribe_link &&
    is_valid_url(stored.unsubscribe_link) &&
    !stored.list_unsubscribe_post
  ) {
    return {
      ...detected,
      has_unsubscribe: true,
      method: "link",
      unsubscribe_link: stored.unsubscribe_link,
      unsubscribe_page_url: stored.unsubscribe_link,
    };
  }

  return detected;
}

export function get_unsubscribe_display_text(
  info: UnsubscribeInfo,
  t?: (key: TranslationKey) => string,
): string {
  switch (info.method) {
    case "one-click":
      return t
        ? t("common.one_click_unsubscribe_available")
        : "One-click unsubscribe available";
    case "link":
      return t
        ? t("common.unsubscribe_link_available")
        : "Unsubscribe link available";
    case "mailto":
      return t
        ? t("common.email_unsubscribe_available")
        : "Email unsubscribe available";
    default:
      return "";
  }
}

export function get_sender_domain(email: string): string {
  const match = email.match(/@([^@]+)$/);

  return match ? match[1].toLowerCase() : email.toLowerCase();
}

function to_mailto_url(raw?: string | null): string {
  const trimmed = raw?.trim();

  if (!trimmed) {
    return "";
  }

  const address = trimmed.toLowerCase().startsWith("mailto:")
    ? trimmed.slice("mailto:".length)
    : trimmed;

  if (!address.includes("@")) {
    return "";
  }

  return `mailto:${address}`;
}

export function is_one_click_only(unsub_info: {
  method?: string;
  list_unsubscribe_post?: string;
}): boolean {
  return (
    unsub_info.method === "one-click" ||
    Boolean(unsub_info.list_unsubscribe_post)
  );
}

export function header_unsubscribe_link(info: {
  unsubscribe_link?: string;
  list_unsubscribe_header?: string;
}): string | undefined {
  if (!info.unsubscribe_link || !info.list_unsubscribe_header) {
    return undefined;
  }

  return extract_http_links_from_header(info.list_unsubscribe_header).includes(
    info.unsubscribe_link,
  )
    ? info.unsubscribe_link
    : undefined;
}

export function get_manual_unsubscribe_url(unsub_info: {
  unsubscribe_link?: string;
  unsubscribe_mailto?: string;
  unsubscribe_page_url?: string;
  list_unsubscribe_header?: string;
  list_unsubscribe_post?: string;
  method?: string;
}): string {
  if (unsub_info.unsubscribe_page_url) {
    return unsub_info.unsubscribe_page_url;
  }

  const one_click_only = is_one_click_only(unsub_info);

  if (unsub_info.unsubscribe_link && !one_click_only) {
    return unsub_info.unsubscribe_link;
  }

  const from_mailto = to_mailto_url(unsub_info.unsubscribe_mailto);

  if (from_mailto) {
    return from_mailto;
  }

  const header = unsub_info.list_unsubscribe_header;

  if (!header) {
    return "";
  }

  if (!one_click_only) {
    const http_link = extract_http_from_header(header);

    if (http_link) {
      return http_link;
    }
  }

  return to_mailto_url(extract_mailto_from_header(header));
}

export type UnsubscribeResult = "api" | "link" | "mailto" | "failed";

export interface UnsubscribeSender {
  from_address: string;
  from_address_hash?: string;
}

export interface UnsubscribeDelivery {
  routing_token?: string;
  recipients?: (string | null | undefined)[];
  primary_email?: string;
}

export interface ExecuteUnsubscribeOptions {
  retry_on_rate_limit?: boolean;
  signal?: AbortSignal;
}

const RATE_LIMIT_MAX_RETRIES = 4;
const RATE_LIMIT_FALLBACK_SECS = 60;

function wait_ms(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();

      return;
    }

    const on_abort = (): void => {
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", on_abort);
      resolve();
    }, ms);

    signal?.addEventListener("abort", on_abort, { once: true });
  });
}

async function call_proxy(
  params: ProxyUnsubscribeParams,
  options?: ExecuteUnsubscribeOptions,
): Promise<boolean> {
  for (let attempt = 0; ; attempt++) {
    const result = await proxy_unsubscribe(params);

    if (result.data?.success) {
      return true;
    }

    const rate_limited = result.code === "RATE_LIMIT_EXCEEDED";

    if (
      !rate_limited ||
      !options?.retry_on_rate_limit ||
      options.signal?.aborted ||
      attempt >= RATE_LIMIT_MAX_RETRIES
    ) {
      return false;
    }

    const retry_secs = result.retry_after_secs ?? RATE_LIMIT_FALLBACK_SECS;

    await wait_ms(retry_secs * 1000, options.signal);

    if (options.signal?.aborted) {
      return false;
    }
  }
}

function has_manual_page(unsub_info: UnsubscribeInfo): boolean {
  return Boolean(
    unsub_info.unsubscribe_page_url ||
    (unsub_info.unsubscribe_link && unsub_info.method !== "one-click"),
  );
}

export async function execute_unsubscribe(
  unsub_info: UnsubscribeInfo,
  delivery: UnsubscribeDelivery,
  options?: ExecuteUnsubscribeOptions,
): Promise<UnsubscribeResult> {
  if (!unsub_info.unsubscribe_link && !unsub_info.unsubscribe_mailto) {
    throw new UnsubscribeError("no_method");
  }

  let attempted = false;

  if (unsub_info.method === "one-click" && unsub_info.unsubscribe_link) {
    attempted = true;
    const succeeded = await call_proxy(
      {
        method: "one-click",
        url: unsub_info.unsubscribe_link,
        list_unsubscribe_post: ONE_CLICK_POST_VALUE,
      },
      options,
    );

    if (succeeded) {
      return "api";
    }
  }

  const sender = unsub_info.unsubscribe_mailto
    ? await (
        await import("@/utils/unsubscribe_sender")
      ).load_unsubscribe_sender(delivery)
    : null;

  if (unsub_info.unsubscribe_mailto && sender) {
    attempted = true;
    const succeeded = await call_proxy(
      {
        method: "mailto",
        mailto_address: unsub_info.unsubscribe_mailto,
        ...(sender ?? {}),
      },
      options,
    );

    if (succeeded) {
      return "api";
    }
  }

  if (has_manual_page(unsub_info) || !unsub_info.unsubscribe_mailto) {
    return attempted ? "failed" : "link";
  }

  return "mailto";
}

function is_safe_mailto_target(raw: string): boolean {
  const address = raw.replace(/^mailto:/i, "").split("?")[0];

  return (
    raw.length > 0 &&
    raw.length < 2048 &&
    !/[<>"'\s]/.test(raw) &&
    address.length < 320 &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)
  );
}

export async function perform_unsubscribe(
  _sender_email: string,
  sender_name: string,
  unsub_info: UnsubscribeInfo,
  delivery: UnsubscribeDelivery,
  options?: { skip_confirm?: boolean },
): Promise<UnsubscribeResult> {
  const confirm_kind =
    unsub_info.method === "one-click"
      ? "one_click"
      : unsub_info.method === "mailto"
        ? "mailto"
        : "url";
  const confirm_destination =
    unsub_info.method === "mailto"
      ? unsub_info.unsubscribe_mailto || ""
      : unsub_info.unsubscribe_link || unsub_info.unsubscribe_mailto || "";

  if (!confirm_destination) {
    throw new UnsubscribeError("no_method");
  }

  if (!options?.skip_confirm) {
    const confirmed = await confirm_unsubscribe(
      confirm_kind,
      confirm_destination,
      sender_name,
    );

    if (!confirmed) {
      throw new UnsubscribeError("cancelled");
    }
  }

  const result = await execute_unsubscribe(unsub_info, delivery);

  if (result !== "mailto") {
    return result;
  }

  const mailto_target = unsub_info.unsubscribe_mailto ?? "";

  if (!is_safe_mailto_target(mailto_target)) {
    throw new UnsubscribeError("invalid_address");
  }

  window.location.href = to_mailto_url(mailto_target);

  return "mailto";
}
