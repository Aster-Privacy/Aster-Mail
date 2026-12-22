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
import { SIEVE_LIMITS, SieveError, utf8_length } from "@/lib/sieve/types";

export type SieveToken =
  | { kind: "identifier" | "tag" | "string"; text: string; line: number }
  | { kind: "number"; value: number; line: number }
  | { kind: "symbol"; text: string; line: number }
  | { kind: "end"; line: number };

const SYMBOLS = new Set(["(", ")", "{", "}", "[", "]", ",", ";"]);
const IDENTIFIER = /[A-Za-z_][A-Za-z0-9_]*/y;
const NUMBER = /([0-9]+)([KMGkmg]?)/y;
const MULTI_LINE_START = /text:[ \t]*(?:#[^\r\n]*)?\r?\n/iy;
const QUANTIFIERS: Record<string, number> = {
  "": 1,
  k: 1024,
  m: 1024 ** 2,
  g: 1024 ** 3,
};
const LONE_SURROGATE =
  /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/;

function match_at(pattern: RegExp, source: string, index: number) {
  pattern.lastIndex = index;

  return pattern.exec(source);
}

function count_newlines(text: string): number {
  let count = 0;

  for (let i = text.indexOf("\n"); i >= 0; i = text.indexOf("\n", i + 1)) {
    count++;
  }

  return count;
}

export function tokenize_sieve(input: string): SieveToken[] {
  const source = input.startsWith("\uFEFF") ? input.slice(1) : input;

  if (utf8_length(source) > SIEVE_LIMITS.script_bytes) {
    throw new SieveError("script_too_large", 1);
  }
  const invalid = source.includes("\0")
    ? source.indexOf("\0")
    : source.search(LONE_SURROGATE);

  if (invalid >= 0) {
    throw new SieveError(
      "invalid_character",
      count_newlines(source.slice(0, invalid)) + 1,
    );
  }
  const tokens: SieveToken[] = [];
  let index = 0;
  let line = 1;

  const push_string = (text: string, at: number) => {
    if (utf8_length(text) > SIEVE_LIMITS.string_bytes) {
      throw new SieveError("string_too_long", at);
    }
    tokens.push({ kind: "string", text, line: at });
  };

  const read_quoted = () => {
    const start_line = line;
    let text = "";

    index++;
    while (index < source.length && source[index] !== '"') {
      if (source[index] === "\\") index++;
      if (index >= source.length) break;
      if (source[index] === "\n") line++;
      text += source[index++];
    }
    if (index >= source.length) {
      throw new SieveError("unclosed_string", start_line);
    }
    index++;
    push_string(text, start_line);
  };

  const read_multi_line = (header_length: number) => {
    const start_line = line;
    const lines: string[] = [];

    index += header_length;
    line++;
    for (;;) {
      const end = source.indexOf("\n", index);
      const raw = source.slice(index, end < 0 ? source.length : end);
      const text = raw.endsWith("\r") ? raw.slice(0, -1) : raw;

      if (text === ".") {
        index = end < 0 ? source.length : end;
        break;
      }
      if (end < 0) throw new SieveError("unclosed_string", start_line);
      lines.push(`${text.startsWith(".") ? text.slice(1) : text}\r\n`);
      index = end + 1;
      line++;
    }
    push_string(lines.join(""), start_line);
  };

  while (index < source.length) {
    const c = source[index];

    if (c === "\n") {
      line++;
      index++;
    } else if (c === " " || c === "\t" || c === "\r") {
      index++;
    } else if (c === "#") {
      const end = source.indexOf("\n", index);

      index = end < 0 ? source.length : end;
    } else if (source.startsWith("/*", index)) {
      const end = source.indexOf("*/", index + 2);

      if (end < 0) throw new SieveError("unclosed_comment", line);
      line += count_newlines(source.slice(index, end));
      index = end + 2;
    } else if (c === '"') {
      read_quoted();
    } else if (SYMBOLS.has(c)) {
      tokens.push({ kind: "symbol", text: c, line });
      index++;
    } else {
      const multi_line = match_at(MULTI_LINE_START, source, index);
      const number = match_at(NUMBER, source, index);
      const is_tag = c === ":";
      const identifier = match_at(IDENTIFIER, source, index + (is_tag ? 1 : 0));

      if (multi_line) {
        read_multi_line(multi_line[0].length);
      } else if (number) {
        const value = Number(number[1]) * QUANTIFIERS[number[2].toLowerCase()];

        index += number[0].length;
        if (
          !Number.isSafeInteger(value) ||
          match_at(IDENTIFIER, source, index)
        ) {
          throw new SieveError("invalid_number", line);
        }
        tokens.push({ kind: "number", value, line });
      } else if (identifier) {
        tokens.push({
          kind: is_tag ? "tag" : "identifier",
          text: identifier[0].toLowerCase(),
          line,
        });
        index += identifier[0].length + (is_tag ? 1 : 0);
      } else {
        throw new SieveError(
          "unexpected_text",
          line,
          String.fromCodePoint(source.codePointAt(index) ?? 0),
        );
      }
    }
  }
  tokens.push({ kind: "end", line });

  return tokens;
}
