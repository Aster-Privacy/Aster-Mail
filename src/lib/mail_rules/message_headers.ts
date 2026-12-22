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
import type { TextOperator } from "@/services/api/mail_rules";

import { text_matches } from "@/lib/mail_rules/address_match";

export type HeaderEntry = readonly [name: string, value: string];
export type HeaderValues = ReadonlyMap<string, readonly string[]>;

const ENCODED_WORD = /=\?([^?\p{Cc} ]+)\?([bBqQ])\?([^?]*)\?=/gu;
const LINEAR_WHITESPACE = /^[ \t\r\n]*$/;

interface PendingText {
  decoder: TextDecoder;
  bytes: number[];
}

function decode_base64_bytes(text: string): number[] | null {
  const body = text.replace(/=+$/, "");

  if (!/^[A-Za-z0-9+/]*$/.test(body) || body.length % 4 === 1) return null;

  return Array.from(atob(body), (c) => c.charCodeAt(0));
}

function decode_quoted_bytes(text: string): number[] {
  const source = new TextEncoder().encode(text);
  const out: number[] = [];

  for (let index = 0; index < source.length; index++) {
    const pair =
      source[index] === 0x3d
        ? String.fromCharCode(...source.slice(index + 1, index + 3))
        : "";

    if (/^[0-9a-fA-F]{2}$/.test(pair)) {
      out.push(parseInt(pair, 16));
      index += 2;
    } else {
      out.push(source[index] === 0x5f ? 0x20 : source[index]);
    }
  }

  return out;
}

function decode_encoded_word(
  charset: string,
  encoding: string,
  text: string,
): PendingText | null {
  const bytes =
    encoding.toLowerCase() === "b"
      ? decode_base64_bytes(text)
      : decode_quoted_bytes(text);

  if (bytes === null) return null;
  try {
    return { decoder: new TextDecoder(charset.split("*")[0]), bytes };
  } catch {
    return null;
  }
}

export function decode_header_text(input: string): string {
  if (!input.includes("=?")) return input;
  let out = "";
  let cursor = 0;
  let pending: PendingText | null = null;
  const flush = () => {
    if (pending) out += pending.decoder.decode(new Uint8Array(pending.bytes));
    pending = null;
  };

  for (const match of input.matchAll(ENCODED_WORD)) {
    const word = decode_encoded_word(match[1], match[2], match[3]);

    if (!word) continue;
    const gap = input.slice(cursor, match.index);

    if (!pending || !LINEAR_WHITESPACE.test(gap)) {
      flush();
      out += gap;
    }
    const current = pending as PendingText | null;

    if (current && current.decoder.encoding === word.decoder.encoding) {
      for (const byte of word.bytes) current.bytes.push(byte);
    } else {
      flush();
      pending = word;
    }
    cursor = match.index + match[0].length;
  }
  flush();

  return out + input.slice(cursor);
}

export function split_address_list(value: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let quoted = false;
  let comment_depth = 0;

  for (let index = 0; index < value.length; index++) {
    const c = value[index];

    if (c === "\\" && (quoted || comment_depth > 0)) index++;
    else if (c === '"' && comment_depth === 0) quoted = !quoted;
    else if (c === "(" && !quoted) comment_depth++;
    else if (c === ")" && !quoted) {
      comment_depth = Math.max(0, comment_depth - 1);
    } else if (c === "," && !quoted && comment_depth === 0) {
      parts.push(value.slice(start, index));
      start = index + 1;
    }
  }
  const complete = !quoted && comment_depth === 0;

  return (complete ? [...parts, value.slice(start)] : value.split(","))
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function collect_header_values(
  entries: readonly HeaderEntry[],
): Map<string, string[]> {
  const out = new Map<string, string[]>();

  for (const [name, value] of entries) {
    if (!name) continue;
    const key = name.toLowerCase();
    const values = out.get(key) ?? [];

    values.push(decode_header_text(value));
    out.set(key, values);
  }

  return out;
}

export function collect_reply_to(
  entries: readonly HeaderEntry[],
  from_fallback: string,
): string[] {
  const addresses = entries
    .filter(([name]) => name.toLowerCase() === "reply-to")
    .flatMap(([, value]) => split_address_list(value))
    .map(decode_header_text);

  if (addresses.length > 0) return addresses;

  return from_fallback ? [from_fallback] : [];
}

export function header_values(
  headers: HeaderValues,
  name: string,
): readonly string[] {
  return headers.get(name) ?? headers.get(name.toLowerCase()) ?? [];
}

export function header_first(headers: HeaderValues, name: string): string {
  return header_values(headers, name)[0] ?? "";
}

export function header_values_match(
  values: readonly string[],
  operator: TextOperator,
  value: string,
  case_sensitive: boolean,
): boolean {
  const all_empty = values.every((text) => text.length === 0);
  const any = (candidate: TextOperator) =>
    values.some((text) => text_matches(text, candidate, value, case_sensitive));

  if (operator === "is_empty") return all_empty;
  if (value.length === 0 && operator === "is") return all_empty;
  if (value.length === 0 && operator === "is_not") return !all_empty;
  if (operator === "is_not") return !any("is");
  if (operator === "does_not_contain") return !any("contains");

  return any(operator);
}
