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
const PREFIX = "ASTER";
const GROUP_SIZE = 4;
const BODY_LENGTHS = [16, 12];
const MAX_BODY_LENGTH = 16;

function alphanumeric_of(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function group_body(body: string): string {
  const groups: string[] = [];

  for (let i = 0; i < body.length; i += GROUP_SIZE) {
    groups.push(body.slice(i, i + GROUP_SIZE));
  }

  return groups.join("-");
}

function body_of(alnum: string): string {
  return alnum.startsWith(PREFIX) ? alnum.slice(PREFIX.length) : alnum;
}

export function format_recovery_code_typing(raw: string): string {
  const alnum = alphanumeric_of(raw);

  if (!alnum) return "";

  if (alnum.length < PREFIX.length && PREFIX.startsWith(alnum)) {
    return alnum;
  }

  if (alnum.startsWith(PREFIX)) {
    const body = alnum.slice(PREFIX.length, PREFIX.length + MAX_BODY_LENGTH);

    return body ? `${PREFIX}-${group_body(body)}` : PREFIX;
  }

  return group_body(alnum.slice(0, MAX_BODY_LENGTH));
}

export function canonical_recovery_code(raw: string): string | null {
  const body = body_of(alphanumeric_of(raw));

  if (!BODY_LENGTHS.includes(body.length)) return null;

  return `${PREFIX}-${group_body(body)}`;
}

export function caret_after_format(
  raw: string,
  caret: number,
  formatted: string,
): number {
  const kept_before_caret = alphanumeric_of(raw.slice(0, caret)).length;

  if (kept_before_caret === 0) return 0;

  let seen = 0;

  for (let i = 0; i < formatted.length; i++) {
    if (/[A-Z0-9]/.test(formatted[i])) {
      seen += 1;
      if (seen === kept_before_caret) return i + 1;
    }
  }

  return formatted.length;
}
