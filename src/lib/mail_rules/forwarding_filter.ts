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
  ForwardingCondition,
  ForwardingRuleResponse,
  ForwardingScopePayload,
} from "@/services/api/auto_forward";

import {
  condition_from_wire,
  condition_to_wire,
  type Condition,
  type MatchMode,
} from "@/services/api/mail_rules";
import { AUTH_LABEL_KEY } from "@/components/mail_rules/condition_chip";
import { OPERATORS_BY_FIELD } from "@/components/mail_rules/dropdowns/operator_dropdown";
import { field_kind } from "@/components/mail_rules/field_kind";

export type ForwardingScope =
  | { kind: "all" }
  | { kind: "filter"; match_mode: MatchMode; conditions: Condition[] };

export type StoredForwardingScope =
  ForwardingScope | { kind: "unreadable" } | { kind: "newer" };

function normalized(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalized);
  if (value === null || typeof value !== "object") return value;

  return Object.fromEntries(
    Object.entries(value)
      .filter(([, entry]) => entry !== null && entry !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([key, entry]) => [key, normalized(entry)]),
  );
}

function is_known(condition: Condition): boolean {
  if (condition.type === "and" || condition.type === "or") {
    return condition.conditions.every(is_known);
  }
  if (condition.type === "not") return is_known(condition.condition);

  const kind = field_kind(condition.type);

  if (kind === "boolean") return true;
  if (kind === "auth") {
    return Object.prototype.hasOwnProperty.call(
      AUTH_LABEL_KEY,
      String((condition as { value: unknown }).value),
    );
  }
  const operator = (condition as { operator?: unknown }).operator;

  return OPERATORS_BY_FIELD(condition.type).some(
    (option) => option.value === operator,
  );
}

function strict_condition(wire: unknown): Condition | null {
  const condition = condition_from_wire(wire);

  if (!condition || !is_known(condition)) return null;

  const same =
    JSON.stringify(normalized(condition_to_wire(condition))) ===
    JSON.stringify(normalized(wire));

  return same ? condition : null;
}

function legacy_condition(condition: ForwardingCondition): unknown {
  return {
    field: condition.field,
    op: condition.operator === "equals" ? "is" : condition.operator,
    value: condition.value,
  };
}

function filter_scope(
  match_mode: unknown,
  wire: unknown,
): StoredForwardingScope {
  if (match_mode !== "all" && match_mode !== "any") return { kind: "newer" };
  if (!Array.isArray(wire) || wire.length === 0) return { kind: "newer" };

  const conditions: Condition[] = [];

  for (const entry of wire) {
    const condition = strict_condition(entry);

    if (!condition) return { kind: "newer" };
    conditions.push(condition);
  }

  return { kind: "filter", match_mode, conditions };
}

export type StoredForwardingScopeSource = Pick<
  ForwardingRuleResponse,
  "conditions" | "conditions_readable" | "filter" | "forward_all"
>;

export function stored_scope(
  rule: StoredForwardingScopeSource,
): StoredForwardingScope {
  if (rule.filter) {
    return filter_scope(rule.filter.match_mode, rule.filter.conditions);
  }
  if (rule.conditions_readable === false) return { kind: "unreadable" };
  if (rule.forward_all === true) return { kind: "all" };
  if (rule.filter === null || rule.forward_all === false) {
    return { kind: "unreadable" };
  }
  if (!Array.isArray(rule.conditions)) return { kind: "unreadable" };

  const narrowing = rule.conditions.filter((entry) => entry.field !== "all");

  if (narrowing.length === 0) return { kind: "all" };

  return filter_scope("all", narrowing.map(legacy_condition));
}

export function scope_to_payload(
  scope: ForwardingScope,
): ForwardingScopePayload {
  if (scope.kind === "all") return { forward_all: true };

  return {
    filter: {
      match_mode: scope.match_mode,
      conditions: scope.conditions.map(condition_to_wire),
    },
  };
}

export function is_same_scope(
  a: ForwardingScope,
  b: ForwardingScope,
): boolean {
  return (
    JSON.stringify(normalized(scope_to_payload(a))) ===
    JSON.stringify(normalized(scope_to_payload(b)))
  );
}

export function scope_was_saved(rule: ForwardingRuleResponse): boolean {
  return Boolean(rule.filter) || rule.forward_all === true;
}
