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
import { inline_email_css } from "@/lib/forward_css_inliner";
import { sanitize_outgoing_html } from "@/lib/html_sanitizer_compose";
import { degraded_text_html } from "@/lib/degraded_text";
import { html_nesting_exceeds_limits } from "@/lib/html_nesting";

const KEPT_TAGS = new Set([
  "p",
  "div",
  "ul",
  "ol",
  "li",
  "blockquote",
  "pre",
  "code",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "td",
  "th",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
]);

const BLOCK_TAGS = new Set([
  "address",
  "article",
  "aside",
  "caption",
  "center",
  "dd",
  "details",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "header",
  "main",
  "nav",
  "section",
  "summary",
]);

const DROPPED_TAGS = new Set([
  "audio",
  "canvas",
  "datalist",
  "embed",
  "head",
  "iframe",
  "input",
  "link",
  "math",
  "meta",
  "noscript",
  "object",
  "script",
  "select",
  "style",
  "svg",
  "template",
  "textarea",
  "title",
  "video",
]);

const FONT_SIZE_KEYWORDS: Record<string, number> = {
  "xx-small": 9,
  "x-small": 10,
  small: 13,
  medium: 16,
  large: 18,
  "x-large": 24,
  "xx-large": 32,
};

const NAMED_COLORS: Record<string, string> = {
  white: "255,255,255",
  black: "0,0,0",
};

const DEFAULT_FONT_SIZE = 16;
const SMALLEST_READABLE_SIZE = 4;
const LOWEST_READABLE_OPACITY = 0.1;
const OFF_SCREEN_DISTANCE = -500;
const WHITE = "255,255,255";
const UNKNOWN_BACKGROUND = "unknown";
const MAX_CONSECUTIVE_BREAKS = 2;

type declarations = Map<string, string>;

interface text_context {
  visible: boolean;
  font_size: number;
  color: string | null;
  background: string;
  keeps_line_breaks: boolean;
  inside_pre: boolean;
}

function read_declarations(el: Element): declarations {
  const found: declarations = new Map();
  const important = new Set<string>();

  for (const entry of (el.getAttribute("style") ?? "").split(";")) {
    const colon = entry.indexOf(":");

    if (colon === -1) continue;

    const name = entry.slice(0, colon).trim().toLowerCase();
    const raw = entry
      .slice(colon + 1)
      .trim()
      .toLowerCase();
    const is_important = /!\s*important$/.test(raw);

    if (important.has(name) && !is_important) continue;
    if (is_important) important.add(name);

    found.set(name, raw.replace(/\s*!\s*important$/, ""));
  }

  return found;
}

function length_in_pixels(
  value: string | undefined,
  font_size: number,
): number | null {
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))(px|pt|em|rem|ex|ch|vw|vh|%)?$/.exec(
    value ?? "",
  );

  if (!match) return null;

  const amount = Number(match[1]);

  switch (match[2]) {
    case "pt":
      return (amount * 4) / 3;
    case "em":
      return amount * font_size;
    case "rem":
      return amount * DEFAULT_FONT_SIZE;
    case "ex":
    case "ch":
      return (amount * font_size) / 2;
    case "vw":
    case "vh":
      return amount * 10;
    case "%":
      return amount * 4;
    default:
      return amount;
  }
}

function font_size_in_pixels(
  value: string | undefined,
  inherited: number,
): number {
  if (!value) return inherited;
  if (value in FONT_SIZE_KEYWORDS) return FONT_SIZE_KEYWORDS[value];
  if (value.endsWith("%")) {
    const percent = Number.parseFloat(value);

    return Number.isNaN(percent) ? inherited : (inherited * percent) / 100;
  }

  return length_in_pixels(value, inherited) ?? inherited;
}

