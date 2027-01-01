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
import type {
  RatchetState,
  SerializedState,
  SkippedMessageKey,
} from "./double_ratchet";

import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

import {
  record_received_chain,
  type ReceivedChain,
} from "./ratchet_received_chains";
import {
  carry_replayed_marks,
  clamp_skipped_timestamps,
  skipped_key_id,
} from "./ratchet_skipped_keys";
import { is_session_binding } from "./ratchet_state_shape";

const MAX_MERGED_SKIPPED_KEYS = 2000;
const MAX_CREATED_AT_LEAD_MS = 24 * 60 * 60 * 1000;
const MAX_RETIRED_SEND_CATCH_UP = 1000;

export function merge_skipped_message_keys(
  a: SkippedMessageKey[],
  b: SkippedMessageKey[],
): SkippedMessageKey[] {
  return merge_skipped_keys(a, b);
}

function merge_skipped_keys(
  a: SkippedMessageKey[],
  b: SkippedMessageKey[],
): SkippedMessageKey[] {
  const by_id = new Map<string, SkippedMessageKey>();

  for (const key of clamp_skipped_timestamps([...a, ...b], Date.now())) {
    const id = skipped_key_id(key);
    const existing = by_id.get(id);

    if (!existing || key.timestamp > existing.timestamp) {
      by_id.set(id, { ...key });
    }
  }

  const merged = carry_replayed_marks([...by_id.values()], [...a, ...b]).sort(
    (x, y) => x.timestamp - y.timestamp,
  );

  return merged.slice(Math.max(0, merged.length - MAX_MERGED_SKIPPED_KEYS));
}

export function local_received_chains(state: RatchetState): ReceivedChain[] {
  const chains = state.received_chains ?? [];

  if (state.chain_key_recv === null || state.dh_remote_public === null) {
    return chains.map((chain) => ({ ...chain }));
  }

  return record_received_chain(
    chains,
    state.dh_remote_public,
    state.recv_message_number,
  );
}

export function seen_chains(state: RatchetState): ReceivedChain[] {
  const from_skipped = (state.skipped_message_keys ?? []).reduce<
    ReceivedChain[]
  >(
    (chains, key) =>
      record_received_chain(chains, key.dh_public, key.message_number + 1),
    [],
  );

  return local_received_chains(state).reduce(
    (chains, chain) =>
      record_received_chain(chains, chain.dh_public, chain.next),
    from_skipped,
  );
}

function is_same_session(a: RatchetState, b: RatchetState): boolean {
  const created = created_at_or_zero(a);

  return created !== 0 && created === created_at_or_zero(b);
}

function carried_reply_binding(
  winner: RatchetState,
  loser: RatchetState,
): RatchetState["reply_binding"] {
  const left = winner.reply_binding;
  const right = loser.reply_binding;

  if (!is_same_session(winner, loser)) return left;
  if (!left || !right) return undefined;
  if ((winner.session_binding ?? "") !== (loser.session_binding ?? "")) {
    return undefined;
  }

  return left.own_identity_key === right.own_identity_key &&
    left.peer_identity_key === right.peer_identity_key &&
    left.x3dh_version === right.x3dh_version &&
    left.pq_used === right.pq_used
    ? { ...left }
    : undefined;
}

function sole_confirmed(a: RatchetState, b: RatchetState): RatchetState | null {
  if (!a.unconfirmed_start === !b.unconfirmed_start) return null;
  if (is_same_session(a, b)) return null;

  return a.unconfirmed_start ? b : a;
}

export function shares_session_sender(
  a: RatchetState,
  b: RatchetState,
): boolean {
  if (a.remote_identity_key && b.remote_identity_key) {
    return a.remote_identity_key === b.remote_identity_key;
  }

  return is_same_session(a, b);
}

function receive_floors(state: RatchetState): Map<string, number> {
  const floors = new Map<string, number>();

  for (const chain of local_received_chains(state)) {
    floors.set(
      chain.dh_public,
      Math.max(floors.get(chain.dh_public) ?? 0, chain.next),
    );
  }

  return floors;
}

interface ReceiveProgress {
  holds: (key: SkippedMessageKey) => boolean;
  is_pending: (key: SkippedMessageKey) => boolean;
}

