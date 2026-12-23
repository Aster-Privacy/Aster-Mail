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
import type { RuleEditorSeed } from "@/components/mail_rules/rule_templates";

import { useSyncExternalStore } from "react";

import {
  list_rules,
  create_rule as api_create_rule,
  update_rule as api_update_rule,
  delete_rule as api_delete_rule,
  reorder_rules as api_reorder_rules,
  run_on_existing as api_run_on_existing,
  get_rule_run as api_get_rule_run,
  cancel_rule_run as api_cancel_rule_run,
  list_rule_runs as api_list_rule_runs,
  type Rule,
  type RuleRun,
  type CreateRuleRequest,
  type UpdateRuleRequest,
} from "@/services/api/mail_rules";
import { emit_refresh_requested } from "@/hooks/mail_events";
import { RuleSwitchHistory } from "@/lib/mail_rules/rule_switch_history";
import { held_of } from "@/services/guard/held_outcome";

interface MailRulesState {
  rules: Rule[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
  runs: Record<string, RuleRun>;
}

const RUN_POLL_MIN_MS = 2000;
const RUN_POLL_MAX_MS = 10000;
const RUN_POLL_BACKOFF_FACTOR = 1.5;
const RUN_POLL_MAX_FAILURES = 5;

type Listener = () => void;

let state: MailRulesState = {
  rules: [],
  loading: false,
  loaded: false,
  error: null,
  runs: {},
};

const run_timers = new Map<string, ReturnType<typeof setTimeout>>();
const run_poll_delays = new Map<string, number>();
const run_poll_failures = new Map<string, number>();

function is_run_active(run: RuleRun | null | undefined): boolean {
  return run?.status === "pending" || run?.status === "running";
}

function store_run(rule_id: string, run: RuleRun | null): void {
  if (!run) {
    if (state.runs[rule_id] === undefined) {
      return;
    }

    const next = { ...state.runs };

    delete next[rule_id];
    set_state({ runs: next });

    return;
  }

  set_state({ runs: { ...state.runs, [rule_id]: run } });
}

function stop_run_poll(rule_id: string): void {
  const timer = run_timers.get(rule_id);

  if (timer !== undefined) {
    clearTimeout(timer);
    run_timers.delete(rule_id);
  }

  run_poll_delays.delete(rule_id);
  run_poll_failures.delete(rule_id);
}

function next_poll_delay(rule_id: string): number {
  const current = run_poll_delays.get(rule_id) ?? RUN_POLL_MIN_MS;
  const next = Math.min(
    Math.round(current * RUN_POLL_BACKOFF_FACTOR),
    RUN_POLL_MAX_MS,
  );

  run_poll_delays.set(rule_id, next);

  return current;
}

function schedule_run_poll(rule_id: string): void {
  const timer = run_timers.get(rule_id);

  if (timer !== undefined) {
    clearTimeout(timer);
  }

  run_timers.set(
    rule_id,
    setTimeout(() => {
      run_timers.delete(rule_id);
      void refresh_run(rule_id);
    }, next_poll_delay(rule_id)),
  );
}

const listeners = new Set<Listener>();

function set_state(next: Partial<MailRulesState>): void {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function get_state(): MailRulesState {
  return state;
}

let store_generation = 0;

export function reset_mail_rules_store(): void {
  store_generation += 1;
  stop_all_run_polls();
  run_poll_delays.clear();
  run_poll_failures.clear();
  pending_seed = null;
  last_save_error = null;
  last_save_server_message = null;
  pending_switches.clear();
  switch_history = new RuleSwitchHistory();
  set_state({
    rules: [],
    loading: false,
    loaded: false,
    error: null,
    runs: {},
  });
}

interface PendingSwitch {
  desired: boolean;
  confirmed: boolean;
}

export type RuleSwitchOutcome =
  "saved" | "held" | "offline" | "from_script" | "failed" | "superseded";

const RULE_FROM_SCRIPT = "RULE_FROM_SCRIPT";

const pending_switches = new Map<string, PendingSwitch>();

let switch_history = new RuleSwitchHistory();

function with_current_switch(rule: Rule, started: number): Rule {
  const enabled =
    pending_switches.get(rule.id)?.desired ??
    switch_history.position(rule.id, rule.enabled, started);

  return enabled === rule.enabled ? rule : { ...rule, enabled };
}

function current_rules(reply: Rule[], started: number): Rule[] {
  if (!switch_history.accept_list(started)) return state.rules;

  return [...reply]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((rule) => with_current_switch(rule, started));
}

function show_enabled(id: string, enabled: boolean): void {
  set_state({
    rules: state.rules.map((rule) =>
      rule.id === id ? { ...rule, enabled } : rule,
    ),
  });
}

function restore_rule(previous: Rule[], id: string, started: number): void {
  const index = previous.findIndex((rule) => rule.id === id);

  if (index < 0) return;
  const rules = state.rules.filter((rule) => rule.id !== id);
  const after = new Set(previous.slice(index + 1).map((rule) => rule.id));
  const position = rules.findIndex((rule) => after.has(rule.id));

  rules.splice(
    position < 0 ? rules.length : position,
    0,
    with_current_switch(previous[index], started),
  );
  set_state({ rules });
}

async function reload_quietly(generation: number): Promise<void> {
  const started = switch_history.request_started();
  const response = await list_rules({ skip_cache: true });

  if (generation !== store_generation || !response.data) return;

  set_state({ rules: current_rules(response.data.rules, started) });
}

function is_offline(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

function failed_switch_outcome(server_code?: string): RuleSwitchOutcome {
  if (server_code === RULE_FROM_SCRIPT) return "from_script";

  return is_offline() ? "offline" : "failed";
}

export async function set_rule_enabled(
  id: string,
  enabled: boolean,
): Promise<RuleSwitchOutcome> {
  const active = pending_switches.get(id);

  if (active) {
    active.desired = enabled;
    show_enabled(id, enabled);

    return "superseded";
  }

  const rule = state.rules.find((entry) => entry.id === id);

  if (!rule) return "failed";
  if (rule.enabled === enabled) return "saved";
  if (is_offline()) return "offline";

  const generation = store_generation;
  const pending: PendingSwitch = { desired: enabled, confirmed: rule.enabled };
  let outcome: RuleSwitchOutcome = "saved";

  pending_switches.set(id, pending);
  show_enabled(id, enabled);

  while (pending.desired !== pending.confirmed) {
    const target = pending.desired;
    const response = await api_update_rule(id, { enabled: target });

    if (generation !== store_generation) return "superseded";

    if (held_of(response)) {
      outcome = "held";
      if (pending.desired === target) break;
      continue;
    }

    if (!response.data) {
      outcome = failed_switch_outcome(response.server_code);
      break;
    }

    const saved = response.data;

    outcome = "saved";
    pending.confirmed = saved.enabled;
    switch_history.switch_saved(id, saved.enabled);
    set_state({
      rules: state.rules.map((entry) =>
        entry.id === id
          ? {
              ...saved,
              sort_order: entry.sort_order,
              enabled: pending.desired,
            }
          : entry,
      ),
    });

    if (saved.enabled !== target) {
      outcome = "failed";
      break;
    }
  }

  pending_switches.delete(id);
  show_enabled(id, pending.confirmed);

  if (outcome === "failed" || outcome === "from_script") {
    await reload_quietly(generation);
  }

  return outcome;
}

export async function load_rules(): Promise<void> {
  const generation = store_generation;

  set_state({ loading: true, error: null });
  const started = switch_history.request_started();
  const response = await list_rules();

  if (generation !== store_generation) return;

  if (response.data) {
    set_state({
      rules: current_rules(response.data.rules, started),
      loading: false,
      loaded: true,
    });
  } else {
    set_state({
      loading: false,
      loaded: true,
      error: response.error || "Failed to load rules",
    });
  }
}

let pending_seed: RuleEditorSeed | null = null;

export function queue_rule_seed(seed: RuleEditorSeed): void {
  pending_seed = seed;
}

export function take_rule_seed(): RuleEditorSeed | null {
  const seed = pending_seed;

  pending_seed = null;

  return seed;
}

let last_save_error: string | null = null;

export function get_last_save_error(): string | null {
  return last_save_error;
}

let last_save_server_message: string | null = null;
let last_save_held = false;

export function get_last_save_held(): boolean {
  return last_save_held;
}

export function get_last_save_server_message(): string | null {
  return last_save_server_message;
}

function server_message_from(
  body: Record<string, unknown> | undefined,
): string | null {
  return typeof body?.error === "string" ? body.error : null;
}

export async function create_rule(
  req: CreateRuleRequest,
): Promise<Rule | null> {
  last_save_error = null;
  last_save_server_message = null;
  last_save_held = false;

  const generation = store_generation;
  const response = await api_create_rule(req);

  if (generation !== store_generation) return null;

  if (held_of(response)) {
    last_save_held = true;

    return null;
  }

  if (response.data) {
    const max_sort_order = state.rules.reduce(
      (highest, rule) => Math.max(highest, rule.sort_order),
      -1,
    );
    const created = { ...response.data, sort_order: max_sort_order + 1 };
    const next = [...state.rules, created].sort(
      (a, b) => a.sort_order - b.sort_order,
    );

    set_state({ rules: next });

    return created;
  }

  last_save_error = response.error ?? null;
  last_save_server_message = server_message_from(response.body);
  set_state({ error: response.error || "Failed to create rule" });

  return null;
}

export async function update_rule(
  id: string,
  patch: UpdateRuleRequest,
): Promise<Rule | null> {
  last_save_error = null;
  last_save_server_message = null;
  last_save_held = false;

  const previous = state.rules;
  const optimistic = state.rules.map((r) =>
    r.id === id ? ({ ...r, ...patch } as Rule) : r,
  );

  set_state({ rules: optimistic });

  const generation = store_generation;
  const started = switch_history.request_started();
  const response = await api_update_rule(id, patch);

  if (generation !== store_generation) return null;

  if (held_of(response)) {
    last_save_held = true;
    restore_rule(previous, id, started);

    return null;
  }

  if (response.data) {
    const current = with_current_switch(response.data, started);

    if (!pending_switches.has(id)) {
      switch_history.switch_saved(id, current.enabled);
    }
    set_state({
      rules: state.rules.map((r) => (r.id === id ? current : r)),
    });

    return current;
  }

  last_save_error = response.error ?? null;
  last_save_server_message = server_message_from(response.body);
  restore_rule(previous, id, started);
  set_state({ error: response.error || "Failed to update rule" });

  return null;
}

export async function delete_rule(id: string): Promise<boolean> {
  last_save_held = false;
  const previous = state.rules;

  set_state({ rules: state.rules.filter((r) => r.id !== id) });
  stop_run_poll(id);

  const generation = store_generation;
  const started = switch_history.request_started();
  const response = await api_delete_rule(id);

  if (generation !== store_generation) return !response.error;

  if (held_of(response)) {
    last_save_held = true;
    restore_rule(previous, id, started);

    return false;
  }

  if (response.error) {
    restore_rule(previous, id, started);
    set_state({ error: response.error });

    return false;
  }

  return true;
}

export async function reorder(ordered_ids: string[]): Promise<boolean> {
  const previous = state.rules;
  const rule_map = new Map(state.rules.map((r) => [r.id, r]));
  const next = ordered_ids
    .map((id, index) => {
      const rule = rule_map.get(id);

      return rule ? { ...rule, sort_order: index } : null;
    })
    .filter((r): r is Rule => r !== null);

  set_state({ rules: next });

  const generation = store_generation;
  const response = await api_reorder_rules(ordered_ids);

  if (generation !== store_generation) return !response.error;

  if (response.error) {
    const order = new Map(previous.map((rule) => [rule.id, rule.sort_order]));

    set_state({
      rules: state.rules
        .map((rule) => ({
          ...rule,
          sort_order: order.get(rule.id) ?? rule.sort_order,
        }))
        .sort((x, y) => x.sort_order - y.sort_order),
      error: response.error,
    });

    return false;
  }

  return true;
}

export async function run_on_existing(
  id: string,
  include_trashed = false,
): Promise<boolean> {
  const generation = store_generation;
  const response = await api_run_on_existing(id, include_trashed);

  if (generation !== store_generation) return false;

  if (response.error) {
    set_state({ error: response.error });

    return false;
  }

  if (!response.data) {
    return false;
  }

  store_run(id, response.data);

  if (is_run_active(response.data)) {
    stop_run_poll(id);
    schedule_run_poll(id);
  }

  return true;
}

export async function refresh_run(id: string): Promise<void> {
  const generation = store_generation;
  const response = await api_get_rule_run(id);

  if (generation !== store_generation) return;

  if (response.error) {
    const failures = (run_poll_failures.get(id) ?? 0) + 1;

    run_poll_failures.set(id, failures);

    if (failures <= RUN_POLL_MAX_FAILURES && is_run_active(state.runs[id])) {
      schedule_run_poll(id);
    }

    return;
  }

  run_poll_failures.set(id, 0);

  const run = response.data ?? null;
  const finished_with_changes =
    is_run_active(state.runs[id]) &&
    run !== null &&
    !is_run_active(run) &&
    run.applied > 0;

  store_run(id, run);

  if (finished_with_changes) {
    emit_refresh_requested();
    void load_rules();
  }

  if (is_run_active(run)) {
    schedule_run_poll(id);
  } else {
    stop_run_poll(id);
  }
}

export async function cancel_run(id: string): Promise<boolean> {
  const generation = store_generation;
  const response = await api_cancel_rule_run(id);

  if (generation !== store_generation) return false;

  if (response.error) {
    set_state({ error: response.error });

    return false;
  }

  await refresh_run(id);

  return true;
}

export async function load_runs(): Promise<void> {
  const generation = store_generation;
  const response = await api_list_rule_runs();

  if (generation !== store_generation) return;

  if (!response.data) {
    return;
  }

  const next: Record<string, RuleRun> = { ...state.runs };

  for (const run of response.data) {
    next[run.rule_id] = run;
  }

  set_state({ runs: next });

  for (const run of response.data) {
    if (is_run_active(run)) {
      schedule_run_poll(run.rule_id);
    }
  }
}

export function stop_all_run_polls(): void {
  for (const rule_id of Array.from(run_timers.keys())) {
    stop_run_poll(rule_id);
  }
}

export function clear_error(): void {
  set_state({ error: null });
}

export function set_rule_applied_count(
  id: string,
  applied_count: number,
): void {
  const index = state.rules.findIndex((rule) => rule.id === id);

  if (index < 0 || state.rules[index].applied_count === applied_count) return;
  const rules = [...state.rules];

  rules[index] = { ...rules[index], applied_count };
  set_state({ rules });
}

export async function find_rule(id: string): Promise<Rule | null> {
  if (!state.loaded) await load_rules();

  return state.rules.find((rule) => rule.id === id) ?? null;
}

export function use_mail_rules_store(): MailRulesState {
  return useSyncExternalStore(subscribe, get_state, get_state);
}