function normalized_color(value: string | null | undefined): string | null {
  const color = value?.trim().toLowerCase();

  if (!color) return null;
  if (color === "transparent") return "transparent";
  if (color in NAMED_COLORS) return NAMED_COLORS[color];

  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(color);

  if (hex) {
    const digits =
      hex[1].length < 6
        ? Array.from(hex[1], (digit) => digit + digit).join("")
        : hex[1];

    if (digits.slice(6) === "00") return "transparent";

    return [0, 2, 4]
      .map((start) => Number.parseInt(digits.slice(start, start + 2), 16))
      .join(",");
  }

  const channels = /^rgba?\(([^)]*)\)$/.exec(color);

  if (!channels) return null;

  const parts = channels[1].split(/[\s,/]+/).filter(Boolean);

  if (parts.length === 4 && Number.parseFloat(parts[3]) === 0) {
    return "transparent";
  }

  return parts
    .slice(0, 3)
    .map((part) => String(Math.round(Number.parseFloat(part))))
    .join(",");
}

function is_nearly_zero(value: string | undefined, font_size: number): boolean {
  const pixels = length_in_pixels(value, font_size);

  return pixels !== null && Math.abs(pixels) <= 1;
}

function is_off_screen(value: string | undefined, font_size: number): boolean {
  const pixels = length_in_pixels(value, font_size);

  return pixels !== null && pixels <= OFF_SCREEN_DISTANCE;
}

function moves_off_screen(css: declarations, font_size: number): boolean {
  if (is_off_screen(css.get("text-indent"), font_size)) return true;
  if (
    ["margin", "margin-left", "margin-top", "margin-right"].some((name) =>
      (css.get(name) ?? "")
        .split(/\s+/)
        .some((part) => is_off_screen(part, font_size)),
    )
  ) {
    return true;
  }

  const position = css.get("position");

  if (
    position &&
    position !== "static" &&
    ["left", "top", "right", "bottom"].some((name) =>
      is_off_screen(css.get(name), font_size),
    )
  ) {
    return true;
  }

  const transform = css.get("transform") ?? "";

  if (/scale(?:x|y|3d)?\(\s*0(?:\.0+)?\s*[,)]/.test(transform)) return true;

  return Array.from(transform.matchAll(/translate(?:x|y|3d)?\(([^)]*)\)/g)).some(
    (match) =>
      match[1]
        .split(",")
        .some((part) => is_off_screen(part.trim(), font_size)),
  );
}

