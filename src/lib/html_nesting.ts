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
export const MAX_ELEMENT_NESTING = 1000;
export const MAX_SELF_CLOSED_ELEMENTS = 2000;
export const MAX_CSS_NESTING = 256;

const STYLE_SCAN_BUDGET_FACTOR = 8;
const FUNCTION_NAME_WINDOW = 48;

const UNCOUNTED_ELEMENTS = new Set([
  "area",
  "base",
  "body",
  "br",
  "col",
  "colgroup",
  "dd",
  "dt",
  "embed",
  "head",
  "hr",
  "html",
  "img",
  "input",
  "li",
  "link",
  "meta",
  "optgroup",
  "option",
  "p",
  "param",
  "source",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "track",
  "wbr",
]);

const RAW_TEXT_ELEMENTS = new Set([
  "iframe",
  "noembed",
  "noframes",
  "script",
  "style",
  "textarea",
  "title",
  "xmp",
]);

const CSS_CLOSERS: Record<string, string> = { "{": "}", "(": ")", "[": "]" };

const NAMED_BRACKETS: Record<string, string> = {
  lcub: "{",
  lbrace: "{",
  rcub: "}",
  rbrace: "}",
  lpar: "(",
  rpar: ")",
  lsqb: "[",
  lbrack: "[",
  rsqb: "]",
  rbrack: "]",
  quot: '"',
  apos: "'",
  bsol: "\\",
  sol: "/",
  ast: "*",
  newline: "\n",
};

function code_point_text(code: number): string {
  return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "\ufffd";
}

function decode_markup_characters(text: string): string {
  if (!text.includes("&")) return text;

  return text.replace(
    /&(?:#x([0-9a-f]{1,8})|#([0-9]{1,8})|([a-z]{3,7}));?/gi,
    (match, hex?: string, decimal?: string, name?: string) => {
      if (hex) return code_point_text(parseInt(hex, 16));
      if (decimal) return code_point_text(parseInt(decimal, 10));

      return NAMED_BRACKETS[(name ?? "").toLowerCase()] ?? match;
    },
  );
}

function opens_unquoted_url(css: string, paren: number): boolean {
  const name = css
    .slice(Math.max(0, paren - FUNCTION_NAME_WINDOW), paren)
    .replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex: string) =>
      code_point_text(parseInt(hex, 16)),
    )
    .replace(/\\(.)/g, "$1");

  if (!/(?:^|[^\w-])url$/i.test(name)) return false;

  let next = paren + 1;

  while (next < css.length && /\s/.test(css[next])) next += 1;

  return css[next] !== '"' && css[next] !== "'";
}

export function css_nesting_exceeds(css: string, limit: number): boolean {
  const expected: string[] = [];
  let index = 0;

  while (index < css.length) {
    const char = css[index];

    if (char === "\\") {
      index += 2;
      continue;
    }

    if (char === "/" && css[index + 1] === "*") {
      const end = css.indexOf("*/", index + 2);

      if (end === -1) return false;
      index = end + 2;
      continue;
    }

    if (char === '"' || char === "'") {
      index += 1;
      while (
        index < css.length &&
        css[index] !== char &&
        !/[\n\r\f]/.test(css[index])
      ) {
        index += css[index] === "\\" ? 2 : 1;
      }
      index += 1;
      continue;
    }

    if (char === "(" && opens_unquoted_url(css, index)) {
      index += 1;
      while (index < css.length && css[index] !== ")") {
        index += css[index] === "\\" ? 2 : 1;
      }
      index += 1;
      continue;
    }

    const closer = CSS_CLOSERS[char];

    if (closer) {
      expected.push(closer);
      if (expected.length > limit) return true;
    } else if (expected[expected.length - 1] === char) {
      expected.pop();
    }

    index += 1;
  }

  return false;
}

const CDATA_MARKER = /<!\[CDATA\[|\]\]>/;
const MARKUP_TAG = /<\/?[a-z][^<>]*>/i;

function without_comments(text: string): string {
  const kept: string[] = [];
  let index = 0;

  while (index < text.length) {
    const start = text.indexOf("<!--", index);

    if (start === -1) break;

    kept.push(text.slice(index, start));
    index = comment_end(text, start + 4);
  }

  kept.push(text.slice(index));

  return kept.join("");
}

function style_text_exceeds(text: string): boolean {
  if (css_nesting_exceeds(text, MAX_CSS_NESTING)) return true;
  if (!text.includes("&") && !text.includes("<")) return false;

  const as_markup = decode_markup_characters(
    without_comments(text)
      .split(CDATA_MARKER)
      .join("")
      .split(MARKUP_TAG)
      .join(""),
  );

  return css_nesting_exceeds(as_markup, MAX_CSS_NESTING);
}

