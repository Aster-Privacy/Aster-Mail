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
import { remove_pending_thread_reply } from "@/hooks/pending_thread_replies";
import type { Attachment } from "@/components/compose/compose_shared";
import type { DraftType } from "@/services/api/multi_drafts";
import type { CarriedDraftFields } from "@/services/draft_send_options";
import type { TerminalSendStatus } from "@/services/undo_send_manager";

import { useState, useEffect, useCallback } from "react";

import { undo_send_manager as server_undo_manager } from "@/services/undo_send_manager";
import { ignore_error } from "@/lib/ignore_error";
import { device_traces_erased } from "@/lib/device_erase_latch";
import { emit_email_sent, emit_thread_reply_sent } from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import {
  cancel_send as cancel_queue_send,
  send_now as send_queue_now,
  cancel_server_queued_email_with_reason,
  send_server_queued_immediately,
} from "@/services/send_queue";
import { play_iconic_sound } from "@/services/iconic_sounds";
import { settle_queued_send_drafts } from "@/services/queued_send_drafts";
import {
  known_account_count,
  live_account_id,
  owner_is_live,
} from "@/services/compose_owner";
import {
  claim_held_compose,
  forget_account_held_compose,
  forget_held_compose,
  HELD_DRAFT_ID_PREFIX,
  keep_held_compose,
  mark_switch_send,
  settle_switch_send,
  take_lost_switch_sends,
} from "@/services/held_compose_store";
import { forget_sent_copy_uploads } from "@/services/sent_copy_uploads";
import { show_toast } from "@/components/toast/simple_toast";
import { clear_account_mobile_compose_stash } from "@/components/toast/undone_send_draft";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  expire_restored_compose,
  register_restored_compose,
  release_restored_compose,
  restored_compose_is_opening,
  type RestoredComposeOutcome,
  type RestoreOpenResult,
} from "@/hooks/restored_compose_tickets";

export {
  abandon_restored_compose,
  announce_undo_send_consumer,
  confirm_restored_compose,
  on_undo_send_consumer_ready,
} from "@/hooks/restored_compose_tickets";

export interface PendingSend {
  id: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  sender_email?: string;
  scheduled_time: number;
  total_seconds: number;
  timeout_id?: number;
  is_external?: boolean;
  is_server_queued?: boolean;
  server_queue_id?: string;
  on_send_immediately?: () => void;
  on_undo?: () => void;
  optimistic_id?: string;
  thread_token?: string;
  is_restored?: boolean;
  is_in_flight?: boolean;
  owner_account_id?: string | null;
}

export interface PendingSendPayload extends CarriedDraftFields {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  sender_email?: string;
  thread_token?: string;
  draft_type?: DraftType;
  reply_to_id?: string;
  rfc_message_id?: string;
  forward_from_id?: string;
  expires_at?: string;
  expiry_password?: string;
  attachments?: Attachment[];
  restore_verbatim?: boolean;
  is_plain_text?: boolean;
  draft_id?: string;
  draft_version?: number;
  attachments_missing?: boolean;
}

const pending_send_payloads = new Map<string, PendingSendPayload>();

export function store_pending_send_payload(
  id: string,
  payload: PendingSendPayload,
): void {
  pending_send_payloads.set(id, payload);
}

export function peek_pending_send_payload(
  id: string,
): PendingSendPayload | undefined {
  return pending_send_payloads.get(id);
}

export function take_pending_send_payload(
  id: string,
): PendingSendPayload | undefined {
  const payload = pending_send_payloads.get(id);

  pending_send_payloads.delete(id);

  return payload;
}

type UndoSendListener = (pending_sends: PendingSend[]) => void;

const STORAGE_KEY = "astermail:pending_sends";

function persist_to_storage(sends: PendingSend[]): void {
  try {
    const serializable = sends.map(
      ({
        timeout_id,
        on_send_immediately,
        on_undo,
        subject,
        body,
        to,
        cc,
        bcc,
        ...rest
      }) => ({ ...rest, to: [], subject: "", body: "" }),
    );

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
  } catch {
    return;
  }
}

