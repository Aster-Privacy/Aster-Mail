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
import type { Rule, SealedRuleItem } from "@/services/api/mail_rules";
import type { DecryptedEnvelope } from "@/types/email";

import { useSyncExternalStore } from "react";

import {
  apply_rule_to_items,
  get_sealed_items,
} from "@/services/api/mail_rules";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import {
  evaluate_rule_locally,
  is_sealed_body,
  local_input_from_envelope,
  local_input_is_complete,
  rule_supports_local_evaluation,
} from "@/lib/mail_rules/local_rule_evaluator";
import { get_current_account } from "@/services/account_manager";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import {
  needs_inner_decryption,
  readable_export_envelope,
} from "@/services/export/readable_envelope";
import { has_inbound_pgp_block } from "@/utils/email_crypto";
import { yield_to_browser } from "@/lib/scheduling";
import { emit_refresh_requested } from "@/hooks/mail_events";
import { find_rule, set_rule_applied_count } from "@/stores/mail_rules_store";

export type LocalApplyStatus =
  "running" | "completed" | "canceled" | "failed" | "unsupported";

export interface LocalApplyState {
  rule_id: string;
  status: LocalApplyStatus;
  cursor: string | null;
  total: number | null;
  checked: number;
  matched: number;
  applied: number;
  unreadable: number;
  updated_at: number;
}

const STORAGE_KEY_PREFIX = "aster_rule_local_apply_v1_";
const YIELD_EVERY = 10;
const PAGE_RETRY_LIMIT = 3;
const PAGE_RETRY_BASE_MS = 1500;

type Listener = () => void;

let account_id: string | null = null;
let passes: Record<string, LocalApplyState> = {};
let checkpoints: Record<string, LocalApplyState> = {};
const controllers = new Map<string, AbortController>();
const listeners = new Set<Listener>();

function storage_key(account: string): string {
  return `${STORAGE_KEY_PREFIX}${account}`;
}

function read_saved(account: string): Record<string, LocalApplyState> {
  try {
    const raw = localStorage.getItem(storage_key(account));

    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, LocalApplyState>;

    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function persist(): void {
  if (!account_id) return;
  try {
    localStorage.setItem(storage_key(account_id), JSON.stringify(checkpoints));
  } catch {
    return;
  }
}

function publish(
  rule_id: string,
  next: LocalApplyState,
  checkpoint = true,
): void {
  const state = { ...next, updated_at: Date.now() };

  passes = { ...passes, [rule_id]: state };
  if (checkpoint) {
    checkpoints[rule_id] = state;
    persist();
  }
  listeners.forEach((listener) => listener());
}

function new_state(rule_id: string, status: LocalApplyStatus): LocalApplyState {
  return {
    rule_id,
    status,
    cursor: null,
    total: null,
    checked: 0,
    matched: 0,
    applied: 0,
    unreadable: 0,
    updated_at: Date.now(),
  };
}

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);

    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
}

async function fetch_page(cursor: string | null, signal: AbortSignal) {
  for (let attempt = 0; attempt < PAGE_RETRY_LIMIT; attempt += 1) {
    if (signal.aborted) return null;
    const response = await get_sealed_items(cursor);

    if (response.data) return response.data;
    await wait(PAGE_RETRY_BASE_MS * (attempt + 1), signal);
  }

  return null;
}

function with_encrypted_body(envelope: DecryptedEnvelope): DecryptedEnvelope {
  const texts = [envelope.body_text, envelope.text_body];
  const htmls = [envelope.body_html, envelope.html_body];
  const sealed = [...texts, ...htmls].find(
    (body) => !!body && is_sealed_body(body),
  );
  const pick = (bodies: (string | null | undefined)[]) =>
    bodies.find((body) => !!body && has_inbound_pgp_block(body)) ??
    bodies.find(Boolean) ??
    "";

  return {
    ...envelope,
    body_text: sealed ?? pick(texts),
    body_html: sealed ? undefined : pick(htmls),
    text_body: undefined,
    html_body: undefined,
  };
}

async function open_inner_layer(
  envelope: DecryptedEnvelope,
  item: SealedRuleItem,
): Promise<DecryptedEnvelope | null> {
  if (!needs_inner_decryption(envelope)) return null;

  try {
    const opened = await readable_export_envelope(
      with_encrypted_body(envelope),
      async () => (await get_current_account())?.user.email,
      item.id,
      item.message_ts,
      undefined,
      envelope_source_id(item),
    );

    if (!opened) return null;

    return opened.body_text ||
      opened.body_html ||
      opened.subject !== envelope.subject
      ? opened
      : null;
  } catch {
    return null;
  }
}

