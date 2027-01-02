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
import type { EncryptedVault } from "./key_manager";

import { base64_to_array } from "./base64";
import {
  derive_lane_storage_seal_key,
  lane_storage_attempt_id,
  lane_storage_pq_secrets,
} from "./lane_storage_secret";
import {
  forget_rows_checked,
  forget_sealed_identities,
  has_sealed_identity,
  note_sealed_identity,
} from "./lane_storage_seen";
import { get_vault_from_memory, on_vault_cleared } from "./memory_key_store";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "./publish_owner";
import { holds_valid_pq_secret } from "./pq_secret_copies";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import { LaneKeyRecordRefusedError } from "./ratchet_types";
import {
  LANE_KEY_LIFETIME_SECONDS,
  LANE_KEY_ROTATE_AFTER_SECONDS,
  generate_lane_key,
  is_seal_key_sealed_private,
  open_lane_key_private,
  parse_lane_key_record,
  seal_lane_key_private,
  signed_lane_key,
  verify_lane_key_record,
  type BuiltLaneKey,
  type LaneKeyPublic,
  type LaneKeySecret,
} from "./ratchet_lane_key";
import { fetch_refreshed_vault } from "./vault_refresh";

import { ignore_error } from "@/lib/ignore_error";
import { api_client } from "@/services/api/client";

export const RECOVERY_LANE_CAPABILITY_VERSION = 3;
export const KEYED_LANE_CAPABILITY_VERSION = 2;

const LANE_KEY_API = "/crypto/v1/ratchet/lane-key";
const RECIPIENT_CACHE_MS = 10 * 60 * 1000;
const OWN_REFRESH_MS = 60 * 1000;
const UNOPENED_ROW_LIMIT = 512;
const SEALED_KEY_MARGIN_SECONDS = 24 * 60 * 60;
const UPLOAD_WAIT_MS = 60 * 60 * 1000;
const BACKUP_RECHECK_MS = 24 * 60 * 60 * 1000;

export class LaneKeyLookupUnavailableError extends RatchetLookupUnavailableError {
  constructor() {
    super();
    this.message = "lane key lookup unavailable";
    this.name = "LaneKeyLookupUnavailableError";
  }
}

function is_expired_record(record: string, identity_public: string): boolean {
  const parsed = parse_lane_key_record(record);

  return (
    !!parsed &&
    parsed.key.identity_public === identity_public &&
    parsed.key.not_after <= now_seconds()
  );
}

export interface OwnLaneKeyRow {
  record: string;
  sealed_private: string;
}

export interface OwnLaneIdentity {
  identity_jwk: string;
  identity_public: string;
  address_form: string | null;
}

const recipient_cache = new Map<
  string,
  { key: LaneKeyPublic | null; fetched_at: number }
>();
const own_secrets = new Map<string, LaneKeySecret>();
const unopened_rows = new Set<string>();
const unreadable_rows = new Map<string, string>();
const unanswered_rows = new Map<string, string>();
const tried_identities = new Set<string>();
const upload_waits = new Map<string, { until: number; holds_due: boolean }>();
let account_identity: string | null = null;
let is_account_storage_ready = false;
let address_round = 0;
let are_address_rows_tried = false;
let account_state: "unknown" | "lacking" | "read" = "unknown";
let row_state: "unknown" | "unreadable" | "readable" = "unknown";
const own_rows = new Map<
  string,
  { rows: OwnLaneKeyRow[]; fetched_at: number; storage_ready: boolean }
>();

function now_seconds(): number {
  return Math.floor(Date.now() / 1000);
}

function wipe_lane_secrets(): void {
  for (const secret of own_secrets.values()) {
    secret.ec_private.fill(0);
    secret.pq_secret.fill(0);
  }
  own_secrets.clear();
  recipient_cache.clear();
  own_rows.clear();
  unopened_rows.clear();
}

function forget_row_results(): void {
  unreadable_rows.clear();
  unanswered_rows.clear();
  tried_identities.clear();
  address_round += 1;
  are_address_rows_tried = false;
  account_state = "unknown";
  row_state = "unknown";
}

function wipe_lane_key_cache(event?: { same_owner: boolean }): void {
  wipe_lane_secrets();
  if (event?.same_owner) return;

  account_identity = null;
  is_account_storage_ready = false;
  upload_waits.clear();
  forget_sealed_identities();
  forget_row_results();
}

function follow_account_identity(): void {
  const identity = get_vault_from_memory()?.ratchet_identity_public;

  if (!identity || identity === account_identity) return;

  if (account_identity) forget_row_results();
  account_identity = identity;
}

function read_row_state(): typeof row_state {
  follow_account_identity();
  if (unreadable_rows.size > 0) return "unreadable";

  return are_address_rows_tried && unanswered_rows.size === 0
    ? "readable"
    : "unknown";
}