function is_clipped_away(css: declarations, font_size: number): boolean {
  if (
    /^rect\(\s*(?:0|1px)[\s\S]*(?:0|1px)\s*\)$/.test(css.get("clip") ?? "") ||
    /inset\(\s*(?:50|100)%|circle\(\s*0/.test(css.get("clip-path") ?? "")
  ) {
    return true;
  }

  const overflow = `${css.get("overflow") ?? ""} ${css.get("overflow-x") ?? ""} ${css.get("overflow-y") ?? ""}`;

  if (!/hidden|clip|scroll|auto/.test(overflow)) return false;

  return ["width", "height", "max-width", "max-height"].some((name) =>
    is_nearly_zero(css.get(name), font_size),
  );
}

function is_hidden_element(
  el: Element,
  css: declarations,
  font_size: number,
): boolean {
  if (el.hasAttribute("hidden") || css.get("display") === "none") return true;

  const opacity = Number.parseFloat(css.get("opacity") ?? "1");

  return (
    opacity < LOWEST_READABLE_OPACITY ||
    moves_off_screen(css, font_size) ||
    is_clipped_away(css, font_size)
  );
}

function child_context(
  el: Element,
  css: declarations,
  font_size: number,
  parent: text_context,
): text_context {
  const visibility = css.get("visibility");
  const background_value =
    css.get("background-color") ??
    css.get("background") ??
    el.getAttribute("bgcolor") ??
    el.getAttribute("background");
  const background = background_value
    ? (normalized_color(background_value) ?? UNKNOWN_BACKGROUND)
    : null;
  const white_space = css.get("white-space");
  const inside_pre =
    parent.inside_pre || el.tagName.toLowerCase() === "pre";

  return {
    visible:
      visibility === "hidden" || visibility === "collapse"
        ? false
        : visibility === "visible"
          ? true
          : parent.visible,
    font_size,
    color:
      normalized_color(css.get("color") ?? el.getAttribute("color")) ??
      parent.color,
    background:
      background && background !== "transparent"
        ? background
        : parent.background,
    keeps_line_breaks: white_space
      ? /^(?:pre|break-spaces)/.test(white_space)
      : parent.keeps_line_breaks,
    inside_pre,
  };
}

function is_readable(context: text_context): boolean {
  return (
    context.visible &&
    context.font_size >= SMALLEST_READABLE_SIZE &&
    context.color !== "transparent" &&
    context.color !== context.background
  );
}

function append_text(
  text: string,
  context: text_context,
  target: Element,
): void {
  const doc = target.ownerDocument;

  if (!context.keeps_line_breaks || context.inside_pre) {
    target.appendChild(doc.createTextNode(text));

    return;
  }

  text.split(/\r?\n/).forEach((line, index) => {
    if (index > 0) target.appendChild(doc.createElement("br"));
    if (line) target.appendChild(doc.createTextNode(line));
  });
}

function comparable_address(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^(?:https?:\/\/|mailto:)/, "")
    .replace(/\/$/, "");
}

function append_link(
  source: Element,
  context: text_context,
  target: Element,
): void {
  const doc = target.ownerDocument;
  const href = (source.getAttribute("href") ?? "").trim();
  const holder = doc.createElement("a");

  append_children(source, context, holder);

  const text = (holder.textContent ?? "").trim();

  if (!text) {
    while (holder.firstChild) target.appendChild(holder.firstChild);

    return;
  }

  if (!/^(?:https?:|mailto:)/i.test(href)) {
    while (holder.firstChild) target.appendChild(holder.firstChild);

    return;
  }

  holder.setAttribute("href", href);
  target.appendChild(holder);

  if (comparable_address(text) !== comparable_address(href)) {
    target.appendChild(
      doc.createTextNode(` (${href.replace(/^mailto:/i, "")})`),
    );
  }
}

function append_node(node: Node, parent: text_context, target: Element): void {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? "";

    if (!text.trim() || is_readable(parent)) append_text(text, parent, target);

    return;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return;

  const el = node as Element;
  const tag = el.tagName.toLowerCase();

  if (DROPPED_TAGS.has(tag)) return;

  const css = read_declarations(el);
  const font_size = font_size_in_pixels(css.get("font-size"), parent.font_size);

  if (is_hidden_element(el, css, font_size)) return;

  const context = child_context(el, css, font_size, parent);
  const doc = target.ownerDocument;

  if (tag === "br") {
    let last = target.lastChild;
    let breaks = 0;

    while (last && last.nodeName.toLowerCase() === "br") {
      breaks += 1;
      last = last.previousSibling;
    }

    if (breaks < MAX_CONSECUTIVE_BREAKS) {
      target.appendChild(doc.createElement("br"));
    }

    return;
  }

  if (tag === "img") {
    const alt = (el.getAttribute("alt") ?? "").trim();

    if (alt && is_readable(context)) target.appendChild(doc.createTextNode(alt));

    return;
  }

  if (tag === "a") {
    append_link(el, context, target);

    return;
  }

  if (KEPT_TAGS.has(tag) || BLOCK_TAGS.has(tag)) {
    const kept = doc.createElement(KEPT_TAGS.has(tag) ? tag : "div");

    append_children(el, context, kept);
    target.appendChild(kept);

    return;
  }

  append_children(el, context, target);
}

function append_children(
  source: Element,
  context: text_context,
  target: Element,
): void {
  for (const child of Array.from(source.childNodes)) {
    append_node(child, context, target);
  }
}

export function visible_quote_html(html: string): string {
  if (!html) return "";
  if (html_nesting_exceeds_limits(html)) {
    return sanitize_outgoing_html(degraded_text_html(html));
  }

  const source = new DOMParser().parseFromString(
    inline_email_css(html),
    "text/html",
  );
  const target = document.implementation.createHTMLDocument("").body;

  append_children(
    source.body,
    {
      visible: true,
      font_size: DEFAULT_FONT_SIZE,
      color: null,
      background: WHITE,
      keeps_line_breaks: false,
      inside_pre: false,
    },
    target,
  );

  return sanitize_outgoing_html(target.innerHTML);
}