async function item_matches(
  rule: Rule,
  item: SealedRuleItem,
  now_ms: number,
  signal: AbortSignal,
): Promise<boolean | null> {
  let envelope: DecryptedEnvelope | null = null;

  try {
    envelope = await decrypt_mail_envelope<DecryptedEnvelope>(
      item.encrypted_envelope,
      item.envelope_nonce,
      item.id,
    );
  } catch {
    envelope = null;
  }
  if (!envelope) return null;

  let input = local_input_from_envelope({ ...envelope }, item);

  if (!local_input_is_complete(rule, input)) {
    if (signal.aborted) return null;
    const opened = await open_inner_layer(envelope, item);

    if (!opened) return null;
    input = local_input_from_envelope({ ...opened }, item);
    if (!local_input_is_complete(rule, input)) return null;
  }

  return evaluate_rule_locally(rule, input, now_ms);
}

async function run_pass(
  rule: Rule,
  start: LocalApplyState,
  signal: AbortSignal,
): Promise<void> {
  let current = { ...start };
  const update = (patch: Partial<LocalApplyState>) => {
    current = { ...current, ...patch };
    if (controllers.get(rule.id)?.signal === signal) {
      publish(rule.id, current);
    }
  };

  while (!signal.aborted) {
    const page = await fetch_page(current.cursor, signal);

    if (signal.aborted) return;
    if (!page) {
      update({ status: "failed" });

      return;
    }
    if (current.total === null && typeof page.total === "number") {
      update({ total: page.total });
    }

    const now_ms = Date.now();
    const matched_ids: string[] = [];
    let checked = current.checked;
    let unreadable = current.unreadable;

    for (const item of page.items) {
      if (signal.aborted) return;
      const matches = await item_matches(rule, item, now_ms, signal);

      checked += 1;
      if (matches === null) unreadable += 1;
      if (matches) matched_ids.push(item.id);
      if (checked % YIELD_EVERY === 0 && !signal.aborted) {
        publish(rule.id, { ...current, checked, unreadable }, false);
        await yield_to_browser();
      }
    }

    let applied = current.applied;

    if (matched_ids.length > 0) {
      if (signal.aborted) return;
      const response = await apply_rule_to_items(rule.id, matched_ids);

      if (!response.data) {
        update({ checked, unreadable, status: "failed" });

        return;
      }
      applied += response.data.applied;
      if (typeof response.data.applied_count === "number") {
        set_rule_applied_count(rule.id, response.data.applied_count);
      }
      if (response.data.applied > 0) emit_refresh_requested();
    }

    update({
      checked,
      unreadable,
      applied,
      matched: current.matched + matched_ids.length,
      cursor: page.next_cursor,
      status: page.next_cursor ? "running" : "completed",
    });

    if (!page.next_cursor) return;
  }
}

function launch(rule: Rule, start: LocalApplyState): void {
  controllers.get(rule.id)?.abort();
  const controller = new AbortController();

  controllers.set(rule.id, controller);
  publish(rule.id, start);
  void run_pass(rule, start, controller.signal)
    .catch(() => {
      if (controllers.get(rule.id) === controller) {
        publish(rule.id, { ...(passes[rule.id] ?? start), status: "failed" });
      }
    })
    .finally(() => {
      if (controllers.get(rule.id) === controller) {
        controllers.delete(rule.id);
      }
    });
}

export function is_local_apply_running(rule_id: string): boolean {
  return controllers.has(rule_id);
}

export function start_local_apply(rule: Rule): LocalApplyState {
  const existing = passes[rule.id];

  if (existing?.status === "running" && controllers.has(rule.id)) {
    return existing;
  }
  if (!rule_supports_local_evaluation(rule)) {
    const unsupported = new_state(rule.id, "unsupported");

    publish(rule.id, unsupported);

    return unsupported;
  }
  const start = new_state(rule.id, "running");

  launch(rule, start);

  return start;
}

export function cancel_local_apply(rule_id: string): void {
  const controller = controllers.get(rule_id);
  const existing = passes[rule_id];

  controllers.delete(rule_id);
  controller?.abort();
  if (existing?.status === "running") {
    publish(rule_id, { ...existing, status: "canceled" });
  }
}

export async function resume_local_applies(account: string): Promise<void> {
  if (account_id === account) return;
  if (account_id !== null) stop_local_applies();
  account_id = account;
  checkpoints = { ...read_saved(account), ...checkpoints };
  passes = { ...checkpoints, ...passes };
  persist();
  listeners.forEach((listener) => listener());

  for (const saved of Object.values(passes)) {
    if (saved.status !== "running" || controllers.has(saved.rule_id)) continue;
    const rule = await find_rule(saved.rule_id);

    if (account_id !== account) return;
    if (!rule || !rule.enabled || !rule_supports_local_evaluation(rule)) {
      publish(saved.rule_id, { ...saved, status: "canceled" });
      continue;
    }
    launch(rule, saved);
  }
}

export function stop_local_applies(): void {
  controllers.forEach((controller) => controller.abort());
  controllers.clear();
  account_id = null;
  passes = {};
  checkpoints = {};
  listeners.forEach((listener) => listener());
}

export function get_local_apply(rule_id: string): LocalApplyState | null {
  return passes[rule_id] ?? null;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

function snapshot(): Record<string, LocalApplyState> {
  return passes;
}

export function use_local_applies(): Record<string, LocalApplyState> {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}
