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
import type { AliasDeliverySetting } from "@/lib/alias_rule_delivery";
import type { ChipSegmentKind } from "@/components/mail_rules/condition_chip";
import type {
  Action,
  Condition,
  ConditionField,
  LeafCondition,
  MatchMode,
  Rule,
} from "@/services/api/mail_rules";
import type { RuleEditorSeed } from "@/components/mail_rules/rule_templates";
import type { EditorTab } from "@/components/modals/rule_editor_helpers";
import type { ParseResult } from "@/lib/mail_rules/expression_parser";
import type { DecryptedFolder } from "@/hooks/use_folders";

import * as React from "react";
import { Button, Checkbox } from "@aster/ui";

import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { Input } from "@/components/ui/input";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import {
  is_missing_rule_folder,
  rule_folder_name,
  with_created_rule_folder,
} from "@/components/mail_rules/rule_folders";
import { use_folders } from "@/hooks/use_folders";
import { use_tags } from "@/hooks/use_tags";
import { decrypt_aliases, list_all_aliases } from "@/services/api/aliases";
import {
  rule_alias_delivery_conflict,
  rule_alias_label_conflict,
} from "@/lib/alias_rule_delivery";
import {
  create_rule,
  get_last_save_error,
  get_last_save_held,
  get_last_save_server_message,
  update_rule,
  delete_rule,
  run_on_existing,
  refresh_run,
  cancel_run,
  use_mail_rules_store,
} from "@/stores/mail_rules_store";
import { ChipLayoutContext } from "@/components/mail_rules/chip_pill";
import { ConditionChip } from "@/components/mail_rules/condition_chip";
import { AddConditionChip } from "@/components/mail_rules/add_condition_chip";
import { AndOrPill } from "@/components/mail_rules/and_or_pill";
import { ActionChip } from "@/components/mail_rules/action_chip";
import {
  AddActionChip,
  type AddableActionOption,
  type AddableActionType,
} from "@/components/mail_rules/add_action_chip";
import { field_kind } from "@/components/mail_rules/field_kind";
import { find_regex_condition_error } from "@/services/api/mail_rules";
import {
  parse as parse_expression,
  serialize as serialize_expression,
  friendly_error,
} from "@/lib/mail_rules/expression_parser";
import {
  ACTION_LABEL_KEYS,
  ADDABLE_ACTION_TYPES,
  UNAVAILABLE_ACTION_TYPES,
  condition_has_value,
  condition_ready_to_save,
  conditions_as_root,
  default_action_for_type,
  default_condition,
  flatten_leaves,
  has_any_action_value,
  has_nested_logic,
  stored_expression_matches_conditions,
  strip_unavailable_actions,
  keep_unavailable_actions,
  local_apply_status_lines,
  rule_run_status_label,
  trim_address_values,
} from "@/components/modals/rule_editor_helpers";
import { ColorSwatchRow } from "@/components/ui/color_wheel_picker";
import { DEFAULT_PICKER_COLOR } from "@/lib/color_wheel";
import { ignore_error } from "@/lib/ignore_error";
import { classify_rule_save_error } from "@/lib/mail_rules/rule_save_error";
import {
  cancel_local_apply,
  start_local_apply,
  use_local_applies,
} from "@/services/mail_rules_local_apply";
import { StatusAlert } from "@/components/ui/status_alert";

const MAX_RULE_CONDITIONS = 32;
const TAB_CLASS =
  "px-3 py-1 text-xs font-semibold rounded-[var(--aster-radius-item)] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]";
const FIELD_HINT_CLASS = "mt-1.5 text-[12px] leading-snug text-txt-muted";

interface RuleEditorModalProps {
  is_open: boolean;
  on_close: () => void;
  rule?: Rule | null;
  seed?: RuleEditorSeed | null;
}