function receive_progress(state: RatchetState): ReceiveProgress {
  const floors = receive_floors(state);
  const held = new Set((state.skipped_message_keys ?? []).map(skipped_key_id));
  const holds = (key: SkippedMessageKey) => held.has(skipped_key_id(key));

  return {
    holds,
    is_pending: (key) =>
      key.message_number >= (floors.get(key.dh_public) ?? 0) || holds(key),
  };
}

function remote_keys_still_pending(
  local: RatchetState,
  remote: RatchetState,
  archived: RatchetState[],
): SkippedMessageKey[] {
  const current = receive_progress(local);
  const earlier = shares_session_sender(local, remote)
    ? []
    : archived
        .filter((state) => shares_session_sender(state, remote))
        .map(receive_progress);

  return (remote.skipped_message_keys ?? []).filter(
    (key) =>
      earlier.every((session) => session.is_pending(key)) &&
      (current.is_pending(key) ||
        earlier.some((session) => session.holds(key))),
  );
}

function same_epoch(a: RatchetState, b: RatchetState): boolean {
  return (
    a.dh_keypair.public_key === b.dh_keypair.public_key &&
    a.dh_remote_public === b.dh_remote_public &&
    a.root_key === b.root_key
  );
}

export function shares_ratchet_epoch(
  a: RatchetState,
  b: RatchetState,
): boolean {
  return same_epoch(a, b);
}

function pick_newer_epoch(
  local: RatchetState,
  remote: RatchetState,
): RatchetState {
  const local_epoch = local.epoch ?? 0;
  const remote_epoch = remote.epoch ?? 0;

  if (local_epoch !== remote_epoch) {
    return local_epoch > remote_epoch ? local : remote;
  }

  if (local.updated_at !== remote.updated_at) {
    return local.updated_at > remote.updated_at ? local : remote;
  }

  return tie_digest(local) > tie_digest(remote) ? local : remote;
}

function tie_digest(state: RatchetState): string {
  const digest = (value: string) =>
    bytesToHex(sha256(new TextEncoder().encode(value)));

  return `${digest(state.root_key ?? "")}${digest(state.dh_keypair.public_key)}`;
}

function created_at_or_zero(state: RatchetState): number {
  const value = state.created_at;

  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : 0;
}

function newer_session(a: RatchetState, b: RatchetState): RatchetState | null {
  const first = created_at_or_zero(a);
  const second = created_at_or_zero(b);

  if (first === 0 || second === 0 || first === second) return null;
  if (a.session_binding && a.session_binding === b.session_binding) return null;
  if (Math.max(first, second) > Date.now() + MAX_CREATED_AT_LEAD_MS) return null;

  const newer = first > second ? a : b;
  const older = newer === a ? b : a;

  return older.updated_at < newer.created_at ? newer : null;
}

function pick_winner(
  local: RatchetState,
  remote: RatchetState,
  remote_versioned: boolean,
): RatchetState {
  const confirmed = sole_confirmed(local, remote);

  if (confirmed) return confirmed;

  const newer = newer_session(local, remote);

  if (newer) return newer;

  if (remote_versioned) return pick_newer_epoch(local, remote);

  if (created_at_or_zero(remote) < created_at_or_zero(local)) {
    return local;
  }

  const local_epoch = local.epoch ?? 0;
  const remote_epoch = remote.epoch ?? 0;

  if (remote_epoch !== local_epoch) {
    return remote_epoch > local_epoch ? remote : local;
  }

  if (
    remote.updated_at === local.updated_at &&
    created_at_or_zero(remote) > created_at_or_zero(local)
  ) {
    return remote;
  }

  return remote.updated_at > local.updated_at ? remote : local;
}

export function archived_session_supersedes(
  archived: SerializedState,
  loaded: SerializedState | null,
  turned_ratchet = false,
): boolean {
  if (!loaded) return true;

  const confirmed = sole_confirmed(archived.state, loaded.state);

  if (confirmed) return confirmed === archived.state;

  return (
    turned_ratchet ||
    created_at_or_zero(archived.state) > created_at_or_zero(loaded.state)
  );
}

