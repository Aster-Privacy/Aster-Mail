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
import type { RatchetRecipientData } from "./ratchet_types";

import { array_to_base64, base64_to_array } from "./base64";
import { BOOTSTRAP_SEEN_PREFIX } from "./storage_key_names";
import {
  open_contact,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
} from "./contact_entries";
import {
  cap_lane_replay,
  lane_replay_message,
  MAX_LANE_REPLAY_ENTRIES,
  normalize_lane_replay,
  type LaneReplayEntry,
  type LaneReplayRecord,
} from "./lane_replay";
import {
  queue_bootstrap_replay,
  vault_bootstrap_replay,
} from "./bootstrap_replay_sync";
import {
  decode_evicted_filter,
  encode_evicted_filter,
  evicted_filter_add,
  evicted_filter_has,
  evicted_filter_union,
  evicted_pair,
} from "./bootstrap_evicted_filter";

import { HASH_ALG } from "@/services/crypto/constants";

export type BootstrapClaim =
  | "first"
  | "same_message"
  | "replayed"
  | "disputed"
  | "unknown";

export interface BootstrapSeenRecord extends LaneReplayRecord {
  x?: string;
}

export interface BootstrapRecordClaim {
  claim: BootstrapClaim;
  record: BootstrapSeenRecord;
  changed: boolean;
  adopted?: string;
}

type LegacyRecordData = Pick<
  RatchetRecipientData,
  "ephemeral_key" | "pq_ciphertext"
> & {
  header: Pick<RatchetRecipientData["header"], "dh_public" | "message_number">;
};

type BootstrapRecordData = LegacyRecordData &
  Pick<RatchetRecipientData, "nonce" | "ciphertext" | "pq_key_id">;

const OPENING_RECORD_LABEL = new TextEncoder().encode(
  "aster-bridge-opening-v2",
);
const OPENING_RECORD_KEY_BYTES = 16;
const U32_RANGE = 2 ** 32;

export function legacy_bootstrap_record_key(
  sender_identity_key: string,
  data: LegacyRecordData,
): Promise<string> {
  return lane_replay_message(
    [
      "bootstrap",
      sender_identity_key,
      data.ephemeral_key,
      data.pq_ciphertext ?? "",
      data.header.dh_public,
      String(data.header.message_number),
    ].join("\n"),
  );
}

function decoded_part(value: unknown): Uint8Array | null {
  if (typeof value !== "string" || value.length === 0) return null;

  try {
    return base64_to_array(value);
  } catch {
    return null;
  }
}

function wire_message_number(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value % U32_RANGE
    : null;
}

function big_endian(value: number, width: 4 | 8): Uint8Array {
  const out = new Uint8Array(width);
  const view = new DataView(out.buffer);

  if (width === 8) {
    view.setUint32(0, Math.floor(value / U32_RANGE));
    view.setUint32(4, value % U32_RANGE);
  } else {
    view.setUint32(0, value);
  }

  return out;
}

function joined_bytes(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, part) => n + part.length, 0));
  let offset = 0;

  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }

  return out;
}

export async function opening_record_key(
  sender_identity_key: string,
  data: BootstrapRecordData,
): Promise<string | null> {
  const message_number = wire_message_number(data.header?.message_number);
  const framed: Uint8Array[] = [OPENING_RECORD_LABEL];

  for (const value of [
    sender_identity_key,
    data.ephemeral_key,
    data.header?.dh_public,
    data.nonce,
    data.ciphertext,
  ]) {
    const part = decoded_part(value);

    if (!part) return null;
    framed.push(big_endian(part.length, 8), part);
  }

  if (message_number === null) return null;
  framed.push(big_endian(message_number, 4));

  const digest = new Uint8Array(
    await crypto.subtle.digest(HASH_ALG, joined_bytes(framed)),
  );

  return array_to_base64(digest.slice(0, OPENING_RECORD_KEY_BYTES));
}

function canonical_text(value: string): string {
  const part = decoded_part(value);

  return part ? array_to_base64(part) : value;
}

function handshake_pq_ciphertext(data: BootstrapRecordData): string | undefined {
  if (data.pq_key_id === undefined || !data.pq_ciphertext) return undefined;

  return canonical_text(data.pq_ciphertext);
}

