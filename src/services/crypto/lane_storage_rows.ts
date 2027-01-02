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
import type { RatchetKeySet } from "./key_manager_core";

import { sha256 } from "@noble/hashes/sha2.js";

import {
  address_entry_forms,
  derive_address_key_set,
} from "./address_identity_entry";
import { array_to_base64 } from "./base64";
import {
  get_vault_account_epoch,
  get_vault_from_memory,
  get_vault_owner_id,
} from "./memory_key_store";
import { rows_checked_key } from "./lane_storage_seen";
import { publish_owner_is_current } from "./publish_owner";
import {
  is_seal_key_sealed_private,
  open_lane_key_private,
  parse_lane_key_record,
  sign_lane_storage_replace,
  signed_lane_key,
} from "./ratchet_lane_key";
import {
  forget_unlisted_rows,
  noted_row_ids,
  try_own_row,
  was_storage_ready,
  type OwnLaneIdentity,
  type OwnLaneKeyRow,
} from "./ratchet_lane_key_store";

import { api_client } from "@/services/api/client";

const OWN_ROWS_API = "/crypto/v1/ratchet/lane-key/own/all";
const REPLACE_API = "/crypto/v1/ratchet/lane-key/own/storage";
const SEALED_PAGE_SIZE = 200;
const SEALED_PAGE_LIMIT = 50;
const OLDER_PAGE_SIZE = 50;
const OLDER_PAGES_PER_RUN = 2;
const LISTING_MS = 24 * 60 * 60 * 1000;
const READY_AGAIN_MS = 60 * 60 * 1000;
const MOVE_INTERVAL_MS = 10 * 60 * 1000;
const RESCAN_MS = 7 * 24 * 60 * 60 * 1000;
const DERIVATIONS_PER_RUN = 300;
const PROGRESS_PREFIX = "aster_lane_storage_progress:";

export type OwnRowsCheck = "checked" | "unavailable" | "failed";

interface RowsPage {
  rows: OwnLaneKeyRow[];
  next: string | null;
  storage_ready: boolean;
}

interface SealedListing {
  user_id: string;
  epoch: number;
  at: number;
  result: OwnRowsCheck;
  storage_ready: boolean;
  newest: Map<string, number>;
}

interface IdentityPlace {
  source_identity: string;
  form: string | null;
}

interface IdentityIndex {
  id: string;
  places: Map<string, IdentityPlace>;
  settled: number;
}

interface MoveProgress {
  after: string | null;
  done_at: number;
}

let listing: SealedListing | null = null;
let index: IdentityIndex | null = null;
let last_move: { user_id: string; at: number } | null = null;
let is_moving = false;

export function reset_lane_storage_rows(): void {
  listing = null;
  index = null;
  last_move = null;
  is_moving = false;
}

function read_stored(key: string): Record<string, unknown> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? "{}");

    return typeof parsed === "object" && parsed !== null
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

