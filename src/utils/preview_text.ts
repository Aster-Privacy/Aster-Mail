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
import { html_nesting_exceeds_limits } from "@/lib/html_nesting";
import {
  find_paired_elements,
  html_to_preview_text,
  preview_body_source,
  replace_matched_ranges,
  spaced_text_content,
} from "@/lib/html_text";
import { repair_comment_markup } from "@/lib/html_sanitizer_utils";
import { with_inert_html } from "@/lib/inert_html";
import { strip_plain_quote_markers } from "@/lib/quoted_history_clean";

export const PREVIEW_SOURCE_CHAR_CAP = 600;

export const ELLIPSIS = "…";

export const PREHEADER_HTML_SCAN_CAP = 65536;

const PREHEADER_MIN_CHARS = 4;

const PREHEADER_MAX_CHARS = 600;

const FILLER_CHARS =
  /[\u200b\u2060\u2066-\u2069\ufeff\u034f\u00ad\u180e\u3164\ufff9-\ufffc]/g;

const JOINER_RUNS = /[\u200c\u200d]+/g;

const WHITESPACE_CHAR = /\s/;

function is_word_edge(char: string | undefined): boolean {
  return char === undefined || WHITESPACE_CHAR.test(char);
}

function strip_stray_joiners(text: string): string {
  return text.replace(JOINER_RUNS, (run: string, offset: number) =>
    is_word_edge(text[offset - 1]) || is_word_edge(text[offset + run.length])
      ? ""
      : run,
  );
}

const SPACE_LIKE_CHARS =
  /[\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u2800\u3000]/g;

