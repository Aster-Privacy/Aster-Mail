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

export const MAX_SUBJECT_LENGTH = 998;

export function subject_length(subject: string): number {
  return Array.from(subject).length;
}

const CONTROL_CHARACTER = /[\u0000-\u001f\u007f-\u009f]/;
const LINE_BREAK_RUN = /\s*[\u0000-\u001f\u007f-\u009f][\s\u0000-\u001f\u007f-\u009f]*/g;

export function fold_subject_line_breaks(subject: string): string {
  if (!CONTROL_CHARACTER.test(subject)) return subject;

  return subject.replace(LINE_BREAK_RUN, " ").trim();
}

export function with_sendable_subject<T extends { subject?: string }>(
  email: T,
): T {
  if (!email.subject) return email;

  const subject = clamp_subject(email.subject);

  return subject === email.subject ? email : { ...email, subject };
}

export function clamp_subject(raw_subject: string): string {
  const subject = fold_subject_line_breaks(raw_subject);
  const characters = Array.from(subject);

  if (characters.length <= MAX_SUBJECT_LENGTH) return subject;

  return characters.slice(0, MAX_SUBJECT_LENGTH).join("").trimEnd();
}

function escape_regex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function strip_reply_prefix(
  subject: string | null | undefined,
  reply_prefix: string,
): string {
  const trimmed = (subject ?? "").trim();
  const localized = reply_prefix.trim();

  if (!localized) return trimmed;

  const localized_pattern = `${escape_regex(localized)}|`;
  const strip_re = new RegExp(`^(?:(?:${localized_pattern}re:)\\s*)+`, "i");

  return trimmed.replace(strip_re, "").trim();
}

export function build_reply_subject(
  original_subject: string | null | undefined,
  reply_prefix: string,
): string {
  const base = strip_reply_prefix(original_subject, reply_prefix);

  if (!base) return "";

  const localized = reply_prefix.trim();

  if (!localized) return clamp_subject(base);

  return clamp_subject(`${localized} ${base}`);
}
