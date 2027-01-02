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
export interface AddressCandidate {
  local_part: string;
  domain: string;
}

const BLOCKED_FRAGMENTS = [
  "fuck",
  "shit",
  "cunt",
  "nigg",
  "rape",
  "nazi",
  "porn",
  "whore",
  "slut",
  "faggot",
];

const ALIAS_PURPOSES = ["shop", "news", "signup"];
const MIN_LOCAL_LENGTH = 3;
const MAX_LOCAL_LENGTH = 40;

const bare = (value: string) => value.replace(/\./g, "");

export function name_words(input: string): string[] {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

export function has_valid_length(local_part: string): boolean {
  const { length } = bare(local_part);

  return length >= MIN_LOCAL_LENGTH && length <= MAX_LOCAL_LENGTH;
}

export function is_too_short(local_part: string): boolean {
  const { length } = bare(local_part);

  return local_part.length > 0 && length < MIN_LOCAL_LENGTH;
}

export function is_allowed_local_part(local_part: string): boolean {
  const compact = bare(local_part);

  return (
    has_valid_length(local_part) &&
    !BLOCKED_FRAGMENTS.some((fragment) => compact.includes(fragment))
  );
}

export function display_name_from_address(local_part: string): string {
  return name_words(local_part)
    .map((word) => word.replace(/\d+/g, ""))
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

export function address_candidates(
  typed: string,
  display_name: string,
  domain: string,
  domains: readonly string[],
): AddressCandidate[] {
  const typed_words = name_words(typed);
  const words = name_words(display_name).length
    ? name_words(display_name)
    : typed_words;

  if (!typed_words.length) return [];
  const first = words[0];
  const last = words.length > 1 ? words[words.length - 1] : "";
  const joined = typed_words.join(".");
  const names = last
    ? [`${first}.${last}`, `${first}${last[0]}`, `${first[0]}${last}`]
    : [];
  const candidates: AddressCandidate[] = [
    ...names.map((local_part) => ({ local_part, domain })),
    ...domains
      .filter((other) => other !== domain)
      .map((other) => ({ local_part: joined, domain: other })),
    ...[1, 2, 3].map((digit) => ({ local_part: `${joined}${digit}`, domain })),
  ];
  const seen = new Set([`${bare(joined)}@${domain}`]);

  return candidates.filter((candidate) => {
    const key = `${bare(candidate.local_part)}@${candidate.domain}`;

    if (seen.has(key) || !is_allowed_local_part(candidate.local_part)) {
      return false;
    }
    seen.add(key);

    return true;
  });
}

export function alias_candidates(name: string): string[][] {
  const words = name_words(name);

  if (words.length === 0) return [];
  const first = words[0];
  const last = words.length > 1 ? words[words.length - 1] : "";
  const stems = last
    ? [first, `${first}${last[0]}`, `${first}.${last}`]
    : [first, `my.${first}`];

  return ALIAS_PURPOSES.map((purpose) =>
    stems.map((stem) => `${stem}.${purpose}`).filter(is_allowed_local_part),
  );
}
