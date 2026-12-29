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
  queue_bootstrap_seen,
  vault_bootstrap_replay,
  vault_bootstrap_seen,
} from "./bootstrap_replay_sync";
import type { BootstrapSeenView } from "./bootstrap_seen_map";
import type { PinContact } from "./pin_identity";
import { decrypt_write_ticket } from "./bootstrap_seen_local";
import {
  evicted_filters_have,
  remember_evicted_entries,
  union_evicted_filters,
  write_evicted_filters,
  type EvictedFilters,
} from "./bootstrap_evicted_filter";
import { dropped_entries, stored_filters } from "./bootstrap_replay_map";
import { other_point_form } from "./p256_point_form";

import { HASH_ALG } from "@/services/crypto/constants";

export type BootstrapClaim =
  | "first"
  | "same_message"
  | "replayed"
  | "disputed"
  | "unknown";

export interface BootstrapSeenRecord extends LaneReplayRecord {
  x?: string;
  y?: string;
}

export interface BootstrapRecordClaim {
  claim: BootstrapClaim;
  record: BootstrapSeenRecord;
  changed: boolean;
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
  const keys = [
    key,
    as_sent,
    await encoded_record_key(sender_identity_key, data),
  ];

  for (const [identity, form] of other_point_forms(sender_identity_key, data)) {
    const other = await opening_record_key(identity, form);

    if (other) keys.push(other, await encoded_record_key(identity, form));
  }

  return [...new Set(keys)];
}

export async function other_form_record_keys(
  sender_identity_key: string,
  data: BootstrapRecordData,
): Promise<string[]> {
  const keys: string[] = [];

  for (const [identity, form] of other_point_forms(sender_identity_key, data)) {
    const other = await opening_record_key(identity, form);

    if (other) keys.push(other);
  }

  return keys;
}

function encoded_record_key(
  sender_identity_key: string,
  data: BootstrapRecordData,
): Promise<string> {
  return legacy_bootstrap_record_key(canonical_text(sender_identity_key), {
    ephemeral_key: canonical_text(data.ephemeral_key ?? ""),
    pq_ciphertext: handshake_pq_ciphertext(data),
    header: {
      dh_public: canonical_text(data.header.dh_public),
      message_number:
        wire_message_number(data.header.message_number) ??
        data.header.message_number,
    },
  });
}

function other_point_forms(
  sender_identity_key: string,
  data: BootstrapRecordData,
): [string, BootstrapRecordData][] {
  const points = [
    sender_identity_key,
    data.ephemeral_key ?? "",
    data.header.dh_public,
  ].map((point) => [point, other_point_form(point)] as const);
  const forms: [string, BootstrapRecordData][] = [];

  for (let mask = 1; mask < 1 << points.length; mask++) {
    const picked = points.map(([point, other], i) =>
      mask & (1 << i) ? other : point,
    );

    if (picked.some((point) => point === null)) continue;

    const [identity, ephemeral_key, dh_public] = picked as string[];

    forms.push([
      identity,
      { ...data, ephemeral_key, header: { ...data.header, dh_public } },
    ]);
  }

  return forms;
}

function key_list(keys: string | readonly string[]): [string, string[]] {
  if (typeof keys === "string") return [keys, []];

  const [key, ...legacy] = keys;

  return [key, legacy.filter((old) => old !== key)];
}


function seen_record(
  record: LaneReplayRecord,
  filters: EvictedFilters,
): BootstrapSeenRecord {
  return { f: record.f, e: record.e, ...write_evicted_filters(filters) };
}

function capped_seen_record(
  record: LaneReplayRecord,
  filters: EvictedFilters,
): BootstrapSeenRecord {
  const capped = cap_lane_replay(record);

  return seen_record(
    capped,
    remember_evicted_entries(filters, dropped_entries(record, capped)),
  );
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
    union_evicted_filters(stored_filters(primary), stored_filters(secondary)),
  );
}

export type BootstrapSeenLookup = (
  key: string,
  message: string,
) => BootstrapSeenView;

type SyncedPrior = BootstrapSeenView["prior"];

const OPEN_VIEW: BootstrapSeenView = { prior: "absent", complete: true };

function pending_message(message: string): string {
  return `?${message}`;
}

function is_pending(stored_message: string): boolean {
  return stored_message.startsWith("?");
}

function owners_disagree(entries: readonly LaneReplayEntry[]): boolean {
  return new Set(entries.map((entry) => entry.m)).size > 1;
}