function load_from_storage(): PendingSend[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);

    if (!raw) return [];

    const parsed = JSON.parse(raw) as PendingSend[];
    const now = Date.now();

    return parsed
      .filter(
        (p) =>
          p.scheduled_time > now && !!p.is_server_queued && !!p.server_queue_id,
      )
      .map((p) => ({ ...p, is_restored: true }));
  } catch {
    return [];
  }
}

function clear_storage(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}

const TAB_ID_KEY = "astermail:tab_id";
const WAITING_TAB_SENDS_KEY = "astermail:waiting_tab_sends";
const OTHER_TAB_GRACE_MS = 60_000;

interface WaitingTabSend {
  id: string;
  tab: string;
  due: number;
}

let cached_tab_id: string | null = null;

function get_tab_id(): string {
  if (cached_tab_id) return cached_tab_id;

  let tab_id = "";

  try {
    tab_id = sessionStorage.getItem(TAB_ID_KEY) ?? "";
    if (!tab_id) {
      tab_id = crypto.randomUUID();
      sessionStorage.setItem(TAB_ID_KEY, tab_id);
    }
  } catch {
    tab_id = tab_id || crypto.randomUUID();
  }

  cached_tab_id = tab_id;

  return tab_id;
}

function read_waiting_tab_sends(): WaitingTabSend[] {
  try {
    const raw = localStorage.getItem(WAITING_TAB_SENDS_KEY);

    if (!raw) return [];

    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (entry): entry is WaitingTabSend =>
        !!entry &&
        typeof (entry as WaitingTabSend).id === "string" &&
        typeof (entry as WaitingTabSend).tab === "string" &&
        typeof (entry as WaitingTabSend).due === "number",
    );
  } catch {
    return [];
  }
}

function write_waiting_tab_sends(entries: WaitingTabSend[]): void {
  try {
    if (entries.length === 0) {
      localStorage.removeItem(WAITING_TAB_SENDS_KEY);
    } else {
      localStorage.setItem(WAITING_TAB_SENDS_KEY, JSON.stringify(entries));
    }
  } catch {
    return;
  }
}

function remember_waiting_tab_send(id: string, due: number): void {
  const entries = read_waiting_tab_sends().filter((entry) => entry.id !== id);

  entries.push({ id, tab: get_tab_id(), due });
  write_waiting_tab_sends(entries);
}

function forget_waiting_tab_send(id: string): void {
  const entries = read_waiting_tab_sends();
  const remaining = entries.filter((entry) => entry.id !== id);

  if (remaining.length !== entries.length) write_waiting_tab_sends(remaining);
}

function is_tab_timer_send(pending: PendingSend): boolean {
  return !pending.is_server_queued && pending.timeout_id !== undefined;
}

class UndoSendManager {
  private pending_sends: Map<string, PendingSend> = new Map();
  private listeners: Set<UndoSendListener> = new Set();

  constructor() {
    const restored = load_from_storage();

    for (const pending of restored) {
      this.pending_sends.set(pending.id, pending);
    }
  }

  subscribe(listener: UndoSendListener): () => void {
    this.listeners.add(listener);
    listener(this.get_all());

    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const sends = this.get_all();

    persist_to_storage(sends);
    this.listeners.forEach((listener) => listener(sends));
  }

  add(pending: PendingSend): void {
    const live = live_account_id();

    if (pending.owner_account_id === undefined && live) {
      pending.owner_account_id = live;
    }
    this.pending_sends.set(pending.id, pending);
    if (is_tab_timer_send(pending)) {
      remember_waiting_tab_send(pending.id, pending.scheduled_time);
    }
    play_iconic_sound("send");
    this.notify();
  }

