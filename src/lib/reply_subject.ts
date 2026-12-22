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

const REPLY_PREFIXES =
  "(?:re|aw|antw|sv|odp|rép\\.?|رد|回复|回覆|答复)\\s*[:：]";

export function strip_reply_prefix(
  subject: string | null | undefined,
  reply_prefix: string,
): string {
  const trimmed = (subject ?? "").trim();
  const localized = reply_prefix.trim();

  if (!localized) return trimmed;

  const strip_re = new RegExp(
    `^(?:(?:${escape_regex(localized)}|${REPLY_PREFIXES})\\s*)+`,
    "i",
  );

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

export function resolve_subject_override(
  edited_subject: string | null | undefined,
  default_subject: string,
): string | null {
  if (edited_subject === null || edited_subject === undefined) return null;

  const subject = clamp_subject(edited_subject).trim();

  return subject === default_subject ? null : subject;
}

export function restore_subject_override(
  saved_subject: string | null | undefined,
  original_subject: string,
  reply_prefix: string,
): string | null {
  const default_subject = build_reply_subject(original_subject, reply_prefix);
  const override = resolve_subject_override(saved_subject, default_subject);

  if (!override) return override;

  const has_prefix = strip_reply_prefix(override, reply_prefix) !== override;

  return has_prefix &&
    build_reply_subject(override, reply_prefix) === default_subject
    ? null
    : override;
}
