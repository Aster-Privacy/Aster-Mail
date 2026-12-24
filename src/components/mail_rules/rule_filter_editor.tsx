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
import type { ChipSegmentKind } from "@/components/mail_rules/condition_chip";
import type { EditorTab } from "@/components/modals/rule_editor_helpers";
import type { ParseResult } from "@/lib/mail_rules/expression_parser";
import type { TranslationKey } from "@/lib/i18n/types";
import type {
  Condition,
  ConditionField,
  LeafCondition,
  MatchMode,
} from "@/services/api/mail_rules";

import * as React from "react";

import { AddConditionChip } from "@/components/mail_rules/add_condition_chip";
import { AndOrPill } from "@/components/mail_rules/and_or_pill";
import { ChipLayoutContext } from "@/components/mail_rules/chip_pill";
import { ConditionChip } from "@/components/mail_rules/condition_chip";
import { field_kind } from "@/components/mail_rules/field_kind";
import {
  condition_has_value,
  condition_ready_to_save,
  conditions_as_root,
  default_condition,
  flatten_leaves,
  has_nested_logic,
  trim_address_values,
} from "@/components/modals/rule_editor_helpers";
import { use_i18n } from "@/lib/i18n/context";
import {
  friendly_error,
  parse as parse_expression,
  serialize as serialize_expression,
} from "@/lib/mail_rules/expression_parser";
import { find_regex_condition_error } from "@/services/api/mail_rules";

const MAX_FILTER_CONDITIONS = 32;
const EXPRESSION_ERROR_DELAY_MS = 150;

const TAB_CLASS =
  "px-3 py-1 text-xs font-semibold rounded-[var(--aster-radius-item)] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]";

export interface RuleFilter {
  match_mode: MatchMode;
  conditions: Condition[];
}

const EMPTY_FILTER: RuleFilter = { match_mode: "all", conditions: [] };

function split_root(root: Condition): RuleFilter {
  if (root.type === "and") {
    return { match_mode: "all", conditions: root.conditions };
  }
  if (root.type === "or") {
    return { match_mode: "any", conditions: root.conditions };
  }

  return { match_mode: "all", conditions: [root] };
}

function filter_as_expression(filter: RuleFilter): string {
  return serialize_expression(
    conditions_as_root(filter.conditions, filter.match_mode),
  );
}

function filter_hint_key(filter: RuleFilter): TranslationKey | null {
  if (filter.conditions.length === 0) {
    return "mail_rules.hint_conditions_required";
  }
  if (!filter.conditions.every(condition_ready_to_save)) {
    return "mail_rules.hint_condition_incomplete";
  }
  const regex_error = find_regex_condition_error(filter.conditions);

  return regex_error ? (`mail_rules.${regex_error}` as TranslationKey) : null;
}

export function use_rule_filter(initial: RuleFilter = EMPTY_FILTER) {
  const starts_nested = has_nested_logic(initial.conditions);
  const [filter, set_filter] = React.useState<RuleFilter>(initial);
  const [tab, set_tab] = React.useState<EditorTab>(
    starts_nested ? "expression" : "visual",
  );
  const [expression_text, set_expression_text] = React.useState(() =>
    starts_nested ? filter_as_expression(initial) : "",
  );

  const visual_as_expression = filter_as_expression(filter);
  const parsed: ParseResult | null = expression_text.trim()
    ? parse_expression(expression_text)
    : null;
  const expression_matches_visual =
    !!parsed?.ok && serialize_expression(parsed.ast) === visual_as_expression;

  let current: RuleFilter | null = filter;

  if (tab === "expression" && !expression_matches_visual) {
    if (!parsed) current = EMPTY_FILTER;
    else current = parsed.ok ? split_root(parsed.ast) : null;
  }

  const hint_key: TranslationKey | null = current
    ? filter_hint_key(current)
    : "mail_rules.expression_parse_error";

  const show_visual = () => {
    if (tab === "expression" && parsed?.ok && !expression_matches_visual) {
      set_filter(split_root(parsed.ast));
    }
    set_tab("visual");
  };

  const show_expression = () => {
    const typed_but_invalid = !!parsed && !parsed.ok;

    if (
      tab === "visual" &&
      !typed_but_invalid &&
      filter.conditions.length > 0 &&
      !expression_matches_visual
    ) {
      set_expression_text(visual_as_expression);
    }
    set_tab("expression");
  };

  return {
    filter,
    set_filter,
    tab,
    show_visual,
    show_expression,
    expression_text,
    set_expression_text,
    hint_key,
    current_filter: current,
    ready_filter:
      current && !hint_key
        ? {
            match_mode: current.match_mode,
            conditions: current.conditions.map(trim_address_values),
          }
        : null,
  };
}