function note_row_state(): void {
  const next = read_row_state();

  if (next === row_state) return;

  row_state = next;
  if (next === "unknown") return;

  void import("./lane_version_change")
    .then(({ report_lane_version_change }) => report_lane_version_change())
    .catch((caught) => {
      ignore_error("services/crypto/ratchet_lane_key_store", caught);
    });
}

let vault_listener_armed = false;

function arm_vault_listener(): void {
  if (vault_listener_armed) return;
  vault_listener_armed = true;
  on_vault_cleared(wipe_lane_key_cache);
}

export async function fetch_recipient_lane_key(
  identity_public: string,
  recipient_email: string,
): Promise<LaneKeyPublic | null> {
  const email = recipient_email.trim().toLowerCase();
  const cache_id = `${identity_public}:${email}`;
  const cached = recipient_cache.get(cache_id);

  if (cached && Date.now() - cached.fetched_at < RECIPIENT_CACHE_MS) {
    return cached.key && cached.key.not_after > now_seconds()
      ? cached.key
      : null;
  }

  arm_vault_listener();

  const response = await api_client
    .get<{ record?: string }>(
      `${LANE_KEY_API}?identity=${encodeURIComponent(identity_public)}&email=${encodeURIComponent(email)}`,
    )
    .catch(() => null);

  if (!response) throw new LaneKeyLookupUnavailableError();
  if (response.error) {
    if (response.status === 404 || response.code === "NOT_FOUND") {
      recipient_cache.set(cache_id, {
        key: null,
        fetched_at: Date.now(),
      });

      return null;
    }

    throw new LaneKeyLookupUnavailableError();
  }

  const record = response.data?.record;
  const key = record
    ? verify_lane_key_record(record, identity_public, now_seconds())
    : null;

  if (record && !key && !is_expired_record(record, identity_public)) {
    throw new LaneKeyRecordRefusedError(identity_public);
  }

  recipient_cache.set(cache_id, { key, fetched_at: Date.now() });

  return key;
}

export function begin_address_round(): number {
  arm_vault_listener();
  follow_account_identity();

  return address_round;
}

export function were_own_rows_tried(identity_public: string): boolean {
  return (
    tried_identities.has(identity_public) &&
    ![...unreadable_rows.values(), ...unanswered_rows.values()].includes(
      identity_public,
    )
  );
}

export function note_address_rows_tried(round: number): void {
  follow_account_identity();
  if (round !== address_round) return;

  are_address_rows_tried = true;
  note_row_state();
}

export function is_lane_version_known(): boolean {
  return (
    account_state === "lacking" ||
    (account_state === "read" && read_row_state() !== "unknown")
  );
}

function own_row_id(row: OwnLaneKeyRow): string {
  return `${row.record}|${row.sealed_private}`;
}

async function load_own_rows(
  identity_public: string,
  force: boolean,
): Promise<OwnLaneKeyRow[]> {
  const cached = own_rows.get(identity_public);

  if (cached && (!force || Date.now() - cached.fetched_at < OWN_REFRESH_MS)) {
    return cached.rows;
  }

  const response = await api_client.get<{
    keys: OwnLaneKeyRow[];
    storage_ready?: boolean;
  }>(`${LANE_KEY_API}/own?identity=${encodeURIComponent(identity_public)}`);

  if (response.error || !Array.isArray(response.data?.keys)) {
    throw new Error("lane keys unavailable");
  }

  own_rows.set(identity_public, {
    rows: response.data.keys,
    fetched_at: Date.now(),
    storage_ready: response.data.storage_ready === true,
  });
  is_account_storage_ready = response.data.storage_ready === true;

  const served = new Set(response.data.keys.map(own_row_id));

  for (const rows of [unreadable_rows, unanswered_rows]) {
    for (const [row_id, owner] of rows) {
      if (owner === identity_public && !served.has(row_id)) rows.delete(row_id);
    }
  }
  note_row_state();

  return response.data.keys;
}

function find_row(
  rows: OwnLaneKeyRow[],
  identity_public: string,
  lane_key_id: number,
): OwnLaneKeyRow | undefined {
  return rows.find((row) => {
    const key = parse_lane_key_record(row.record)?.key;

    return (
      key?.lane_key_id === lane_key_id &&
      key.identity_public === identity_public
    );
  });
}

function open_seal_key(encoded: string, record: string): Uint8Array | null {
  let pq_secret: Uint8Array | null = null;

  try {
    pq_secret = base64_to_array(encoded);

    return derive_lane_storage_seal_key(pq_secret, record);
  } catch {
    return null;
  } finally {
    pq_secret?.fill(0);
  }
}

function remember_unopened(attempt_id: string): void {
  if (unopened_rows.size >= UNOPENED_ROW_LIMIT) unopened_rows.clear();

  unopened_rows.add(attempt_id);
}