export interface SyncedBootstrapClaim extends BootstrapRecordClaim {
  shared: string | null;
}

function seen_lookup(
  seen: BootstrapSeenView | BootstrapSeenLookup,
  key: string,
  message: string,
): BootstrapSeenLookup {
  if (typeof seen === "function") return seen;

  return (k, m) =>
    k === key && m === message
      ? seen
      : { prior: "absent", complete: seen.complete };
}

function synced_prior(
  legacy: LaneReplayRecord,
  key: string,
  message: string,
  seen: BootstrapSeenView,
): SyncedPrior {
  const prior = legacy.e.find((entry) => entry.k === key);
  const legacy_prior = !prior
    ? "absent"
    : prior.m === message
      ? "same_message"
      : "replayed";

  if (legacy_prior === "replayed" || seen.prior === "replayed") {
    return "replayed";
  }

  return legacy_prior === "same_message" ||
    (seen.prior === "same_message" && seen.complete)
    ? "same_message"
    : "absent";
}

function synced_verdict(
  legacy: LaneReplayRecord,
  key: string,
  old_keys: readonly string[],
  message: string,
  lookup: BootstrapSeenLookup,
): SyncedPrior {
  const own = synced_prior(legacy, key, message, lookup(key, message));

  if (own !== "absent") return own;

  const priors = old_keys.map((old) =>
    synced_prior(legacy, old, message, lookup(old, message)),
  );

  if (priors.includes("replayed")) return "replayed";

  return priors.includes("same_message") ? "same_message" : "absent";
}

function local_prior_claim(
  stored_message: string,
  message: string,
  synced: SyncedPrior,
): BootstrapClaim {
  if (stored_message === message) return "same_message";
  if (stored_message !== pending_message(message)) return "replayed";
  if (synced === "absent") return "unknown";

  return synced;
}

export function claim_synced_bootstrap_record(
  stored: unknown,
  synced: unknown,
  keys: string | readonly string[],
  message: string,
  now: number,
  may_evict = true,
  seen: BootstrapSeenView | BootstrapSeenLookup = OPEN_VIEW,
  filter_keys: readonly string[] = [],
): SyncedBootstrapClaim {
  const [key, old_keys] = key_list(keys);
  const local = normalize_lane_replay(stored);
  const filters = stored_filters(stored);
  const current = seen_record(local, filters);
  const legacy = normalize_lane_replay(synced);
  const lookup = seen_lookup(seen, key, message);
  const verdict = (m: string): SyncedPrior =>
    synced_verdict(legacy, key, old_keys, m, lookup);
  const unchanged = (claim: BootstrapClaim): SyncedBootstrapClaim => ({
    claim,
    record: current,
    changed: false,
    shared: null,
  });
  const exact = local.e.find((entry) => entry.k === key);
  const old_entries = exact
    ? []
    : local.e.filter((entry) => old_keys.includes(entry.k));
  const synced_old = legacy.e.some((entry) => entry.k === key)
    ? []
    : legacy.e.filter((entry) => old_keys.includes(entry.k));

  if (owners_disagree(synced_old) || owners_disagree(old_entries)) {
    return unchanged("replayed");
  }

  const owner = exact ?? old_entries[0];
  const settled = owner && !is_pending(owner.m) ? owner.m : null;

  if (settled !== null && verdict(settled) === "replayed") {
    return unchanged("disputed");
  }

  const prior = verdict(message);
  const share =
    synced_old[0]?.m ??
    (settled !== null &&
    !legacy.e.some((entry) => entry.k === key) &&
    lookup(key, settled).prior === "absent"
      ? settled
      : null);

  if (exact) {
    return {
      ...unchanged(local_prior_claim(exact.m, message, prior)),
      shared: share,
    };
  }

  if (owner) {
    const claim = local_prior_claim(owner.m, message, prior);

    if (!may_evict && local.e.length >= MAX_LANE_REPLAY_ENTRIES) {
      return { ...unchanged(claim), shared: share };
    }

    return {
      claim,
      record: capped_seen_record(
        { f: local.f, e: [...local.e, { k: key, m: owner.m, t: owner.t }] },
        filters,
      ),
      changed: true,
      shared: share,
    };
  }

  if (prior === "replayed") {
    return { ...unchanged("replayed"), shared: synced_old[0]?.m ?? null };
  }

  const synced_filters = stored_filters(synced);
  const filtered = [key, ...filter_keys].some(
    (value) =>
      evicted_filters_have(filters, value) ||
      evicted_filters_have(synced_filters, value),
  );

  if (filtered && prior !== "same_message") return unchanged("unknown");

  const claim: BootstrapClaim =
    prior === "same_message"
      ? "same_message"
      : local.f > 0 || legacy.f > 0 || !lookup(key, message).complete
        ? "unknown"
        : "first";

  if (!may_evict && local.e.length >= MAX_LANE_REPLAY_ENTRIES) {
    return unchanged(claim === "first" ? "unknown" : claim);
  }

  return {
    claim,
    record: capped_seen_record(
      {
        f: local.f,
        e: [
          ...local.e,
          {
            k: key,
            m: claim === "unknown" ? pending_message(message) : message,
            t: Math.max(now, 1),
          },
        ],
      },
      filters,
    ),
    changed: true,
    shared:
      synced_old[0]?.m ?? (claim === "first" && may_evict ? message : null),
  };
}

