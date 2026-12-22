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
import type { LeafCondition } from "@/services/api/mail_rules";

import { MAX_RULE_REGEX_BYTES } from "@/lib/mail_rules/rule_regex";
import {
  SIEVE_LIMITS,
  SieveError,
  utf8_length,
  type SieveProblemCode,
} from "@/lib/sieve/types";

export type SieveMatchType = "is" | "contains" | "matches";
export type SieveComparator = "i;ascii-casemap" | "i;octet";
export type SieveAddressPart =
  "all" | "localpart" | "domain" | "user" | "detail";

export type AddressField = "from" | "to" | "cc" | "bcc" | "reply_to";

type TextTarget = { type: "header"; name: string } | { type: "body" };

type PatternPart =
  | { kind: "text"; text: string }
  | { kind: "run"; octets: number; open: boolean };

const REGEX_SYNTAX = /[\\^$.*+?()[\]{}|]/;
const NON_ASCII = /[^\0-\x7F]/;
const MAX_COUNTED_OCTETS = 5;
const TWO_OCTETS = "[\\x80-\\u07FF]";
const THREE_OCTETS = "[\\u0800-\\uFFFF]";
const FOUR_OCTETS = "[^\\x00-\\uFFFF]";
const ONE_OCTET: Record<string, string> = {
  ".": "[\\x00-\\x7F]",
  "[^+]": "[\\x00-*,-\\x7F]",
  "[^@]": "[\\x00-?A-\\x7F]",
};
const PLAIN_ADDRESS = /^[^\s,;<>@"]+@[^\s,;<>@"]+$/;
const PLAIN_DOMAIN = /^[^\s,;<>@"]+$/;

function any_text(): PatternPart {
  return { kind: "run", octets: 0, open: true };
}

function is_any(part: PatternPart | undefined): boolean {
  return part?.kind === "run" && part.open && part.octets === 0;
}

function count_open(parts: PatternPart[]): number {
  return parts.filter((part) => part.kind === "run" && part.open).length;
}

function exactly(octets: number, one: string): string {
  if (octets === 0) return "";
  const choices = [
    ONE_OCTET[one] + exactly(octets - 1, one),
    ...[TWO_OCTETS, THREE_OCTETS, FOUR_OCTETS]
      .slice(0, octets - 1)
      .map((wide, i) => wide + exactly(octets - i - 2, one)),
  ];

  return choices.length === 1 ? choices[0] : `(?:${choices.join("|")})`;
}

function at_least(octets: number, one: string): string {
  if (octets <= 0) return `${one}*`;
  if (octets === 1) return `${one}+`;
  const choices = [
    ONE_OCTET[one] + at_least(octets - 1, one),
    ...[TWO_OCTETS, THREE_OCTETS, FOUR_OCTETS].map(
      (wide, i) => wide + at_least(octets - i - 2, one),
    ),
  ];

  return `(?:${choices.join("|")})`;
}

function parse_pattern(match: SieveMatchType, key: string): PatternPart[] {
  if (match === "is") return key ? [{ kind: "text", text: key }] : [];
  if (match === "contains") {
    return key
      ? [any_text(), { kind: "text", text: key }, any_text()]
      : [any_text()];
  }
  const parts: PatternPart[] = [];
  const push_text = (text: string) => {
    const last = parts[parts.length - 1];

    if (last?.kind === "text") last.text += text;
    else parts.push({ kind: "text", text });
  };

  for (let i = 0; i < key.length; i++) {
    if (key[i] === "\\" && i + 1 < key.length) push_text(key[++i]);
    else if (key[i] !== "?" && key[i] !== "*") push_text(key[i]);
    else {
      let run = parts[parts.length - 1];

      if (run?.kind !== "run") {
        run = { kind: "run", octets: 0, open: false };
        parts.push(run);
      }
      if (key[i] === "*") run.open = true;
      else run.octets += 1;
    }
  }

  return parts;
}

function escape_text(text: string, fold_ascii: boolean): string {
  let out = "";

  for (const c of text) {
    if (fold_ascii && /[A-Za-z]/.test(c)) {
      out += `[${c.toLowerCase()}${c.toUpperCase()}]`;
    } else {
      out += REGEX_SYNTAX.test(c) ? `\\${c}` : c;
    }
  }

  return out;
}

export class PatternCompiler {
  private readonly case_sensitive: boolean;
  private readonly fold_ascii: boolean;
  private readonly parts: PatternPart[];

  constructor(
    match: SieveMatchType,
    key: string,
    comparator: SieveComparator,
    private readonly line: number,
  ) {
    const normalized = key.normalize("NFC");
    const has_non_ascii = NON_ASCII.test(normalized);

    this.parts = parse_pattern(match, normalized);
    const counted = Math.max(
      0,
      ...this.parts.map((part) => (part.kind === "run" ? part.octets : 0)),
    );
    const exact_case = has_non_ascii || counted > 0;

    if (counted > MAX_COUNTED_OCTETS) this.fail("pattern_too_complex");
    this.fold_ascii = exact_case && comparator === "i;ascii-casemap";
    this.case_sensitive = exact_case || comparator === "i;octet";
  }

  text_condition(target: TextTarget): LeafCondition {
    const shape = this.parts
      .map((part) => (is_any(part) ? "any" : part.kind))
      .join(" ");
    const operator = (
      {
        text: "is",
        "any text any": "contains",
        "text any": "starts_with",
        "any text": "ends_with",
      } as const
    )[shape];

    if (operator && !this.fold_ascii) {
      return this.text_leaf(target, operator, this.literal_text());
    }
    if (shape === "any") return this.text_leaf(target, "matches_regex", "^");
    const open_start = is_any(this.parts[0]);
    const open_end = is_any(this.parts[this.parts.length - 1]);
    const inner = this.parts.slice(
      open_start ? 1 : 0,
      open_end ? -1 : undefined,
    );

    const last = inner[inner.length - 1];
    const open_tail = last?.kind === "run" && last.open;

    this.check_cost(
      count_open(inner) + (open_start ? 1 : 0) - (open_tail ? 1 : 0),
      target.type === "body" ? 1 : SIEVE_LIMITS.wildcards,
    );

    return this.text_leaf(
      target,
      "matches_regex",
      this.regex(
        `${open_start ? "" : "^"}${this.source(inner, ".")}${open_end ? "" : "$"}`,
      ),
    );
  }

  address_condition(
    field: AddressField,
    part: SieveAddressPart,
  ): LeafCondition | null {
    const { parts } = this;

    if (parts.length === 0) {
      return part === "detail"
        ? this.address_leaf(field, "matches_regex", "^[^+]*\\+@[^@]*$")
        : null;
    }
    const only_text = parts.length === 1 && parts[0].kind === "text";

    if (only_text && !this.fold_ascii) {
      const text = this.literal_text();

      if (part === "all" && PLAIN_ADDRESS.test(text)) {
        return this.address_leaf(field, "is", text);
      }
      if (part === "domain" && PLAIN_DOMAIN.test(text)) {
        return this.address_leaf(field, "is", `@${text}`);
      }
    }
    if (
      part === "user" &&
      parts.some((p) => p.kind === "text" && p.text.includes("+"))
    ) {
      return null;
    }
    if (
      part === "domain" &&
      parts.some((p) => p.kind === "text" && p.text.includes("@"))
    ) {
      return null;
    }
    this.check_cost(count_open(parts) - 1, SIEVE_LIMITS.wildcards);
    const only_any = parts.length === 1 && is_any(parts[0]);
    const body = this.source(
      parts,
      part === "user" ? "[^+]" : part === "domain" ? "[^@]" : ".",
    );
    const source = {
      all: only_any ? "." : `^${body}$`,
      localpart: only_any ? "@" : `^${body}@[^@]*$`,
      domain: only_any ? "@" : `@${body}$`,
      user: only_any ? "@" : `^${body}(?:\\+.*)?@[^@]*$`,
      detail: `^[^+]*\\+${body}@[^@]*$`,
    }[part];

    return this.address_leaf(field, "matches_regex", this.regex(source));
  }

  private literal_text(): string {
    return this.parts.map((p) => (p.kind === "text" ? p.text : "")).join("");
  }

  private source(parts: PatternPart[], one: string): string {
    return parts
      .map((part) =>
        part.kind === "text"
          ? escape_text(part.text, this.fold_ascii)
          : part.open
            ? at_least(part.octets, one)
            : exactly(part.octets, one),
      )
      .join("");
  }

  private regex(source: string): string {
    const pattern = /(?:^|[^\\])(?:\\\\)*\./.test(source)
      ? `(?s)${source}`
      : source;

    if (utf8_length(pattern) > MAX_RULE_REGEX_BYTES) {
      this.fail(
        this.parts.some((part) => part.kind === "run" && part.octets > 1)
          ? "pattern_too_complex"
          : "value_too_long",
      );
    }

    return pattern;
  }

  private check_cost(cost: number, allowed: number) {
    if (cost > allowed) this.fail("pattern_too_complex");
  }

  private fail(code: SieveProblemCode): never {
    throw new SieveError(code, this.line);
  }

  private text_leaf(
    target: TextTarget,
    operator: "is" | "contains" | "starts_with" | "ends_with" | "matches_regex",
    value: string,
  ): LeafCondition {
    return {
      ...target,
      operator,
      value,
      case_sensitive: this.case_sensitive,
    };
  }

  private address_leaf(
    type: AddressField,
    operator: "is" | "matches_regex",
    value: string,
  ): LeafCondition {
    return { type, operator, value, case_sensitive: this.case_sensitive };
  }
}

export function header_present(name: string): LeafCondition {
  return {
    type: "header",
    name,
    operator: "matches_regex",
    value: "^",
    case_sensitive: false,
  };
}
