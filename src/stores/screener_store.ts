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

import type { BlockMode } from "@/services/api/blocked_senders";
import type {
  ScreenerDecisionKind,
  ScreenerScope,
  ScreenerSettings,
} from "@/services/api/screener";

import {
  block_held_sender,
  get_screener_settings,
  list_held_senders,
  release_held_sender,
  save_screener_settings,
  undo_screener_decision,
} from "@/services/api/screener";
import {
  block_sender,
  get_default_block_mode,
  unblock_sender_by_token,
} from "@/services/api/blocked_senders";
import { load_held_items } from "@/components/screener/held_items";
import { release_contact_senders } from "@/components/screener/release_contacts";
import {
  build_held_sender_view,
  senders_in_scope,
  sort_held_senders,
  type HeldSenderView,
} from "@/components/screener/screener_model";
import { show_toast } from "@/components/toast/simple_toast";
import { get_active_translations } from "@/lib/i18n/translations";

export type ScreenerAvailability = "unknown" | "unsupported" | "available";

export interface PendingDecision {
  kind: ScreenerDecisionKind;
  scope: ScreenerScope;
  destination: string;
  mode: BlockMode;
  decision_id: string | null;
  moved: number;
  state: "sending" | "done" | "failed";
  covered: string[];
  blocked_token: string | null;
}

export interface ScreenerSnapshot {
  availability: ScreenerAvailability;
  settings: ScreenerSettings | null;
  senders: HeldSenderView[];
  decided: Record<string, PendingDecision>;
  loading: boolean;
  load_error: boolean;
  last_decided_ids: string[];
}

export interface DecisionInput {
  kind: ScreenerDecisionKind;
  scope: ScreenerScope;
  destination?: string;
  mode?: BlockMode;
}

const STALE_MS = 60_000;

const INITIAL: ScreenerSnapshot = {
  availability: "unknown",
  settings: null,
  senders: [],
  decided: {},
  loading: false,
  load_error: false,
  last_decided_ids: [],
};

let session = 0;
let snapshot: ScreenerSnapshot = INITIAL;
let pending_load: Promise<void> | null = null;
let pending_load_with_items = false;
let items_loaded = false;
let loaded_at = 0;
let settings_version = 0;
let saves_in_flight = 0;
let save_chain: Promise<unknown> = Promise.resolve();
const listeners = new Set<() => void>();

function set_snapshot(patch: Partial<ScreenerSnapshot>): void {
  snapshot = { ...snapshot, ...patch };
  for (const listener of listeners) listener();
}