export function RuleEditorModal({
  is_open,
  on_close,
  rule,
  seed,
}: RuleEditorModalProps) {
  const { t } = use_i18n();
  const { state: folders_state, fetch_folders } = use_folders();
  const [created_folders, set_created_folders] = React.useState<
    DecryptedFolder[]
  >([]);
  const editor_folders = created_folders.reduce(
    with_created_rule_folder,
    folders_state.folders,
  );
  const remember_created_folder = React.useCallback(
    (folder: DecryptedFolder) =>
      set_created_folders((prev) => [...prev, folder]),
    [],
  );
  const { state: tags_state, fetch_tags } = use_tags();
  const [alias_delivery, set_alias_delivery] = React.useState<
    Map<string, AliasDeliverySetting>
  >(new Map());

  const is_edit = !!rule;

  const [name, set_name] = React.useState("");
  const [color, set_color] = React.useState(DEFAULT_PICKER_COLOR);
  const [match_mode, set_match_mode] = React.useState<MatchMode>("all");
  const [conditions, set_conditions] = React.useState<Condition[]>([]);
  const [new_indices, set_new_indices] = React.useState<Set<number>>(new Set());
  const [pending_blank_open, set_pending_blank_open] = React.useState(false);
  const [actions, set_actions] = React.useState<Action[]>([]);
  const [preserved_actions, set_preserved_actions] = React.useState<Action[]>(
    [],
  );
  const [auto_open_index, set_auto_open_index] = React.useState<number | null>(
    null,
  );
  const [auto_open_segment, set_auto_open_segment] =
    React.useState<ChipSegmentKind>(null);
  const [saving, set_saving] = React.useState(false);
  const [confirm_delete_open, set_confirm_delete_open] = React.useState(false);
  const [confirm_discard_open, set_confirm_discard_open] =
    React.useState(false);
  const [reset_token, set_reset_token] = React.useState(0);
  const [baseline_snapshot, set_baseline_snapshot] = React.useState("");
  const [running_existing, set_running_existing] = React.useState(false);
  const [apply_existing_on_save, set_apply_existing_on_save] =
    React.useState(false);
  const local_applies = use_local_applies();
  const local_result = rule ? (local_applies[rule.id] ?? null) : null;
  const local_running = local_result?.status === "running";
  const { runs } = use_mail_rules_store();
  const active_run = rule ? runs[rule.id] : undefined;
  const run_in_flight =
    active_run?.status === "pending" || active_run?.status === "running";
  const [tab, set_tab] = React.useState<EditorTab>("visual");
  const [expression_text, set_expression_text] = React.useState("");
  const [expression_error, set_expression_error] = React.useState<{
    message: string;
    line: number;
    col: number;
  } | null>(null);

  React.useEffect(() => {
    if (!is_open) return;
    if (folders_state.folders.length === 0 && !folders_state.is_loading) {
      fetch_folders();
    }
    if (tags_state.tags.length === 0 && !tags_state.is_loading) {
      fetch_tags();
    }
  }, [is_open]);

  React.useEffect(() => {
    if (!is_open) return;
    if (rule) {
      set_name(rule.name);
      set_color(rule.color || DEFAULT_PICKER_COLOR);
      set_match_mode(rule.match_mode);
      set_conditions(rule.conditions);
      set_actions(strip_unavailable_actions(rule.actions));
      set_preserved_actions(keep_unavailable_actions(rule.actions));
      if (stored_expression_matches_conditions(rule)) {
        set_expression_text(rule.expression ?? "");
        set_tab("expression");
      } else {
        const nested = has_nested_logic(rule.conditions);

        if (nested) {
          const synthetic: Condition =
            rule.match_mode === "any"
              ? { type: "or", conditions: rule.conditions }
              : { type: "and", conditions: rule.conditions };

          set_expression_text(serialize_expression(synthetic));
          set_tab("expression");
        } else {
          set_expression_text("");
          set_tab("visual");
        }
      }
    } else if (seed) {
      set_name(seed.name);
      set_color(seed.color || DEFAULT_PICKER_COLOR);
      set_match_mode(seed.match_mode);
      set_conditions(seed.conditions);
      set_actions(strip_unavailable_actions(seed.actions));
      set_preserved_actions(keep_unavailable_actions(seed.actions));
      const nested = has_nested_logic(seed.conditions);

      if (nested) {
        const synthetic: Condition =
          seed.match_mode === "any"
            ? { type: "or", conditions: seed.conditions }
            : { type: "and", conditions: seed.conditions };

        set_expression_text(serialize_expression(synthetic));
        set_tab("expression");
      } else {
        set_expression_text("");
        set_tab("visual");
      }
    } else {
      set_name("");
      set_color(DEFAULT_PICKER_COLOR);
      set_match_mode("all");
      set_conditions([]);
      set_actions([]);
      set_preserved_actions([]);
      set_expression_text("");
      set_tab("visual");
    }
    set_expression_error(null);
    set_auto_open_index(null);
    set_auto_open_segment(null);
    set_new_indices(new Set());
    set_pending_blank_open(false);
    set_confirm_discard_open(false);
    set_apply_existing_on_save(false);
    set_reset_token((token) => token + 1);
  }, [is_open, rule, seed]);

  const incomplete_move_to = actions.some(
    (a) =>
      a.type === "move_to" &&
      is_missing_rule_folder(editor_folders, a.folder_token),
  );
  const incomplete_apply_labels = actions.some(
    (a) => a.type === "apply_labels" && a.label_tokens.length === 0,
  );
  const forward_action = actions.find((a) => a.type === "forward") as
    Extract<Action, { type: "forward" }> | undefined;
  const snooze_action = actions.find((a) => a.type === "snooze") as
    Extract<Action, { type: "snooze" }> | undefined;
  const categorize_action = actions.find((a) => a.type === "categorize") as
    Extract<Action, { type: "categorize" }> | undefined;

  const action_present: Record<AddableActionType, boolean> = {
    move_to: actions.some((a) => a.type === "move_to"),
    apply_labels: actions.some((a) => a.type === "apply_labels"),
    mark_as: actions.some((a) => a.type === "mark_as"),
    star: actions.some((a) => a.type === "star"),
    skip_inbox: actions.some((a) => a.type === "skip_inbox"),
    delete: actions.some((a) => a.type === "delete"),
    forward: actions.some((a) => a.type === "forward"),
    auto_reply: actions.some((a) => a.type === "auto_reply"),
    pin: actions.some((a) => a.type === "pin"),
    snooze: actions.some((a) => a.type === "snooze"),
    categorize: actions.some((a) => a.type === "categorize"),
    notify: actions.some((a) => a.type === "notify"),
  };

  const add_options: AddableActionOption[] = ADDABLE_ACTION_TYPES.map(
    (type) => ({
      type,
      label_key: ACTION_LABEL_KEYS[type],
      disabled: action_present[type] || UNAVAILABLE_ACTION_TYPES.has(type),
      disabled_hint_key: UNAVAILABLE_ACTION_TYPES.has(type)
        ? ("mail_rules.coming_soon" as "mail_rules.action_move_to")
        : undefined,
    }),
  );

  const remaining_addable = ADDABLE_ACTION_TYPES.filter(
    (type) => !action_present[type] && !UNAVAILABLE_ACTION_TYPES.has(type),
  );

  const needs_alias_delivery =
    action_present["move_to"] || action_present["apply_labels"];

  React.useEffect(() => {
    if (!needs_alias_delivery || alias_delivery.size > 0) return;
    let cancelled = false;

    void list_all_aliases()
      .then(({ aliases }) => decrypt_aliases(aliases))
      .then((decrypted) => {
        if (cancelled) return;
        set_alias_delivery(
          new Map(
            decrypted.map((alias) => [
              alias.full_address.toLowerCase(),
              {
                delivery_folder_token: alias.delivery_folder_token ?? null,
                delivery_label_token: alias.delivery_label_token ?? null,
                never_inbox: alias.never_inbox ?? false,
              },
            ]),
          ),
        );
      })
      .catch((caught) =>
        ignore_error(
          "components/modals/rule_editor_modal:alias_delivery",
          caught,
        ),
      );

    return () => {
      cancelled = true;
    };
  }, [needs_alias_delivery, alias_delivery.size]);

  const delivery_conflict = rule_alias_delivery_conflict(
    conditions,
    actions,
    alias_delivery,
    (token) =>
      editor_folders.find((folder) => folder.folder_token === token)
        ?.folder_type,
  );

  const label_conflict = rule_alias_label_conflict(
    conditions,
    actions,
    alias_delivery,
  );

  const conflict_folder_name = (token: string | null) => {
    if (!token) return t("mail.archive");

    return (
      rule_folder_name(editor_folders, token, t) ??
      t("settings.alias_delivery_folder_missing")
    );
  };

  const conflict_label_name = (token: string) =>
    tags_state.tags.find((tag) => tag.tag_token === token)?.name ??
    t("settings.alias_delivery_label_missing");

  const replace_action_at = (index: number, next: Action) => {
    set_actions((prev) => prev.map((a, i) => (i === index ? next : a)));
  };

  const remove_action_at = (index: number) => {
    set_actions((prev) => prev.filter((_, i) => i !== index));
  };

  const handle_add_action = (type: AddableActionType) => {
    set_actions((prev) => [...prev, default_action_for_type(type)]);
  };

  const handle_add_condition = (field: ConditionField) => {
    if (conditions.length >= MAX_RULE_CONDITIONS) return;

    const next = default_condition(field);
    const new_index = conditions.length;

    set_conditions((prev) => [...prev, next]);
    set_new_indices((prev) => {
      const n = new Set(prev);

      n.add(new_index);

      return n;
    });
    const kind = field_kind(field);

    set_auto_open_index(new_index);
    set_auto_open_segment(
      kind === "boolean" || kind === "auth" ? "value" : "operator",
    );
  };

  const remove_condition_at = (i: number) => {
    if (conditions.length <= 1) {
      set_conditions([]);
      set_new_indices(new Set());
      set_pending_blank_open(true);

      return;
    }
    set_conditions((prev) => prev.filter((_, idx) => idx !== i));
    set_new_indices((prev) => {
      const next = new Set<number>();

      prev.forEach((v) => {
        if (v < i) next.add(v);
        else if (v > i) next.add(v - 1);
      });

      return next;
    });
  };

  const handle_condition_change = (i: number, next_condition: Condition) => {
    set_conditions((prev) =>
      prev.map((x, idx) => (idx === i ? next_condition : x)),
    );
    if (new_indices.has(i) && condition_has_value(next_condition)) {
      set_new_indices((prev) => {
        const n = new Set(prev);

        n.delete(i);

        return n;
      });
    }
  };

  React.useEffect(() => {
    if (tab !== "expression") {
      set_expression_error(null);

      return;
    }
    const text = expression_text;

    if (!text.trim()) {
      set_expression_error(null);

      return;
    }
    const handle = window.setTimeout(() => {
      const result = parse_expression(text);

      if (result.ok) {
        set_expression_error(null);
      } else {
        set_expression_error({
          message: result.error,
          line: result.line,
          col: result.col,
        });
      }
    }, 150);

    return () => window.clearTimeout(handle);
  }, [tab, expression_text]);

  const form_snapshot = JSON.stringify({
    name,
    color,
    match_mode,
    conditions,
    actions,
    expression_text,
  });

  React.useEffect(() => {
    set_baseline_snapshot(form_snapshot);
  }, [reset_token]);

  const is_dirty =
    baseline_snapshot !== "" && form_snapshot !== baseline_snapshot;

  const request_close = () => {
    if (is_dirty && !saving) {
      set_confirm_discard_open(true);

      return;
    }

    on_close();
  };

  const nested_logic_present = has_nested_logic(conditions);
  const visual_flat_view: LeafCondition[] = nested_logic_present
    ? flatten_leaves(conditions)
    : (conditions as LeafCondition[]);
  const visual_as_expression = serialize_expression(
    conditions_as_root(conditions, match_mode),
  );
  const expression_matches_visual = (parsed: ParseResult | null) =>
    !!parsed?.ok && serialize_expression(parsed.ast) === visual_as_expression;

  const handle_save = async () => {
    set_saving(true);
    const using_expression = tab === "expression";
    let derived_conditions: Condition[] = conditions;
    let req_match_mode: MatchMode = match_mode;
    let expression_value: string | null = null;

    if (using_expression) {
      expression_value = expression_text;
      const parsed = parse_expression(expression_text);

      if (expression_matches_visual(parsed)) {
        derived_conditions = conditions;
      } else if (parsed.ok) {
        if (parsed.ast.type === "and") {
          derived_conditions = parsed.ast.conditions;
          req_match_mode = "all";
        } else if (parsed.ast.type === "or") {
          derived_conditions = parsed.ast.conditions;
          req_match_mode = "any";
        } else {
          derived_conditions = [parsed.ast];
          req_match_mode = "all";
        }
      } else {
        set_expression_error({
          message: parsed.error,
          line: parsed.line,
          col: parsed.col,
        });
        show_toast(friendly_error(parsed.error, t), "error");
        set_saving(false);

        return;
      }
    }
    const req = {
      name: name.trim() || t("mail_rules.untitled_rule_name"),
      color,
      match_mode: req_match_mode,
      conditions: derived_conditions.map(trim_address_values),
      actions: [...actions, ...preserved_actions],
      expression: expression_value,
    };

    try {
      const result =
        is_edit && rule
          ? await update_rule(rule.id, req)
          : await create_rule({ ...req, enabled: true });

      if (!result && get_last_save_held()) {
        set_saving(false);
        on_close();

        return;
      }
      if (!result) {
        const save_error = classify_rule_save_error(
          get_last_save_server_message(),
          expression_value ?? "",
        );

        if (save_error?.kind === "regex") {
          show_toast(
            save_error.reason === "too_complex"
              ? t("mail_rules.regex_too_complex")
              : save_error.detail
                ? t("mail_rules.regex_invalid_reason", {
                    reason: save_error.detail,
                  })
                : t("mail_rules.regex_invalid"),
            "error",
          );
        } else if (save_error && using_expression) {
          set_expression_error({
            message: save_error.code,
            line: save_error.line,
            col: save_error.col,
          });
          show_toast(friendly_error(save_error.code, t), "error");
        } else {
          show_toast(
            get_last_save_error() || t("mail_rules.save_failed"),
            "error",
          );
        }
        set_saving(false);

        return;
      }
      if (!is_edit && apply_existing_on_save && "id" in result) {
        const created = result as Rule;
        const started = await run_on_existing(created.id);

        if (started) {
          start_local_apply(created);
          show_toast(t("mail_rules.apply_to_existing_started"), "success");
        } else {
          show_toast(t("mail_rules.apply_to_existing_failed"), "error");
        }
      } else {
        show_toast(
          is_edit
            ? t("settings.alias_rule_updated")
            : t("mail_rules.rule_created"),
          "success",
        );
      }
      set_saving(false);
      on_close();
    } catch {
      show_toast(t("mail_rules.save_failed"), "error");
      set_saving(false);
    }
  };

  React.useEffect(() => {
    if (!is_open || !rule) return;
    void refresh_run(rule.id);
  }, [is_open, rule?.id]);

  const handle_run_on_existing = async () => {
    if (!rule) return;
    set_running_existing(true);
    const ok = await run_on_existing(rule.id);

    set_running_existing(false);
    show_toast(
      ok
        ? t("mail_rules.apply_to_existing_started")
        : t("mail_rules.apply_to_existing_failed"),
      ok ? "success" : "error",
    );
    if (ok) start_local_apply(rule);
  };

  const apply_in_flight = run_in_flight || local_running;

  const run_status_label = (): string | null =>
    active_run
      ? rule_run_status_label(active_run, t, {
          encrypted_checked_locally:
            !!local_result && local_result.status !== "unsupported",
        })
      : null;

  const handle_cancel_run = async () => {
    if (!rule) return;
    cancel_local_apply(rule.id);
    if (!run_in_flight) return;
    set_running_existing(true);
    const ok = await cancel_run(rule.id);

    set_running_existing(false);
    if (!ok) {
      show_toast(t("mail_rules.apply_to_existing_cancel_failed"), "error");
    }
  };

  const handle_delete = async () => {
    if (!rule) return;
    set_saving(true);
    const deleted = await delete_rule(rule.id);

    set_saving(false);

    if (!deleted && get_last_save_held()) {
      on_close();

      return;
    }
    if (!deleted) {
      show_toast(t("mail_rules.rule_delete_failed"), "error");

      return;
    }

    show_toast(t("mail_rules.rule_deleted", { name: rule.name }), "success");
    on_close();
  };

  const regex_hint = (error: string | null): string | null =>
    error
      ? t(
          `mail_rules.${error}` as
            | "mail_rules.regex_invalid"
            | "mail_rules.regex_empty"
            | "mail_rules.regex_too_long"
            | "mail_rules.regex_backreference"
            | "mail_rules.regex_lookaround",
        )
      : null;

  const action_hint = (): string | null => {
    if (
      actions.length + preserved_actions.length === 0 ||
      !has_any_action_value([...actions, ...preserved_actions])
    ) {
      return t("mail_rules.hint_actions_required");
    }
    if (forward_action && !forward_action.to.trim()) {
      return t("mail_rules.hint_forward_required");
    }
    if (snooze_action && !snooze_action.until_iso8601) {
      return t("mail_rules.hint_snooze_required");
    }
    if (categorize_action && !categorize_action.category) {
      return t("mail_rules.hint_categorize_required");
    }
    if (incomplete_move_to) return t("mail_rules.hint_move_to_required");
    if (incomplete_apply_labels) return t("mail_rules.hint_labels_required");

    return null;
  };

  const condition_hint = (): string | null => {
    if (tab === "expression") {
      if (!expression_text.trim())
        return t("mail_rules.hint_conditions_required");
      if (expression_error) return t("mail_rules.expression_parse_error");
      const parsed = parse_expression(expression_text);

      if (parsed.ok) {
        return regex_hint(find_regex_condition_error([parsed.ast]));
      }

      return null;
    }
    if (conditions.length === 0)
      return t("mail_rules.hint_conditions_required");
    const any_incomplete = conditions
      .filter((c) => c.type !== "and" && c.type !== "or" && c.type !== "not")
      .some((c) => !condition_ready_to_save(c));

    if (any_incomplete) return t("mail_rules.hint_condition_incomplete");

    return regex_hint(find_regex_condition_error(conditions));
  };

  const name_hint = name.trim() ? null : t("mail_rules.hint_name_required");
  const conditions_hint = condition_hint();
  const actions_hint = action_hint();
  const disabled_hint = name_hint ?? conditions_hint ?? actions_hint;
  const show_hints = is_edit || !!seed || is_dirty;
  const visible_name_hint = show_hints ? name_hint : null;
  const visible_conditions_hint = show_hints ? conditions_hint : null;
  const visible_actions_hint = show_hints ? actions_hint : null;
  const name_hint_id = React.useId();
  const conditions_hint_id = React.useId();
  const actions_hint_id = React.useId();
  const name_input_id = React.useId();
  const visual_tab_id = React.useId();
  const expression_tab_id = React.useId();
  const tab_panel_id = React.useId();

  return (
    <Modal
      close_on_overlay={false}
      is_open={is_open}
      on_close={request_close}
      size="2xl"
    >
      <ModalHeader>
        <ModalTitle>
          {is_edit ? t("mail_rules.edit_rule") : t("mail_rules.create_rule")}
        </ModalTitle>
        <ModalDescription>
          {t("mail_rules.editor_description")}
        </ModalDescription>
      </ModalHeader>

      <ModalBody className="min-h-0 space-y-6 overflow-y-auto">
        <p className="text-xs text-txt-muted">
          {t("mail_rules.editor_server_notice")}
        </p>
        <div>
          <label
            className="mb-2 block text-[13px] font-semibold text-txt-primary"
            htmlFor={name_input_id}
          >
            {t("mail_rules.name_label")}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input
              aria-describedby={visible_name_hint ? name_hint_id : undefined}
              aria-invalid={visible_name_hint ? true : undefined}
              className="w-full sm:flex-1"
              id={name_input_id}
              maxLength={200}
              placeholder={t("mail_rules.rule_name_placeholder")}
              size="md"
              value={name}
              onChange={(e) => set_name(e.target.value)}
            />
            <ColorSwatchRow
              class_name="shrink-0"
              label={t("common.color")}
              max_swatch_size={20}
              value={color}
              on_change={set_color}
            />
          </div>
          {visible_name_hint && (
            <p
              className={FIELD_HINT_CLASS}
              data-testid="rule_name_hint"
              id={name_hint_id}
            >
              {visible_name_hint}
            </p>
          )}
        </div>

        <div>
          <div
            aria-label={t("mail_rules.editor_mode_label")}
            className="flex items-center gap-1 mb-3"
            role="tablist"
            onKeyDown={(e) => {
              if (
                e.key !== "ArrowLeft" &&
                e.key !== "ArrowRight" &&
                e.key !== "Home" &&
                e.key !== "End"
              ) {
                return;
              }
              const tabs = Array.from(
                e.currentTarget.querySelectorAll<HTMLButtonElement>(
                  '[role="tab"]',
                ),
              );
              const current = tabs.indexOf(
                document.activeElement as HTMLButtonElement,
              );

              if (current === -1) return;
              e.preventDefault();
              const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
              const forward = rtl ? "ArrowLeft" : "ArrowRight";
              const next =
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? tabs.length - 1
                    : e.key === forward
                      ? (current + 1) % tabs.length
                      : (current - 1 + tabs.length) % tabs.length;

              tabs[next].focus();
              tabs[next].click();
            }}
          >
            <button
              aria-controls={tab_panel_id}
              aria-selected={tab === "visual"}
              className={`${TAB_CLASS} ${
                tab === "visual"
                  ? "bg-[var(--aster-field-hover)] text-txt-primary"
                  : "text-txt-muted hover:text-txt-primary"
              }`}
              id={visual_tab_id}
              role="tab"
              tabIndex={tab === "visual" ? 0 : -1}
              type="button"
              onClick={() => {
                if (tab === "expression" && expression_text.trim()) {
                  const parsed = parse_expression(expression_text);

                  if (parsed.ok && !expression_matches_visual(parsed)) {
                    if (parsed.ast.type === "and") {
                      set_conditions(parsed.ast.conditions);
                      set_match_mode("all");
                    } else if (parsed.ast.type === "or") {
                      set_conditions(parsed.ast.conditions);
                      set_match_mode("any");
                    } else {
                      set_conditions([parsed.ast]);
                      set_match_mode("all");
                    }
                  }
                }
                set_tab("visual");
              }}
            >
              {t("mail_rules.tab_visual")}
            </button>
            <button
              aria-controls={tab_panel_id}
              aria-selected={tab === "expression"}
              className={`${TAB_CLASS} ${
                tab === "expression"
                  ? "bg-[var(--aster-field-hover)] text-txt-primary"
                  : "text-txt-muted hover:text-txt-primary"
              }`}
              id={expression_tab_id}
              role="tab"
              tabIndex={tab === "expression" ? 0 : -1}
              type="button"
              onClick={() => {
                if (tab !== "expression") {
                  const parsed = expression_text.trim()
                    ? parse_expression(expression_text)
                    : null;

                  const expression_typed_but_invalid =
                    expression_text.trim().length > 0 && !(parsed && parsed.ok);

                  if (
                    !expression_typed_but_invalid &&
                    conditions.length > 0 &&
                    !expression_matches_visual(parsed)
                  ) {
                    set_expression_text(visual_as_expression);
                  }
                }
                set_tab("expression");
              }}
            >
              {t("mail_rules.tab_expression")}
            </button>
          </div>
          <div
            aria-labelledby={
              tab === "visual" ? visual_tab_id : expression_tab_id
            }
            id={tab_panel_id}
            role="tabpanel"
          >
            {tab === "visual" ? (
              <>
                <div className="mb-2 text-[13px] font-semibold text-txt-primary">
                  {t("mail_rules.when_mail_matches")}{" "}
                  <span className="font-normal text-txt-muted">
                    {match_mode === "all"
                      ? t("mail_rules.match_all")
                      : t("mail_rules.match_any")}
                  </span>
                </div>
                {nested_logic_present && (
                  <div className="text-[11.5px] text-amber-600 dark:text-amber-400 mb-2">
                    {t("mail_rules.cannot_render_visual")}
                  </div>
                )}
                <ChipLayoutContext.Provider value="row">
                  <div
                    aria-describedby={
                      visible_conditions_hint ? conditions_hint_id : undefined
                    }
                    className={`flex flex-col gap-2 ${
                      nested_logic_present
                        ? "opacity-60 pointer-events-none"
                        : ""
                    }`}
                    data-testid="rule_when_group"
                  >
                    {visual_flat_view.map((c, i) => (
                      <React.Fragment key={i}>
                        {i > 0 && (
                          <AndOrPill
                            mode={match_mode}
                            on_change={set_match_mode}
                          />
                        )}
                        <ConditionChip
                          auto_open={
                            auto_open_index === i && new_indices.has(i)
                              ? auto_open_segment
                              : null
                          }
                          condition={c}
                          on_auto_handled={() => {
                            set_auto_open_index(null);
                            set_auto_open_segment(null);
                          }}
                          on_change={(next) => handle_condition_change(i, next)}
                          on_remove={() => remove_condition_at(i)}
                        />
                      </React.Fragment>
                    ))}
                    {!nested_logic_present &&
                      conditions.length < MAX_RULE_CONDITIONS && (
                        <AddConditionChip
                          force_open={pending_blank_open}
                          on_force_open_handled={() =>
                            set_pending_blank_open(false)
                          }
                          on_pick={handle_add_condition}
                        />
                      )}
                  </div>
                </ChipLayoutContext.Provider>
              </>
            ) : (
              <div>
                <textarea
                  aria-describedby={
                    visible_conditions_hint ? conditions_hint_id : undefined
                  }
                  aria-invalid={visible_conditions_hint ? true : undefined}
                  aria-label={t("mail_rules.tab_expression")}
                  className="aster_input w-full h-[160px] font-mono text-[13px] leading-relaxed resize-none overflow-auto"
                  placeholder={t("mail_rules.expression_placeholder")}
                  rows={6}
                  spellCheck={false}
                  style={{ padding: "14px" }}
                  value={expression_text}
                  onChange={(e) => set_expression_text(e.target.value)}
                />
                {expression_error && (
                  <div
                    className="mt-1.5 text-[12px] text-rose-500"
                    role="alert"
                  >
                    {friendly_error(expression_error.message, t)}{" "}
                    <span className="text-rose-400/70">
                      {t("mail_rules.expr_line_col", {
                        line: expression_error.line,
                        col: expression_error.col,
                      })}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
          {visible_conditions_hint && !expression_error && (
            <p
              className={FIELD_HINT_CLASS}
              data-testid="rule_conditions_hint"
              id={conditions_hint_id}
            >
              {visible_conditions_hint}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 text-[13px] font-semibold text-txt-primary">
            {t("mail_rules.do_this")}
          </div>
          <ChipLayoutContext.Provider value="row">
            <div
              aria-describedby={
                visible_actions_hint ? actions_hint_id : undefined
              }
              className="flex flex-col gap-2"
              data-testid="rule_then_group"
            >
              {actions.map((a, i) => (
                <ActionChip
                  key={`${a.type}-${i}`}
                  action={a}
                  on_change={(next) => replace_action_at(i, next)}
                  on_folder_created={remember_created_folder}
                  on_remove={() => remove_action_at(i)}
                />
              ))}
              {remaining_addable.length > 0 && (
                <AddActionChip
                  on_pick={handle_add_action}
                  options={add_options}
                />
              )}
            </div>
          </ChipLayoutContext.Provider>
          {visible_actions_hint && (
            <p
              className={FIELD_HINT_CLASS}
              data-testid="rule_actions_hint"
              id={actions_hint_id}
            >
              {visible_actions_hint}
            </p>
          )}
          {delivery_conflict && (
            <StatusAlert
              className="mt-3"
              data-testid="rule_alias_delivery_warning"
              tone="warning"
            >
              {t("mail_rules.alias_delivery_conflict", {
                alias: delivery_conflict.alias_address,
                alias_target: conflict_folder_name(
                  delivery_conflict.alias_delivery.delivery_folder_token,
                ),
                rule_target: conflict_folder_name(
                  delivery_conflict.rule_folder_token,
                ),
              })}
            </StatusAlert>
          )}
          {label_conflict && (
            <StatusAlert
              className="mt-3"
              data-testid="rule_alias_label_warning"
              tone="warning"
            >
              {t("mail_rules.alias_label_conflict", {
                alias: label_conflict.alias_address,
                alias_target: conflict_label_name(
                  label_conflict.alias_label_token,
                ),
                rule_target: label_conflict.rule_label_tokens
                  .map(conflict_label_name)
                  .join(", "),
              })}
            </StatusAlert>
          )}
        </div>
      </ModalBody>

      <ModalFooter>
        <div className="flex w-full flex-col gap-3">
          {is_edit && (active_run || local_result) && (
            <div
              aria-live="polite"
              className="w-full space-y-1 text-left text-[12px] leading-snug text-txt-muted"
              data-testid="rule_apply_status"
            >
              {active_run && <p>{run_status_label()}</p>}
              {local_apply_status_lines(local_result, t).map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid w-full grid-cols-1 gap-2 empty:hidden min-[400px]:grid-cols-[auto_1fr] sm:flex sm:w-auto sm:items-center">
              {!is_edit && (
                <Checkbox
                  checked={apply_existing_on_save}
                  data-testid="rule_apply_existing_on_save"
                  label={t("mail_rules.apply_existing_on_create")}
                  onCheckedChange={(checked) =>
                    set_apply_existing_on_save(checked === true)
                  }
                />
              )}
              {is_edit && (
                <>
                  <Button
                    className="w-full max-[399px]:order-last sm:w-auto"
                    disabled={saving || running_existing}
                    variant="destructive"
                    onClick={() => set_confirm_delete_open(true)}
                  >
                    {t("mail_rules.delete")}
                  </Button>
                  {apply_in_flight ? (
                    <Button
                      className="w-full sm:w-auto"
                      disabled={saving || running_existing}
                      variant="outline"
                      onClick={handle_cancel_run}
                    >
                      {t("mail_rules.apply_to_existing_cancel")}
                    </Button>
                  ) : (
                    <Button
                      className="w-full sm:w-auto"
                      disabled={saving || running_existing || is_dirty}
                      variant="outline"
                      onClick={handle_run_on_existing}
                    >
                      {t("mail_rules.apply_to_existing")}
                    </Button>
                  )}
                </>
              )}
            </div>
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
              <Button
                className="w-full sm:w-auto"
                disabled={saving}
                variant="outline"
                onClick={request_close}
              >
                {t("mail_rules.cancel")}
              </Button>
              <Button
                className="w-full sm:w-auto"
                disabled={saving || !!disabled_hint}
                variant="depth"
                onClick={handle_save}
              >
                {t("mail_rules.save_rule")}
              </Button>
            </div>
          </div>
        </div>
      </ModalFooter>
      <ConfirmationModal
        confirm_text={t("mail_rules.delete")}
        is_open={confirm_delete_open}
        message={t("mail_rules.delete_rule_body")}
        on_cancel={() => set_confirm_delete_open(false)}
        on_confirm={async () => {
          set_confirm_delete_open(false);
          await handle_delete();
        }}
        title={t("mail_rules.delete_rule_title")}
        variant="danger"
      />
      <ConfirmationModal
        confirm_text={t("mail.discard")}
        is_open={confirm_discard_open}
        message={t("common.discard_changes_message")}
        on_cancel={() => set_confirm_discard_open(false)}
        on_confirm={() => {
          set_confirm_discard_open(false);
          on_close();
        }}
        title={t("common.discard_changes_title")}
        variant="danger"
      />
    </Modal>
  );
}
