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
const ZERO_WIDTH = /[\u00AD\u200B-\u200D\u2060\uFEFF]/g;
const ARABIC_MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g;
const ARABIC_ALEF_FORMS = /[\u0622\u0623\u0625\u0671]/g;
const ARABIC_ALEF_MAQSURA = /\u0649/g;
const DEVANAGARI_CHANDRABINDU = /\u0901/g;
const TURKISH_I_FORMS = /[I\u0130\u0131]/g;
const DOTTED_I_SEQUENCE = /i\u0307/g;
const WHITESPACE_RUN = /\s+/g;

export const ENGLISH_DELETE_ACCOUNT_PHRASES: readonly string[] = [
  "delete my account",
  "DELETE",
];

export function fold_confirm_phrase(value: string): string {
  return value
    .normalize("NFKC")
    .replace(ZERO_WIDTH, "")
    .replace(ARABIC_MARKS, "")
    .replace(ARABIC_ALEF_FORMS, "\u0627")
    .replace(ARABIC_ALEF_MAQSURA, "\u064A")
    .replace(DEVANAGARI_CHANDRABINDU, "\u0902")
    .replace(TURKISH_I_FORMS, "i")
    .toLowerCase()
    .replace(DOTTED_I_SEQUENCE, "i")
    .normalize("NFC")
    .replace(WHITESPACE_RUN, " ")
    .trim();
}

export function matches_confirm_phrase(
  input: string,
  accepted: readonly string[],
): boolean {
  const typed = fold_confirm_phrase(input);

  if (typed.length === 0) return false;

  return accepted.some(
    (phrase) =>
      phrase.trim().length > 0 && fold_confirm_phrase(phrase) === typed,
  );
}

export function matches_account_deletion_phrase(
  input: string,
  localized: readonly string[],
): boolean {
  return matches_confirm_phrase(input, [
    ...localized,
    ...ENGLISH_DELETE_ACCOUNT_PHRASES,
  ]);
}