function set_decision(id: string, decision: PendingDecision | null): void {
  const decided = { ...snapshot.decided };

  if (decision) decided[id] = decision;
  else delete decided[id];

  set_snapshot({ decided });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function get_screener_snapshot(): ScreenerSnapshot {
  return snapshot;
}

export const screener_subscription = [
  subscribe,
  get_screener_snapshot,
  get_screener_snapshot,
] as const;

export function get_screener_session(): number {
  return session;
}

export const session_subscription = [
  subscribe,
  get_screener_session,
  get_screener_session,
] as const;

export function reset_screener_store(): void {
  session += 1;
  snapshot = INITIAL;
  pending_load = null;
  pending_load_with_items = false;
  items_loaded = false;
  loaded_at = 0;
  settings_version = 0;
  saves_in_flight = 0;
  save_chain = Promise.resolve();
  for (const listener of listeners) listener();
}

function covered_ids(state: ScreenerSnapshot): Set<string> {
  const covered = new Set<string>();

  for (const [id, decision] of Object.entries(state.decided)) {
    if (decision.state === "failed") continue;
    for (const other of decision.covered) {
      if (other !== id) covered.add(other);
    }
  }

  return covered;
}

export function visible_senders(state: ScreenerSnapshot): HeldSenderView[] {
  const covered = covered_ids(state);

  return state.senders.filter((sender) => !covered.has(sender.id));
}

export function waiting_senders(state: ScreenerSnapshot): HeldSenderView[] {
  return visible_senders(state).filter((sender) => {
    const decision = state.decided[sender.id];

    return !decision || decision.state === "failed";
  });
}

function settings_unchanged_since(version: number): boolean {
  return version === settings_version && saves_in_flight === 0;
}

function with_address_ids(settings: ScreenerSettings): ScreenerSettings {
  return settings.address_ids ? settings : { ...settings, address_ids: [] };
}

async function fetch_queue(with_items: boolean): Promise<void> {
  const started = session;
  const version = settings_version;
  const settings = await get_screener_settings();

  if (started !== session) return;

  if (settings.status === "unsupported") {
    set_snapshot({ availability: "unsupported", load_error: false });

    return;
  }

  if (settings.status === "error") {
    set_snapshot({ load_error: true });

    return;
  }

  if (settings_unchanged_since(version) || !snapshot.settings) {
    set_snapshot({
      availability: "available",
      settings: with_address_ids(settings.data),
    });
  } else {
    set_snapshot({ availability: "available" });
  }

  const current = snapshot.settings ?? settings.data;

  if (!current.enabled) {
    items_loaded = false;
    set_snapshot({ senders: [], decided: {}, load_error: false });

    return;
  }

  const listed = await list_held_senders();

  if (started !== session) return;

  if (listed.status !== "ok") {
    set_snapshot({ load_error: true });

    return;
  }

  const released = new Set(
    await release_contact_senders(listed.data, current.bypass.contacts),
  );

  if (started !== session) return;
  const remaining = listed.data.filter((wire) => !released.has(wire.id));
  const by_id = new Map<
    string,
    Awaited<ReturnType<typeof load_held_items>>[number]
  >();

  if (with_items) {
    const all_ids = Array.from(
      new Set(remaining.flatMap((wire) => wire.item_ids)),
    );

    if (all_ids.length > 0) {
      const opened = await load_held_items(all_ids).catch(() => []);

      if (started !== session) return;
      for (const item of opened) by_id.set(item.id, item);
    }
  }

  const now = new Date();
  const held = remaining.map((wire) => {
    const items = with_items
      ? wire.item_ids
          .map((item_id) => by_id.get(item_id))
          .filter((entry): entry is NonNullable<typeof entry> => entry != null)
      : [];

    return build_held_sender_view(wire, items, now);
  });
  const listed_ids = new Set(held.map((view) => view.id));
  const active = Object.entries(snapshot.decided).filter(
    ([, decision]) => decision.state !== "failed",
  );
  const keep_ids = new Set(
    active.flatMap(([id, decision]) => [id, ...decision.covered]),
  );
  const kept = snapshot.senders.filter(
    (sender) => keep_ids.has(sender.id) && !listed_ids.has(sender.id),
  );
  const present = new Set([...listed_ids, ...kept.map((sender) => sender.id)]);
  const decided = Object.fromEntries(active.filter(([id]) => present.has(id)));

  items_loaded = with_items;
  loaded_at = Date.now();
  set_snapshot({
    senders: sort_held_senders([...held, ...kept]),
    decided,
    load_error: false,
  });
}

export function load_screener(
  options: { force?: boolean; with_items?: boolean } = {},
): Promise<void> {
  const started = session;
  const with_items = options.with_items ?? items_loaded;

  if (pending_load) {
    if (!options.force && (!with_items || pending_load_with_items)) {
      return pending_load;
    }

    return pending_load.then(() => {
      if (started === session) return load_screener({ ...options, with_items });
    });
  }
  if (!options.force && snapshot.availability === "unsupported") {
    return Promise.resolve();
  }

  pending_load_with_items = with_items;
  set_snapshot({ loading: true });
  pending_load = fetch_queue(with_items)
    .catch(() => {
      if (started === session) set_snapshot({ load_error: true });
    })
    .finally(() => {
      if (started !== session) return;
      pending_load = null;
      pending_load_with_items = false;
      set_snapshot({ loading: false });
    });

  return pending_load;
}

export function refresh_screener_if_stale(
  options: { with_items?: boolean } = {},
): Promise<void> {
  if (snapshot.availability === "unsupported") return Promise.resolve();
  const needs_items = Boolean(options.with_items) && !items_loaded;

  if (
    !needs_items &&
    Date.now() - loaded_at < STALE_MS &&
    !snapshot.load_error
  ) {
    return Promise.resolve();
  }

  return load_screener(options);
}

function translations() {
  return get_active_translations();
}

function remove_sender(id: string): void {
  set_snapshot({
    senders: snapshot.senders.filter((sender) => sender.id !== id),
  });
  set_decision(id, null);
}

export async function decide_sender(
  id: string,
  input: DecisionInput,
): Promise<boolean> {
  const started = session;
  const sender = snapshot.senders.find((entry) => entry.id === id);
  const existing = snapshot.decided[id];

  if (!sender) return false;
  if (existing && existing.state !== "failed") return false;
  if (input.scope === "domain" && !sender.can_scope_domain) return false;

  const destination = input.destination ?? "inbox";
  const covered = senders_in_scope(
    waiting_senders(snapshot),
    sender,
    input.scope,
  );
  let current: PendingDecision = {
    kind: input.kind,
    scope: input.scope,
    destination,
    mode: input.mode ?? "block",
    decision_id: null,
    moved: 0,
    state: "sending",
    covered,
    blocked_token: null,
  };

  set_decision(id, current);

  if (input.kind === "block" && !input.mode) {
    const mode = await get_default_block_mode().catch(
      () => "block" as BlockMode,
    );

    if (started !== session) return false;
    if (mode !== current.mode) {
      current = { ...current, mode };
      set_decision(id, current);
    }
  }

  if (input.kind === "block") {
    const target = input.scope === "domain" ? sender.domain : sender.address;
    const added = await block_sender(
      target,
      sender.name,
      current.mode,
      input.scope === "domain",
    ).catch(() => ({ error: "failed" as string, data: undefined }));

    if (started !== session) return false;
    if (added.error || !added.data) {
      set_decision(id, { ...current, state: "failed" });
      show_toast(translations().common.something_went_wrong_try_again, "error");

      return false;
    }

    current = { ...current, blocked_token: added.data.sender_token };
    set_decision(id, current);
  }

  const result =
    input.kind === "let_in"
      ? await release_held_sender(id, {
          scope: input.scope,
          destination,
          address: sender.address,
        })
      : await block_held_sender(id, {
          scope: input.scope,
          mode: current.mode,
          address: sender.address,
        });

  if (started !== session) return false;
  if (result.status !== "ok") {
    if (current.blocked_token) {
      await unblock_sender_by_token(current.blocked_token).catch(() => null);
      if (started !== session) return false;
    }

    if (result.status === "unsupported") {
      remove_sender(id);
      show_toast(translations().mail.screener_sender_gone, "info");

      return false;
    }

    set_decision(id, { ...current, state: "failed" });
    show_toast(translations().common.something_went_wrong_try_again, "error");

    return false;
  }

  set_decision(id, {
    ...current,
    state: "done",
    decision_id: result.data.decision_id,
    moved: result.data.moved,
  });
  set_snapshot({
    last_decided_ids: [
      ...snapshot.last_decided_ids.filter((entry) => entry !== id),
      id,
    ],
  });

  return true;
}

export async function undo_sender(id: string): Promise<boolean> {
  const started = session;
  const decision = snapshot.decided[id];

  if (!decision || decision.state !== "done" || !decision.decision_id) {
    return false;
  }

  set_decision(id, { ...decision, state: "sending" });

  const result = await undo_screener_decision(decision.decision_id);

  if (started !== session) return false;
  if (result.status !== "ok") {
    set_decision(id, decision);
    show_toast(translations().mail.screener_undo_failed, "error");

    return false;
  }

  if (decision.blocked_token) {
    await unblock_sender_by_token(decision.blocked_token).catch(() => null);
    if (started !== session) return false;
  }

  set_decision(id, null);
  set_snapshot({
    last_decided_ids: snapshot.last_decided_ids.filter((entry) => entry !== id),
  });

  return true;
}

export async function undo_settled_decision(
  decision: PendingDecision,
): Promise<boolean> {
  const started = session;

  if (!decision.decision_id) return false;

  const result = await undo_screener_decision(decision.decision_id);

  if (started !== session) return false;
  if (result.status !== "ok") {
    show_toast(translations().mail.screener_undo_failed, "error");

    return false;
  }

  if (decision.blocked_token) {
    await unblock_sender_by_token(decision.blocked_token).catch(() => null);
    if (started !== session) return false;
  }

  await load_screener({ force: true });

  return true;
}

export function undo_last_decision(): Promise<boolean> {
  const last = [...snapshot.last_decided_ids]
    .reverse()
    .find((id) => snapshot.decided[id]?.state === "done");

  return last ? undo_sender(last) : Promise.resolve(false);
}

export function clear_settled_decisions(): void {
  const settled = new Set<string>();

  for (const [id, decision] of Object.entries(snapshot.decided)) {
    if (decision.state !== "done") continue;
    for (const other of decision.covered) settled.add(other);
    settled.add(id);
  }

  if (settled.size === 0) return;

  set_snapshot({
    senders: snapshot.senders.filter((sender) => !settled.has(sender.id)),
    decided: Object.fromEntries(
      Object.entries(snapshot.decided).filter(([id]) => !settled.has(id)),
    ),
    last_decided_ids: [],
  });
}

export async function update_screener_settings(
  patch: Partial<ScreenerSettings>,
): Promise<boolean> {
  const started = session;
  const previous = snapshot.settings;

  if (!previous) return false;

  const next = { ...previous, ...patch };
  const version = ++settings_version;

  set_snapshot({ settings: next });
  saves_in_flight += 1;

  const sending = save_chain.then(() => {
    if (started !== session) return null;

    return save_screener_settings(next);
  });

  save_chain = sending.catch(() => null);

  const result = await sending
    .catch(() => ({ status: "error" as const, message: "failed" }))
    .finally(() => {
      if (started === session) saves_in_flight -= 1;
    });

  if (started !== session) return false;
  if (!result || result.status !== "ok") {
    set_snapshot({
      settings: snapshot.settings === next ? previous : snapshot.settings,
    });
    show_toast(translations().common.something_went_wrong_try_again, "error");

    return false;
  }

  if (version === settings_version) {
    set_snapshot({ settings: with_address_ids(result.data) });
  }

  if (result.data.enabled !== previous.enabled) {
    await load_screener({ force: true });
  }

  return true;
}
