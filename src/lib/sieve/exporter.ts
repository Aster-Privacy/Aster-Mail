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
import type { Condition, Rule } from "@/services/api/mail_rules";

import { SIEVE_LIMITS, utf8_length } from "./types";

export type SkippedRuleReason = "off" | "unsupported";

export interface SieveExport {
  source: string;
  exported_count: number;
  skipped: { name: string; reason: SkippedRuleReason }[];
}

type ExportableRule = Pick<
  Rule,
  "name" | "enabled" | "match_mode" | "conditions" | "actions"
>;

interface RuleEffect {
  flags: { flag: string; add: boolean }[];
  folder: string | null;
  trash: boolean;
}

interface KeyedCondition {
  operator: string;
  value: string;
  case_sensitive?: boolean;
}

const HEADER_NAME = /^[!-9;-~]+$/;
const MAX_SIZE = 2 ** 31 - 1;
const ADDRESS_HEADERS = {
  from: ["from"],
  to: ["to"],
  cc: ["cc"],
  any_recipient: ["to", "cc"],
};
const MAX_CASE_VARIANTS = 16;
const NEGATIVE_OPERATORS: Record<string, string> = {
  is_not: "is",
  does_not_contain: "contains",
  does_not_match_domain: "matches_domain",
};

class NoSieveForm extends Error {}

function quote(value: string): string {
  if (
    value.includes("\0") ||
    /\r(?!\n)|(?:^|[^\r])\n/.test(value) ||
    utf8_length(value) > SIEVE_LIMITS.string_bytes
  ) {
    throw new NoSieveForm();
  }

  return `"${value.replace(/["\\]/g, "\\$&")}"`;
}

function quote_list(values: string[]): string {
  const quoted = values.map(quote);

  return quoted.length === 1 ? quoted[0] : `[${quoted.join(", ")}]`;
}

function glob_literal(value: string): string {
  return value.replace(/[*?\\]/g, "\\$&");
}

function any_of(tests: string[]): string {
  return tests.length === 1 ? tests[0] : `anyof (${tests.join(", ")})`;
}

function for_each_chunk(
  values: string[],
  build: (list: string) => string,
): string[] {
  const out: string[] = [];

  for (let i = 0; i < values.length; i += SIEVE_LIMITS.list_entries) {
    out.push(build(quote_list(values.slice(i, i + SIEVE_LIMITS.list_entries))));
  }

  return out;
}

function case_variants(
  value: string,
  case_sensitive: boolean | undefined,
): string[] {
  const normalized = value.normalize("NFC");

  if (case_sensitive) return [normalized];
  let variants = [""];

  for (const char of normalized) {
    const lower = char.toLowerCase();
    const upper = lower.toUpperCase();
    const forms =
      lower > "\u007f" && upper !== lower && upper.toLowerCase() === lower
        ? [lower, upper]
        : [char.codePointAt(0)! > 0x7f ? lower : char];

    variants = variants.flatMap((start) => forms.map((form) => start + form));
    if (variants.length > MAX_CASE_VARIANTS) throw new NoSieveForm();
  }

  return variants;
}

function comparator(case_sensitive: boolean | undefined): string {
  return case_sensitive ? ' :comparator "i;octet"' : "";
}

function text_test(subject: string, condition: KeyedCondition): string {
  const suffix = comparator(condition.case_sensitive);
  const { operator, value } = condition;
  const positive = NEGATIVE_OPERATORS[operator];

  if (positive) {
    return `not ${text_test(subject, { ...condition, operator: positive })}`;
  }
  if (operator === "is_empty" || (operator === "is" && value === "")) {
    return `not header :matches ${subject} "?*"`;
  }
  if (value === "") throw new NoSieveForm();
  const keys = case_variants(value, condition.case_sensitive);

  switch (operator) {
    case "is":
      return `header :is${suffix} ${subject} ${quote_list(keys)}`;
    case "contains":
      return `header :contains${suffix} ${subject} ${quote_list(keys)}`;
    case "starts_with":
      return `header :matches${suffix} ${subject} ${quote_list(keys.map((key) => `${glob_literal(key)}*`))}`;
    case "ends_with":
      return `header :matches${suffix} ${subject} ${quote_list(keys.map((key) => `*${glob_literal(key)}`))}`;
    default:
      throw new NoSieveForm();
  }
}