function write_stored(key: string, value: Record<string, unknown>): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function pause(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function fetch_page(
  storage: 2 | 3,
  limit: number,
  after: string | null,
): Promise<RowsPage | OwnRowsCheck> {
  const cursor = after === null ? "" : `&after=${encodeURIComponent(after)}`;
  const response = await api_client
    .get<{
      keys: OwnLaneKeyRow[];
      next?: string | null;
      storage_ready?: boolean;
    }>(`${OWN_ROWS_API}?storage=${storage}&limit=${limit}${cursor}`, {
      skip_cache: true,
    })
    .catch(() => null);

  if (!response) return "failed";
  if (response.error) {
    return response.status === 404 || response.code === "NOT_FOUND"
      ? "unavailable"
      : "failed";
  }

  const { keys, next, storage_ready } = response.data ?? {};
  const is_listed =
    Array.isArray(keys) &&
    keys.every(
      (row) =>
        typeof row?.record === "string" &&
        typeof row.sealed_private === "string" &&
        is_seal_key_sealed_private(row.sealed_private) === (storage === 3),
    );

  if (!is_listed || (next !== null && typeof next !== "string")) {
    return "failed";
  }
  if (next !== null && (next === after || keys.length === 0)) return "failed";

  return { rows: keys, next, storage_ready: storage_ready === true };
}

function key_sources(vault: EncryptedVault): Partial<RatchetKeySet>[] {
  return [vault, ...(vault.ratchet_previous_keys ?? [])].filter(
    (source) => source.ratchet_identity_key && source.ratchet_identity_public,
  );
}

async function index_identities(
  vault: EncryptedVault,
  addresses: string[],
): Promise<IdentityIndex | null> {
  const sources = key_sources(vault);
  const forms = [...new Set(addresses.flatMap(address_entry_forms))].sort();
  const id = JSON.stringify([
    sources.map((source) => [
      source.ratchet_identity_public,
      !!source.ratchet_signed_prekey,
    ]),
    forms,
  ]);

  if (index?.id !== id) {
    index = {
      id,
      places: new Map(
        sources.map((source) => [
          source.ratchet_identity_public!,
          { source_identity: source.ratchet_identity_public!, form: null },
        ]),
      ),
      settled: 0,
    };
  }

  const building = index;
  const pairs = sources.length * forms.length;
  const stop_at = Math.min(pairs, building.settled + DERIVATIONS_PER_RUN);

  while (building.settled < stop_at) {
    const source = sources[Math.floor(building.settled / forms.length)];
    const form = forms[building.settled % forms.length];

    building.settled += 1;
    if (!source.ratchet_signed_prekey) continue;

    const derived = derive_address_key_set(source as RatchetKeySet, form);

    if (derived && !building.places.has(derived.ratchet_identity_public)) {
      building.places.set(derived.ratchet_identity_public, {
        source_identity: source.ratchet_identity_public!,
        form,
      });
    }
    await pause();
    if (index !== building) return null;
  }

  return building.settled >= pairs ? building : null;
}

function identity_of(
  vault: EncryptedVault,
  places: IdentityIndex,
  identity_public: string,
): OwnLaneIdentity | null {
  const place = places.places.get(identity_public);

  if (!place) return null;

  for (const source of key_sources(vault)) {
    if (source.ratchet_identity_public !== place.source_identity) continue;
    if (!place.form) {
      return {
        identity_jwk: source.ratchet_identity_key!,
        identity_public,
        address_form: null,
      };
    }
    if (!source.ratchet_signed_prekey) continue;

    const derived = derive_address_key_set(source as RatchetKeySet, place.form);

    if (derived?.ratchet_identity_public === identity_public) {
      return {
        identity_jwk: derived.ratchet_identity_key,
        identity_public,
        address_form: derived.address_form,
      };
    }
  }

  return null;
}

async function read_sealed_rows(): Promise<
  { rows: OwnLaneKeyRow[]; storage_ready: boolean } | OwnRowsCheck
> {
  const rows: OwnLaneKeyRow[] = [];
  let after: string | null = null;

  for (let page = 0; page < SEALED_PAGE_LIMIT; page += 1) {
    const answer: RowsPage | OwnRowsCheck = await fetch_page(
      3,
      SEALED_PAGE_SIZE,
      after,
    );

    if (typeof answer === "string") return answer;

    rows.push(...answer.rows);
    if (answer.next === null) {
      return { rows, storage_ready: answer.storage_ready };
    }
    after = answer.next;
  }

  return "failed";
}

async function check_rows(
  vault: EncryptedVault,
  addresses: string[],
  is_current: () => boolean,
): Promise<Pick<SealedListing, "result" | "storage_ready" | "newest">> {
  const newest = new Map<string, number>();
  const noted = noted_row_ids();
  const answer = await read_sealed_rows();

  if (typeof answer === "string" || !is_current()) {
    return {
      result: typeof answer === "string" ? answer : "failed",
      storage_ready: false,
      newest,
    };
  }

  const { rows, storage_ready } = answer;

  forget_unlisted_rows(noted, rows);
  if (rows.length === 0) return { result: "checked", storage_ready, newest };

  const places = await index_identities(vault, addresses);

  if (!places) return { result: "failed", storage_ready: false, newest };

  for (const row of rows) {
    const key = parse_lane_key_record(row.record)?.key;
    const own = key && identity_of(vault, places, key.identity_public);

    if (!key || !own || !signed_lane_key(row.record, own.identity_public)) {
      continue;
    }

    await try_own_row(own, row);
    if (!is_current()) {
      return { result: "failed", storage_ready: false, newest };
    }
    newest.set(
      own.identity_public,
      Math.max(newest.get(own.identity_public) ?? 0, key.not_after),
    );
  }

  return { result: "checked", storage_ready, newest };
}

function is_recent(at: number, interval_ms: number): boolean {
  return at <= Date.now() && Date.now() - at < interval_ms;
}

function is_listing_due(at: number, storage_ready: boolean): boolean {
  return !is_recent(
    at,
    was_storage_ready() && !storage_ready ? READY_AGAIN_MS : LISTING_MS,
  );
}

function checked_id(vault: EncryptedVault, addresses: string[]): string {
  return array_to_base64(
    sha256(
      new TextEncoder().encode(
        JSON.stringify([
          key_sources(vault).map((source) => [
            source.ratchet_identity_public,
            source.ratchet_pq_identity_public ?? null,
            !!source.ratchet_pq_identity_key,
            !!source.ratchet_pq_identity_seed,
          ]),
          [...new Set(addresses.flatMap(address_entry_forms))].sort(),
        ]),
      ),
    ),
  );
}

function was_checked_today(user_id: string, id: string): boolean {
  const stored = read_stored(rows_checked_key(user_id));

  return (
    stored.id === id &&
    typeof stored.at === "number" &&
    !is_listing_due(stored.at, stored.storage_ready === true) &&
    ((!was_storage_ready() && stored.storage_ready !== true) ||
      is_recent(read_progress(user_id).done_at, RESCAN_MS))
  );
}

export async function check_own_rows(
  vault: EncryptedVault,
  addresses: string[],
): Promise<OwnRowsCheck> {
  const user_id = get_vault_owner_id();
  const epoch = get_vault_account_epoch();

  if (!user_id) return "failed";
  if (
    listing?.user_id === user_id &&
    listing.epoch === epoch &&
    listing.result !== "failed" &&
    !is_listing_due(listing.at, listing.storage_ready)
  ) {
    return listing.result;
  }

  const id = checked_id(vault, addresses);

  if (listing?.user_id !== user_id && was_checked_today(user_id, id)) {
    return "checked";
  }

  const is_current = () =>
    get_vault_owner_id() === user_id && get_vault_account_epoch() === epoch;
  const checked = await check_rows(vault, addresses, is_current).catch(
    () => null,
  );

  if (!checked || !is_current()) return "failed";

  listing = {
    ...checked,
    user_id,
    epoch,
    at: Date.now(),
  };
  if (checked.result !== "failed" && noted_row_ids().length === 0) {
    write_stored(rows_checked_key(user_id), {
      id,
      at: listing.at,
      storage_ready: checked.storage_ready,
    });
  }

  return checked.result;
}

function read_progress(user_id: string): MoveProgress {
  const { after, done_at } = read_stored(`${PROGRESS_PREFIX}${user_id}`);

  return {
    after: typeof after === "string" ? after : null,
    done_at: typeof done_at === "number" ? done_at : 0,
  };
}

function write_progress(user_id: string, progress: MoveProgress): void {
  write_stored(`${PROGRESS_PREFIX}${user_id}`, { ...progress });
}

type RowOutcome = "settled" | "stop";

async function replace_row(
  own: OwnLaneIdentity,
  row: OwnLaneKeyRow,
  user_id: string,
): Promise<RowOutcome> {
  const {
    confirmed_storage_secret,
    seal_with_confirmed_secret,
    start_storage_wait,
  } = await import("./lane_storage_confirmation");
  const confirmed = await confirmed_storage_secret(own);

  if (confirmed.state === "unpaired") return "settled";
  if (confirmed.state === "uncovered" && confirmed.has_backup) return "settled";
  if (confirmed.state !== "confirmed") return "stop";

  const lane_secret = await open_lane_key_private(
    own.identity_jwk,
    row.record,
    row.sealed_private,
  );

  if (!lane_secret) return "settled";

  let sealed_private: string | null = null;

  try {
    sealed_private = await seal_with_confirmed_secret(
      own,
      row.record,
      lane_secret,
      confirmed.secret,
    );
  } finally {
    lane_secret.ec_private.fill(0);
    lane_secret.pq_secret.fill(0);
  }

  if (!sealed_private) return "settled";
  if (!(await publish_owner_is_current(user_id))) return "stop";

  const response = await api_client
    .post<{ success: boolean }>(REPLACE_API, {
      identity: own.identity_public,
      lane_key_id: parse_lane_key_record(row.record)!.key.lane_key_id,
      sealed_private,
      ...sign_lane_storage_replace(
        own.identity_jwk,
        user_id,
        row.record,
        row.sealed_private,
        sealed_private,
      ),
    })
    .catch(() => null);

  if (response && !response.error) return "settled";
  if (response?.status === 404 || response?.status === 400) return "settled";
  if (response?.status === 409 && is_changed_answer(response)) {
    return "settled";
  }

  start_storage_wait(user_id);

  return "stop";
}

function is_changed_answer(response: {
  error?: string;
  server_code?: string;
  body?: Record<string, unknown>;
}): boolean {
  return [
    response.error,
    response.server_code,
    response.body?.error,
    response.body?.message,
  ].some(
    (text) => typeof text === "string" && text.includes("lane_storage_changed"),
  );
}

function may_move(row_end: number, newest_sealed: number | undefined): boolean {
  return (
    row_end <= Math.floor(Date.now() / 1000) || (newest_sealed ?? 0) > row_end
  );
}

function is_listing_current(sealed: SealedListing): boolean {
  return (
    get_vault_owner_id() === sealed.user_id &&
    get_vault_account_epoch() === sealed.epoch
  );
}

async function move_page(
  page: RowsPage,
  places: IdentityIndex,
  sealed: SealedListing,
): Promise<RowOutcome> {
  for (const row of page.rows) {
    if (!is_listing_current(sealed)) return "stop";

    const vault = get_vault_from_memory();
    const key = parse_lane_key_record(row.record)?.key;
    const own =
      vault && key ? identity_of(vault, places, key.identity_public) : null;

    if (!vault) return "stop";
    if (!key || !own || !signed_lane_key(row.record, own.identity_public)) {
      continue;
    }
    if (!may_move(key.not_after, sealed.newest.get(own.identity_public))) {
      continue;
    }
    if ((await replace_row(own, row, sealed.user_id)) === "stop") return "stop";

    await pause();
  }

  return "settled";
}

async function move_rows(
  vault: EncryptedVault,
  addresses: string[],
  sealed: SealedListing,
): Promise<void> {
  const { user_id } = sealed;
  let { after, done_at } = read_progress(user_id);

  if (is_recent(done_at, RESCAN_MS)) return;
  done_at = 0;

  const { is_storage_waiting } = await import("./lane_storage_confirmation");

  if (is_storage_waiting(user_id)) return;

  const places = await index_identities(vault, addresses);

  if (!places) return;

  for (let count = 0; count < OLDER_PAGES_PER_RUN; count += 1) {
    const page = await fetch_page(2, OLDER_PAGE_SIZE, after);

    if (typeof page === "string") {
      if (after !== null) write_progress(user_id, { after: null, done_at });

      return;
    }
    if (!page.storage_ready) return;
    if ((await move_page(page, places, sealed)) === "stop") return;
    if (!is_listing_current(sealed)) return;
    if (page.next === null) {
      write_progress(user_id, { after: null, done_at: Date.now() });

      return;
    }

    after = page.next;
    write_progress(user_id, { after, done_at });
  }
}

export async function move_older_rows(
  vault: EncryptedVault,
  addresses: string[],
): Promise<void> {
  const sealed = listing;
  const user_id = get_vault_owner_id();

  if (
    is_moving ||
    !user_id ||
    sealed?.user_id !== user_id ||
    sealed.epoch !== get_vault_account_epoch() ||
    sealed.result !== "checked" ||
    !sealed.storage_ready
  ) {
    return;
  }
  if (
    last_move?.user_id === user_id &&
    Date.now() - last_move.at < MOVE_INTERVAL_MS
  ) {
    return;
  }

  is_moving = true;
  last_move = { user_id, at: Date.now() };

  try {
    await move_rows(vault, addresses, sealed);
  } finally {
    is_moving = false;
  }
}