export function server_replacement_supersedes(
  server: SerializedState,
  loaded: SerializedState | null,
): boolean {
  if (!loaded) return true;

  if (server.conversation_id !== loaded.conversation_id) return false;

  if (same_epoch(server.state, loaded.state)) return false;

  const confirmed = sole_confirmed(server.state, loaded.state);

  if (confirmed) return confirmed === server.state;

  if (server_session_predates(server, loaded)) return false;

  const newer = newer_session(server.state, loaded.state);

  if (newer) return newer === server.state;

  return pick_newer_epoch(loaded.state, server.state) === server.state;
}

export function server_session_predates(
  server: SerializedState,
  loaded: SerializedState | null,
): boolean {
  if (!loaded || server.conversation_id !== loaded.conversation_id) {
    return false;
  }

  const server_created = created_at_or_zero(server.state);

  return (
    server_created > 0 && server_created < created_at_or_zero(loaded.state)
  );
}

export function merge_discards_local_epoch(
  local: SerializedState,
  remote: SerializedState,
  remote_versioned = true,
): boolean {
  if (local.conversation_id !== remote.conversation_id) return false;

  if (same_epoch(local.state, remote.state)) return false;

  return (
    pick_winner(local.state, remote.state, remote_versioned) !== local.state
  );
}

function carried_session_binding(
  winner: RatchetState,
  local: RatchetState,
  remote: RatchetState,
): string | undefined {
  if (winner.session_binding) return winner.session_binding;

  const created = created_at_or_zero(winner);

  if (created === 0) return undefined;

  for (const other of [local, remote]) {
    if (
      other !== winner &&
      is_session_binding(other.session_binding) &&
      created_at_or_zero(other) === created
    ) {
      return other.session_binding;
    }
  }

  return undefined;
}

function same_session_binding(
  local: RatchetState,
  remote: RatchetState,
): string | undefined {
  if (local.session_binding) return local.session_binding;

  return is_session_binding(remote.session_binding) &&
    created_at_or_zero(remote) === created_at_or_zero(local)
    ? remote.session_binding
    : undefined;
}

export function session_dropped_by_merge(
  local: SerializedState,
  remote: SerializedState,
  remote_versioned = true,
  archived: RatchetState[] = [],
): SerializedState | null {
  if (local.conversation_id !== remote.conversation_id) return null;
  if (same_epoch(local.state, remote.state)) return null;
  if (sole_confirmed(local.state, remote.state) === local.state) return remote;
  if (!remote_versioned) return null;
  if (
    shares_session_sender(local.state, remote.state) &&
    !newer_session(local.state, remote.state)
  ) {
    return null;
  }
  if (merge_discards_local_epoch(local, remote, remote_versioned)) return null;

  const { dh_remote_public, recv_message_number, chain_key_recv } =
    remote.state;
  const received = receive_floors(local.state).get(dh_remote_public ?? "") ?? 0;

  return {
    conversation_id: remote.conversation_id,
    state: {
      ...remote.state,
      chain_key_recv: received > recv_message_number ? null : chain_key_recv,
      skipped_message_keys: remote_keys_still_pending(
        local.state,
        remote.state,
        archived,
      ),
    },
  };
}