  remove(id: string): PendingSend | undefined {
    const pending = this.pending_sends.get(id);

    if (pending) {
      if (pending.timeout_id !== undefined) {
        window.clearTimeout(pending.timeout_id);
      }
      this.pending_sends.delete(id);
      pending_send_payloads.delete(id);
      if (is_tab_timer_send(pending)) forget_waiting_tab_send(id);
      this.notify();
    }

    if (this.pending_sends.size === 0) {
      clear_storage();
    }

    return pending;
  }

  begin_tab_timer_send(id: string): boolean {
    const pending = this.pending_sends.get(id);

    if (!pending || pending.is_in_flight) return false;

    if (!owner_is_live(pending.owner_account_id)) {
      const payload = take_pending_send_payload(id);

      this.remove(id);
      remove_pending_thread_reply(id);
      pending.on_undo?.();
      hold_undo_event({ id, pending, payload });
      show_toast(
        pending.owner_account_id
          ? get_active_translations().common.undo_send_held_for_account
          : get_active_translations().common.undo_send_account_unknown,
        pending.owner_account_id ? "info" : "error",
      );

      return false;
    }

    if (pending.timeout_id !== undefined) {
      window.clearTimeout(pending.timeout_id);
    }
    this.pending_sends.set(id, { ...pending, is_in_flight: true });
    forget_waiting_tab_send(id);
    this.notify();

    return true;
  }

  get(id: string): PendingSend | undefined {
    return this.pending_sends.get(id);
  }

  get_all(): PendingSend[] {
    return Array.from(this.pending_sends.values()).sort(
      (a, b) => a.scheduled_time - b.scheduled_time,
    );
  }

  get_time_remaining(id: string): number {
    const pending = this.pending_sends.get(id);

    if (!pending) return 0;
    const remaining = Math.max(
      0,
      Math.ceil((pending.scheduled_time - Date.now()) / 1000),
    );

    return remaining;
  }

  clear(): void {
    for (const pending of this.pending_sends.values()) {
      if (pending.timeout_id !== undefined) {
        window.clearTimeout(pending.timeout_id);
      }
    }
    this.pending_sends.clear();
    pending_send_payloads.clear();
    this.notify();
  }
}

export const undo_send_manager = new UndoSendManager();

export function handle_restored_send_settled(
  queue_id: string,
  status: TerminalSendStatus,
  sent_id?: string,
): void {
  const restored = undo_send_manager
    .get_all()
    .find((pending) => pending.server_queue_id === queue_id);

  if (restored) {
    undo_send_manager.remove(restored.id);
  }

  settle_queued_send_drafts().catch((caught) =>
    ignore_error("hooks/use_undo_send:settle_queued_send_drafts", caught),
  );

  if (status !== "sent") return;

  invalidate_mail_stats();
  emit_email_sent();

  if (restored?.thread_token) {
    emit_thread_reply_sent({
      thread_token: restored.thread_token,
      optimistic_id: restored.optimistic_id,
      sent_id,
    });
  }
}

export function settle_restored_sends_missing_from_server(): void {
  const known_queue_ids = new Set(
    server_undo_manager.get_all_sends().map((pending) => pending.queue_id),
  );

  for (const pending of undo_send_manager.get_all()) {
    if (!pending.is_restored || !pending.server_queue_id) continue;
    if (known_queue_ids.has(pending.server_queue_id)) continue;

    handle_restored_send_settled(pending.server_queue_id, "sent");
  }
}

export function has_tab_timer_sends(): boolean {
  return undo_send_manager.get_all().some(is_tab_timer_send);
}

export function take_interrupted_tab_sends(): number {
  const entries = read_waiting_tab_sends();

  if (entries.length === 0) return 0;

  const tab_id = get_tab_id();
  const now = Date.now();
  const remaining = entries.filter((entry) =>
    entry.tab === tab_id
      ? !!undo_send_manager.get(entry.id)
      : entry.due + OTHER_TAB_GRACE_MS > now,
  );
  const interrupted = entries.length - remaining.length;

  if (interrupted > 0) write_waiting_tab_sends(remaining);

  return interrupted;
}

