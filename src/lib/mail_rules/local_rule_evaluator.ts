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
import type {
  AuthResultValue,
  Condition,
  MatchMode,
} from "@/services/api/mail_rules";

import {
  normalize_envelope_from,
  normalize_envelope_recipients,
} from "@/services/crypto/envelope_normalize";
import {
  any_address_matches,
  address_matches,
  extract_addr_spec,
  fold_case,
  text_matches,
} from "@/lib/mail_rules/address_match";
import {
  collect_header_values,
  collect_reply_to,
  header_first,
  header_values,
  header_values_match,
  type HeaderEntry,
  type HeaderValues,
} from "@/lib/mail_rules/message_headers";
import {
  rule_regex_is_evaluable,
  rule_regex_matches,
} from "@/lib/mail_rules/rule_regex";
import { SOURCE_ASTER_VALUE } from "@/services/external_sources";
import { strip_html_tags } from "@/lib/html_sanitizer";
import { is_ratchet_body_text } from "@/services/crypto/ratchet_types";
import { ASTER_SUBJECT_BUNDLE_MARKER } from "@/utils/email_crypto";
import { is_unreadable_body } from "@/utils/undecryptable_body";

const SECONDS_PER_DAY = 86_400;

const FORWARD_SUBJECT_PREFIXES = [
  "fwd:",
  "fw:",
  "forward:",
  "wg:",
  "tr:",
  "rv:",
  "enc:",
  "doorst:",
  "vl:",
  "vb:",
  "ilt:",
  "pd:",
  "inoltro:",
  "转发:",
  "轉寄:",
  "転送:",
  "전달:",
];

const CALENDAR_EXTENSIONS = [".ics", ".ical", ".ifb"];

type ConditionTypes = ReadonlySet<Condition["type"]>;

const ATTACHMENT_NAME_CONDITIONS: ConditionTypes = new Set([
  "attachment_name",
  "has_calendar_invite",
]);

const PGP_CONDITIONS: ConditionTypes = new Set([
  "body",
  "reply_to",
  "to",
  "cc",
  "any_recipient",
  "recipient_count",
]);

const SEALED_CONDITIONS: ConditionTypes = new Set([
  ...PGP_CONDITIONS,
  "subject",
  "is_forward",
]);

const PGP_MESSAGE_START = /(?:^[ \t]*|>)-----BEGIN PGP MESSAGE-----/m;

export type LocalAuthResult = Exclude<AuthResultValue, "missing">;

export interface LocalRuleInput {
  from: string;
  reply_to: string[];
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body_text: string;
  headers: HeaderValues;
  has_attachment: boolean;
  attachment_names: string[] | null;
  attachment_sizes: number[];
  total_size: number;
  spam_score: number | null;
  date_received_ms: number | null;
  dkim_result: LocalAuthResult | null;
  spf_result: LocalAuthResult | null;
  dmarc_result: LocalAuthResult | null;
  source_id: string | null;
  unread_conditions?: ConditionTypes;
}

export interface LocalRuleShape {
  match_mode: MatchMode;
  conditions: Condition[];
}

export interface LocalItemMeta {
  has_attachments?: boolean;
  size_bytes?: number | null;
  spam_score?: number | null;
  message_ts?: string | null;
  spf_result?: string | null;
  dkim_result?: string | null;
  dmarc_result?: string | null;
  source_id?: string | null;
  attachment_sizes?: number[];
}

export function condition_supports_local_evaluation(
  condition: Condition,
): boolean {
  switch (condition.type) {
    case "and":
    case "or":
      return condition.conditions.every(condition_supports_local_evaluation);
    case "not":
      return condition_supports_local_evaluation(condition.condition);
    case "from":
    case "reply_to":
    case "to":
    case "cc":
    case "bcc":
    case "any_recipient":
    case "subject":
    case "body":
    case "header":
    case "list_id":
    case "attachment_name":
      return (
        condition.operator !== "matches_regex" ||
        rule_regex_is_evaluable(condition.value)
      );
    case "has_attachment":
    case "has_list_id":
    case "is_reply":
    case "is_forward":
    case "is_auto_submitted":
    case "has_calendar_invite":
    case "attachment_size":
    case "total_size":
    case "recipient_count":
    case "spam_score":
    case "date_received":
    case "dkim_result":
    case "spf_result":
    case "dmarc_result":
    case "source":
      return true;
    default:
      return false;
  }
}