export async function bootstrap_record_keys(
  sender_identity_key: string,
  data: BootstrapRecordData,
): Promise<string[] | null> {
  const key = await opening_record_key(sender_identity_key, data);

  if (!key) return null;

  const as_sent = await legacy_bootstrap_record_key(sender_identity_key, data);
  const as_encoded = await legacy_bootstrap_record_key(
    canonical_text(sender_identity_key),
    {
      ephemeral_key: canonical_text(data.ephemeral_key),
      pq_ciphertext: handshake_pq_ciphertext(data),
      header: {
        dh_public: canonical_text(data.header.dh_public),
        message_number:
          wire_message_number(data.header.message_number) ??
          data.header.message_number,
      },
    },
  );

  return [...new Set([key, as_sent, as_encoded])];
}

function key_list(keys: string | readonly string[]): [string, string[]] {
  if (typeof keys === "string") return [keys, []];

  const [key, ...legacy] = keys;

  return [key, legacy.filter((old) => old !== key)];
}

function stored_filter(stored: unknown): Uint8Array {
  return decode_evicted_filter(
    stored && typeof stored === "object" && !Array.isArray(stored)
      ? (stored as Record<string, unknown>).x
      : undefined,
  );
}

function remember_evicted(
  filter: Uint8Array,
  entries: LaneReplayRecord["e"],
): void {
  for (const entry of entries) {
    evicted_filter_add(filter, entry.k);
    evicted_filter_add(filter, evicted_pair(entry.k, entry.m));
  }
}

function seen_record(
  record: LaneReplayRecord,
  filter: Uint8Array,
): BootstrapSeenRecord {
  const x = encode_evicted_filter(filter);

  return x ? { f: record.f, e: record.e, x } : { f: record.f, e: record.e };
}

function capped_seen_record(
  record: LaneReplayRecord,
  filter: Uint8Array,
): BootstrapSeenRecord {
  const capped = cap_lane_replay(record);
  const kept = new Set(capped.e.map((entry) => entry.k));

  remember_evicted(
    filter,
    record.e.filter((entry) => !kept.has(entry.k)),
  );

  return seen_record(capped, filter);
}

export function merge_bootstrap_seen(
  primary: unknown,
  secondary: unknown,
): BootstrapSeenRecord {
  const first = normalize_lane_replay(primary);
  const second = normalize_lane_replay(secondary);
  const keys = new Set(first.e.map((entry) => entry.k));

  return capped_seen_record(
    {
      f: Math.max(first.f, second.f),
      e: [...first.e, ...second.e.filter((entry) => !keys.has(entry.k))],
    },
    evicted_filter_union(stored_filter(primary), stored_filter(secondary)),
  );
}

function adopt_legacy(
  normalized: LaneReplayRecord,
  filter: Uint8Array,
  key: string,
  owner: string,
  t: number,
  claim: BootstrapClaim,
  may_evict: boolean,
): BootstrapRecordClaim {
  if (!may_evict && normalized.e.length >= MAX_LANE_REPLAY_ENTRIES) {
    evicted_filter_add(filter, key);
    evicted_filter_add(filter, evicted_pair(key, owner));

    return {
      claim,
      record: seen_record(normalized, filter),
      changed: true,
      adopted: owner,
    };
  }

  return {
    claim,
    record: capped_seen_record(
      { f: normalized.f, e: [...normalized.e, { k: key, m: owner, t }] },
      filter,
    ),
    changed: true,
    adopted: owner,
  };
}

function owners_disagree(entries: readonly LaneReplayEntry[]): boolean {
  return new Set(entries.map((entry) => entry.m)).size > 1;
}

export function claim_bootstrap_record(
  stored: unknown,
  keys: string | readonly string[],
  message: string,
  now: number,
  may_evict = true,
): BootstrapRecordClaim {
  const [key, legacy] = key_list(keys);
  const normalized = normalize_lane_replay(stored);
  const filter = stored_filter(stored);
  const current = seen_record(normalized, filter);
  const prior = normalized.e.find((entry) => entry.k === key);

  if (prior) {
    return {
      claim: prior.m === message ? "same_message" : "replayed",
      record: current,
      changed: false,
    };
  }

  if (evicted_filter_has(filter, key)) {
    return {
      claim: evicted_filter_has(filter, evicted_pair(key, message))
        ? "same_message"
        : "replayed",
      record: current,
      changed: false,
    };
  }

  const old_entries = normalized.e.filter((entry) => legacy.includes(entry.k));

  if (owners_disagree(old_entries)) {
    return { claim: "replayed", record: current, changed: false };
  }

  const old = old_entries[0];

  if (old) {
    return adopt_legacy(
      normalized,
      filter,
      key,
      old.m,
      old.t,
      old.m === message ? "same_message" : "replayed",
      may_evict,
    );
  }

  if (!may_evict && normalized.e.length >= MAX_LANE_REPLAY_ENTRIES) {
    return { claim: "unknown", record: current, changed: false };
  }

  return {
    claim: normalized.f > 0 ? "unknown" : "first",
    record: capped_seen_record(
      {
        f: normalized.f,
        e: [...normalized.e, { k: key, m: message, t: Math.max(now, 1) }],
      },
      filter,
    ),
    changed: true,
  };
}