function domain_keys(value: string): string[] {
  return value
    .split(/[,;\s]+/)
    .map((entry) => entry.replace(/^@/, "").replace(/^\*\./, ""))
    .filter(Boolean)
    .flatMap((entry) => case_variants(entry, false))
    .map(glob_literal)
    .flatMap((entry) => [entry, `*.${entry}`]);
}

function positive_address_test(
  headers: string[],
  { operator, value, case_sensitive }: KeyedCondition,
): string {
  const subject = quote_list(headers);
  const suffix = comparator(case_sensitive);

  if (operator === "matches_domain") {
    const keys = domain_keys(value);

    if (keys.length === 0) throw new NoSieveForm();

    return any_of(
      for_each_chunk(
        keys,
        (list) => `address :matches :domain ${subject} ${list}`,
      ),
    );
  }
  if (operator === "is") {
    const entries = value
      .split(/[,;]/)
      .map((entry) => entry.trim())
      .filter(Boolean)
      .flatMap((entry) => case_variants(entry, case_sensitive));

    if (entries.length === 0 || entries.includes("@")) throw new NoSieveForm();
    const domains = entries.filter((entry) => entry.startsWith("@"));

    return any_of([
      ...for_each_chunk(
        entries.filter((entry) => !entry.startsWith("@")),
        (list) => `address :is${suffix} ${subject} ${list}`,
      ),
      ...for_each_chunk(
        domains.map((entry) => entry.slice(1)),
        (list) => `address :is${suffix} :domain ${subject} ${list}`,
      ),
    ]);
  }
  if (value === "") throw new NoSieveForm();
  const keys = case_variants(value, case_sensitive);

  switch (operator) {
    case "contains":
      return `header :contains${suffix} ${subject} ${quote_list(keys)}`;
    case "starts_with":
      return `address :matches${suffix} ${subject} ${quote_list(keys.map((key) => `${glob_literal(key)}*`))}`;
    case "ends_with":
      return `address :matches${suffix} ${subject} ${quote_list(keys.map((key) => `*${glob_literal(key)}`))}`;
    default:
      throw new NoSieveForm();
  }
}

function address_test(
  field: keyof typeof ADDRESS_HEADERS | "reply_to",
  condition: KeyedCondition,
): string {
  const positive = NEGATIVE_OPERATORS[condition.operator];

  if (positive) {
    return `not ${address_test(field, { ...condition, operator: positive })}`;
  }
  if (field !== "reply_to") {
    return positive_address_test(ADDRESS_HEADERS[field], condition);
  }
  const direct = positive_address_test(["reply-to"], condition);
  const fallback = positive_address_test(ADDRESS_HEADERS.from, condition);

  return `anyof (${direct}, allof (not header :matches "reply-to" "?*", ${fallback}))`;
}

function condition_test(condition: Condition, required: Set<string>): string {
  switch (condition.type) {
    case "and":
    case "or":
      return group_test(
        condition.type === "and" ? "allof" : "anyof",
        condition.conditions,
        required,
      );
    case "not":
      return `not ${condition_test(condition.condition, required)}`;
    case "from":
    case "reply_to":
    case "to":
    case "cc":
    case "any_recipient":
      return address_test(condition.type, condition);
    case "subject":
      return text_test('"subject"', condition);
    case "list_id":
      return text_test('"list-id"', condition);
    case "header":
      if (!HEADER_NAME.test(condition.name)) throw new NoSieveForm();

      return text_test(quote(condition.name), condition);
    case "body": {
      const negative = condition.operator === "does_not_contain";

      if (
        (!negative && condition.operator !== "contains") ||
        condition.value === ""
      ) {
        throw new NoSieveForm();
      }
      required.add("body");

      return `${negative ? "not " : ""}body :contains${comparator(condition.case_sensitive)} :text ${quote_list(case_variants(condition.value, condition.case_sensitive))}`;
    }
    case "has_list_id":
      return `${condition.value ? "" : "not "}header :matches "list-id" "?*"`;
    case "total_size": {
      const { operator, value } = condition;

      if (!Number.isInteger(value) || value < 0 || value > MAX_SIZE) {
        throw new NoSieveForm();
      }
      if (operator === "equals") {
        return `not anyof (size :over ${value}, size :under ${value})`;
      }

      return `size ${operator === "greater_than" ? ":over" : ":under"} ${value}`;
    }
    default:
      throw new NoSieveForm();
  }
}