async function open_with_vault(
  own: OwnLaneIdentity,
  row: OwnLaneKeyRow,
  vault: EncryptedVault | null | undefined,
): Promise<LaneKeySecret | null> {
  if (!vault) return null;

  const attempt_id = lane_storage_attempt_id(
    vault,
    own.identity_jwk,
    own.address_form,
    row.record,
    row.sealed_private,
  );

  if (unopened_rows.has(attempt_id)) return null;

  for (const encoded of lane_storage_pq_secrets(
    vault,
    own.identity_public,
    own.address_form,
  )) {
    const seal_key = open_seal_key(encoded, row.record);

    if (!seal_key) continue;

    try {
      const secret = await open_lane_key_private(
        own.identity_jwk,
        row.record,
        row.sealed_private,
        seal_key,
      );

      if (secret) return secret;
    } finally {
      seal_key.fill(0);
    }
  }

  remember_unopened(attempt_id);

  return null;
}

async function open_own_row(
  own: OwnLaneIdentity,
  row: OwnLaneKeyRow,
): Promise<LaneKeySecret | null> {
  if (!is_seal_key_sealed_private(row.sealed_private)) {
    return open_lane_key_private(
      own.identity_jwk,
      row.record,
      row.sealed_private,
    );
  }

  follow_account_identity();

  const round = address_round;
  let held = await open_with_vault(own, row, get_vault_from_memory());
  let is_answered = true;

  if (!held) {
    const served = (await fetch_refreshed_vault().catch(() => null))?.vault;

    is_answered = Boolean(served);
    held = await open_with_vault(own, row, served);
  }

  if (round !== address_round) return held;
  if (held) note_sealed_identity(own.identity_public);

  const row_id = own_row_id(row);

  if (held) {
    unreadable_rows.delete(row_id);
    unanswered_rows.delete(row_id);
  } else if (signed_lane_key(row.record, own.identity_public)) {
    forget_rows_checked();
    if (is_answered) {
      unanswered_rows.delete(row_id);
      unreadable_rows.set(row_id, own.identity_public);
    } else if (!unreadable_rows.has(row_id)) {
      unanswered_rows.set(row_id, own.identity_public);
    }
  }
  note_row_state();

  return held;
}

export function was_storage_ready(): boolean {
  return is_account_storage_ready;
}

export async function try_own_row(
  own: OwnLaneIdentity,
  row: OwnLaneKeyRow,
): Promise<void> {
  const secret = await open_own_row(own, row);

  secret?.ec_private.fill(0);
  secret?.pq_secret.fill(0);
}

export function noted_row_ids(): string[] {
  return [...unreadable_rows.keys(), ...unanswered_rows.keys()];
}

export function forget_unlisted_rows(
  noted: string[],
  rows: OwnLaneKeyRow[],
): void {
  const listed = new Set(rows.map(own_row_id));

  for (const row_id of noted) {
    if (listed.has(row_id)) continue;

    unreadable_rows.delete(row_id);
    unanswered_rows.delete(row_id);
  }
  note_row_state();
}

export async function readable_lane_version(): Promise<number> {
  const vault = get_vault_from_memory();

  follow_account_identity();
  account_state = vault ? "lacking" : "unknown";

  if (
    !vault?.ratchet_identity_key ||
    !vault.ratchet_identity_public ||
    !holds_valid_pq_secret(vault)
  ) {
    return KEYED_LANE_CAPABILITY_VERSION;
  }
  account_state = "unknown";

  const own = {
    identity_jwk: vault.ratchet_identity_key,
    identity_public: vault.ratchet_identity_public,
    address_form: null,
  };

  try {
    arm_vault_listener();

    for (const row of await load_own_rows(own.identity_public, true)) {
      if (!is_seal_key_sealed_private(row.sealed_private)) continue;

      await try_own_row(own, row);
    }
  } catch {
    return KEYED_LANE_CAPABILITY_VERSION;
  }
  account_state = "read";

  return read_row_state() === "readable"
    ? RECOVERY_LANE_CAPABILITY_VERSION
    : KEYED_LANE_CAPABILITY_VERSION;
}

export async function own_lane_key_secret(
  identity_jwk: string,
  identity_public: string,
  lane_key_id: number,
  address_form: string | null = null,
): Promise<LaneKeySecret | null> {
  const cache_key = `${identity_public}:${lane_key_id}`;
  const cached = own_secrets.get(cache_key);

  if (cached) return cached;

  try {
    arm_vault_listener();

    const row =
      find_row(
        await load_own_rows(identity_public, false),
        identity_public,
        lane_key_id,
      ) ??
      find_row(
        await load_own_rows(identity_public, true),
        identity_public,
        lane_key_id,
      );

    if (!row) return null;

    const secret = await open_own_row(
      { identity_jwk, identity_public, address_form },
      row,
    );

    if (secret) own_secrets.set(cache_key, secret);

    return secret;
  } catch {
    return null;
  }
}

