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
import type { RatchetState } from "./double_ratchet";

import { same_point_x } from "./p256_point_form";

export interface ReachedChain {
  session_binding?: string;
  remote_identity_key?: string;
  dh_public: string;
  from: number;
  to: number;
}

export type SessionTag = Pick<
  RatchetState,
  "session_binding" | "remote_identity_key"
>;

export const MAX_REACHED_CHAINS = 128;

function is_same_session(a: SessionTag, b: SessionTag): boolean {
  return a.session_binding && b.session_binding
    ? a.session_binding === b.session_binding
    : (a.remote_identity_key ?? "") === (b.remote_identity_key ?? "");
}

function add_reached_chain(
  chains: ReachedChain[],
  added: ReachedChain,
): ReachedChain[] {
  const joins = (chain: ReachedChain): boolean =>
    chain.dh_public === added.dh_public &&
    chain.from <= added.to &&
    added.from <= chain.to &&
    is_same_session(chain, added);
  const joined = chains.filter(joins);

  return [
    ...chains.filter((chain) => !joined.includes(chain)),
    {
      ...added,
      from: Math.min(added.from, ...joined.map(({ from }) => from)),
      to: Math.max(added.to, ...joined.map(({ to }) => to)),
    },
  ];
}

export function join_reached_chains(
  ...lists: (ReachedChain[] | undefined)[]
): ReachedChain[] {
  return lists
    .flatMap((list) => list ?? [])
    .reduce(add_reached_chain, [])
    .slice(-MAX_REACHED_CHAINS);
}

function is_reached_chain(value: unknown): value is ReachedChain {
  if (typeof value !== "object" || value === null) return false;

  const chain = value as Record<string, unknown>;

  return (
    typeof chain.dh_public === "string" &&
    [chain.session_binding, chain.remote_identity_key].every(
      (tag) => tag === undefined || typeof tag === "string",
    ) &&
    Number.isSafeInteger(chain.from) &&
    Number.isSafeInteger(chain.to) &&
    (chain.from as number) >= 0 &&
    (chain.from as number) < (chain.to as number)
  );
}

export function read_reached_chains(stored: unknown): ReachedChain[] {
  return Array.isArray(stored)
    ? join_reached_chains(stored.filter(is_reached_chain))
    : [];
}

export function reached_field(chains: ReachedChain[]): {
  reached_chains?: ReachedChain[];
} {
  return chains.length > 0 ? { reached_chains: chains } : {};
}

function reached_range(
  { session_binding, remote_identity_key }: SessionTag,
  dh_public: string,
  from: number,
  to: number,
): ReachedChain[] {
  if (from >= to) return [];

  return [
    {
      ...(session_binding ? { session_binding } : {}),
      ...(remote_identity_key ? { remote_identity_key } : {}),
      dh_public,
      from,
      to,
    },
  ];
}

export function reached_by_opening(
  before: RatchetState,
  after: RatchetState,
  header: {
    dh_public: string;
    message_number: number;
    previous_chain_length: number;
  },
): ReachedChain[] {
  const next = header.message_number + 1;

  if (after.chain_key_recv === before.chain_key_recv) {
    return reached_range(after, header.dh_public, next - 1, next);
  }

  if (header.dh_public === before.dh_remote_public) {
    return reached_range(
      after,
      header.dh_public,
      before.recv_message_number,
      next,
    );
  }

  return [
    ...(before.chain_key_recv && before.dh_remote_public
      ? reached_range(
          after,
          before.dh_remote_public,
          before.recv_message_number,
          header.previous_chain_length,
        )
      : []),
    ...reached_range(after, header.dh_public, 0, next),
  ];
}

export function reached_under_session(
  previous: { state: SessionTag; reached_chains?: ReachedChain[] },
  next: SessionTag,
): ReachedChain[] {
  const known = previous.reached_chains ?? [];

  return join_reached_chains(
    known,
    known
      .filter((chain) => is_same_session(chain, previous.state))
      .flatMap((chain) =>
        reached_range(next, chain.dh_public, chain.from, chain.to),
      ),
  );
}

export function reached_lookup(
  chains: ReachedChain[] | undefined,
  session: SessionTag,
): (dh_public: string, message_number: number) => boolean {
  const own = (chains ?? []).filter((chain) => is_same_session(chain, session));
  const matches = new Map<string, ReachedChain[]>();

  return (dh_public, message_number) => {
    const matching =
      matches.get(dh_public) ??
      own.filter((chain) => same_point_x(chain.dh_public, dh_public));

    matches.set(dh_public, matching);

    return matching.some(
      ({ from, to }) => from <= message_number && message_number < to,
    );
  };
}
