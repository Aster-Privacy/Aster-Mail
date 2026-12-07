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
  Action,
  Condition,
  ConditionField,
  LeafCondition,
  Rule,
  RuleRun,
} from "@/services/api/mail_rules";
import type { use_i18n } from "@/lib/i18n/context";
import type { LocalApplyState } from "@/services/mail_rules_local_apply";
import type { AddableActionType } from "@/components/mail_rules/add_action_chip";

import {
  default_condition_for_field,
  field_kind,
} from "@/components/mail_rules/field_kind";
import { parse, serialize } from "@/lib/mail_rules/expression_parser";

export type EditorTab = "visual" | "expression";

export function has_nested_logic(conditions: Condition[]): boolean {
  return conditions.some(
    (c) => c.type === "and" || c.type === "or" || c.type === "not",
  );
}

export function flatten_leaves(conditions: Condition[]): LeafCondition[] {
  const out: LeafCondition[] = [];

  for (const c of conditions) {
    if (c.type === "and" || c.type === "or") {
      out.push(...flatten_leaves(c.conditions));
    } else if (c.type === "not") {
      out.push(...flatten_leaves([c.condition]));
    } else {
      out.push(c);
    }
  }

  return out;
}

export function conditions_as_root(
  conditions: Condition[],
  match_mode: Rule["match_mode"],
): Condition {
  if (conditions.length === 1) return conditions[0];

  return { type: match_mode === "any" ? "or" : "and", conditions };
}

export function stored_expression_matches_conditions(
  rule: Pick<Rule, "expression" | "conditions" | "match_mode">,
): boolean {
  if (!rule.expression) return false;
  const parsed = parse(rule.expression);

  if (!parsed.ok) return false;

  return (
    serialize(parsed.ast) ===
    serialize(conditions_as_root(rule.conditions, rule.match_mode))
  );
}

export const RULE_COLORS = [
  "#6366f1",
  "#ec4899",
  "#10b981",
  "#f59e0b",
  "#06b6d4",
  "#8b5cf6",
  "#ef4444",
  "#3b82f6",
];

export const ADDABLE_ACTION_TYPES: AddableActionType[] = [
  "move_to",
  "apply_labels",
  "mark_as",
  "star",
  "skip_inbox",
  "delete",
  "auto_reply",
  "pin",
  "snooze",
  "categorize",
  "notify",
];

export const UNAVAILABLE_ACTION_TYPES = new Set<AddableActionType>([
  "forward",
  "auto_reply",
]);

export const strip_unavailable_actions = (list: Action[]): Action[] =>
  list.filter(
    (a) => !UNAVAILABLE_ACTION_TYPES.has(a.type as AddableActionType),
  );

export const keep_unavailable_actions = (list: Action[]): Action[] =>
  list.filter((a) => UNAVAILABLE_ACTION_TYPES.has(a.type as AddableActionType));

export const ACTION_LABEL_KEYS: Record<
  AddableActionType,
  "mail_rules.action_move_to"
> = {
  move_to: "mail_rules.action_move_to",
  apply_labels: "mail_rules.action_apply_labels" as "mail_rules.action_move_to",
  mark_as: "mail_rules.action_mark_as" as "mail_rules.action_move_to",
  star: "mail_rules.action_star" as "mail_rules.action_move_to",
  skip_inbox: "mail_rules.action_skip_inbox" as "mail_rules.action_move_to",
  delete: "mail_rules.action_delete" as "mail_rules.action_move_to",
  forward: "mail_rules.action_forward" as "mail_rules.action_move_to",
  auto_reply: "mail_rules.action_auto_reply" as "mail_rules.action_move_to",
  pin: "mail_rules.action_pin" as "mail_rules.action_move_to",
  snooze: "mail_rules.action_snooze" as "mail_rules.action_move_to",
  categorize: "mail_rules.action_categorize" as "mail_rules.action_move_to",
  notify: "mail_rules.action_notify" as "mail_rules.action_move_to",
};

export function default_action_for_type(type: AddableActionType): Action {
  switch (type) {
    case "move_to":
      return { type: "move_to", folder_token: null };
    case "apply_labels":
      return { type: "apply_labels", label_tokens: [] };
    case "mark_as":
      return { type: "mark_as", state: "read" };
    case "star":
      return { type: "star", value: true };
    case "skip_inbox":
      return { type: "skip_inbox", value: true };
    case "delete":
      return { type: "delete", value: true };
    case "forward":
      return { type: "forward", to: "" };
    case "auto_reply":
      return { type: "auto_reply", template_id: "" };
    case "pin":
      return { type: "pin" };
    case "snooze":
      return { type: "snooze", until_iso8601: "" };
    case "categorize":
      return { type: "categorize", category: "primary" };
    case "notify":
      return { type: "notify", enabled: true };
  }
}

export function default_condition(field: ConditionField): Condition {
  return default_condition_for_field(field);
}

