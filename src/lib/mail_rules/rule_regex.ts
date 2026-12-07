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
export const MAX_RULE_REGEX_BYTES = 512;

const REGEX_CACHE_MAX = 256;
const LEADING_INLINE_FLAGS = /^\(\?([a-zA-Z]+)\)/;
const UNICODE_ONLY_SYNTAX = /\\[pPu]|\\x\{/;
const SERVER_UNSUPPORTED_SYNTAX =
  /(?:^|[^\\])(?:\\\\)*(?:\(\?<?[=!]|\\[1-9]|\\k<)/;

const regex_cache = new Map<string, RegExp | null>();

function utf8_length(value: string): number {
  return new TextEncoder().encode(value).length;
}

function build_rule_regex(
  pattern: string,
  case_sensitive: boolean,
): RegExp | null {
  let body = pattern;
  let insensitive = !case_sensitive;
  let dot_all = false;
  let multi_line = false;
  const inline = LEADING_INLINE_FLAGS.exec(body);

  if (inline) {
    for (const flag of inline[1]) {
      if (flag === "i") insensitive = true;
      else if (flag === "s") dot_all = true;
      else if (flag === "m") multi_line = true;
      else return null;
    }
    body = body.slice(inline[0].length);
  }
  const extra = `${insensitive ? "i" : ""}${dot_all ? "s" : ""}${multi_line ? "m" : ""}`;

  try {
    return new RegExp(body, `u${extra}`);
  } catch {
    if (UNICODE_ONLY_SYNTAX.test(body)) return null;
    try {
      return new RegExp(body, extra);
    } catch {
      return null;
    }
  }
}

export function compile_rule_regex(
  pattern: string,
  case_sensitive: boolean,
): RegExp | null {
  if (!pattern || utf8_length(pattern) > MAX_RULE_REGEX_BYTES) return null;
  if (SERVER_UNSUPPORTED_SYNTAX.test(pattern)) return null;
  const key = `${case_sensitive ? "1" : "0"}${pattern}`;

  if (regex_cache.has(key)) return regex_cache.get(key) ?? null;
  const built = build_rule_regex(pattern, case_sensitive);

  if (regex_cache.size >= REGEX_CACHE_MAX) regex_cache.clear();
  regex_cache.set(key, built);

  return built;
}

export function rule_regex_matches(
  pattern: string,
  case_sensitive: boolean,
  text: string,
): boolean {
  const regex = compile_rule_regex(pattern, case_sensitive);

  return regex ? regex.test(text.normalize("NFC")) : false;
}

export function rule_regex_is_evaluable(pattern: string): boolean {
  if (!pattern || utf8_length(pattern) > MAX_RULE_REGEX_BYTES) return true;
  if (SERVER_UNSUPPORTED_SYNTAX.test(pattern)) return true;

  return compile_rule_regex(pattern, false) !== null;
}