function group_test(
  kind: "allof" | "anyof",
  conditions: Condition[],
  required: Set<string>,
): string {
  if (conditions.length === 0) throw new NoSieveForm();
  const tests = conditions.map((inner) => condition_test(inner, required));

  return tests.length === 1 ? tests[0] : `${kind} (${tests.join(", ")})`;
}

function rule_effect(
  rule: ExportableRule,
  folder_name: (token: string) => string | null,
): RuleEffect {
  const effect: RuleEffect = { flags: [], folder: null, trash: false };

  for (const action of rule.actions) {
    switch (action.type) {
      case "move_to": {
        const name = action.folder_token
          ? folder_name(action.folder_token)
          : null;

        if (name === null) throw new NoSieveForm();
        effect.folder = name;
        break;
      }
      case "mark_as":
        effect.flags.push({ flag: "\\Seen", add: action.state === "read" });
        break;
      case "star":
        if (action.value) effect.flags.push({ flag: "\\Flagged", add: true });
        break;
      case "delete":
        effect.trash ||= action.value;
        break;
      default:
        throw new NoSieveForm();
    }
  }
  if (!effect.trash && effect.folder === null && effect.flags.length === 0) {
    throw new NoSieveForm();
  }

  return effect;
}

export function comment_text(name: string): string {
  return name
    .replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function export_rules_as_sieve(
  rules: ExportableRule[],
  folder_name: (token: string) => string | null,
): SieveExport {
  const skipped: SieveExport["skipped"] = [];
  const required = new Set<string>();
  const parts: { name: string; test: string; effect: RuleEffect }[] = [];

  for (const rule of rules) {
    if (!rule.enabled) {
      skipped.push({ name: rule.name, reason: "off" });
      continue;
    }
    try {
      const needed = new Set<string>();
      const effect = rule_effect(rule, folder_name);

      if (effect.folder !== null) quote(effect.folder);
      const test = group_test(
        rule.match_mode === "all" ? "allof" : "anyof",
        rule.conditions,
        needed,
      );

      needed.forEach((name) => required.add(name));
      parts.push({ name: comment_text(rule.name), test, effect });
    } catch (error) {
      if (!(error instanceof NoSieveForm)) throw error;
      skipped.push({ name: rule.name, reason: "unsupported" });
    }
  }
  if (parts.length === 0) return { source: "", exported_count: 0, skipped };

  const lines: string[] = [];

  for (const { name, test, effect } of parts) {
    if (effect.flags.length === 0) continue;
    required.add("imap4flags");
    lines.push(
      `# ${name}`,
      `if ${test} {`,
      ...effect.flags.map(
        ({ flag, add }) =>
          `  ${add ? "addflag" : "removeflag"} ${quote(flag)};`,
      ),
      "}",
      "",
    );
  }

  const last_first = [...parts].reverse();
  const destinations = [
    ...last_first
      .filter(({ effect }) => effect.trash)
      .map((part) => ({ ...part, folder: "Trash" })),
    ...last_first.flatMap((part) =>
      !part.effect.trash && part.effect.folder !== null
        ? [{ ...part, folder: part.effect.folder }]
        : [],
    ),
  ];

  destinations.forEach(({ name, test, folder }, index) => {
    const keeps = /^inbox$/i.test(folder);

    if (!keeps) required.add("fileinto");
    lines.push(
      `${index === 0 ? "if" : "} elsif"} ${test} {`,
      `  # ${name}`,
      keeps ? "  keep;" : `  fileinto ${quote(folder)};`,
    );
  });
  if (destinations.length > 0) lines.push("}", "");

  const header =
    required.size > 0
      ? [`require [${[...required].sort().map(quote).join(", ")}];`, ""]
      : [];

  return {
    source: [...header, ...lines].join("\r\n"),
    exported_count: parts.length,
    skipped,
  };
}
