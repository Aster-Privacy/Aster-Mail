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

import { useSyncExternalStore } from "react";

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

let snapshot: ScreenerSnapshot = INITIAL;
let pending_load: Promise<void> | null = null;
let loaded_at = 0;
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

export function use_screener(): ScreenerSnapshot {
  return useSyncExternalStore(
    subscribe,
    get_screener_snapshot,
    get_screener_snapshot,
  );
}

export function reset_screener_store(): void {
  snapshot = INITIAL;
  pending_load = null;
  loaded_at = 0;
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

async function fetch_queue(): Promise<void> {
  const settings = await get_screener_settings();

  if (settings.status === "unsupported") {
    set_snapshot({ availability: "unsupported", load_error: false });

    return;
  }

  if (settings.status === "error") {
    set_snapshot({ load_error: true });

    return;
  }

  set_snapshot({ availability: "available", settings: settings.data });

  if (!settings.data.enabled) {
    set_snapshot({ senders: [], decided: {}, load_error: false });

    return;
  }

  const listed = await list_held_senders();

  if (listed.status !== "ok") {
    set_snapshot({ load_error: true });

    return;
  }

  const now = new Date();
  const views = await Promise.all(
    listed.data.map(async (wire) => {
      const items = await load_held_items(wire.item_ids).catch(() => []);

      return build_held_sender_view(wire, items, now);
    }),
  );
  const released = new Set(
    await release_contact_senders(views, settings.data.bypass.contacts),
  );
  const held = views.filter((view) => !released.has(view.id));
  const listed_ids = new Set(held.map((view) => view.id));
  const decided = Object.fromEntries(
    Object.entries(snapshot.decided).filter(
      ([id, decision]) => decision.state !== "failed" && listed_ids.has(id),
    ),
  );
  const kept = snapshot.senders.filter(
    (sender) => decided[sender.id] && !listed_ids.has(sender.id),
  );

  loaded_at = Date.now();
  set_snapshot({
    senders: sort_held_senders([...held, ...kept]),
    decided,
    load_error: false,
  });
}

export function load_screener(
  options: { force?: boolean } = {},
): Promise<void> {
  if (pending_load) return pending_load;
  if (!options.force && snapshot.availability === "unsupported") {
    return Promise.resolve();
  }

  set_snapshot({ loading: true });
  pending_load = fetch_queue()
    .catch(() => {
      set_snapshot({ load_error: true });
    })
    .finally(() => {
      pending_load = null;
      set_snapshot({ loading: false });
    });

  return pending_load;
}

export function refresh_screener_if_stale(): Promise<void> {
  if (snapshot.availability === "unsupported") return Promise.resolve();
  if (Date.now() - loaded_at < STALE_MS && !snapshot.load_error) {
    return Promise.resolve();
  }

  return load_screener();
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
  const draft: PendingDecision = {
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

  set_decision(id, draft);

  if (input.kind === "block" && !input.mode) {
    draft.mode = await get_default_block_mode().catch(
      () => "block" as BlockMode,
    );
  }

  if (input.kind === "block") {
    const target = input.scope === "domain" ? sender.domain : sender.address;
    const added = await block_sender(
      target,
      sender.name,
      draft.mode,
      input.scope === "domain",
    ).catch(() => ({ error: "failed" as string, data: undefined }));

    if (added.error || !added.data) {
      set_decision(id, { ...draft, state: "failed" });
      show_toast(translations().common.something_went_wrong_try_again, "error");

      return false;
    }

    draft.blocked_token = added.data.sender_token;
  }

  const result =
    input.kind === "let_in"
      ? await release_held_sender(id, {
          scope: input.scope,
          destination,
          address: sender.address,
        })
      : await block_held_sender(id, { scope: input.scope, mode: draft.mode });

  if (result.status !== "ok") {
    if (draft.blocked_token) {
      await unblock_sender_by_token(draft.blocked_token).catch(() => null);
    }

    if (result.status === "unsupported") {
      remove_sender(id);
      show_toast(translations().mail.screener_sender_gone, "info");

      return false;
    }

    set_decision(id, { ...draft, state: "failed" });
    show_toast(translations().common.something_went_wrong_try_again, "error");

    return false;
  }

  set_decision(id, {
    ...draft,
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
  const decision = snapshot.decided[id];

  if (!decision || decision.state !== "done" || !decision.decision_id) {
    return false;
  }

  set_decision(id, { ...decision, state: "sending" });

  const result = await undo_screener_decision(decision.decision_id);

  if (result.status !== "ok") {
    set_decision(id, decision);
    show_toast(translations().mail.screener_undo_failed, "error");

    return false;
  }

  if (decision.blocked_token) {
    await unblock_sender_by_token(decision.blocked_token).catch(() => null);
  }

  set_decision(id, null);
  set_snapshot({
    last_decided_ids: snapshot.last_decided_ids.filter((entry) => entry !== id),
  });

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
  const previous = snapshot.settings;

  if (!previous) return false;

  const next = { ...previous, ...patch };

  set_snapshot({ settings: next });

  const result = await save_screener_settings(next);

  if (result.status !== "ok") {
    set_snapshot({
      settings: snapshot.settings === next ? previous : snapshot.settings,
    });
    show_toast(translations().common.something_went_wrong_try_again, "error");

    return false;
  }

  set_snapshot({ settings: result.data });

  if (result.data.enabled !== previous.enabled) {
    await load_screener({ force: true });
  }

  return true;
}