export interface SyncedBootstrapClaim extends BootstrapRecordClaim {
  shared: LaneReplayRecord | null;
}

function device_owner(
  stored: unknown,
  key: string,
  legacy: readonly string[],
): string | undefined {
  const entries = normalize_lane_replay(stored).e;
  const current = entries.find((entry) => entry.k === key);

  if (current) return current.m;

  const old_entries = entries.filter((entry) => legacy.includes(entry.k));

  return owners_disagree(old_entries) ? undefined : old_entries[0]?.m;
}

export function claim_synced_bootstrap_record(
  stored: unknown,
  synced: unknown,
  keys: string | readonly string[],
  message: string,
  now: number,
  may_evict = true,
): SyncedBootstrapClaim {
  const [key, legacy] = key_list(keys);
  const synced_entries = normalize_lane_replay(synced).e;
  const prior = synced_entries.find((entry) => entry.k === key);
  const synced_legacy = prior
    ? []
    : synced_entries.filter((entry) => legacy.includes(entry.k));

  if (owners_disagree(synced_legacy)) {
    return {
      claim: "replayed",
      record: normalize_lane_replay(stored),
      changed: false,
      shared: null,
    };
  }

  const prior_legacy: LaneReplayEntry | undefined = synced_legacy[0];
  const share = (owner: string): LaneReplayRecord => ({
    f: 0,
    e: [{ k: key, m: owner, t: now }],
  });
  const earlier = prior ?? prior_legacy;
  const device = device_owner(stored, key, legacy);

  if (earlier && device !== undefined && earlier.m !== device) {
    return {
      claim: "disputed",
      record: normalize_lane_replay(stored),
      changed: false,
      shared: null,
    };
  }

  if (earlier && earlier.m !== message) {
    return {
      claim: "replayed",
      record: normalize_lane_replay(stored),
      changed: false,
      shared: prior_legacy ? share(prior_legacy.m) : null,
    };
  }

  const outcome = claim_bootstrap_record(
    stored,
    [key, ...legacy],
    message,
    now,
    may_evict,
  );
  let owner: string | null = null;

  if (prior_legacy) {
    owner = prior_legacy.m;
  } else if (!prior && device !== undefined) {
    owner = device;
  } else if (!prior && outcome.claim === "first") {
    owner = message;
  } else if (!prior && outcome.adopted !== undefined) {
    owner = outcome.adopted;
  }

  return { ...outcome, shared: owner === null ? null : share(owner) };
}

export async function claim_bootstrap(
  sender_email: string,
  sender_identity_key: string,
  data: BootstrapRecordData,
  message_id: string,
  sender_verified = true,
): Promise<BootstrapClaim> {
  const sender = sender_email.trim().toLowerCase();

  if (
    !sender ||
    !sender_identity_key ||
    !data.ephemeral_key ||
    !data.header?.dh_public ||
    !message_id
  ) {
    return "unknown";
  }

  try {
    const slot = await open_contact(sender);

    if (!slot) return "unknown";

    const keys = await bootstrap_record_keys(sender_identity_key, data);

    if (!keys) return "unknown";

    const message = await lane_replay_message(message_id);

    return await with_contact_lock(slot, async () => {
      const read = await read_contact_entry<unknown>(
        BOOTSTRAP_SEEN_PREFIX,
        slot,
        () => true,
        merge_bootstrap_seen,
      );

      if (read.state !== "found" && read.state !== "absent") return "unknown";

      const outcome = claim_synced_bootstrap_record(
        read.state === "found" ? read.value : null,
        vault_bootstrap_replay(sender),
        keys,
        message,
        Date.now(),
        sender_verified,
      );

      if (outcome.changed) {
        await write_contact_entry(BOOTSTRAP_SEEN_PREFIX, slot, outcome.record);
      }

      if (outcome.shared) queue_bootstrap_replay(sender, outcome.shared);

      return outcome.claim;
    });
  } catch {
    return "unknown";
  }
}