export function next_interrupted_tab_send_check_ms(): number | null {
  const tab_id = get_tab_id();
  const other = read_waiting_tab_sends().filter(
    (entry) => entry.tab !== tab_id,
  );

  if (other.length === 0) return null;

  const latest_due = Math.max(...other.map((entry) => entry.due));

  return Math.max(0, latest_due + OTHER_TAB_GRACE_MS - Date.now()) + 1_000;
}

function install_tab_timer_unload_guards(): void {
  if (typeof window === "undefined") return;

  window.addEventListener("beforeunload", (event) => {
    if (device_traces_erased() || !has_tab_timer_sends()) return;

    event.preventDefault();
    event.returnValue = "";
  });
}

install_tab_timer_unload_guards();

export async function clear_undo_send_state(
  signed_out_account_id?: string,
): Promise<void> {
  if (signed_out_account_id) {
    for (const pending of undo_send_manager.get_all()) {
      const owner = pending.owner_account_id;

      if (pending.is_in_flight || pending.is_server_queued) continue;
      if (owner && owner !== signed_out_account_id) continue;

      take_pending_send_payload(pending.id);
      undo_send_manager.remove(pending.id);
      remove_pending_thread_reply(pending.id);
    }

    return;
  }

  const kept: Promise<void>[] = [];

  for (const pending of undo_send_manager.get_all()) {
    if (!is_tab_timer_send(pending) || pending.is_in_flight) continue;

    const payload = take_pending_send_payload(pending.id);
    const owner = pending.owner_account_id;

    if (!owner) continue;

    mark_switch_send(owner, pending.id);
    kept.push(
      keep_held_compose(owner, { id: pending.id, pending, payload })
        .then(() => settle_switch_send(owner, pending.id))
        .catch((caught) =>
          ignore_error("hooks/use_undo_send:clear_undo_send_state", caught),
        ),
    );
  }

  undo_send_manager.clear();
  clear_storage();
  write_waiting_tab_sends([]);
  await Promise.all(kept);
}

export interface UndoSendEvent {
  id: string;
  pending: PendingSend;
  payload?: PendingSendPayload;
  restore_key?: string;
  restore_owner?: string;
  interactive?: boolean;
  report_open?: (result: RestoreOpenResult) => void;
  consume?: () => void;
}

type UndoSendDispatchStatus = "unhandled" | "consumed" | "opening";

export type UndoSendDispatch =
  | { status: "unhandled" | "consumed" }
  | {
      status: "opening";
      settled: Promise<RestoredComposeOutcome>;
      expire: (on_late_confirm: () => void) => void;
    };

const RESTORE_KEY_PREFIX = "undo-restore:";

export function restore_key_for(id: string): string {
  return `${RESTORE_KEY_PREFIX}${id || "unnamed"}`;
}

export function dispatch_undo_send_event(
  id: string,
  pending: PendingSend,
  payload?: PendingSendPayload,
  interactive = false,
): UndoSendDispatch {
  const restore_key = restore_key_for(id);

  if (restored_compose_is_opening(restore_key)) return { status: "unhandled" };

  const state: { status: UndoSendDispatchStatus } = { status: "unhandled" };
  let resolve_settled: (outcome: RestoredComposeOutcome) => void = () =>
    undefined;
  const settled = new Promise<RestoredComposeOutcome>((resolve) => {
    resolve_settled = resolve;
  });
  const ticket = {
    report_open: (result: RestoreOpenResult) => {
      if (result === "opened" && state.status === "unhandled") {
        state.status = "opening";
      }
    },
    settle: (outcome: RestoredComposeOutcome) => {
      if (outcome === "confirmed" && state.status === "unhandled") {
        state.status = "opening";
      }
      resolve_settled(outcome);
    },
  };

  register_restored_compose(restore_key, ticket);

  try {
    window.dispatchEvent(
      new CustomEvent<UndoSendEvent>("astermail:undo-send", {
        detail: {
          id,
          pending,
          payload,
          restore_key,
          restore_owner: pending.owner_account_id ?? undefined,
          interactive,
          report_open: ticket.report_open,
          consume: () => {
            if (state.status === "unhandled") state.status = "consumed";
          },
        },
      }),
    );
  } finally {
    if (state.status !== "opening") {
      release_restored_compose(restore_key, ticket);
    }
  }

  if (state.status === "opening") {
    return {
      status: "opening",
      settled,
      expire: (on_late_confirm) =>
        expire_restored_compose(restore_key, ticket, on_late_confirm),
    };
  }

  return { status: state.status };
}