export function claim_bootstrap_record(
  stored: unknown,
  keys: string | readonly string[],
  message: string,
  now: number,
  may_evict = true,
  filter_keys: readonly string[] = [],
): BootstrapRecordClaim {
  const { claim, record, changed } = claim_synced_bootstrap_record(
    stored,
    null,
    keys,
    message,
    now,
    may_evict,
    OPEN_VIEW,
    filter_keys,
  );

  return { claim, record, changed };
}

function contact_spellings(
  sender: string,
  contact: Partial<PinContact> | undefined,
): string[] {
  const others = [
    contact?.address,
    contact?.id,
    ...(contact?.spellings ?? []),
    ...(contact?.former_ids ?? []),
  ].filter((spelling): spelling is string => !!spelling && spelling !== sender);

  return [...new Set(others)];
}

function account_lookup(
  sender: string,
  contact: Partial<PinContact> | undefined,
  opened_prekey: string | undefined,
): BootstrapSeenLookup {
  const others = contact_spellings(sender, contact);
  const records = others.map((spelling) =>
    normalize_lane_replay(vault_bootstrap_replay(spelling)),
  );

  return (key, message) => {
    const views = [sender, ...others].map((spelling) =>
      vault_bootstrap_seen(spelling, key, message, opened_prekey),
    );
    const entries = records.flatMap((record) =>
      record.e.filter((entry) => entry.k === key),
    );

    if (
      views.some((view) => view.prior === "replayed") ||
      entries.some((entry) => entry.m !== message)
    ) {
      return { prior: "replayed", complete: false };
    }
    if (entries.length > 0) return { prior: "same_message", complete: true };
    if (views[0].prior === "same_message") return views[0];

    return {
      prior: views[0].prior,
      complete:
        views.every((view) => view.complete) &&
        records.every((record) => record.f === 0),
    };
  };
}

export async function claim_bootstrap(
  sender_email: string,
  sender_identity_key: string,
  data: BootstrapRecordData,
  message_id: string,
  sender_verified = true,
  opened_prekey?: string,
  record = true,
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

  const { owner } = decrypt_write_ticket();
  const same_owner = () => decrypt_write_ticket().owner === owner;

  try {
    const slot = await open_contact(sender);

    if (!slot) return "unknown";

    const keys = await bootstrap_record_keys(sender_identity_key, data);

    if (!keys) return "unknown";

    const key = keys[0];
    const filter_keys = await other_form_record_keys(sender_identity_key, data);
    const message = await lane_replay_message(message_id);

    return await with_contact_lock(slot, async () => {
      const read = await read_contact_entry<unknown>(
        BOOTSTRAP_SEEN_PREFIX,
        slot,
        () => true,
        merge_bootstrap_seen,
      );

      if (read.state !== "found" && read.state !== "absent") return "unknown";
      if (!same_owner()) return "unknown";

      const outcome = claim_synced_bootstrap_record(
        read.state === "found" ? read.value : null,
        vault_bootstrap_replay(sender),
        keys,
        message,
        Date.now(),
        sender_verified,
        account_lookup(sender, slot.contact, opened_prekey),
        filter_keys,
      );

      if (outcome.changed && record) {
        await write_contact_entry(BOOTSTRAP_SEEN_PREFIX, slot, outcome.record);
      }

      if (!same_owner()) return "unknown";

      if (outcome.shared !== null && record) {
        queue_bootstrap_seen(sender, key, outcome.shared);
      }

      return outcome.claim;
    });
  } catch {
    return "unknown";
  }
}
