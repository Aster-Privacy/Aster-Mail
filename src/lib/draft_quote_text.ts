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

function visible_pieces(root: Node, with_images = true): string[] {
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
        const src = with_images ? node.getAttribute("src") : null;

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
  with_images = true,
): string[] {
  const body = parsed_body(html);
  const quotes = Array.from(body.querySelectorAll(QUOTE_BODY_SELECTOR));
  const wrapped = quotes.flatMap((quote) =>
    visible_pieces(quote, with_images),
  );

  if (quotes.length > 0) return wrapped;

  const pieces = visible_pieces(body, with_images);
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

function compared_text(text: string): string {
  return text.replace(/^(?:>\s*)+/, "").replace(/\s+/g, "");
}

function outer_quote_bodies(body: HTMLElement): Element[] {
  return Array.from(body.querySelectorAll(QUOTE_BODY_SELECTOR)).filter(
    (quote) => !quote.parentElement?.closest(QUOTE_BODY_SELECTOR),
  );
}

function holds_quoted_image(body: HTMLElement): boolean {
  const outer_bodies = outer_quote_bodies(body);
  const quoted_parts = outer_bodies.length > 0 ? outer_bodies : [body];

  return quoted_parts.some((part) => part.querySelector("img") !== null);
}

function outer_quote_header(body: HTMLElement): string {
  const outer_bodies = outer_quote_bodies(body);

  if (outer_bodies.length > 1) return "";
  if (outer_bodies.length === 1) {
    const headers = Array.from(body.querySelectorAll(".aster_quote_attr"));
    const outer_header = headers.find(
      (header) => !header.closest(QUOTE_BODY_SELECTOR),
    );

    return normalized(outer_header?.textContent ?? "");
  }

  const pieces = visible_pieces(body, false);
  const first_quoted = pieces.findIndex((piece) => piece.startsWith(">"));

  return first_quoted > 0 ? pieces[first_quoted - 1] : "";
}

export function quote_matches_source(
  draft_html: string,
  header_labels: string[],
  source_html: string,
  is_source_header: (header: string) => boolean,
): boolean {
  const body = parsed_body(draft_html);
  const quoted = draft_quote_pieces(draft_html, header_labels, true, false)
    .map(compared_text)
    .filter(Boolean);
  const source = visible_pieces(parsed_body(source_html), false)
    .map(compared_text)
    .filter(Boolean);
  const source_text = source.join("");
  const is_in_source = (text: string) =>
    text.length >= MIN_DISTINCT_LENGTH
      ? source_text.includes(text)
      : source.includes(text);
  const header = outer_quote_header(body);

  if (header && is_source_header(header)) {
    return quoted.length === 0 || quoted.some(is_in_source);
  }

  return (
    quoted.length > 0 &&
    !holds_quoted_image(body) &&
    quoted.every(is_in_source)
  );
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