const held_undo_events = new Map<string, UndoSendEvent>();
const interactive_restores = new Set<string>();

function hold_undo_event(source: UndoSendEvent): boolean {
  const owner = source.pending.owner_account_id;

  if (!owner) return false;

  const id = source.id || `held-${crypto.randomUUID()}`;
  const event = { ...source, id, pending: { ...source.pending, id } };

  held_undo_events.set(id, event);
  keep_held_compose(owner, event).catch((caught) =>
    ignore_error("hooks/use_undo_send:hold_undo_event", caught),
  );

  return true;
}

export function drop_account_undo_state(account_id: string): Promise<void> {
  for (const [id, event] of Array.from(held_undo_events.entries())) {
    const owner = event.pending.owner_account_id;

    if (owner === account_id) {
      held_undo_events.delete(id);
      interactive_restores.delete(id);
    }
  }

  for (const pending of undo_send_manager.get_all()) {
    const owner = pending.owner_account_id;

    if (pending.is_in_flight || pending.is_server_queued) continue;
    if (owner && owner !== account_id) continue;

    take_pending_send_payload(pending.id);
    undo_send_manager.remove(pending.id);
    remove_pending_thread_reply(pending.id);
  }

  clear_account_mobile_compose_stash(account_id);
  void forget_sent_copy_uploads(account_id);

  return forget_account_held_compose(account_id);
}

export function held_undo_send_count(): number {
  return held_undo_events.size;
}

const RESTORE_CONFIRM_TIMEOUT_MS = 15_000;

type RestoreAttempt = "reopened" | "consumed" | "kept";

let restore_chain: Promise<unknown> = Promise.resolve();

function chain_restore(task: () => Promise<number>): Promise<number> {
  const run = restore_chain.then(task, task);

  restore_chain = run.catch((caught) =>
    ignore_error("hooks/use_undo_send:restore_held_compose", caught),
  );

  return run;
}

function wait_for_restore(
  settled: Promise<RestoredComposeOutcome>,
): Promise<RestoredComposeOutcome | "timeout"> {
  let timer: number | undefined;
  const timeout = new Promise<"timeout">((resolve) => {
    timer = window.setTimeout(
      () => resolve("timeout"),
      RESTORE_CONFIRM_TIMEOUT_MS,
    );
  });

  return Promise.race([settled, timeout]).finally(() => {
    if (timer !== undefined) window.clearTimeout(timer);
  });
}

async function forget_restored(account_id: string, id: string): Promise<void> {
  held_undo_events.delete(id);
  interactive_restores.delete(id);
  await forget_held_compose(account_id, id).catch((caught) =>
    ignore_error("hooks/use_undo_send:restore_forget", caught),
  );
}

async function restore_one(
  account_id: string,
  id: string,
  pending: PendingSend,
  payload: PendingSendPayload | undefined,
): Promise<RestoreAttempt> {
  const dispatch = dispatch_undo_send_event(
    id,
    pending,
    payload,
    interactive_restores.has(id),
  );

  if (dispatch.status !== "opening") {
    if (dispatch.status === "unhandled") return "kept";

    await forget_restored(account_id, id);

    return "consumed";
  }

  const outcome = await wait_for_restore(dispatch.settled);

  if (outcome === "timeout") {
    dispatch.expire(() => {
      forget_restored(account_id, id).catch((caught) =>
        ignore_error("hooks/use_undo_send:restore_late_confirm", caught),
      );
    });

    return "kept";
  }

  if (outcome !== "confirmed") return "kept";

  await forget_restored(account_id, id);

  if (payload?.attachments_missing) {
    show_toast(
      get_active_translations().common.held_send_attachments_missing,
      "info",
    );
  }

  return "reopened";
}

