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
import { PageLoadingNotice } from "@/components/common/page_loading_notice";
import type { Condition, Rule, RuleRun } from "@/services/api/mail_rules";
import type { RetentionPolicy } from "@/services/api/retention_policies";
import type { DecryptedFolder } from "@/hooks/use_folders";

import * as React from "react";
import { Squares2X2Icon, ClockIcon, BoltIcon } from "@heroicons/react/24/solid";
import { PlusIcon, Bars3Icon } from "@heroicons/react/16/solid";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import {
  Button,
  Island,
  IslandEmpty,
  IslandSection,
  IslandSections,
  Switch,
} from "@aster/ui";

import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "@/components/ui/modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";
import { BoltIcon as BoltOutlineIcon } from "@heroicons/react/20/solid";

import { HeadingUsage } from "@/components/settings/heading_usage";
import { show_plan_limit_upgrade } from "@/stores/upgrade_store";
import { use_folders } from "@/hooks/use_folders";
import { use_tags } from "@/hooks/use_tags";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_rule_script } from "@/hooks/use_rule_script";
import { use_external_sources } from "@/hooks/use_external_sources";
import {
  use_mail_rules_store,
  load_rules,
  load_runs,
  stop_all_run_polls,
  reorder,
  take_rule_seed,
  create_rule,
  set_rule_enabled,
  delete_rule,
} from "@/stores/mail_rules_store";
import {
  use_local_applies,
  type LocalApplyState,
} from "@/services/mail_rules_local_apply";
import {
  summarize_actions,
  summarize_conditions,
  type RuleSummaryContext,
} from "@/components/mail_rules/rule_summary";
import {
  rule_icon,
  rule_icon_mirrors,
} from "@/components/mail_rules/action_icon";
import { rule_icon_look } from "@/components/mail_rules/rule_icon_tint";
import { RuleEditorModal } from "@/components/modals/rule_editor_modal";
import { SieveScriptCard } from "@/components/mail_rules/sieve_script_card";
import { SieveScriptModal } from "@/components/mail_rules/sieve_script_modal";
import {
  compile_script,
  group_rules,
  SCRIPT_ITEM_ID,
  rules_over_limit,
  type RuleListItem,
} from "@/components/mail_rules/sieve_script_model";
import { TemplateGalleryModal } from "@/components/mail_rules/template_gallery_modal";
import {
  template_to_seed,
  type RuleEditorSeed,
  type RuleTemplate,
} from "@/components/mail_rules/rule_templates";
import { build_folder_directory } from "@/lib/sieve/folder_lookup";
import { show_toast } from "@/components/toast/simple_toast";
import { show_action_toast } from "@/components/toast/action_toast";
import {
  use_folder_retention,
  RetentionPolicyCard,
  RetentionEditorModal,
  RetentionUpgradeModal,
} from "@/components/settings/folder_retention_section";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { SearchField } from "@/components/ui/search_field";

const DELETE_UNDO_MS = 6000;
const SEARCH_MIN_RULES = 4;

const pending_deletes = new Map<string, ReturnType<typeof setTimeout>>();
const pending_listeners = new Set<() => void>();

function notify_pending() {
  pending_listeners.forEach((fn) => fn());
}

function use_pending_deletes(): Set<string> {
  const [, force] = React.useReducer((n: number) => n + 1, 0);

  React.useEffect(() => {
    pending_listeners.add(force);

    return () => {
      pending_listeners.delete(force);
    };
  }, []);

  return new Set(pending_deletes.keys());
}

function schedule_rule_delete(id: string, on_failed: () => void) {
  const timer = setTimeout(() => {
    void delete_rule(id).then((ok) => {
      pending_deletes.delete(id);
      notify_pending();
      if (!ok) on_failed();
    });
  }, DELETE_UNDO_MS);

  pending_deletes.set(id, timer);
  notify_pending();
}

function cancel_rule_delete(id: string) {
  const timer = pending_deletes.get(id);

  if (timer) clearTimeout(timer);
  pending_deletes.delete(id);
  notify_pending();
}

function contains_source(conditions: Condition[]): boolean {
  return conditions.some((c) => {
    if (c.type === "source") return true;
    if (c.type === "and" || c.type === "or")
      return contains_source(c.conditions);
    if (c.type === "not") return contains_source([c.condition]);

    return false;
  });
}