function condition_uses(condition: Condition, types: ConditionTypes): boolean {
  switch (condition.type) {
    case "and":
    case "or":
      return condition.conditions.some((c) => condition_uses(c, types));
    case "not":
      return condition_uses(condition.condition, types);
    case "header":
      return (
        types.has("reply_to") &&
        condition.name.trim().toLowerCase() === "reply-to"
      );
    default:
      return types.has(condition.type);
  }
}

export function local_input_is_complete(
  rule: LocalRuleShape,
  input: LocalRuleInput,
): boolean {
  const uses = (types: ConditionTypes) =>
    rule.conditions.some((c) => condition_uses(c, types));

  if (input.unread_conditions && uses(input.unread_conditions)) return false;

  return input.attachment_names !== null || !uses(ATTACHMENT_NAME_CONDITIONS);
}

export function rule_supports_local_evaluation(rule: LocalRuleShape): boolean {
  return (
    rule.conditions.length > 0 &&
    rule.conditions.every(condition_supports_local_evaluation)
  );
}

function attachment_name_matches(
  name: string,
  operator: "contains" | "ends_with" | "matches_regex",
  value: string,
  case_sensitive: boolean,
): boolean {
  if (operator === "matches_regex") {
    return rule_regex_matches(value, case_sensitive, name);
  }
  const needle = fold_case(value, case_sensitive);

  if (!needle) return false;
  const haystack = fold_case(name, case_sensitive);

  return operator === "contains"
    ? haystack.includes(needle)
    : haystack.endsWith(needle);
}

function integer_matches(
  actual: number,
  operator: "greater_than" | "less_than" | "equals",
  value: number,
): boolean {
  if (operator === "greater_than") return actual > value;
  if (operator === "less_than") return actual < value;

  return actual === value;
}

function float_matches(
  actual: number,
  operator: "greater_than" | "less_than" | "equals",
  value: number,
): boolean {
  if (operator === "greater_than") return actual > value;
  if (operator === "less_than") return actual < value;
  const tolerance = Math.max(
    Math.max(Math.abs(actual), Math.abs(value)) * 1e-6,
    1e-6,
  );

  return Math.abs(actual - value) <= tolerance;
}

function date_matches(
  received_ms: number,
  operator: "older_than_days" | "newer_than_days",
  days: number,
  now_ms: number,
): boolean {
  if (days < 0) return false;
  const age_secs = Math.trunc((now_ms - received_ms) / 1000);
  const threshold = days * SECONDS_PER_DAY;

  return operator === "older_than_days"
    ? age_secs > threshold
    : age_secs < threshold;
}

export function is_forward_subject(subject: string): boolean {
  const trimmed = subject.trimStart();

  if (!trimmed) return false;
  const head = Array.from(trimmed).slice(0, 10).join("").toLowerCase();

  return FORWARD_SUBJECT_PREFIXES.some((prefix) => head.startsWith(prefix));
}

function has_calendar_invite(input: LocalRuleInput): boolean {
  if (
    header_first(input.headers, "content-type")
      .toLowerCase()
      .includes("text/calendar")
  ) {
    return true;
  }

  return (input.attachment_names ?? []).some((name) => {
    const lower = name.toLowerCase();

    return CALENDAR_EXTENSIONS.some((ext) => lower.endsWith(ext));
  });
}

function auth_matches(
  actual: LocalAuthResult | null,
  value: AuthResultValue,
): boolean {
  if (actual === null) return value === "missing";

  return actual === value;
}

function source_matches(values: string[], source_id: string | null): boolean {
  if (source_id === null) return values.includes(SOURCE_ASTER_VALUE);
  const wanted = source_id.toLowerCase();

  return values.some((value) => value.toLowerCase() === wanted);
}

function unique_recipient_count(input: LocalRuleInput): number {
  const unique = new Set<string>();

  for (const address of [...input.to, ...input.cc, ...input.bcc]) {
    unique.add(extract_addr_spec(address).toLowerCase());
  }

  return unique.size;
}