function held_in_restore_order(): [string, UndoSendEvent][] {
  const entries = Array.from(held_undo_events.entries());

  return [
    ...entries.filter(([id]) => interactive_restores.has(id)),
    ...entries.filter(([id]) => !interactive_restores.has(id)),
  ];
}

async function release_held_undo_sends_now(): Promise<number> {
  const live = live_account_id();
  let released = 0;

  if (!live) return 0;

  for (const [id, event] of held_in_restore_order()) {
    if (live_account_id() !== live) break;
    if (!held_undo_events.has(id)) continue;
    if (event.pending.owner_account_id !== live) continue;

    const attempt = await restore_one(live, id, event.pending, event.payload);

    if (attempt === "reopened") released++;
  }

  return released;
}

export function release_held_undo_sends(): Promise<number> {
  return chain_restore(release_held_undo_sends_now);
}

export function restore_held_compose_for_live_account(
  still_held: (id: string) => boolean = () => false,
): Promise<number> {
  return chain_restore(() => restore_held_compose_now(still_held));
}

async function restore_held_compose_now(
  still_held: (id: string) => boolean,
): Promise<number> {
  const live = live_account_id();

  if (!live) return 0;

  const entries = await claim_held_compose(live);

  if (live_account_id() !== live) return 0;

  const pending_here = entries.filter(
    (entry) => !held_undo_events.has(entry.id) && !still_held(entry.id),
  );
  let reopened = 0;
  let reopened_sends = 0;

  for (const entry of pending_here) {
    if (live_account_id() !== live) break;

    const attempt = await restore_one(
      live,
      entry.id,
      { ...entry.pending, is_restored: false, owner_account_id: live },
      entry.payload,
    );

    if (attempt !== "reopened") continue;

    reopened++;
    if (!entry.id.startsWith(HELD_DRAFT_ID_PREFIX)) reopened_sends++;
  }

  const lost = take_lost_switch_sends(
    live,
    new Set(entries.map((entry) => entry.id)),
  );

  if (lost > 0) {
    show_toast(get_active_translations().common.send_lost_on_switch, "error");
  } else if (reopened_sends > 0) {
    show_toast(
      get_active_translations().common.send_reopened_on_switch,
      "info",
    );
  }

  return reopened;
}

export type UndoSendCancelOutcome =
  | "cancelled"
  | "too_late"
  | "failed"
  | "offline"
  | "other_account"
  | "held_for_account"
  | "account_unknown";

function outcome_from_server(
  result: "cancelled" | "expired" | "failed" | "offline",
): UndoSendCancelOutcome {
  if (result === "expired") return "too_late";

  return result;
}

function undo_owner(pending: PendingSend): string | null {
  if (pending.owner_account_id) return pending.owner_account_id;
  if (known_account_count() > 1) return null;

  return live_account_id();
}

async function cancel_pending_send(id: string): Promise<UndoSendCancelOutcome> {
  const pending = undo_send_manager.get(id);

  if (!pending) return "too_late";

  if (pending.owner_account_id && !owner_is_live(pending.owner_account_id)) {
    return "other_account";
  }

  const owner = undo_owner(pending);

  if (!owner && known_account_count() <= 1) return "failed";

  let payload: PendingSendPayload | undefined;

  if (pending.is_server_queued && pending.server_queue_id) {
    const result = await cancel_server_queued_email_with_reason(
      pending.server_queue_id,
    ).catch((caught) => {
      ignore_error("hooks/use_undo_send:use_undo_send", caught);

      return "failed" as const;
    });
    const outcome = outcome_from_server(result);

    if (outcome !== "cancelled") return outcome;

    payload = take_pending_send_payload(id);
    undo_send_manager.remove(id);
  } else if (pending.timeout_id !== undefined) {
    if (pending.is_in_flight || pending.scheduled_time <= Date.now()) {
      return "too_late";
    }

    payload = take_pending_send_payload(id);
    undo_send_manager.remove(id);
    pending.on_undo?.();
  } else {
    const cancelled = cancel_queue_send(id);

    if (!cancelled) return "too_late";

    payload = take_pending_send_payload(id);
    undo_send_manager.remove(id);
  }

  remove_pending_thread_reply(id);
  play_iconic_sound("undo_send");

  if (!owner) return "account_unknown";

  const owned = { ...pending, owner_account_id: owner };

  if (!owner_is_live(owner)) {
    hold_undo_event({ id, pending: owned, payload });

    return "held_for_account";
  }

  reopen_undone_send(id, owned, payload, true);

  return "cancelled";
}

