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
import type { RatchetState, SkippedMessageKey } from "./double_ratchet";
import type { RatchetHeaderFields } from "./handshake_encoding";

import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64 } from "./base64";
import { MAX_TOTAL_SKIPPED_KEYS } from "./ratchet_state_shape";

export const SKIPPED_KEY_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
export const MAX_UNBOUND_SKIP = 100;
export const MESSAGE_SKIP_BUDGET = 3 * 1000;
export const PAYLOAD_SKIP_BUDGET = 10 * MESSAGE_SKIP_BUDGET;

const SKIP_BUDGET_TTL_MS = 60_000;
const MAX_SKIP_BUDGET_ENTRIES = 1024;

const spent_skip_budget = new Map<string, { spent: number; at: number }>();

export interface SkipBudgetSubject {
  nonce: string;
  ciphertext: string;
  header?: RatchetHeaderFields;
  kc?: string;
}

export function attempt_digest(parts: unknown[]): string {
  return array_to_base64(
    sha256(new TextEncoder().encode(JSON.stringify(parts))),
  );
}

function prune_skip_budget(now: number): void {
  for (const [key, entry] of spent_skip_budget) {
    if (now - entry.at > SKIP_BUDGET_TTL_MS) spent_skip_budget.delete(key);
  }
  while (spent_skip_budget.size >= MAX_SKIP_BUDGET_ENTRIES) {
    const oldest = spent_skip_budget.keys().next().value;

    if (oldest === undefined) break;
    spent_skip_budget.delete(oldest);
  }
}

export class SkipBudgetError extends Error {
  constructor() {
    super("Skip budget for this message is used up");
    this.name = "SkipBudgetError";
  }
}

type ChainView = Pick<RatchetState, "dh_remote_public" | "received_chains">;

export function skipped_key_id(key: SkippedMessageKey): string {
  return `${key.dh_public}:${key.message_number}`;
}

export function carry_replayed_marks(
  keys: SkippedMessageKey[],
  copies: SkippedMessageKey[],
): SkippedMessageKey[] {
  const marked = new Set(
    copies.filter((key) => key.replayed).map(skipped_key_id),
  );
  const is_missing = (key: SkippedMessageKey): boolean =>
    !key.replayed && marked.has(skipped_key_id(key));

  return keys.some(is_missing)
    ? keys.map((key) => (is_missing(key) ? { ...key, replayed: true } : key))
    : keys;
}

export function clamp_skipped_timestamps(
  keys: SkippedMessageKey[],
  now: number,
): SkippedMessageKey[] {
  return keys.map((key) =>
    key.timestamp > now ? { ...key, timestamp: now } : key,
  );
}

function chain_ranks(state: ChainView): Map<string, number> {
  const ranks = new Map<string, number>();
  const chains = state.received_chains ?? [];

  chains.forEach((chain, index) => ranks.set(chain.dh_public, index + 1));

  if (state.dh_remote_public !== null) {
    ranks.set(state.dh_remote_public, chains.length + 1);
  }

  return ranks;
}

export function order_skipped_keys(
  keys: SkippedMessageKey[],
  state: ChainView,
): SkippedMessageKey[] {
  const ranks = chain_ranks(state);

  return [...keys].sort(
    (a, b) =>
      (ranks.get(a.dh_public) ?? 0) - (ranks.get(b.dh_public) ?? 0) ||
      a.message_number - b.message_number,
  );
}

export function prune_skipped_keys(
  keys: SkippedMessageKey[],
  state: ChainView,
  now: number,
  cap = MAX_TOTAL_SKIPPED_KEYS,
): SkippedMessageKey[] {
  const cutoff = now - SKIPPED_KEY_RETENTION_MS;
  const fresh = clamp_skipped_timestamps(keys, now).filter(
    (key) => key.timestamp > cutoff,
  );
  const ordered = order_skipped_keys(fresh, state);

  return ordered.slice(Math.max(0, ordered.length - cap));
}

export function capped_key_ids(
  before: SkippedMessageKey[],
  after: ChainView & Pick<RatchetState, "skipped_message_keys">,
  cap = MAX_TOTAL_SKIPPED_KEYS,
): Set<string> {
  const kept = after.skipped_message_keys ?? [];

  if (kept.length < cap) return new Set();

  const kept_ids = new Set(kept.map(skipped_key_id));
  const missing = before.filter((key) => !kept_ids.has(skipped_key_id(key)));
  const ordered = order_skipped_keys([...missing, ...kept], after).map(
    skipped_key_id,
  );

  return new Set(
    ordered.slice(
      0,
      ordered.findIndex((id) => kept_ids.has(id)),
    ),
  );
}

export function keep_existing_skipped_keys(
  before: SkippedMessageKey[],
  after: SkippedMessageKey[],
  state: ChainView,
  cap = MAX_TOTAL_SKIPPED_KEYS,
): SkippedMessageKey[] {
  const known = new Set(before.map(skipped_key_id));
  const added = order_skipped_keys(
    after.filter((key) => !known.has(skipped_key_id(key))),
    state,
  );
  const kept = before.map((key) => ({ ...key }));

  return [...kept, ...added.slice(0, Math.max(0, cap - kept.length))];
}

export function consume_skip_budget(
  message: SkipBudgetSubject,
  cost: number,
): boolean {
  if (cost < 0) return false;

  const now = Date.now();
  const payload = attempt_digest([message.nonce, message.ciphertext]);
  const exact = attempt_digest([payload, message.header, message.kc]);
  const limits: [string, number][] = [
    [exact, MESSAGE_SKIP_BUDGET],
    [payload, PAYLOAD_SKIP_BUDGET],
  ];
  const spent = limits.map(([key]) => {
    const entry = spent_skip_budget.get(key);

    return entry && now - entry.at <= SKIP_BUDGET_TTL_MS
      ? entry
      : { spent: 0, at: now };
  });

  if (limits.some(([, limit], index) => spent[index].spent + cost > limit)) {
    return false;
  }

  limits.forEach(([key]) => spent_skip_budget.delete(key));
  prune_skip_budget(now);
  limits.forEach(([key], index) =>
    spent_skip_budget.set(key, {
      spent: spent[index].spent + cost,
      at: spent[index].spent > 0 ? spent[index].at : now,
    }),
  );

  return true;
}