export function local_condition_matches(
  condition: Condition,
  input: LocalRuleInput,
  now_ms: number = Date.now(),
): boolean {
  switch (condition.type) {
    case "and":
      return condition.conditions.every((c) =>
        local_condition_matches(c, input, now_ms),
      );
    case "or":
      return condition.conditions.some((c) =>
        local_condition_matches(c, input, now_ms),
      );
    case "not":
      return !local_condition_matches(condition.condition, input, now_ms);
    case "from":
      return address_matches(
        input.from,
        condition.operator,
        condition.value,
        condition.case_sensitive ?? false,
      );
    case "reply_to":
    case "to":
    case "cc":
    case "bcc":
    case "any_recipient": {
      const addresses =
        condition.type === "any_recipient"
          ? [...input.to, ...input.cc, ...input.bcc]
          : input[condition.type];

      return any_address_matches(
        addresses,
        condition.operator,
        condition.value,
        condition.case_sensitive ?? false,
      );
    }
    case "subject":
    case "body":
      return text_matches(
        condition.type === "subject" ? input.subject : input.body_text,
        condition.operator,
        condition.value,
        condition.case_sensitive ?? false,
      );
    case "list_id":
    case "header":
      return header_values_match(
        header_values(
          input.headers,
          condition.type === "header" ? condition.name : "list-id",
        ),
        condition.operator,
        condition.value,
        condition.case_sensitive ?? false,
      );
    case "attachment_name": {
      const operator = condition.operator;
      const case_sensitive = condition.case_sensitive ?? false;

      return (input.attachment_names ?? []).some((name) =>
        attachment_name_matches(
          name,
          operator,
          condition.value,
          case_sensitive,
        ),
      );
    }
    case "has_attachment":
      return input.has_attachment === condition.value;
    case "has_list_id":
      return (
        header_first(input.headers, "list-id").trim().length > 0 ===
        condition.value
      );
    case "is_reply": {
      const present =
        header_first(input.headers, "in-reply-to").trim().length > 0 ||
        header_first(input.headers, "references").trim().length > 0;

      return present === condition.value;
    }
    case "is_forward":
      return is_forward_subject(input.subject) === condition.value;
    case "is_auto_submitted": {
      const value = header_first(input.headers, "auto-submitted")
        .trim()
        .toLowerCase();

      return (value.length > 0 && value !== "no") === condition.value;
    }
    case "has_calendar_invite":
      return has_calendar_invite(input) === condition.value;
    case "attachment_size": {
      if (condition.operator === "equals") {
        return input.attachment_sizes.some((size) => size === condition.value);
      }
      if (input.attachment_sizes.length === 0) return false;

      return integer_matches(
        Math.max(...input.attachment_sizes),
        condition.operator,
        condition.value,
      );
    }
    case "total_size":
      return integer_matches(
        input.total_size,
        condition.operator,
        condition.value,
      );
    case "recipient_count":
      return integer_matches(
        unique_recipient_count(input),
        condition.operator,
        condition.value,
      );
    case "spam_score":
      return input.spam_score === null
        ? false
        : float_matches(input.spam_score, condition.operator, condition.value);
    case "date_received":
      return input.date_received_ms === null
        ? false
        : date_matches(
            input.date_received_ms,
            condition.operator,
            condition.value,
            now_ms,
          );
    case "dkim_result":
      return auth_matches(input.dkim_result, condition.value);
    case "spf_result":
      return auth_matches(input.spf_result, condition.value);
    case "dmarc_result":
      return auth_matches(input.dmarc_result, condition.value);
    case "source": {
      const matched = source_matches(condition.values, input.source_id);

      return condition.operator === "is_not" ? !matched : matched;
    }
    default:
      return false;
  }
}

export function evaluate_rule_locally(
  rule: LocalRuleShape,
  input: LocalRuleInput,
  now_ms: number = Date.now(),
): boolean {
  if (rule.conditions.length === 0) return false;
  if (rule.match_mode === "any") {
    return rule.conditions.some((c) =>
      local_condition_matches(c, input, now_ms),
    );
  }

  return rule.conditions.every((c) =>
    local_condition_matches(c, input, now_ms),
  );
}

