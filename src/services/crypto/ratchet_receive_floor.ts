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
  DoubleRatchet,
  EncryptedMessage,
  RatchetState,
  SerializedState,
  SkippedMessageKey,
} from "./double_ratchet";

import {
  join_reached_chains,
  reached_lookup,
  type ReachedChain,
  type SessionTag,
} from "./ratchet_reached_chains";

type MessageHeader = EncryptedMessage["header"];
type OpenedFrom = Pick<SerializedState, "state" | "reached_chains">;

const floor_openings = new WeakSet<DoubleRatchet>();

export class FloorUnsettledError extends Error {
  readonly reason: unknown;

  constructor(reason: unknown) {
    super("Session could not be settled after opening");
    this.name = "FloorUnsettledError";
    this.reason = reason;
  }
}

function is_reached(
  chains: ReachedChain[] | undefined,
  session: SessionTag,
  header: MessageHeader,
): boolean {
  return reached_lookup(chains, session)(
    header.dh_public,
    header.message_number,
  );
}

function opened_from_chain(before: RatchetState, after: RatchetState): boolean {
  return after.chain_key_recv !== before.chain_key_recv;
}

function opened_replayed_key(
  before: RatchetState,
  header: MessageHeader,
): boolean {
  return (
    (before.skipped_message_keys ?? []).find(
      (key) =>
        key.dh_public === header.dh_public &&
        key.message_number === header.message_number,
    )?.replayed === true
  );
}

function opened_below_floor(
  before: OpenedFrom,
  after: RatchetState,
  header: MessageHeader,
): boolean {
  return opened_from_chain(before.state, after)
    ? is_reached(before.reached_chains, after, header)
    : opened_replayed_key(before.state, header);
}

export function opened_below_receive_floor(
  before: SerializedState,
  after: SerializedState,
  header: MessageHeader,
): boolean {
  return opened_below_floor(before, after.state, header);
}

export function is_below_receive_floor(
  session: SerializedState | null,
  header: MessageHeader,
): boolean {
  return (
    session !== null &&
    is_reached(session.reached_chains, session.state, header)
  );
}

export function note_floor_opening(
  ratchet: DoubleRatchet,
  before: OpenedFrom,
  after: RatchetState,
  header: MessageHeader,
): void {
  if (opened_below_floor(before, after, header)) floor_openings.add(ratchet);
  else floor_openings.delete(ratchet);
}

export function was_opened_below_floor(ratchet: DoubleRatchet): boolean {
  return floor_openings.has(ratchet);
}

export function mark_replayed_keys(
  reached: ReachedChain[] | undefined,
  session: SessionTag,
  known: SkippedMessageKey[],
  keys: SkippedMessageKey[],
): SkippedMessageKey[] {
  const exact_id = (key: SkippedMessageKey): string =>
    `${key.dh_public}:${key.message_number}:${key.message_key}`;
  const known_marks = new Map<string, boolean>();
  const was_reached = reached_lookup(reached, session);
  const seen = new Set<string>();

  for (const key of known) {
    const id = exact_id(key);

    known_marks.set(id, known_marks.get(id) || key.replayed === true);
  }

  return keys.flatMap((key) => {
    const id = exact_id(key);

    if (seen.has(id)) return [];

    seen.add(id);

    const replayed =
      key.replayed ||
      (known_marks.get(id) ?? was_reached(key.dh_public, key.message_number));

    return [replayed && !key.replayed ? { ...key, replayed: true } : key];
  });
}

export function mark_reached_keys(
  local: SerializedState,
  remote: SerializedState,
  held: SkippedMessageKey[] = [],
): SerializedState {
  if (!local.reached_chains?.length) return remote;

  const keys = remote.state.skipped_message_keys ?? [];
  const marked = mark_replayed_keys(
    local.reached_chains,
    remote.state,
    [...(local.state.skipped_message_keys ?? []), ...held],
    keys,
  );

  return marked.some((key, index) => key !== keys[index])
    ? { ...remote, state: { ...remote.state, skipped_message_keys: marked } }
    : remote;
}

export function without_local_marks(copy: SerializedState): SerializedState {
  const { state, conversation_id } = copy;

  if (!state.skipped_message_keys?.some((key) => "replayed" in key)) {
    return { state, conversation_id };
  }

  return {
    state: {
      ...state,
      skipped_message_keys: state.skipped_message_keys.map((key) => {
        const unmarked = { ...key };

        delete unmarked.replayed;

        return unmarked;
      }),
    },
    conversation_id,
  };
}

export async function settle_opening_floor(
  ratchet: DoubleRatchet,
  before: SerializedState,
  header: MessageHeader,
  loaded: SerializedState | null,
  from_server: boolean,
): Promise<boolean> {
  const after = await ratchet.serialize();
  const reached_chains = join_reached_chains(
    before.reached_chains,
    loaded?.reached_chains,
  );

  after.state.skipped_message_keys = mark_replayed_keys(
    reached_chains,
    after.state,
    [
      ...(loaded?.state.skipped_message_keys ?? []),
      ...(from_server ? [] : (before.state.skipped_message_keys ?? [])),
    ],
    after.state.skipped_message_keys ?? [],
  );
  ratchet.adopt_state(after);
  ratchet.learn_reached_chains(reached_chains);

  return (
    opened_below_floor(
      { state: before.state, reached_chains },
      after.state,
      header,
    ) ||
    (from_server && is_reached(reached_chains, after.state, header))
  );
}

export async function open_and_settle_floor(
  ratchet: DoubleRatchet,
  before: SerializedState,
  message: EncryptedMessage,
  loaded: SerializedState | null,
  from_server: boolean,
): Promise<{ text: string; below_floor: boolean }> {
  const text = await ratchet.decrypt(message);
  const below_floor = await settle_opening_floor(
    ratchet,
    before,
    message.header,
    loaded,
    from_server,
  ).catch((caught: unknown) => {
    throw new FloorUnsettledError(caught);
  });

  return { text, below_floor };
}