export function merge_ratchet_states(
  local: SerializedState,
  remote: SerializedState,
  remote_versioned = true,
  archived: RatchetState[] = [],
): SerializedState {
  if (local.conversation_id !== remote.conversation_id) {
    throw new Error("Ratchet state conversation mismatch");
  }

  const key_copies = [local.state, remote.state, ...archived].flatMap(
    (state) => state.skipped_message_keys ?? [],
  );
  const local_skipped = carry_replayed_marks(
    local.state.skipped_message_keys ?? [],
    key_copies,
  );
  const pending_skipped = carry_replayed_marks(
    remote_keys_still_pending(local.state, remote.state, archived),
    key_copies,
  );
  const merged_skipped = merge_skipped_keys(local_skipped, pending_skipped);

  if (!same_epoch(local.state, remote.state)) {
    const winner = pick_winner(local.state, remote.state, remote_versioned);
    const loser = winner === local.state ? remote.state : local.state;
    const same_sender =
      !sole_confirmed(local.state, remote.state) &&
      shares_session_sender(local.state, remote.state);
    const keep_local_skipped = !remote_versioned && winner === local.state;
    const inherited = same_sender ? loser : undefined;

    return {
      conversation_id: local.conversation_id,
      state: {
        ...winner,
        unconfirmed_start:
          winner.unconfirmed_start ||
          (is_same_session(winner, loser) && loser.unconfirmed_start) ||
          undefined,
        remote_identity_key:
          winner.remote_identity_key || inherited?.remote_identity_key,
        header_bound:
          winner.header_bound || inherited?.header_bound || undefined,
        key_committed:
          winner.key_committed || inherited?.key_committed || undefined,
        session_binding: carried_session_binding(
          winner,
          local.state,
          remote.state,
        ),
        reply_binding: carried_reply_binding(winner, loser),
        skipped_message_keys:
          same_sender && !keep_local_skipped
            ? merged_skipped
            : merge_skipped_keys(
                winner === local.state ? local_skipped : pending_skipped,
                [],
              ),
        received_chains: same_sender
          ? local_received_chains(local.state)
          : seen_chains(local.state),
        dirty_since_sync: true,
        updated_at: Math.max(local.state.updated_at, remote.state.updated_at),
      },
    };
  }

  const send_ahead =
    local.state.send_message_number >= remote.state.send_message_number
      ? local.state
      : remote.state;

  const recv_source =
    local.state.chain_key_recv === null ? remote.state : local.state;
  const skipped_message_keys =
    local.state.chain_key_recv === null
      ? merged_skipped
      : merge_skipped_keys(local_skipped, []);

  return {
    conversation_id: local.conversation_id,
    state: {
      ...local.state,
      chain_key_send: send_ahead.chain_key_send,
      send_message_number: send_ahead.send_message_number,
      chain_key_recv: recv_source.chain_key_recv,
      recv_message_number: recv_source.recv_message_number,
      previous_chain_length: Math.max(
        local.state.previous_chain_length,
        remote.state.previous_chain_length,
      ),
      epoch: Math.max(local.state.epoch ?? 0, remote.state.epoch ?? 0),
      bootstrap: local.state.bootstrap ?? remote.state.bootstrap,
      remote_identity_key:
        local.state.remote_identity_key || remote.state.remote_identity_key,
      header_bound:
        local.state.header_bound || remote.state.header_bound || undefined,
      key_committed:
        local.state.key_committed || remote.state.key_committed || undefined,
      session_binding: same_session_binding(local.state, remote.state),
      reply_binding: carried_reply_binding(local.state, remote.state),
      weak_bootstrap: local.state.weak_bootstrap || remote.state.weak_bootstrap,
      weak_gap_only:
        [local.state, remote.state].every(
          (state) => !state.weak_bootstrap || state.weak_gap_only,
        ) || undefined,
      peer_answered:
        local.state.peer_answered || remote.state.peer_answered || undefined,
      account_unbound:
        local.state.account_unbound || remote.state.account_unbound,
      unconfirmed_start:
        local.state.unconfirmed_start ||
        remote.state.unconfirmed_start ||
        undefined,
      skipped_message_keys,
      received_chains: local_received_chains(local.state),
      dirty_since_sync: true,
      updated_at: Math.max(local.state.updated_at, remote.state.updated_at),
    },
  };
}

export function merge_retired_ratchet_state(
  local: SerializedState,
  remote: SerializedState,
): SerializedState {
  if (local.conversation_id !== remote.conversation_id) {
    throw new Error("Ratchet state conversation mismatch");
  }

  return {
    conversation_id: local.conversation_id,
    state: {
      ...local.state,
      skipped_message_keys: merge_skipped_keys(
        carry_replayed_marks(
          local.state.skipped_message_keys ?? [],
          remote.state.skipped_message_keys ?? [],
        ),
        [],
      ),
      dirty_since_sync: true,
    },
  };
}

export function retired_send_target(
  local: SerializedState,
  remote: SerializedState,
): number {
  const current = local.state.send_message_number;

  if (
    local.conversation_id !== remote.conversation_id ||
    local.state.chain_key_send === null ||
    !same_epoch(local.state, remote.state)
  ) {
    return current;
  }

  const target = remote.state.send_message_number;

  return Number.isSafeInteger(target) &&
    target > current &&
    target - current <= MAX_RETIRED_SEND_CATCH_UP
    ? target
    : current;
}