const HIDDEN_STYLE_PATTERNS = [
  /display\s*:\s*none/i,
  /visibility\s*:\s*hidden/i,
  /mso-hide\s*:\s*all/i,
  /opacity\s*:\s*0(?!\.[1-9]|[1-9])/i,
  /font-size\s*:\s*0(?!\.[1-9]|[1-9])/i,
  /line-height\s*:\s*0(?!\.[1-9]|[1-9])/i,
  /max-height\s*:\s*0(?!\.[1-9]|[1-9])/i,
  /max-width\s*:\s*0(?!\.[1-9]|[1-9])/i,
  /(?:^|[;{\s])height\s*:\s*0(?!\.[1-9]|[1-9])/i,
];

const HIDDEN_CLASS_PATTERN =
  /(^|[\s_-])(preheader|preview[-_]?text)([\s_-]|$)/i;

type hidden_selectors = {
  classes: Set<string>;
  ids: Set<string>;
};

const ASTER_FOOTER_PHRASE = new RegExp(
  "\\s*(?:" +
    [
      "مؤمَّن بواسطة",
      "Gesichert durch",
      "Secured by",
      "Asegurado por",
      "Sécurisé par",
      "इसके द्वारा सुरक्षित",
      "Protetto da",
      "保護元",
      "보안 제공:",
      "Beveiligd door",
      "Zabezpieczone przez",
      "Protegido por",
      "Защищено",
      "Güvence altında:",
      "安全保护由",
    ].join("|") +
    ")\\s*Aster Mail(?=\\s|$)",
  "gu",
);

const QUOTED_REPLY_HEADER =
  /\s+On [A-Z][a-z]{2,8},? [^<>]{4,80}?(?:<[^<>]{3,254}>)?\s*wrote:.*$/su;

export function strip_preview_filler(value: string): string {
  if (!value) return "";

  return strip_stray_joiners(
    value.replace(FILLER_CHARS, "").replace(SPACE_LIKE_CHARS, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function drop_at_rule_groups(css: string): string {
  let result = "";
  let index = 0;

  while (index < css.length) {
    const at = css.indexOf("@", index);

    if (at === -1) {
      result += css.slice(index);
      break;
    }

    const open = css.indexOf("{", at);

    if (open === -1) {
      result += css.slice(index, at);
      break;
    }

    result += css.slice(index, at);

    let depth = 0;
    let cursor = open;

    for (; cursor < css.length; cursor += 1) {
      if (css[cursor] === "{") depth += 1;
      else if (css[cursor] === "}") {
        depth -= 1;

        if (depth === 0) break;
      }
    }

    index = cursor === css.length ? css.length : cursor + 1;
  }

  return result;
}

interface CssRule {
  selector: string;
  declarations: string;
}

function is_brace_code(code: number): boolean {
  return code === 123 || code === 125;
}

export function collect_css_rules(css: string): CssRule[] {
  const rules: CssRule[] = [];
  let position = 0;

  while (position < css.length) {
    let open = position;

    while (open < css.length && !is_brace_code(css.charCodeAt(open))) {
      open += 1;
    }

    if (open === css.length) break;

    if (open === position || css.charCodeAt(open) !== 123) {
      position = open + 1;
      continue;
    }

    let close = open + 1;

    while (close < css.length && !is_brace_code(css.charCodeAt(close))) {
      close += 1;
    }

    if (close < css.length && css.charCodeAt(close) === 125) {
      rules.push({
        selector: css.slice(position, open),
        declarations: css.slice(open + 1, close),
      });
      position = close + 1;
    } else {
      position = open + 1;
    }
  }

  return rules;
}

function collect_hidden_selectors(html: string): hidden_selectors {
  const classes = new Set<string>();
  const ids = new Set<string>();

  for (const block of find_paired_elements(html, ["style"], {
    word_boundary: true,
    open_tag: true,
  })) {
    const css = drop_at_rule_groups(
      html.slice(block.content_start, block.content_end),
    );

    for (const rule of collect_css_rules(css)) {
      const declarations = rule.declarations;

      if (
        !HIDDEN_STYLE_PATTERNS.some((pattern) => pattern.test(declarations))
      ) {
        continue;
      }

      for (const selector of rule.selector.split(",")) {
        const target =
          selector
            .trim()
            .split(/[\s>+~]+/)
            .pop() ?? "";

        for (const match of target.matchAll(/\.([A-Za-z0-9_-]+)/g)) {
          classes.add(match[1].toLowerCase());
        }

        for (const match of target.matchAll(/#([A-Za-z0-9_-]+)/g)) {
          ids.add(match[1].toLowerCase());
        }
      }
    }
  }

  return { classes, ids };
}

function is_hidden_element(
  element: Element,
  selectors: hidden_selectors,
): boolean {
  if (element.hasAttribute("hidden")) return true;

  const class_name = element.getAttribute("class") ?? "";
  const id = element.getAttribute("id") ?? "";

  if (HIDDEN_CLASS_PATTERN.test(class_name)) return true;
  if (HIDDEN_CLASS_PATTERN.test(id)) return true;

  if (selectors.classes.size) {
    for (const token of class_name.split(/\s+/)) {
      if (token && selectors.classes.has(token.toLowerCase())) return true;
    }
  }

  if (id && selectors.ids.has(id.toLowerCase())) return true;

  const style = element.getAttribute("style") ?? "";

  if (!style) return false;

  return HIDDEN_STYLE_PATTERNS.some((pattern) => pattern.test(style));
}

function collect_leading_hidden_text(
  node: Element,
  selectors: hidden_selectors,
  parts: string[],
): boolean {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === 3) {
      if (strip_preview_filler(child.textContent ?? "")) return true;

      continue;
    }

    if (child.nodeType !== 1) continue;

    const element = child as Element;
    const text = strip_preview_filler(spaced_text_content(element));

    if (!text) continue;

    if (is_hidden_element(element, selectors)) {
      parts.push(text);

      if (parts.join(" ").length >= PREHEADER_MAX_CHARS) return true;

      continue;
    }

    if (collect_leading_hidden_text(element, selectors, parts)) return true;
  }

  return false;
}

const HIDDEN_ELEMENT_NAMES = ["style", "script", "head", "title"];

const STRIP_PASS_CAP = 32;

export function strip_html_comments(html: string): string {
  let start = html.indexOf("<!--");

  if (start === -1) return html;

  let result = "";
  let cursor = 0;

  while (start !== -1) {
    const end = html.indexOf("-->", start + 4);

    if (end === -1) break;

    result += html.slice(cursor, start);
    cursor = end + 3;
    start = html.indexOf("<!--", cursor);
  }

  return result + html.slice(cursor);
}

export function strip_hidden_elements(html: string): string {
  return replace_matched_ranges(
    html,
    find_paired_elements(html, HIDDEN_ELEMENT_NAMES, {
      word_boundary: true,
      open_tag: true,
    }),
    () => "",
  );
}

function strip_until_stable(
  html: string,
  strip: (value: string) => string,
): string {
  let current = html;

  for (let pass = 0; pass < STRIP_PASS_CAP; pass += 1) {
    const next = strip(current);

    if (next === current) return current;

    current = next;
  }

  return current;
}

export function extract_preheader_text(html: string): string {
  if (!html || typeof html !== "string") return "";
  if (typeof DOMParser === "undefined") return "";

  const scanned = html.slice(0, PREHEADER_HTML_SCAN_CAP);

  if (html_nesting_exceeds_limits(scanned)) return "";

  const selectors = collect_hidden_selectors(scanned);
  const cleaned = strip_until_stable(
    strip_until_stable(scanned, strip_html_comments),
    strip_hidden_elements,
  );

  const parts: string[] = [];

  try {
    with_inert_html(repair_comment_markup(cleaned), (doc) => {
      doc
        .querySelectorAll("script, style, head, noscript, template")
        .forEach((element) => element.remove());

      if (doc.body) collect_leading_hidden_text(doc.body, selectors, parts);
    });
  } catch {
    return "";
  }

  const text = strip_preview_filler(parts.join(" "));

  if (text.length < PREHEADER_MIN_CHARS) return "";
  if (!/[\p{L}\p{N}]/u.test(text)) return "";

  return text;
}

function strip_leading_subject(preview: string, subject: string): string {
  const normalized_subject = strip_preview_filler(subject);

  if (normalized_subject.length < 4) return preview;

  const lowered_subject = normalized_subject.toLowerCase();
  let remainder = preview;

  while (remainder.toLowerCase().startsWith(lowered_subject)) {
    const next = remainder
      .slice(normalized_subject.length)
      .replace(/^[\s\-–:|]+/, "");

    if (!next) return preview;

    remainder = next;
  }

  return remainder;
}

export function build_body_preview(
  body_text: string,
  body_html: string,
  subject = "",
): string {
  const text = lift_data_images(body_text).html;
  const markup = lift_data_images(body_html).html;
  const preheader = extract_preheader_text(markup);
  const source =
    preheader ||
    html_to_preview_text(
      preview_body_source(strip_plain_quote_markers(text), markup),
      PREVIEW_SOURCE_CHAR_CAP,
    );

  return build_list_preview(
    subject
      ? strip_leading_subject(strip_preview_filler(source), subject)
      : source,
  );
}

const PREVIEW_MEMO_LIMIT = 4000;

const preview_memo = new Map<string, string>();

export function build_body_preview_cached(
  cache_key: string,
  body_text: string,
  body_html: string,
  subject = "",
): string {
  if (!cache_key) return build_body_preview(body_text, body_html, subject);

  const cached = preview_memo.get(cache_key);

  if (cached !== undefined) return cached;

  const preview = build_body_preview(body_text, body_html, subject);

  if (preview_memo.size >= PREVIEW_MEMO_LIMIT) {
    const oldest = preview_memo.keys().next();

    if (!oldest.done) preview_memo.delete(oldest.value);
  }

  preview_memo.set(cache_key, preview);

  return preview;
}

export function clear_preview_memo(): void {
  preview_memo.clear();
}

export function clip_code_points(value: string, cap: number): string {
  if (cap <= 0) return "";
  if (value.length <= cap) return value;

  const clipped = value.slice(0, cap);
  const last_code = clipped.charCodeAt(clipped.length - 1);

  return last_code >= 0xd800 && last_code <= 0xdbff
    ? clipped.slice(0, -1)
    : clipped;
}

export function clip_with_ellipsis(value: string, cap: number): string {
  if (value.length <= cap) return value;

  return clip_code_points(value, cap).trimEnd() + ELLIPSIS;
}

export function truncate_with_ellipsis(value: string, cap: number): string {
  if (!value) return "";

  const normalized = strip_preview_filler(value)
    .replace(QUOTED_REPLY_HEADER, "")
    .replace(ASTER_FOOTER_PHRASE, "")
    .trimEnd();

  if (cap <= 0) return "";
  if (normalized.length <= cap) return normalized;

  const clipped = clip_code_points(normalized, cap);
  const last_space = clipped.lastIndexOf(" ");
  const cut = last_space > cap * 0.6 ? clipped.slice(0, last_space) : clipped;

  return cut.trimEnd() + ELLIPSIS;
}

export function build_plain_preview(value: string | undefined): string {
  if (!value) return "";

  return build_list_preview(
    html_to_preview_text(value, PREVIEW_SOURCE_CHAR_CAP),
  );
}

export function build_list_preview(value: string): string {
  return truncate_with_ellipsis(value, PREVIEW_SOURCE_CHAR_CAP);
}

export const COLLAPSED_PREVIEW_CHAR_CAP = 120;

export function build_collapsed_preview(preview_html: string): string {
  const preheader = /<[a-z!/]/i.test(preview_html)
    ? extract_preheader_text(preview_html)
    : "";

  return truncate_with_ellipsis(
    preheader || html_to_preview_text(preview_html, PREVIEW_SOURCE_CHAR_CAP),
    COLLAPSED_PREVIEW_CHAR_CAP,
  );
}