export function reopen_undone_send(
  id: string,
  pending: PendingSend,
  payload?: PendingSendPayload,
  interactive = false,
): void {
  const owner = undo_owner(pending);

  if (!owner) {
    show_toast(
      get_active_translations().common.undo_send_account_unknown,
      "error",
    );

    return;
  }

  const held_id = id || `held-${crypto.randomUUID()}`;

  hold_undo_event({
    id: held_id,
    pending: { ...pending, id: held_id, owner_account_id: owner },
    payload,
  });
  if (interactive) interactive_restores.add(held_id);

  release_held_undo_sends()
    .then(() => {
      if (interactive && held_undo_events.has(held_id)) {
        show_toast(
          get_active_translations().common.undo_send_opens_in_mailbox,
          "info",
        );
      }
    })
    .catch((caught) =>
      ignore_error("hooks/use_undo_send:reopen_release", caught),
    );
}

const cancels_in_flight = new Map<string, Promise<UndoSendCancelOutcome>>();

export function cancel_undo_send(id: string): Promise<UndoSendCancelOutcome> {
  const running = cancels_in_flight.get(id);

  if (running) return running;

  const run = cancel_pending_send(id).finally(() => {
    cancels_in_flight.delete(id);
  });

  cancels_in_flight.set(id, run);

  return run;
}

export type SendNowOutcome = "sent" | "missing" | "other_account";

export function send_undo_now(id: string): SendNowOutcome {
  const pending = undo_send_manager.get(id);

  if (!pending || pending.is_in_flight) return "missing";

  if (!owner_is_live(pending.owner_account_id)) return "other_account";

  undo_send_manager.remove(id);

  if (pending.is_server_queued && pending.server_queue_id) {
    send_server_queued_immediately(pending.server_queue_id).catch((caught) =>
      ignore_error("hooks/use_undo_send:use_undo_send", caught),
    );
  } else if (pending.on_send_immediately) {
    pending.on_send_immediately();
  } else {
    send_queue_now(id);
  }

  return "sent";
}

interface UseUndoSendReturn {
  pending_sends: PendingSend[];
  cancel_send: (id: string) => Promise<UndoSendCancelOutcome>;
  send_immediately: (id: string) => SendNowOutcome;
  get_time_remaining: (id: string) => number;
  remove_pending: (id: string) => void;
}

export function use_undo_send(): UseUndoSendReturn {
  const [pending_sends, set_pending_sends] = useState<PendingSend[]>([]);

  useEffect(() => {
    const unsubscribe = undo_send_manager.subscribe(set_pending_sends);

    return unsubscribe;
  }, []);

  const cancel_send = useCallback(
    (id: string): Promise<UndoSendCancelOutcome> => cancel_undo_send(id),
    [],
  );

  const send_immediately = useCallback(
    (id: string): SendNowOutcome => send_undo_now(id),
    [],
  );

  const get_time_remaining = useCallback((id: string): number => {
    return undo_send_manager.get_time_remaining(id);
  }, []);

  const remove_pending = useCallback((id: string): void => {
    undo_send_manager.remove(id);
  }, []);

  return {
    pending_sends,
    cancel_send,
    send_immediately,
    get_time_remaining,
    remove_pending,
  };
}