export function condition_has_value(c: Condition): boolean {
  if (c.type === "and" || c.type === "or") {
    return c.conditions.every(condition_has_value);
  }
  if (c.type === "not") {
    return condition_has_value(c.condition);
  }
  const k = field_kind(c.type);

  if (k === "boolean" || k === "auth") return true;
  if (c.type === "source") return c.values.length > 0;
  if (c.type === "header") {
    if (!c.name) return false;
  }
  if ("operator" in c && c.operator === "is_empty") return true;
  const v = (c as { value?: unknown }).value;

  if (typeof v === "string") return v.trim().length > 0;
  if (typeof v === "number") {
    if (Number.isNaN(v)) return false;
    if (k === "numeric_size" || k === "numeric_plain") return v !== 0;

    return true;
  }

  return v !== undefined && v !== null;
}

export function trim_address_values(c: Condition): Condition {
  if (c.type === "and" || c.type === "or") {
    return { ...c, conditions: c.conditions.map(trim_address_values) };
  }
  if (c.type === "not") {
    return { ...c, condition: trim_address_values(c.condition) };
  }
  if (field_kind(c.type) !== "address") return c;
  const v = (c as { value?: unknown }).value;

  if (typeof v !== "string" || v === v.trim()) return c;

  return { ...c, value: v.trim() } as Condition;
}

export function condition_ready_to_save(c: Condition): boolean {
  if (c.type === "and" || c.type === "or") {
    return c.conditions.every(condition_ready_to_save);
  }
  if (c.type === "not") {
    return condition_ready_to_save(c.condition);
  }
  const v = (c as { value?: unknown }).value;

  if (typeof v === "number") {
    if (Number.isNaN(v)) return false;

    return field_kind(c.type) === "numeric_size" ? v > 0 : true;
  }

  return condition_has_value(c);
}

export function has_any_action_value(actions: Action[]): boolean {
  return actions.some((a) => {
    switch (a.type) {
      case "move_to":
        return a.folder_token !== null;
      case "apply_labels":
        return a.label_tokens.length > 0;
      case "mark_as":
        return true;
      case "star":
      case "skip_inbox":
      case "delete":
        return a.value;
      case "forward":
        return !!a.to;
      case "auto_reply":
        return !!a.template_id;
      case "pin":
        return true;
      case "snooze":
        return !!a.until_iso8601;
      case "categorize":
        return true;
      case "notify":
        return true;
      default:
        return false;
    }
  });
}

export function rule_run_status_label(
  run: RuleRun,
  t: ReturnType<typeof use_i18n>["t"],
  options: { encrypted_checked_locally?: boolean } = {},
): string {
  if (run.status === "pending") {
    return t("mail_rules.apply_to_existing_queued");
  }
  if (run.status === "running") {
    return run.total_estimate
      ? t("mail_rules.apply_to_existing_progress_total", {
          scanned: run.scanned,
          total: run.total_estimate,
          applied: run.applied,
        })
      : t("mail_rules.apply_to_existing_progress", {
          scanned: run.scanned,
          applied: run.applied,
        });
  }
  const encrypted = options.encrypted_checked_locally
    ? 0
    : run.skipped_encrypted;

  if (run.status === "completed") {
    return encrypted > 0
      ? t("mail_rules.apply_to_existing_done_encrypted", {
          scanned: run.scanned,
          applied: run.applied,
          count: encrypted,
        })
      : t("mail_rules.apply_to_existing_done", {
          scanned: run.scanned,
          applied: run.applied,
        });
  }
  if (run.status === "canceled") {
    return encrypted > 0
      ? t("mail_rules.apply_to_existing_canceled_encrypted", {
          applied: run.applied,
          count: encrypted,
        })
      : t("mail_rules.apply_to_existing_canceled", {
          applied: run.applied,
          count: run.applied,
        });
  }

  return t("mail_rules.apply_to_existing_error");
}

export function local_apply_status_lines(
  state: LocalApplyState | null,
  t: ReturnType<typeof use_i18n>["t"],
): string[] {
  if (!state) return [];
  if (state.status === "unsupported") {
    return [t("mail_rules.local_apply_unsupported")];
  }
  const counts = {
    checked: state.checked,
    total: state.total ?? state.checked,
    applied: state.applied,
  };
  const lines: string[] = [];

  if (state.status === "running") {
    lines.push(t("mail_rules.local_apply_running", counts));
  } else if (state.status === "canceled") {
    lines.push(t("mail_rules.local_apply_stopped", counts));
  } else {
    lines.push(t("mail_rules.local_apply_done", counts));
  }
  if (state.unreadable > 0) {
    lines.push(
      t("mail_rules.local_apply_unreadable", {
        unreadable: state.unreadable,
      }),
    );
  }
  if (state.status === "failed") lines.push(t("mail_rules.local_apply_failed"));

  return lines;
}
