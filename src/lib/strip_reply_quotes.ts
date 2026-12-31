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
import { with_lifted_images } from "./data_image_lift";
import {
  find_paired_elements,
  is_html_content,
  replace_matched_ranges,
} from "./html_text";

const QUOTE_ATTRIBUTION_RE =
  /(^|\n|>)[ \t]*On[ \t][^\n<]{1,300}?wrote:[ \t]*(?=\n|<|$)/;

const QUOTED_LINE_RE = /^[ \t]*>/;

export function strip_blockquote_elements(html: string): string {
  return with_lifted_images(html, (lifted) =>
    replace_matched_ranges(
      lifted,
      find_paired_elements(lifted, ["blockquote"], {
        word_boundary: false,
        open_tag: true,
      }),
      () => "",
    ),
  );
}

function strip_plain_text_quotes(body: string): string {
  let in_quote = false;
  const kept = body.split(/\r?\n/).filter((line) => {
    if (QUOTE_ATTRIBUTION_RE.test(line)) {
      in_quote = true;

      return false;
    }

    if (in_quote && QUOTED_LINE_RE.test(line)) return false;
    if (line.trim()) in_quote = false;

    return true;
  });

  return kept.join("\n").trim() || body;
}

export function strip_reply_quotes(body: string): string {
  if (!is_html_content(body)) return strip_plain_text_quotes(body);

  const match = QUOTE_ATTRIBUTION_RE.exec(body);
  let processed = body;

  if (match) {
    const start = match.index + match[1].length;
    const before = body.substring(0, start).trim();

    if (before.length > 0) {
      processed = before;
    } else {
      processed = body.substring(match.index + match[0].length);
    }
  }

  return (
    strip_blockquote_elements(processed.replace(/^>.*$/gm, "")).trim() || body
  );
}

const QUOTE_CONTAINER_CLASSES = new Set([
  "aster_quote",
  "aster_quote_attr",
  "aster-quoted-content",
  "aster-forwarded-content",
  "gmail_quote",
  "yahoo_quoted",
  "protonmail_quote",
  "moz-cite-prefix",
]);

const TAG_HEAD_RE = /(\/?)([a-z][a-z0-9:-]*)/iy;

const CLASS_VALUE_RE = /\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;

const QUOTED_TEXT_LINE_RE = /^[ \t]*>.*$/gm;

function is_quote_container(name: string, tag: string): boolean {
  if (name === "blockquote") return true;

  const match = CLASS_VALUE_RE.exec(tag);

  if (!match) return false;

  const value = match[1] ?? match[2] ?? match[3] ?? "";

  return value
    .split(/\s+/)
    .some((token) => QUOTE_CONTAINER_CLASSES.has(token.toLowerCase()));
}

function quoted_element_ranges(html: string): { start: number; end: number }[] {
  const ranges: { start: number; end: number }[] = [];
  let skip_name: string | null = null;
  let skip_depth = 0;
  let skip_start = 0;
  let open = html.indexOf("<");

  while (open !== -1) {
    TAG_HEAD_RE.lastIndex = open + 1;
    const head = TAG_HEAD_RE.exec(html);

    if (!head) {
      open = html.indexOf("<", open + 1);
      continue;
    }

    const close = html.indexOf(">", TAG_HEAD_RE.lastIndex);

    if (close === -1) break;

    const closing = head[1] === "/";
    const name = head[2].toLowerCase();
    const self_closing = html.charCodeAt(close - 1) === 0x2f;

    if (skip_name === null) {
      if (
        !closing &&
        !self_closing &&
        is_quote_container(name, html.slice(open, close))
      ) {
        skip_name = name;
        skip_depth = 1;
        skip_start = open;
      }
    } else if (name === skip_name) {
      if (closing) {
        skip_depth -= 1;

        if (skip_depth === 0) {
          ranges.push({ start: skip_start, end: close + 1 });
          skip_name = null;
        }
      } else if (!self_closing) {
        skip_depth += 1;
      }
    }

    open = html.indexOf("<", close + 1);
  }

  if (skip_name !== null) ranges.push({ start: skip_start, end: html.length });

  return ranges;
}

export function find_reply_attribution(body: string): number {
  const match = QUOTE_ATTRIBUTION_RE.exec(body);

  return match ? match.index + match[1].length : -1;
}

export function unquoted_html(html: string): string {
  const own = replace_matched_ranges(
    html,
    quoted_element_ranges(html),
    () => "",
  );
  const attribution = find_reply_attribution(own);

  return attribution < 0 ? own : own.slice(0, attribution);
}

export function unquoted_text(text: string): string {
  const attribution = find_reply_attribution(text);
  const own = attribution < 0 ? text : text.slice(0, attribution);

  return own.replace(QUOTED_TEXT_LINE_RE, "");
}