async function usable_own_not_after(
  own: OwnLaneIdentity,
  row: OwnLaneKeyRow,
  now: number,
): Promise<number> {
  const key = verify_lane_key_record(row.record, own.identity_public, now);

  if (!key && !is_seal_key_sealed_private(row.sealed_private)) return 0;

  const secret = await open_own_row(own, row);

  if (!secret) return 0;

  secret.ec_private.fill(0);
  secret.pq_secret.fill(0);

  return key?.not_after ?? 0;
}

type StorageChoice = { secret: string | null } | "wait";

async function choose_storage(
  own: OwnLaneIdentity,
  is_due: boolean,
  sealed_time_left: number,
): Promise<StorageChoice> {
  const is_seen = has_sealed_identity(own.identity_public);
  const is_ending = sealed_time_left <= SEALED_KEY_MARGIN_SECONDS;
  const confirmed = await import("./lane_storage_confirmation")
    .then(({ confirmed_storage_secret }) =>
      confirmed_storage_secret(own, is_due && is_seen && is_ending),
    )
    .catch(() => ({ state: "unconfirmed" as const }));

  if (confirmed.state === "confirmed") return { secret: confirmed.secret };
  if (!is_due) {
    upload_waits.set(own.identity_public, {
      until: Date.now() + UPLOAD_WAIT_MS,
      holds_due: false,
    });

    return "wait";
  }
  if (!is_seen) return { secret: null };

  if (confirmed.state !== "uncovered") return "wait";
  if (is_ending) return { secret: confirmed.secret };

  const until_ending_ms = (sealed_time_left - SEALED_KEY_MARGIN_SECONDS) * 1000;

  upload_waits.set(own.identity_public, {
    until: Date.now() + Math.min(until_ending_ms, BACKUP_RECHECK_MS),
    holds_due: true,
  });

  return "wait";
}

async function seal_new_lane_key(
  own: OwnLaneIdentity,
  built: BuiltLaneKey,
  storage_secret: string | null,
): Promise<string | null> {
  if (!storage_secret) {
    return seal_lane_key_private(own.identity_jwk, built.record, built.secret);
  }

  const { seal_with_confirmed_secret } =
    await import("./lane_storage_confirmation");

  return seal_with_confirmed_secret(
    own,
    built.record,
    built.secret,
    storage_secret,
  );
}

export async function ensure_lane_key_current(
  identity_jwk: string,
  identity_public: string,
  address_form: string | null = null,
): Promise<boolean> {
  arm_vault_listener();
  follow_account_identity();

  const owner_user_id = capture_publish_owner();
  const own = { identity_jwk, identity_public, address_form };
  const now = now_seconds();
  const round = address_round;
  const rows = await load_own_rows(identity_public, true);
  const is_storage_ready =
    own_rows.get(identity_public)?.storage_ready === true;
  let newest = 0;
  let newest_sealed = 0;

  for (const row of rows) {
    const not_after = await usable_own_not_after(own, row, now);

    newest = Math.max(newest, not_after);
    if (is_seal_key_sealed_private(row.sealed_private)) {
      newest_sealed = Math.max(newest_sealed, not_after);
    }
  }
  if (round === address_round) tried_identities.add(identity_public);

  const is_due =
    newest - LANE_KEY_LIFETIME_SECONDS + LANE_KEY_ROTATE_AFTER_SECONDS <= now;
  const moves_storage = is_storage_ready && newest_sealed < newest;

  if (!is_due && !moves_storage) return false;

  let storage_secret: string | null = null;

  if (is_storage_ready || has_sealed_identity(identity_public)) {
    const wait = upload_waits.get(identity_public);

    if (wait && Date.now() < wait.until && (!is_due || wait.holds_due)) {
      return false;
    }

    const choice = await choose_storage(own, is_due, newest_sealed - now);

    if (choice === "wait") return false;
    storage_secret = choice.secret;
  }

  const built = generate_lane_key(identity_jwk, identity_public, now);

  try {
    const sealed_private = await seal_new_lane_key(own, built, storage_secret);

    if (!sealed_private) return false;
    if (!(await publish_owner_is_current(owner_user_id))) return false;

    const response = await api_client.put<{ success: boolean }>(LANE_KEY_API, {
      record: built.record,
      sealed_private,
    });

    own_rows.delete(identity_public);

    if (storage_secret) {
      if (response.error) {
        upload_waits.set(identity_public, {
          until: Date.now() + UPLOAD_WAIT_MS,
          holds_due: true,
        });
      } else {
        note_sealed_identity(identity_public);
      }
    }

    return !response.error;
  } finally {
    built.secret.ec_private.fill(0);
    built.secret.pq_secret.fill(0);
  }
}
