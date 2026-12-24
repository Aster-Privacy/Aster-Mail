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
import type { SerializedState } from "./double_ratchet";

import {
  capped_key_ids,
  carry_replayed_marks,
  skipped_key_id,
} from "./ratchet_skipped_keys";
import {
  merge_ratchet_states,
  shares_ratchet_epoch,
  shares_session_sender,
} from "./ratchet_state_merge";

export const MAX_ARCHIVED_RATCHET_STATES = 2;

export type ArchivedRatchetState = SerializedState & {
  archived_at?: number;
  promoted_to?: string;
  promotion?: string;
};

function archived_entry_id({ state }: SerializedState): string {
  return `${state.dh_keypair.public_key}:${state.root_key}`;
}

function same_archived_session(
  a: SerializedState,
  b: SerializedState,
): boolean {
  return (
    archived_entry_id(a) === archived_entry_id(b) ||
    (Number.isFinite(a.state.created_at) &&
      a.state.created_at === b.state.created_at &&
      a.state.remote_identity_key === b.state.remote_identity_key &&
      a.state.bootstrap?.ephemeral_key === b.state.bootstrap?.ephemeral_key)
  );
}

function with_replayed_marks<T extends SerializedState>(
  entry: T,
  copy: SerializedState,
): T {
  const held = entry.state.skipped_message_keys ?? [];
  const skipped_message_keys = carry_replayed_marks(
    held,
    copy.state.skipped_message_keys ?? [],
  );

  return skipped_message_keys === held
    ? entry
    : { ...entry, state: { ...entry.state, skipped_message_keys } };
}

function archived_epoch({ state }: SerializedState): number {
  return state.epoch ?? 0;
}

function is_spent({ state }: SerializedState): boolean {
  return !state.skipped_message_keys?.length && !state.chain_key_recv;
}

function next_to_drop(kept: ArchivedRatchetState[]): number {
  const older = kept.slice(0, -1);
  const spent = older.findIndex(is_spent);

  if (spent >= 0) return spent;

  return Math.max(
    older.findIndex(({ state }) => !state.skipped_message_keys?.length),
    0,
  );
}

export function trim_archive(
  entries: ArchivedRatchetState[],
  becoming_active: SerializedState | null = null,
): ArchivedRatchetState[] {
  const promoted = entries.filter(
    (entry) =>
      entry.promoted_to !== undefined ||
      (becoming_active && same_archived_session(entry, becoming_active)),
  );
  const kept = entries.filter((entry) => !promoted.includes(entry));

  while (kept.length > MAX_ARCHIVED_RATCHET_STATES) {
    kept.splice(next_to_drop(kept), 1);
  }

  return [...promoted, ...kept];
}

export function with_archived_session(
  entries: ArchivedRatchetState[],
  session: SerializedState,
  now: number,
  keep_progress = false,
): ArchivedRatchetState[] {
  const previous = entries.find((entry) =>
    same_archived_session(entry, session),
  );

  if (previous && archived_epoch(previous) > archived_epoch(session)) {
    const marked = with_replayed_marks(previous, session);

    return marked === previous
      ? entries
      : entries.map((entry) => (entry === previous ? marked : entry));
  }

  const { state } =
    previous && keep_progress
      ? merge_ratchet_states(previous, session)
      : with_replayed_marks(session, previous ?? session);

  return [
    ...entries.filter((entry) => !same_archived_session(entry, session)),
    {
      state,
      conversation_id: session.conversation_id,
      archived_at: previous?.archived_at ?? now,
    },
  ];
}

function without_promoted_to(
  entry: ArchivedRatchetState,
): ArchivedRatchetState {
  const unmarked = { ...entry };

  delete unmarked.promoted_to;

  return unmarked;
}

export function with_promoted_session(
  entries: ArchivedRatchetState[],
  before: SerializedState,
  promoted: SerializedState,
  promotion?: string,
): ArchivedRatchetState[] {
  return entries.map((entry) =>
    archived_entry_id(entry) === archived_entry_id(before)
      ? {
          ...entry,
          promoted_to: promoted.state.dh_keypair.public_key,
          promotion,
        }
      : without_promoted_to(entry),
  );
}

function skipped_key_ids(session: SerializedState): string[] {
  return (session.state.skipped_message_keys ?? []).map(skipped_key_id);
}

export function settle_archive(
  entries: ArchivedRatchetState[],
  active: SerializedState,
  replaced: SerializedState | null,
  saved_promotions: string[] = [],
): { kept: ArchivedRatchetState[]; changed: boolean } {
  const steps =
    replaced && same_archived_session(replaced, active)
      ? [active, replaced]
      : [active];
  const capped = capped_key_ids(
    steps.length > 1 ? (replaced?.state.skipped_message_keys ?? []) : [],
    active.state,
  );
  const owned = new Set(
    steps.flatMap(skipped_key_ids).filter((id) => !capped.has(id)),
  );
  let changed = false;
  const kept = entries.flatMap((stored) => {
    const held = stored.state.skipped_message_keys ?? [];
    const pending = held.filter((key) => !owned.has(skipped_key_id(key)));
    const same_epoch = shares_ratchet_epoch(stored.state, active.state);
    const is_promoted = steps.some(
      ({ state }) => state.dh_keypair.public_key === stored.promoted_to,
    );
    const is_saved =
      stored.promotion === undefined
        ? is_promoted
        : saved_promotions.includes(stored.promotion);

    if (is_saved || ((same_epoch || is_promoted) && pending.length === 0)) {
      changed = true;

      return [];
    }

    const entry = is_promoted ? without_promoted_to(stored) : stored;

    if (is_promoted) changed = true;

    if (same_epoch) {
      if (pending.length === held.length && !entry.state.chain_key_recv) {
        return [entry];
      }

      changed = true;

      return [
        {
          ...entry,
          state: {
            ...entry.state,
            chain_key_recv: null,
            skipped_message_keys: pending,
          },
        },
      ];
    }

    if (
      !shares_session_sender(entry.state, active.state) ||
      (active.state.session_binding &&
        active.state.session_binding !== entry.state.session_binding)
    ) {
      return [entry];
    }

    if (pending.length === held.length) return [entry];

    changed = true;

    return [
      { ...entry, state: { ...entry.state, skipped_message_keys: pending } },
    ];
  });

  return { kept, changed };
}