export function MailRulesSection({
  usage_active = true,
}: {
  usage_active?: boolean;
}) {
  const { t } = use_i18n();
  const {
    rules: store_rules,
    loading,
    loaded,
    runs,
    error,
  } = use_mail_rules_store();
  const local_applies = use_local_applies();
  const {
    state: folders_state,
    fetch_folders,
    create_new_folder,
  } = use_folders();
  const { state: tags_state, fetch_tags } = use_tags();
  const { limits, is_loading: limits_loading } = use_plan_limits();
  const retention = use_folder_retention();
  const hidden_ids = use_pending_deletes();
  const hidden_key = [...hidden_ids].join(",");
  const rules = React.useMemo(
    () => store_rules.filter((r) => !hidden_ids.has(r.id)),
    [store_rules, hidden_key],
  );
  const items = React.useMemo(() => group_rules(rules), [rules]);
  const script_api = use_rule_script();
  const script =
    script_api.state.status === "ready" ? script_api.state.script : null;
  const script_rules = React.useMemo(
    () => rules.filter((rule) => rule.from_script),
    [rules],
  );
  const other_rules = React.useMemo(
    () => rules.filter((rule) => !rule.from_script),
    [rules],
  );
  const [script_open, set_script_open] = React.useState(false);
  const [script_busy, set_script_busy] = React.useState(false);
  const label_names = React.useMemo(
    () => tags_state.tags.map((tag) => tag.name),
    [tags_state.tags],
  );
  const rules_limit = limits?.limits["max_custom_filters"]?.limit ?? -1;
  const displayed_usage = !loaded && loading
    ? limits?.limits["max_custom_filters"]?.current
    : rules.length;
  const at_limit = rules_limit !== -1 && rules.length >= rules_limit;
  const [editor_open, set_editor_open] = React.useState(false);
  const [editing_rule, set_editing_rule] = React.useState<Rule | null>(null);
  const [seed, set_seed] = React.useState<RuleEditorSeed | null>(null);
  const [pending_seed, set_pending_seed] =
    React.useState<RuleEditorSeed | null>(take_rule_seed);
  const [gallery_open, set_gallery_open] = React.useState(false);
  const [show_upgrade_modal, set_show_upgrade_modal] = React.useState(false);
  const [drag_index, set_drag_index] = React.useState<number | null>(null);
  const [drag_over_index, set_drag_over_index] = React.useState<number | null>(
    null,
  );
  const [confirm_delete_policy, set_confirm_delete_policy] =
    React.useState<RetentionPolicy | null>(null);
  const [search_query, set_search_query] = React.useState("");

  React.useEffect(() => {
    load_rules();
    void load_runs();

    return () => {
      stop_all_run_polls();
    };
  }, []);

  React.useEffect(() => {
    if (folders_state.folders.length === 0 && !folders_state.is_loading) {
      fetch_folders();
    }
    if (tags_state.tags.length === 0 && !tags_state.is_loading) {
      fetch_tags();
    }
  }, []);

  React.useEffect(() => {
    if (!pending_seed || !loaded || loading || limits_loading) return;
    set_pending_seed(null);
    if (at_limit) {
      set_show_upgrade_modal(true);

      return;
    }
    set_editing_rule(null);
    set_seed(pending_seed);
    set_editor_open(true);
  }, [pending_seed, loaded, loading, limits_loading, at_limit]);

  const summary_ctx = React.useMemo<RuleSummaryContext>(
    () => ({ t, folders: folders_state.folders, tags: tags_state.tags }),
    [t, folders_state.folders, tags_state.tags],
  );

  const search_active =
    rules.length >= SEARCH_MIN_RULES && search_query.trim().length > 0;
  const visible_items = React.useMemo(() => {
    if (!search_active) return items;
    const needle = search_query.trim().toLocaleLowerCase();

    return items.filter(({ kind, rules: [rule] }) =>
      [
        kind === "script" ? t("mail_rules.script_title") : rule.name,
        summarize_conditions(rule.conditions, rule.match_mode, summary_ctx),
        summarize_actions(rule.actions, summary_ctx),
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(needle),
    );
  }, [items, search_active, search_query, summary_ctx, t]);

  const open_new = () => {
    set_editing_rule(null);
    set_seed(null);
    set_editor_open(true);
  };

  const open_edit = (rule: Rule) => {
    set_editing_rule(rule);
    set_seed(null);
    set_editor_open(true);
  };

  const open_templates = () => {
    if (at_limit) {
      set_show_upgrade_modal(true);

      return;
    }
    set_gallery_open(true);
  };

  const handle_template_pick = (template: RuleTemplate) => {
    set_gallery_open(false);
    if (template.opens_retention) {
      retention.open_new();

      return;
    }
    set_editing_rule(null);
    set_seed(template_to_seed(template, t(template.name_key)));
    set_editor_open(true);
  };

  const save_order = async (next: RuleListItem[]) => {
    const visible_ids = next.flatMap((item) => item.rules.map((r) => r.id));
    const hidden = store_rules
      .filter((r) => hidden_ids.has(r.id))
      .map((r) => r.id);
    const ok = await reorder([...visible_ids, ...hidden]);

    if (!ok) {
      show_toast(t("mail_rules.reorder_failed"), "error");
    }
  };

  const handle_drag_end = () => {
    set_drag_index(null);
    set_drag_over_index(null);
  };

  const handle_drop = async () => {
    if (
      drag_index === null ||
      drag_over_index === null ||
      drag_index === drag_over_index
    ) {
      set_drag_index(null);
      set_drag_over_index(null);

      return;
    }

    const next = [...items];
    const [moved] = next.splice(drag_index, 1);

    next.splice(drag_over_index, 0, moved);
    set_drag_index(null);
    set_drag_over_index(null);
    await save_order(next);
  };

  const handle_move = (id: string, delta: number) => {
    const from = items.findIndex((item) => item.id === id);
    const to = from + delta;

    if (from < 0 || to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);

    next.splice(to, 0, moved);
    void save_order(next);
  };

  const handle_toggle = async (rule: Rule, enabled: boolean) => {
    const outcome = await set_rule_enabled(rule.id, enabled);

    if (outcome === "offline") {
      show_toast(t("guard.error_offline"), "error");
    } else if (outcome === "from_script") {
      show_toast(t("mail_rules.toggle_from_script"), "error");
    } else if (outcome === "failed") {
      show_toast(t("mail_rules.toggle_failed"), "error");
    }
  };

  const open_script = () => {
    if (script_api.state.status === "failed") {
      void script_api.reload();

      return;
    }
    if (script_api.state.status === "ready") set_script_open(true);
  };

  const turn_on_script = async () => {
    if (!script?.text || folders_state.folders.length === 0) {
      set_script_open(true);

      return null;
    }
    const compiled = compile_script(
      script.text.source,
      build_folder_directory(folders_state.folders, label_names, t),
      t,
    );

    if (
      compiled.problems.length > 0 ||
      compiled.folders_to_create.length > 0 ||
      compiled.rules.length === 0 ||
      rules_over_limit(
        compiled.rules.length,
        script_rules.length,
        rules.length,
        rules_limit,
      )
    ) {
      set_script_open(true);

      return null;
    }

    return script_api.save(
      { source: script.text.source, folders: compiled.folders },
      true,
      compiled.rules,
    );
  };

  const handle_script_toggle = async (enabled: boolean) => {
    if (script_busy) return;
    set_script_busy(true);
    try {
      const outcome = enabled
        ? await turn_on_script()
        : await script_api.turn_off(script_rules);

      if (outcome === "changed") {
        show_toast(t("mail_rules.script_changed_elsewhere"), "error");
      } else if (outcome && outcome !== "saved" && outcome !== "held") {
        show_toast(t("mail_rules.toggle_failed"), "error");
      }
    } finally {
      set_script_busy(false);
    }
  };

  const script_card = (idx: number) => (
    <SieveScriptCard
      key={SCRIPT_ITEM_ID}
      busy={script_busy}
      can_drag={idx >= 0 && !search_active}
      can_move_down={idx >= 0 && idx < items.length - 1}
      can_move_up={idx > 0}
      enabled={script ? script.enabled : script_rules.some((r) => r.enabled)}
      has_script={script !== null || script_rules.length > 0}
      is_drag_over={idx >= 0 && drag_over_index === idx && drag_index !== idx}
      on_drag_end={handle_drag_end}
      on_drag_over={(e) => {
        if (idx < 0) return;
        e.preventDefault();
        set_drag_over_index(idx);
      }}
      on_drag_start={() => set_drag_index(idx)}
      on_drop={() => void handle_drop()}
      on_move={(delta) => handle_move(SCRIPT_ITEM_ID, delta)}
      on_open={open_script}
      on_toggle={(enabled) => void handle_script_toggle(enabled)}
      status={script_api.state.status}
    />
  );

  const handle_duplicate = async (rule: Rule) => {
    if (at_limit) {
      set_show_upgrade_modal(true);

      return;
    }
    const created = await create_rule({
      name: t("mail_rules.copy_name", { name: rule.name }).slice(0, 200),
      color: rule.color,
      enabled: false,
      match_mode: rule.match_mode,
      conditions: rule.conditions,
      actions: rule.actions,
      expression: rule.expression ?? null,
    });

    if (created) {
      show_toast(t("mail_rules.rule_duplicated"), "success");
    } else {
      show_toast(t("mail_rules.duplicate_failed"), "error");
    }
  };

  const handle_delete = (rule: Rule) => {
    schedule_rule_delete(rule.id, () => {
      show_toast(t("mail_rules.delete_failed"), "error");
    });
    show_action_toast({
      message: t("mail_rules.rule_deleted", { name: rule.name }),
      action_type: "trash",
      email_ids: [],
      duration_ms: DELETE_UNDO_MS,
      on_undo: async () => {
        cancel_rule_delete(rule.id);
      },
    });
  };

  const show_list = rules.length > 0;

  return (
    <IslandSections>
      {rules_limit > 0 && (
        <HeadingUsage
          active={usage_active}
          icon={<BoltOutlineIcon className="size-3.5 text-txt-primary" />}
          limit={rules_limit}
          on_upgrade={() => show_plan_limit_upgrade({ resource: "filters" })}
          tip={t("mail_rules.title")}
          pending={displayed_usage == null}
          used={displayed_usage ?? 0}
        />
      )}
      <IslandSection
        bare
        description={t("mail_rules.subtitle")}
        icon={<BoltIcon />}
        title={t("mail_rules.title")}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Button
            className="shrink-0 whitespace-nowrap"
            size="md"
            variant="outline"
            onClick={open_templates}
          >
            <Squares2X2Icon className="w-4 h-4" />
            {t("mail_rules.templates_button")}
          </Button>
          <Button
            className="shrink-0 whitespace-nowrap"
            size="md"
            variant="outline"
            onClick={retention.open_new}
          >
            <ClockIcon className="w-4 h-4" />
            {t("folder_retention.add")}
          </Button>
          <Button
            className="shrink-0 whitespace-nowrap"
            size="md"
            title={at_limit ? t("mail_rules.at_limit_upgrade") : undefined}
            variant="depth"
            onClick={at_limit ? () => set_show_upgrade_modal(true) : open_new}
          >
            <PlusIcon className="w-4 h-4" />
            {t("mail_rules.new_rule")}
          </Button>
        </div>
        {at_limit && !loading && (
          <p
            className="mt-3 text-[13px] text-txt-secondary"
            data-testid="rules_limit_notice"
          >
            {t("mail_rules.limit_notice", { limit: rules_limit })}{" "}
            <button
              className="font-medium text-[var(--accent-color,var(--color-blue-500))] rounded-[var(--aster-radius-control)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]"
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("navigate-settings", { detail: "billing" }),
                )
              }
            >
              {t("common.upgrade_plan")}
            </button>
          </p>
        )}
      </IslandSection>

      {(loading || retention.loading) &&
        rules.length === 0 &&
        retention.policies.length === 0 && <PageLoadingNotice delay={350} />}

      {!loading && error && rules.length === 0 && (
        <IslandEmpty
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => void load_rules()}
            >
              {t("common.retry")}
            </Button>
          }
          title={t("common.something_went_wrong_try_again")}
        />
      )}

      {!retention.loading &&
        retention.load_failed &&
        retention.policies.length === 0 && (
          <LoadFailedNotice on_retry={retention.reload} />
        )}

      {!loading &&
        !error &&
        !retention.loading &&
        !retention.load_failed &&
        rules.length === 0 &&
        retention.policies.length === 0 && (
          <IslandEmpty
            action={
              <Button size="sm" variant="outline" onClick={open_templates}>
                {t("mail_rules.templates_button")}
              </Button>
            }
            description={t("mail_rules.empty_description")}
            icon={<BoltIcon />}
            title={t("mail_rules.empty_title")}
          />
        )}

      {show_list && rules.length >= SEARCH_MIN_RULES && (
        <SearchField
          placeholder={t("mail_rules.search_placeholder")}
          value={search_query}
          wrapper_class_name="max-w-xs"
          on_value_change={set_search_query}
        />
      )}

      {show_list && search_active && visible_items.length === 0 && (
        <p
          className="px-1 text-[13px] text-txt-muted"
          data-testid="rules_no_results"
          role="status"
        >
          {t("mail_rules.no_search_results")}
        </p>
      )}

      {show_list && visible_items.length > 0 && (
        <div className="flex flex-col gap-2">
          {visible_items.map((item) => {
            const idx = items.indexOf(item);

            if (item.kind === "script") return script_card(idx);
            const [rule] = item.rules;

            return (
              <RuleCard
                key={rule.id}
                can_drag={!search_active}
                can_move_down={idx < items.length - 1}
                can_move_up={idx > 0}
                folders={folders_state.folders}
                is_drag_over={drag_over_index === idx && drag_index !== idx}
                local_apply={local_applies[rule.id] ?? null}
                on_delete={() => handle_delete(rule)}
                on_drag_end={handle_drag_end}
                on_drag_over={(e) => {
                  e.preventDefault();
                  set_drag_over_index(idx);
                }}
                on_drag_start={() => set_drag_index(idx)}
                on_drop={handle_drop}
                on_duplicate={() => void handle_duplicate(rule)}
                on_edit={() => open_edit(rule)}
                on_move={(delta) => handle_move(rule.id, delta)}
                on_toggle={(enabled) => void handle_toggle(rule, enabled)}
                rule={rule}
                run={runs[rule.id] ?? null}
                summary_ctx={summary_ctx}
              />
            );
          })}
        </div>
      )}

      {!loading &&
        script_rules.length === 0 &&
        (script_api.state.status === "ready" ||
          script_api.state.status === "failed") &&
        script_card(-1)}

      {retention.policies.length > 0 && (
        <div className="flex flex-col gap-2">
          {retention.policies.map((policy) => (
            <RetentionPolicyCard
              key={policy.id}
              folder_name={retention.get_folder_name(policy.folder_token)}
              on_delete={() => set_confirm_delete_policy(policy)}
              on_edit={() => retention.open_edit(policy)}
              on_toggle={() => retention.handle_toggle(policy)}
              policy={policy}
            />
          ))}
        </div>
      )}

      <RuleEditorModal
        is_open={editor_open}
        on_close={() => set_editor_open(false)}
        rule={editing_rule}
        seed={seed}
      />

      {script_open && script_api.state.status === "ready" && (
        <SieveScriptModal
          api={script_api}
          create_folder={async (name, parent_token) =>
            (await create_new_folder(name, undefined, parent_token)).folder
          }
          folders={folders_state.folders}
          folders_ready={folders_state.folders.length > 0}
          label_names={label_names}
          on_close={() => set_script_open(false)}
          other_rules={other_rules}
          rules_limit={rules_limit}
          script_rules={script_rules}
        />
      )}

      <TemplateGalleryModal
        is_open={gallery_open}
        on_close={() => set_gallery_open(false)}
        on_select={handle_template_pick}
      />

      <Modal
        is_open={show_upgrade_modal}
        on_close={() => set_show_upgrade_modal(false)}
        size="md"
      >
        <ModalHeader>
          <ModalTitle>{t("mail_rules.rule_limit_reached")}</ModalTitle>
          <ModalDescription>{t("mail_rules.rule_limit_body")}</ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => set_show_upgrade_modal(false)}
          >
            {t("common.cancel")}
          </Button>
          <Button
            variant="depth"
            onClick={() => {
              set_show_upgrade_modal(false);
              window.dispatchEvent(
                new CustomEvent("navigate-settings", { detail: "billing" }),
              );
            }}
          >
            {t("common.upgrade_plan")}
          </Button>
        </ModalFooter>
      </Modal>

      {retention.editor_open && (
        <RetentionEditorModal
          custom_folders={retention.custom_folders}
          existing_tokens={retention.existing_tokens}
          is_open={retention.editor_open}
          on_close={() => retention.set_editor_open(false)}
          on_saved={retention.handle_saved}
          policy={retention.editing}
        />
      )}
      <RetentionUpgradeModal
        is_open={retention.show_upgrade}
        on_close={() => retention.set_show_upgrade(false)}
      />

      <ConfirmationModal
        confirm_text={t("folder_retention.remove")}
        is_open={confirm_delete_policy !== null}
        message={t("common.action_cannot_be_undone")}
        on_cancel={() => set_confirm_delete_policy(null)}
        on_confirm={() => {
          const target = confirm_delete_policy;

          set_confirm_delete_policy(null);

          if (target) void retention.handle_delete(target);
        }}
        title={t("folder_retention.delete")}
        variant="danger"
      />
    </IslandSections>
  );
}

