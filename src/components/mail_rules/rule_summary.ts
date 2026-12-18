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
import type { TranslationKey } from "@/lib/i18n/types";
import type {
  Action,
  AuthResultValue,
  Condition,
  LeafCondition,
  MatchMode,
} from "@/services/api/mail_rules";
import type { DecryptedFolder } from "@/hooks/use_folders";

import { field_kind } from "./field_kind";
import { get_field_label_key } from "./dropdowns/field_dropdown";
import {
  get_operator_label_key,
  type AnyOperator,
} from "./dropdowns/operator_dropdown";
import { pick_unit_for_bytes } from "./dropdowns/value_dropdown";
import { AUTH_LABEL_KEY } from "./condition_chip";
import { rule_folder_name } from "./rule_folders";

import { rule_category_label_key } from "@/data/category_catalog";
import { format_number } from "@/lib/utils";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

export interface RuleSummaryContext {
  t: Translate;
  folders: DecryptedFolder[];
  tags: { tag_token: string; name: string }[];
  source_label?: (value: string) => string;
}

const UNIT_LABEL_KEYS: Record<string, TranslationKey> = {
  B: "mail_rules.value_unit_bytes",
  KB: "mail_rules.value_unit_kb",
  MB: "mail_rules.value_unit_mb",
  GB: "mail_rules.value_unit_gb",
};

function quoted(value: string, ctx: RuleSummaryContext): string {
  return ctx.t("mail_rules.summary_quoted", { value });
}

function leaf_summary(c: LeafCondition, ctx: RuleSummaryContext): string {
  const { t } = ctx;
  const field = t(get_field_label_key(c.type));
  const kind = field_kind(c.type);

  if (kind === "boolean") {
    return (c as { value: boolean }).value
      ? field
      : t("mail_rules.summary_bool_no", { field });
  }
  if (kind === "auth") {
    const value = (c as { value: AuthResultValue }).value;

    return t("mail_rules.summary_condition", {
      field,
      operator: t("mail_rules.op_is"),
      value: t(AUTH_LABEL_KEY[value] ?? "mail_rules.auth_pass"),
    });
  }
  if (c.type === "date_received") {
    const count = Number(c.value) || 0;

    return t(
      c.operator === "older_than_days"
        ? "mail_rules.summary_older_than_days"
        : "mail_rules.summary_newer_than_days",
      { count, formatted: format_number(count) },
    );
  }
  if (c.type === "source") {
    const label = ctx.source_label ?? ((v: string) => v);
    const values = c.values.map(label).join(", ");

    return t("mail_rules.summary_condition", {
      field,
      operator: t(get_operator_label_key(c.type, c.operator)),
      value: values || t("mail_rules.summary_missing_value"),
    });
  }

  const raw_operator = (c as { operator?: string }).operator;
  const operator = t(
    get_operator_label_key(c.type, raw_operator as AnyOperator),
  );
  const subject =
    c.type === "header" && c.name
      ? t("mail_rules.summary_header_field", { field, name: c.name })
      : field;

  if (raw_operator === "is_empty") {
    return t("mail_rules.summary_condition_no_value", {
      field: subject,
      operator,
    });
  }

  let value: string;
  const raw_value = (c as { value?: unknown }).value;

  if (kind === "numeric_size") {
    const bytes = Number(raw_value) || 0;
    const { unit, display } = pick_unit_for_bytes(bytes);

    value = `${format_number(display)} ${t(UNIT_LABEL_KEYS[unit])}`;
  } else if (kind === "numeric_plain") {
    value = format_number(Number(raw_value) || 0);
  } else {
    const raw = String(raw_value ?? "").trim();

    value = raw ? quoted(raw, ctx) : t("mail_rules.summary_missing_value");
  }

  return t("mail_rules.summary_condition", {
    field: subject,
    operator,
    value,
  });
}

export function summarize_condition(
  condition: Condition,
  ctx: RuleSummaryContext,
): string {
  if (condition.type === "and" || condition.type === "or") {
    const parts = condition.conditions.map((c) => summarize_condition(c, ctx));
    const joiner =
      condition.type === "and"
        ? ctx.t("mail_rules.summary_and")
        : ctx.t("mail_rules.summary_or");

    return `(${parts.join(` ${joiner} `)})`;
  }
  if (condition.type === "not") {
    return ctx.t("mail_rules.summary_not", {
      condition: summarize_condition(condition.condition, ctx),
    });
  }

  return leaf_summary(condition, ctx);
}

export function summarize_conditions(
  conditions: Condition[],
  match_mode: MatchMode,
  ctx: RuleSummaryContext,
): string {
  if (conditions.length === 0) return ctx.t("mail_rules.summary_no_conditions");
  const joiner =
    match_mode === "all"
      ? ctx.t("mail_rules.summary_and")
      : ctx.t("mail_rules.summary_or");

  return conditions
    .map((c) => summarize_condition(c, ctx))
    .join(` ${joiner} `);
}

export function summarize_action(
  action: Action,
  ctx: RuleSummaryContext,
): string {
  const { t } = ctx;
  const missing = t("mail_rules.summary_missing_value");

  switch (action.type) {
    case "move_to": {
      const name = action.folder_token
        ? rule_folder_name(ctx.folders, action.folder_token, t)
        : null;

      return t("mail_rules.summary_move_to", { folder: name ?? missing });
    }
    case "apply_labels": {
      const names = action.label_tokens
        .map((tok) => ctx.tags.find((tag) => tag.tag_token === tok)?.name)
        .filter((n): n is string => !!n);

      return t("mail_rules.summary_apply_labels", {
        labels: names.length > 0 ? names.join(", ") : missing,
      });
    }
    case "mark_as":
      return action.state === "read"
        ? t("mail_rules.summary_mark_read")
        : t("mail_rules.summary_mark_unread");
    case "star":
      return t("mail_rules.action_star");
    case "skip_inbox":
      return t("mail_rules.action_skip_inbox");
    case "delete":
      return t("mail_rules.action_delete");
    case "pin":
      return t("mail_rules.action_pin");
    case "forward":
      return t("mail_rules.summary_forward", {
        address: action.to.trim() || missing,
      });
    case "auto_reply":
      return t("mail_rules.action_auto_reply");
    case "snooze":
      return t("mail_rules.action_snooze");
    case "categorize": {
      const key = action.category
        ? rule_category_label_key(action.category)
        : undefined;

      return t("mail_rules.summary_categorize", {
        category: key ? t(key) : action.category || missing,
      });
    }
    case "notify":
      return action.enabled
        ? t("mail_rules.summary_notify_on")
        : t("mail_rules.summary_notify_off");
    default:
      return "";
  }
}

export function summarize_actions(
  actions: Action[],
  ctx: RuleSummaryContext,
): string {
  const parts = actions
    .map((a) => summarize_action(a, ctx))
    .filter((part) => part.length > 0);

  if (parts.length === 0) return ctx.t("mail_rules.summary_no_actions");

  return parts.join(", ");
}
