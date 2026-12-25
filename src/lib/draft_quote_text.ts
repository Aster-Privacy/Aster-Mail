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
const QUOTE_BODY_SELECTOR = ".aster_quote_body";
const QUOTE_SELECTOR = ".aster_quote, .aster_quote_body";

const FORWARD_HEADER = /^-{5,}\s*\S.*\S\s*-{5,}$/;

const MIN_DISTINCT_LENGTH = 8;

const SHORT_NUMBERED_TEXT = /^(?=.*\p{N}).{4,}$/u;

function normalized(text: string): string {
  return text.normalize("NFC").replace(/\s+/g, " ").trim();
}

function visible_pieces(root: Node): string[] {
  const pieces: string[] = [];
  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = normalized(node.textContent ?? "");

      if (text) pieces.push(text);

      return;
    }
    if (node instanceof Element) {
      const tag = node.tagName.toLowerCase();

      if (tag === "style" || tag === "script") return;
      if (tag === "img") {
        const src = node.getAttribute("src");

        if (src) pieces.push(src);
      }
    }
    node.childNodes.forEach(visit);
  };

  visit(root);

  return pieces;
}

function parsed_body(html: string): HTMLElement {
  return new DOMParser().parseFromString(html, "text/html").body;
}

export function draft_quote_pieces(
  html: string,
  header_labels: string[],
  has_source: boolean,
): string[] {
  const body = parsed_body(html);
  const quotes = Array.from(body.querySelectorAll(QUOTE_BODY_SELECTOR));
  const wrapped = quotes.flatMap(visible_pieces);

  if (quotes.length > 0) return wrapped;

  const pieces = visible_pieces(body);
  const header_index = pieces.findIndex((piece) => FORWARD_HEADER.test(piece));

  if (header_index >= 0) {
    const labels = header_labels.map(normalized).filter(Boolean);
    const rest = pieces.slice(header_index + 1);
    const first_quoted = rest.findIndex(
      (piece) => !labels.some((label) => piece.startsWith(label)),
    );

    return first_quoted < 0 ? [] : rest.slice(first_quoted);
  }

  if (!has_source) return [];

  return pieces.filter((piece) => /^>\s*\S/.test(piece));
}

export function draft_has_wrapped_quote(html: string): boolean {
  return parsed_body(html).querySelector(QUOTE_SELECTOR) !== null;
}

export function draft_has_quote(html: string, header_labels: string[]): boolean {
  if (draft_has_wrapped_quote(html)) return true;

  return draft_quote_pieces(html, header_labels, true).length > 0;
}

export function draft_still_quotes(
  html: string,
  opened_pieces: string[],
): boolean {
  if (opened_pieces.length === 0) return false;

  const has_distinct = opened_pieces.some(
    (piece) => piece.length >= MIN_DISTINCT_LENGTH,
  );
  const current_pieces = visible_pieces(parsed_body(html));
  const current = current_pieces.join(" ");

  return opened_pieces.some((piece) =>
    !has_distinct ||
    piece.length >= MIN_DISTINCT_LENGTH ||
    SHORT_NUMBERED_TEXT.test(piece)
      ? current.includes(piece)
      : current_pieces.includes(piece),
  );
}
