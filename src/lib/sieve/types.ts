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
export type SieveProblemCode =
  | "script_too_large"
  | "invalid_character"
  | "unexpected_text"
  | "unclosed_string"
  | "unclosed_comment"
  | "missing_semicolon"
  | "unclosed_block"
  | "nesting_too_deep"
  | "string_too_long"
  | "list_too_long"
  | "invalid_number"
  | "require_not_first"
  | "extension_unsupported"
  | "extension_not_required"
  | "command_unsupported"
  | "test_unsupported"
  | "argument_unsupported"
  | "arguments_invalid"
  | "comparator_unsupported"
  | "header_name_invalid"
  | "address_header_unsupported"
  | "flag_unsupported"
  | "pattern_too_complex"
  | "value_too_long"
  | "folder_missing"
  | "folder_ambiguous"
  | "folder_is_label"
  | "folder_not_allowed"
  | "two_destinations"
  | "discards_everything"
  | "script_too_complex"
  | "too_many_rules";

export interface SieveProblem {
  code: SieveProblemCode;
  line: number;
  detail?: string;
}

export type SieveWarningCode =
  "flag_after_delivery" | "unreachable" | "no_effect";

export interface SieveWarning {
  code: SieveWarningCode;
  line: number;
}

export type SieveArgument =
  | { kind: "tag"; name: string; line: number }
  | { kind: "number"; value: number; line: number }
  | { kind: "strings"; values: string[]; is_list: boolean; line: number };

export interface SieveTest {
  name: string;
  line: number;
  arguments: SieveArgument[];
  tests: SieveTest[];
}

export interface SieveCommand extends SieveTest {
  block: SieveCommand[] | null;
}

export const SIEVE_LIMITS = {
  script_bytes: 32 * 1024,
  depth: 15,
  string_bytes: 1000,
  list_entries: 100,
  rules: 50,
  rule_nodes: 500,
  script_nodes: 4000,
  condition_depth: 32,
  level_conditions: 32,
  regex_conditions: 400,
  wildcards: 2,
  body_bytes: 480 * 1024,
} as const;

export class SieveError extends Error {
  readonly problem: SieveProblem;

  constructor(code: SieveProblemCode, line: number, detail?: string) {
    super(code);
    this.problem =
      detail === undefined ? { code, line } : { code, line, detail };
  }
}

export function utf8_length(value: string): number {
  return new TextEncoder().encode(value).length;
}