function style_blocks_exceed(html: string): boolean {
  const opening = /<style(?=[\s/>])/gi;
  const closing = /<\/style(?=[\s/>])/gi;
  let budget = html.length * STYLE_SCAN_BUDGET_FACTOR;

  for (
    let match = opening.exec(html);
    match !== null;
    match = opening.exec(html)
  ) {
    const start = scan_tag(html, opening.lastIndex).end;

    closing.lastIndex = start;

    const closed_at = closing.exec(html)?.index ?? html.length;
    const has_cdata = html.slice(start, closed_at).includes("<![CDATA[");
    const text = html.slice(start, has_cdata ? html.length : closed_at);

    budget -= start - opening.lastIndex + text.length;
    if (budget < 0) return true;
    if (style_text_exceeds(text)) return true;
  }

  return false;
}

interface ScannedTag {
  end: number;
  style: string | null;
  self_closing: boolean;
}

function scan_tag(html: string, start: number): ScannedTag {
  let index = start;
  let style: string | null = null;

  while (index < html.length && html[index] !== ">") {
    if (/[\s/]/.test(html[index])) {
      index += 1;
      continue;
    }

    const name_start = index;

    index += 1;
    while (index < html.length && !/[\s/>=]/.test(html[index])) index += 1;

    const name = html.slice(name_start, index).toLowerCase();

    while (index < html.length && /\s/.test(html[index])) index += 1;
    if (html[index] !== "=") continue;

    index += 1;
    while (index < html.length && /\s/.test(html[index])) index += 1;

    const quote = html[index];
    let value_end: number;
    let value_start = index;

    if (quote === '"' || quote === "'") {
      value_start = index + 1;
      value_end = html.indexOf(quote, value_start);
      if (value_end === -1) value_end = html.length;
      index = value_end + 1;
    } else {
      while (index < html.length && !/[\s>]/.test(html[index])) index += 1;
      value_end = index;
    }

    if (name === "style" && style === null) {
      style = html.slice(value_start, value_end);
    }
  }

  return { end: index + 1, style, self_closing: html[index - 1] === "/" };
}

function comment_end(html: string, start: number): number {
  if (html.startsWith(">", start)) return start + 1;
  if (html.startsWith("->", start)) return start + 2;

  const pattern = /--!?>/g;

  pattern.lastIndex = start;

  return pattern.exec(html) ? pattern.lastIndex : html.length;
}

function elements_exceed(html: string, skip_raw_text: boolean): boolean {
  const open_counts = new Map<string, number>();
  let depth = 0;
  let self_closed = 0;
  let index = html.indexOf("<");

  while (index !== -1 && index < html.length) {
    if (html.startsWith("<!--", index)) {
      index = html.indexOf("<", comment_end(html, index + 4));
      continue;
    }

    const is_closing = html[index + 1] === "/";
    const name_start = index + (is_closing ? 2 : 1);

    if (!/[a-z]/i.test(html[name_start] ?? "")) {
      index = html.indexOf("<", index + 1);
      continue;
    }

    let name_end = name_start;

    while (name_end < html.length && !/[\s/>]/.test(html[name_end])) {
      name_end += 1;
    }

    const name = html.slice(name_start, name_end).toLowerCase();
    const tag = scan_tag(html, name_end);
    const open = open_counts.get(name) ?? 0;
    let next = tag.end;

    if (is_closing) {
      if (open > 0) {
        open_counts.set(name, open - 1);
        depth -= 1;
      }
    } else {
      if (
        tag.style &&
        css_nesting_exceeds(
          decode_markup_characters(tag.style),
          MAX_CSS_NESTING,
        )
      ) {
        return true;
      }

      if (skip_raw_text && RAW_TEXT_ELEMENTS.has(name)) {
        const closing = new RegExp(`</${name}(?=[\\s/>])`, "gi");

        closing.lastIndex = next;
        if (!closing.exec(html)) return false;
        next = html.indexOf(">", closing.lastIndex);
        if (next === -1) return false;
      } else if (tag.self_closing && !UNCOUNTED_ELEMENTS.has(name)) {
        self_closed += 1;
        if (self_closed > MAX_SELF_CLOSED_ELEMENTS) return true;
      } else if (!UNCOUNTED_ELEMENTS.has(name)) {
        open_counts.set(name, open + 1);
        depth += 1;
        if (depth > MAX_ELEMENT_NESTING) return true;
      }
    }

    index = html.indexOf("<", next);
  }

  return false;
}

export function html_nesting_exceeds_limits(
  html: string | null | undefined,
): boolean {
  if (!html || typeof html !== "string") return false;
  if (elements_exceed(html, true)) return true;
  if (/<(?:svg|math)/i.test(html) && elements_exceed(html, false)) return true;

  return style_blocks_exceed(html);
}