function envelope_string(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function envelope_html_text(envelope: Record<string, unknown>): string {
  const html =
    envelope_string(envelope.body_html) || envelope_string(envelope.html_body);

  return html && !is_ratchet_body_text(html) ? strip_html_tags(html) : "";
}

export function is_sealed_body(body: string): boolean {
  return (
    is_ratchet_body_text(body) ||
    is_unreadable_body(body) ||
    body.includes(ASTER_SUBJECT_BUNDLE_MARKER)
  );
}

function unread_conditions(
  envelope: Record<string, unknown>,
): ConditionTypes | undefined {
  const bodies = [
    envelope.body_text,
    envelope.text_body,
    envelope.body_html,
    envelope.html_body,
  ].map(envelope_string);

  if (bodies.some(is_sealed_body)) return SEALED_CONDITIONS;
  if (!bodies.some((body) => PGP_MESSAGE_START.test(body))) return undefined;

  return envelope.subject ? PGP_CONDITIONS : SEALED_CONDITIONS;
}

function recipient_addresses(value: unknown): string[] {
  const list = Array.isArray(value) ? value : value ? [value] : [];

  return normalize_envelope_recipients(list)
    .map((r) => r.email.trim())
    .filter((email) => email.length > 0);
}

interface EnvelopeAttachments {
  names: string[] | null;
  sizes: number[];
}

function envelope_attachments(
  envelope: Record<string, unknown>,
  has_attachments: boolean,
  fallback_sizes: number[],
): EnvelopeAttachments {
  const listed = [envelope.attachments, envelope.attachment_keys].find(
    (value) => Array.isArray(value) && value.length > 0,
  ) as unknown[] | undefined;

  if (!listed) {
    return {
      names: has_attachments ? null : [],
      sizes: has_attachments ? fallback_sizes : [],
    };
  }
  const names: string[] = [];
  const sizes: number[] = [];
  let names_known = true;

  for (const entry of listed) {
    const record =
      entry && typeof entry === "object"
        ? (entry as Record<string, unknown>)
        : {};
    const name =
      envelope_string(record.name) || envelope_string(record.filename);
    const raw_size = record.size ?? record.size_bytes;
    const size =
      typeof raw_size === "number" && Number.isInteger(raw_size) ? raw_size : 0;

    if (!name) names_known = false;
    if (name || size > 0) {
      names.push(name);
      sizes.push(size);
    }
  }

  return {
    names: names_known ? names : null,
    sizes: sizes.length > 0 ? sizes : has_attachments ? fallback_sizes : [],
  };
}

function parse_auth_result(
  value: string | null | undefined,
): LocalAuthResult | null {
  switch ((value ?? "").toLowerCase()) {
    case "pass":
      return "pass";
    case "fail":
    case "temperror":
    case "temp_error":
    case "permerror":
    case "perm_error":
      return "fail";
    case "none":
      return "none";
    default:
      return null;
  }
}

const RFC2822_DATE_SHAPE =
  /^(?:[A-Za-z]{3},\s*)?\d{1,2}\s+[A-Za-z]{3}\s+\d{2,4}\s+\d{1,2}:\d{2}/;

function parse_header_date_ms(value: string): number | null {
  const trimmed = value.trim();

  if (!RFC2822_DATE_SHAPE.test(trimmed)) return null;
  const parsed = Date.parse(trimmed);

  return Number.isNaN(parsed) ? null : parsed;
}

function parse_timestamp_ms(value: string | null | undefined): number | null {
  if (!value) return null;
  const parsed = Date.parse(value);

  return Number.isNaN(parsed) ? null : parsed;
}

export function local_input_from_envelope(
  envelope: Record<string, unknown>,
  item: LocalItemMeta,
): LocalRuleInput {
  const from_entry =
    normalize_envelope_from(envelope.from) ??
    normalize_envelope_from(envelope.from_email);
  const from = from_entry?.email?.trim() ?? "";

  const raw_headers: HeaderEntry[] = Array.isArray(envelope.raw_headers)
    ? envelope.raw_headers.map((header) => [
        envelope_string(header?.name),
        envelope_string(header?.value),
      ])
    : [];
  const headers = collect_header_values(raw_headers);
  const reply_to = collect_reply_to(raw_headers, from);

  const has_attachment = item.has_attachments ?? false;
  const attachments = envelope_attachments(
    envelope,
    has_attachment,
    item.attachment_sizes ?? [],
  );

  return {
    from,
    reply_to,
    to: recipient_addresses(envelope.to),
    cc: recipient_addresses(envelope.cc),
    bcc: recipient_addresses(envelope.bcc),
    subject: envelope_string(envelope.subject),
    body_text:
      envelope_string(envelope.body_text) ||
      envelope_string(envelope.text_body) ||
      envelope_html_text(envelope),
    headers,
    has_attachment,
    attachment_names: attachments.names,
    attachment_sizes: attachments.sizes,
    total_size: item.size_bytes ?? 0,
    spam_score: typeof item.spam_score === "number" ? item.spam_score : null,
    date_received_ms:
      parse_header_date_ms(header_first(headers, "date")) ??
      parse_timestamp_ms(item.message_ts),
    dkim_result: parse_auth_result(item.dkim_result),
    spf_result: parse_auth_result(item.spf_result),
    dmarc_result: parse_auth_result(item.dmarc_result),
    source_id: item.source_id ?? null,
    unread_conditions: unread_conditions(envelope),
  };
}