interface RuleSummaryLinesProps {
  rule: Rule;
  ctx: RuleSummaryContext;
}

function RuleSummaryLines({ rule, ctx }: RuleSummaryLinesProps) {
  const when = summarize_conditions(rule.conditions, rule.match_mode, ctx);
  const then = summarize_actions(rule.actions, ctx);

  return (
    <div className="flex flex-col gap-0.5 text-[12.5px] leading-5">
      <p className="min-w-0 break-words text-txt-secondary" data-summary="when">
        <span className="font-medium text-txt-primary">
          {ctx.t("mail_rules.summary_when")}
        </span>{" "}
        {when}
      </p>
      <p className="min-w-0 break-words text-txt-secondary" data-summary="then">
        <span className="font-medium text-txt-primary">
          {ctx.t("mail_rules.summary_then")}
        </span>{" "}
        {then}
      </p>
    </div>
  );
}

function SourceAwareSummaryLines({ rule, ctx }: RuleSummaryLinesProps) {
  const { label_for } = use_external_sources();
  const merged = React.useMemo(
    () => ({ ...ctx, source_label: label_for }),
    [ctx, label_for],
  );

  return <RuleSummaryLines ctx={merged} rule={rule} />;
}

interface RuleCardProps {
  rule: Rule;
  run: RuleRun | null;
  local_apply: LocalApplyState | null;
  folders: DecryptedFolder[];
  summary_ctx: RuleSummaryContext;
  is_drag_over: boolean;
  can_drag: boolean;
  can_move_up: boolean;
  can_move_down: boolean;
  on_drag_start: () => void;
  on_drag_over: (e: React.DragEvent) => void;
  on_drag_end: () => void;
  on_drop: () => void;
  on_edit: () => void;
  on_toggle: (enabled: boolean) => void;
  on_duplicate: () => void;
  on_delete: () => void;
  on_move: (delta: number) => void;
}