function move_tab_focus(e: React.KeyboardEvent<HTMLDivElement>) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;

  const tabs = Array.from(
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
  );
  const current = tabs.indexOf(document.activeElement as HTMLButtonElement);

  if (current === -1) return;
  e.preventDefault();

  const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
  const step = e.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1;
  let next = (current + step + tabs.length) % tabs.length;

  if (e.key === "Home") next = 0;
  if (e.key === "End") next = tabs.length - 1;

  tabs[next].focus();
  tabs[next].click();
}

interface RuleFilterEditorProps {
  editor: ReturnType<typeof use_rule_filter>;
}

export function RuleFilterEditor({ editor }: RuleFilterEditorProps) {
  const { t } = use_i18n();
  const { filter, set_filter, tab, expression_text, hint_key } = editor;
  const { conditions, match_mode } = filter;
  const id_prefix = React.useId();
  const visual_tab_id = `${id_prefix}-visual`;
  const expression_tab_id = `${id_prefix}-expression`;
  const panel_id = `${id_prefix}-panel`;
  const hint_id = `${id_prefix}-hint`;
  const [new_indices, set_new_indices] = React.useState<Set<number>>(new Set());
  const [pending_blank_open, set_pending_blank_open] = React.useState(false);
  const [auto_open, set_auto_open] = React.useState<{
    index: number;
    segment: ChipSegmentKind;
  } | null>(null);
  const [expression_error, set_expression_error] = React.useState<{
    message: string;
    line: number;
    col: number;
  } | null>(null);

  React.useEffect(() => {
    if (tab !== "expression" || !expression_text.trim()) {
      set_expression_error(null);

      return;
    }
    const handle = window.setTimeout(() => {
      const result = parse_expression(expression_text);

      set_expression_error(
        result.ok
          ? null
          : { message: result.error, line: result.line, col: result.col },
      );
    }, EXPRESSION_ERROR_DELAY_MS);

    return () => window.clearTimeout(handle);
  }, [tab, expression_text]);

  const nested = has_nested_logic(conditions);
  const visible_conditions = nested
    ? flatten_leaves(conditions)
    : (conditions as LeafCondition[]);

  const add_condition = (field: ConditionField) => {
    if (conditions.length >= MAX_FILTER_CONDITIONS) return;
    const index = conditions.length;
    const kind = field_kind(field);

    set_filter((prev) => ({
      ...prev,
      conditions: [...prev.conditions, default_condition(field)],
    }));
    set_new_indices((prev) => new Set(prev).add(index));
    set_auto_open({
      index,
      segment: kind === "boolean" || kind === "auth" ? "value" : "operator",
    });
  };

  const remove_condition = (index: number) => {
    if (conditions.length <= 1) {
      set_filter((prev) => ({ ...prev, conditions: [] }));
      set_new_indices(new Set());
      set_pending_blank_open(true);

      return;
    }
    set_filter((prev) => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== index),
    }));
    set_new_indices(
      (prev) =>
        new Set(
          [...prev]
            .filter((entry) => entry !== index)
            .map((entry) => (entry > index ? entry - 1 : entry)),
        ),
    );
  };

  const change_condition = (index: number, next: Condition) => {
    set_filter((prev) => ({
      ...prev,
      conditions: prev.conditions.map((c, i) => (i === index ? next : c)),
    }));
    if (condition_has_value(next)) {
      set_new_indices(
        (prev) => new Set([...prev].filter((entry) => entry !== index)),
      );
    }
  };

  const hint = hint_key && !expression_error ? t(hint_key) : null;
  const tab_class = (active: boolean) =>
    `${TAB_CLASS} ${
      active
        ? "bg-[var(--aster-field-hover)] text-txt-primary"
        : "text-txt-muted hover:text-txt-primary"
    }`;

  return (
    <div>
      <div
        aria-label={t("mail_rules.editor_mode_label")}
        className="mb-3 flex items-center gap-1"
        role="tablist"
        onKeyDown={move_tab_focus}
      >
        <button
          aria-controls={panel_id}
          aria-selected={tab === "visual"}
          className={tab_class(tab === "visual")}
          id={visual_tab_id}
          role="tab"
          tabIndex={tab === "visual" ? 0 : -1}
          type="button"
          onClick={editor.show_visual}
        >
          {t("mail_rules.tab_visual")}
        </button>
        <button
          aria-controls={panel_id}
          aria-selected={tab === "expression"}
          className={tab_class(tab === "expression")}
          id={expression_tab_id}
          role="tab"
          tabIndex={tab === "expression" ? 0 : -1}
          type="button"
          onClick={editor.show_expression}
        >
          {t("mail_rules.tab_expression")}
        </button>
      </div>
      <div
        aria-labelledby={tab === "visual" ? visual_tab_id : expression_tab_id}
        id={panel_id}
        role="tabpanel"
      >
        {tab === "visual" ? (
          <>
            {nested && (
              <p className="mb-2 text-[11.5px] text-amber-600 dark:text-amber-400">
                {t("mail_rules.cannot_render_visual")}
              </p>
            )}
            <ChipLayoutContext.Provider value="row">
              <div
                aria-describedby={hint ? hint_id : undefined}
                className={`flex flex-col gap-2 ${
                  nested ? "opacity-60 pointer-events-none" : ""
                }`}
                data-testid="rule_filter_group"
                {...(nested ? { inert: "" } : {})}
              >
                {visible_conditions.map((condition, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && (
                      <AndOrPill
                        mode={match_mode}
                        on_change={(mode) =>
                          set_filter((prev) => ({ ...prev, match_mode: mode }))
                        }
                      />
                    )}
                    <ConditionChip
                      auto_open={
                        auto_open?.index === index && new_indices.has(index)
                          ? auto_open.segment
                          : null
                      }
                      condition={condition}
                      on_auto_handled={() => set_auto_open(null)}
                      on_change={(next) => change_condition(index, next)}
                      on_remove={() => remove_condition(index)}
                    />
                  </React.Fragment>
                ))}
                {!nested && conditions.length < MAX_FILTER_CONDITIONS && (
                  <AddConditionChip
                    force_open={pending_blank_open}
                    on_force_open_handled={() => set_pending_blank_open(false)}
                    on_pick={add_condition}
                  />
                )}
              </div>
            </ChipLayoutContext.Provider>
          </>
        ) : (
          <>
            <textarea
              aria-describedby={hint ? hint_id : undefined}
              aria-invalid={hint || expression_error ? true : undefined}
              aria-label={t("mail_rules.tab_expression")}
              className="aster_input w-full h-[160px] font-mono text-[13px] leading-relaxed resize-none overflow-auto"
              dir="ltr"
              placeholder={t("mail_rules.expression_placeholder")}
              rows={6}
              spellCheck={false}
              style={{ padding: "14px" }}
              value={expression_text}
              onChange={(e) => editor.set_expression_text(e.target.value)}
            />
            {expression_error && (
              <div className="mt-1.5 text-[12px] text-rose-500" role="alert">
                {friendly_error(expression_error.message, t)}{" "}
                <span className="text-rose-400/70">
                  {t("mail_rules.expr_line_col", {
                    line: expression_error.line,
                    col: expression_error.col,
                  })}
                </span>
              </div>
            )}
          </>
        )}
      </div>
      {hint && (
        <p
          className="mt-1.5 text-[12px] leading-snug text-txt-muted"
          id={hint_id}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