function RuleCard({
  rule,
  run,
  local_apply,
  summary_ctx,
  is_drag_over,
  can_drag,
  can_move_up,
  can_move_down,
  on_drag_start,
  on_drag_over,
  on_drag_end,
  on_drop,
  on_edit,
  on_toggle,
  on_duplicate,
  on_delete,
  on_move,
}: RuleCardProps) {
  const { t } = use_i18n();
  const RuleIcon = rule_icon(rule.actions);
  const icon_look = rule_icon_look(rule.color);
  const [draggable_on, set_draggable_on] = React.useState(false);
  const uses_source = React.useMemo(
    () => contains_source(rule.conditions),
    [rule.conditions],
  );
  const server_run_label =
    run === null
      ? null
      : run.status === "pending"
        ? t("mail_rules.apply_to_existing_queued")
        : run.status === "running"
          ? run.total_estimate
            ? t("mail_rules.apply_to_existing_progress_total", {
                scanned: run.scanned,
                total: run.total_estimate,
                applied: run.applied,
              })
            : t("mail_rules.apply_to_existing_progress", {
                scanned: run.scanned,
                applied: run.applied,
              })
          : null;
  const run_label =
    server_run_label ??
    (local_apply?.status === "running"
      ? t("mail_rules.local_apply_running", {
          checked: local_apply.checked,
          total: local_apply.total ?? local_apply.checked,
          applied: local_apply.applied,
        })
      : null);
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <Island
      data-ripple-row
      interactive
      className={`group relative cursor-pointer ${
        is_drag_over ? "ring-2 ring-[var(--accent-color)]/40" : ""
      }`}
      data-rule-id={rule.id}
      draggable={can_drag && draggable_on}
      padding="md"
      selected={is_drag_over}
      onClick={on_edit}
      onDragEnd={() => {
        set_draggable_on(false);
        on_drag_end();
      }}
      onDragOver={on_drag_over}
      onDragStart={on_drag_start}
      onDrop={on_drop}
    >
      <div className="flex items-start gap-3">
        <button
          data-row-primary
          aria-label={t("mail_rules.edit_rule_named", { name: rule.name })}
          className="aster_row_stretch flex-1 text-start min-w-0 cursor-pointer rounded-[var(--aster-radius-control)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]"
          type="button"
        >
          <span
            className={`flex items-start gap-2 ${run_label !== null ? "mb-0.5" : "mb-1"}`}
          >
            <RuleIcon
              aria-hidden="true"
              className={`mt-0.5 w-4 h-4 flex-shrink-0 ${icon_look.className} ${rule_icon_mirrors(rule.actions) ? "rtl:[rotate:y_180deg]" : ""} ${rule.enabled ? "" : "opacity-60"}`}
              data-testid="rule_icon"
              style={icon_look.style}
            />
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 sm:flex-nowrap">
              <span
                className={`max-w-full text-[13px] font-medium truncate ${rule.enabled ? "text-txt-primary" : "text-txt-muted"}`}
                title={rule.name}
              >
                {rule.name}
              </span>
              {(!rule.enabled || rule.applied_count > 0) && (
                <span
                  className="basis-full text-[11px] text-txt-tertiary sm:flex-shrink-0 sm:basis-auto"
                  data-testid="rule_meta"
                >
                  <span className="hidden sm:inline">{"· "}</span>
                  {!rule.enabled && t("mail_rules.status_off")}
                  {!rule.enabled && rule.applied_count > 0 && " · "}
                  {rule.applied_count > 0 &&
                    t("mail_rules.applied_count", {
                      count: rule.applied_count,
                    })}
                </span>
              )}
            </span>
          </span>
          {run_label !== null && (
            <span
              className="block text-[11px] text-txt-tertiary ps-6 mb-1 break-words"
              data-testid="rule_run_label"
            >
              {run_label}
            </span>
          )}
          <span className={`block ps-6 ${rule.enabled ? "" : "opacity-70"}`}>
            {uses_source ? (
              <SourceAwareSummaryLines ctx={summary_ctx} rule={rule} />
            ) : (
              <RuleSummaryLines ctx={summary_ctx} rule={rule} />
            )}
          </span>
        </button>
        <div
          className="relative z-[1] flex items-center gap-1 flex-shrink-0"
          onClick={stop}
          onKeyDown={stop}
        >
          {can_drag && (
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex text-txt-muted cursor-grab transition-opacity opacity-0 group-hover:opacity-100"
              title={t("mail_rules.drag_handle")}
              onMouseDown={() => set_draggable_on(true)}
              onMouseUp={() => set_draggable_on(false)}
            >
              <Bars3Icon className="w-4 h-4" />
            </span>
          )}
          <Switch
            aria-label={t("mail_rules.toggle_rule_named", { name: rule.name })}
            checked={rule.enabled}
            size="md"
            onCheckedChange={(checked) => on_toggle(checked)}
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label={t("mail_rules.more_actions_named", {
                  name: rule.name,
                })}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--aster-radius-control)] text-txt-muted hover:bg-[var(--aster-field-hover)] hover:text-txt-primary data-[state=open]:bg-[var(--aster-field-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]"
                data-testid="rule_menu_trigger"
                type="button"
              >
                <EllipsisHorizontalIcon className="w-5 h-5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={on_edit}>
                {t("common.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={on_duplicate}>
                {t("mail_rules.menu_duplicate")}
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!can_move_up}
                onClick={() => on_move(-1)}
              >
                {t("mail_rules.move_up")}
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!can_move_down}
                onClick={() => on_move(1)}
              >
                {t("mail_rules.move_down")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-rose-500 focus:text-rose-500"
                onClick={on_delete}
              >
                {t("mail_rules.menu_delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Island>
  );
}
