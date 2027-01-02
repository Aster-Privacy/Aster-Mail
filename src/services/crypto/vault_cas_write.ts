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

import type {
  ApiResponse,
  RequestOwner,
} from "@/services/api/client/helpers";

import { decrypt_vault, encrypt_vault } from "./key_manager";
import {
  fits_ratchet_history,
  list_ratchet_key_sets,
  ratchet_history_bytes,
  ratchet_key_set_id,
  stored_ratchet_key_set,
  working_copies_first,
  type RatchetKeySet,
} from "./key_manager_core";
import { is_retired_kek } from "./retired_identity_keks";
import {
  merge_retired_storage_hashes,
  RETIRED_STORAGE_HASHES_FIELD,
} from "./retired_storage_hashes";
import {
  get_passphrase_bytes,
  get_passphrase_from_memory,
  get_vault_from_memory,
  get_vault_owner_id,
  MASTER_KEY_VAULT_FORMAT,
  store_vault_in_memory,
} from "./memory_key_store";
import { collect_vault_key_fingerprints } from "./vault_key_fingerprints";
import { storage_key_fields } from "./storage_key_ids";
import { notify_vault_written } from "./vault_write_events";
import { merge_lane_replay_maps } from "./lane_replay";
import { merge_bootstrap_seen_maps } from "./bootstrap_seen_map";
import { fit_vault_sections, VAULT_JSON_LIMIT_BYTES } from "./vault_size_fit";
import { DELIVERY_LOG_VAULT_LIMIT, merge_delivery_logs } from "./delivery_log";
import { hold_vault_open_floor } from "./vault_open_floor_check";
import {
  account_write_epoch,
  account_write_refused,
} from "./account_write_gate";
import {
  accept_recovered_vault,
  apply_generation_markers,
  is_rolled_back_vault,
  next_vault_generation,
  with_saved_vault_markers,
  VAULT_ROLLED_BACK,
} from "./vault_generation";
import {
  get_session_server_known_ids,
  merge_server_known_ids,
  merge_unswept_server_known_keks,
  strip_server_known_keks,
} from "./server_known_keys";
import {
  merge_set_aside_keks,
  strip_retired_storage_keks,
} from "./retired_storage_keks";
import { merge_mail_legacy_retired_marker } from "./mail_legacy_retirement";
import { merge_folder_key_pins } from "./folder_kdf_pin";
import {
  carry_displaced_ratchet_keys,
  current_ratchet_key_set,
  merge_ratchet_key_history,
  retain_overwritten_ratchet_keys,
  secrets_are_held,
} from "./ratchet_key_continuity";
import { private_key_ids } from "./private_key_copies";
import {
  CONFIRMED_OWN_ADDRESS_FIELD,
  merge_confirmed_own_address_record,
  merge_own_address_record,
  OWN_ADDRESS_VAULT_FIELD,
  type OwnAddressChanges,
} from "./own_address_vault_merge";
import {
  missing_same_key_texts,
  with_legacy_identity_texts,
} from "./identity_key_materials";
import {
  is_valid_untagged_snapshot,
  merge_untagged_snapshot,
} from "./scheduled_untagged_snapshot";
import {
  note_vault_written,
  vault_write_iterations,
  write_vault_at_level,
  type SealedVault,
  type VaultKdfIterations,
} from "./vault_level2";

import { get_current_account } from "@/services/account_manager";
import { api_client } from "@/services/api/client";
import { ignore_error } from "@/lib/ignore_error";
import { merge_format_retirements } from "@/services/format_retirement/record";

export const VAULT_PATH = "/crypto/v1/keys/vault";
export const MAX_VAULT_CONFLICT_RETRIES = 3;
export const KEY_HISTORY_FULL = "key_history_full";

export const STORAGE_KEY_FIELDS = [
  "data_kek",
  "data_kek_random",
  "storage_rekey",
  "mk_created_at",
] as const;

type VaultRecord = Record<string, unknown>;

interface ServerVaultView {
  encrypted_vault?: string;
  vault_nonce?: string;
  vault_sha256?: string;
  vault_recovered_write_count?: number;
  vault_format?: number;
}

export interface ServerVaultSnapshot {
  encrypted_vault: string;
  vault_nonce: string;
  vault_sha256: string;
}

export interface FetchedVault {
  encrypted_vault: string;
  vault_nonce: string;
  vault_sha256: string | null;
  vault_recovered_write_count?: number;
  vault_format?: number;
}

export type FetchResult =
  | { kind: "ok"; snapshot: FetchedVault }
  | { kind: "missing" }
  | { kind: "error" };

function clean_for_seal(vault: EncryptedVault): EncryptedVault {
  const stripped = strip_server_known_keks(strip_retired_storage_keks(vault));
  const ids = merge_server_known_ids(vault.server_known_kek_ids, [
    ...stripped.removed_ids,
    ...get_session_server_known_ids(),
  ]);
  const next: EncryptedVault = { ...stripped.vault };

  if (ids.length > 0) {
    next.server_known_kek_ids = ids;
  } else {
    delete next.server_known_kek_ids;
  }
  if (next.legacy_keks && next.legacy_keks.length === 0) {
    delete next.legacy_keks;
  }

  return next;
}

export interface VaultWriteRequest {
  next: EncryptedVault;
  base?: EncryptedVault | null;
  passphrase?: string;
  user_id?: string;
  vault_format?: number;
  preserve_pq_prekeys?: boolean;
  owns_storage_key?: boolean;
  snapshot?: ServerVaultSnapshot;
  max_conflict_retries?: number;
  required_rotation?: boolean;
  key_repair?: boolean;
  drop_legacy_keks?: string[];
  own_address_changes?: OwnAddressChanges;
}

function without_dropped_keks(
  vault: EncryptedVault,
  dropped: string[] | undefined,
): EncryptedVault {
  if (!dropped?.length || !vault.legacy_keks?.length) return vault;

  const removed = new Set(dropped);
  const kept = vault.legacy_keks.filter((entry) => !removed.has(entry.k));

  if (kept.length === vault.legacy_keks.length) return vault;

  const next: EncryptedVault = { ...vault };

  if (kept.length) {
    next.legacy_keks = kept;
  } else {
    delete next.legacy_keks;
  }

  return next;
}

export type VaultWriteResult =
  | {
      status: "written";
      vault: EncryptedVault;
      encrypted_vault: string;
      vault_nonce: string;
    }
  | { status: "conflict" }
  | { status: "superseded"; vault: EncryptedVault }
  | { status: "failed"; error?: string };

function same(a: unknown, b: unknown): boolean {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

function is_storage_key_field(key: string): boolean {
  return (STORAGE_KEY_FIELDS as readonly string[]).includes(key);
}

function field(vault: EncryptedVault | null | undefined, key: string): unknown {
  return vault ? (vault as unknown as VaultRecord)[key] : undefined;
}

function has_random_storage_key(
  vault: EncryptedVault | null | undefined,
): boolean {
  return vault?.data_kek_random === true || !!vault?.storage_rekey;
}

function storage_key_fields_match(
  a: EncryptedVault | null | undefined,
  b: EncryptedVault | null | undefined,
): boolean {
  if (!has_random_storage_key(a) && !has_random_storage_key(b)) return true;

  return STORAGE_KEY_FIELDS.every((key) => same(field(a, key), field(b, key)));
}

function merge_legacy_keks(
  server: EncryptedVault["legacy_keks"],
  base: EncryptedVault["legacy_keks"] | null,
  next: EncryptedVault["legacy_keks"],
): EncryptedVault["legacy_keks"] {
  const merged = [...(server ?? [])];
  const seen = new Set(merged.map((entry) => entry.k));
  const carried = new Set((base ?? []).map((entry) => entry.k));
  let withheld = false;

  for (const entry of next ?? []) {
    if (seen.has(entry.k)) continue;
    if (base !== null && carried.has(entry.k) && is_retired_kek(entry.k)) {
      withheld = true;
      continue;
    }
    seen.add(entry.k);
    merged.push(entry);
  }

  if (merged.length) return merged;

  return server ?? (withheld ? undefined : next);
}

function larger_generation(a: unknown, b: unknown): number | undefined {
  const values = [a, b].filter(
    (value): value is number =>
      typeof value === "number" && Number.isSafeInteger(value) && value > 0,
  );

  return values.length ? Math.max(...values) : undefined;
}

function merged_floors(
  a: unknown,
  b: unknown,
): Record<string, number> | undefined {
  const out: Record<string, number> = {};

  for (const source of [a, b]) {
    if (!source || typeof source !== "object") continue;
    for (const [key, value] of Object.entries(source)) {
      const best = larger_generation(out[key], value);

      if (best !== undefined) out[key] = best;
    }
  }

  return Object.keys(out).length ? out : undefined;
}

function keep_monotonic_fields(
  merged: VaultRecord,
  server: EncryptedVault,
  next: EncryptedVault,
): void {
  const generation = larger_generation(
    server.recovery_backup_generation,
    next.recovery_backup_generation,
  );

  if (generation !== undefined) merged.recovery_backup_generation = generation;

  if (server.ratchet_state_v2 === true || next.ratchet_state_v2 === true) {
    merged.ratchet_state_v2 = true;
  }

  if (
    (server as unknown as VaultRecord).recovery_backup_v2 === true ||
    (next as unknown as VaultRecord).recovery_backup_v2 === true
  ) {
    merged.recovery_backup_v2 = true;
  }

  const floors = merged_floors(
    server.ratchet_sync_floors,
    next.ratchet_sync_floors,
  );

  if (floors) merged.ratchet_sync_floors = floors;
}

const FIELDS_WRITTEN_WITHOUT_BASE: ReadonlySet<string> = new Set<
  keyof EncryptedVault
>([
  "identity_key",
  "previous_keys",
  "legacy_identity_keys",
  "signed_prekey",
  "signed_prekey_private",
  "recovery_codes",
  "ratchet_identity_key",
  "ratchet_identity_public",
  "ratchet_signed_prekey",
  "ratchet_signed_prekey_public",
  "ratchet_pq_identity_key",
  "ratchet_pq_identity_public",
  "ratchet_pq_identity_seed",
  "ratchet_previous_keys",
  "ratchet_regen_v4_done",
  "data_kek",
  "data_kek_random",
  "storage_rekey",
  "mk_created_at",
  "kdf_version",
]);

const HISTORY_FIELDS: ReadonlySet<string> = new Set<keyof EncryptedVault>([
  "previous_keys",
  "legacy_identity_keys",
  "ratchet_previous_keys",
]);

const CURRENT_KEY_FIELDS: readonly (readonly (keyof EncryptedVault)[])[] = [
  ["identity_key", "signed_prekey", "signed_prekey_private"],
  [
    "ratchet_identity_key",
    "ratchet_identity_public",
    "ratchet_signed_prekey",
    "ratchet_signed_prekey_public",
    "ratchet_pq_identity_key",
    "ratchet_pq_identity_public",
    "ratchet_pq_identity_seed",
  ],
];

function held_current_fields(server: EncryptedVault): ReadonlySet<string> {
  return new Set(
    CURRENT_KEY_FIELDS.filter(([private_key]) => server[private_key]).flat(),
  );
}

function keep_unused_keys(merged: VaultRecord, next: EncryptedVault): void {
  const vault = merged as unknown as EncryptedVault;
  const previous = vault.previous_keys ?? [];

  if (
    next.identity_key &&
    next.identity_key !== vault.identity_key &&
    !previous.includes(next.identity_key)
  ) {
    merged.previous_keys = [next.identity_key, ...previous];
  }

  const unused = stored_ratchet_key_set(next);

  if (!unused) return;

  const history = merge_ratchet_key_history(
    current_ratchet_key_set(vault),
    vault.ratchet_previous_keys,
    [unused],
  );

  if (history.length > 0) merged.ratchet_previous_keys = history;
}

function keep_replaced_identity(
  merged: VaultRecord,
  server: EncryptedVault,
  base: EncryptedVault | null,
): void {
  const replaced = server.identity_key;
  const previous = (merged.previous_keys as string[] | undefined) ?? [];

  if (!replaced || replaced === merged.identity_key) return;
  if (base && base.identity_key === replaced) return;
  if (previous.includes(replaced)) return;

  merged.previous_keys = [replaced, ...previous];
}

export function merge_vault_for_write(
  server: EncryptedVault,
  base: EncryptedVault | null,
  next: EncryptedVault,
  owns_storage_key = false,
  own_address_changes: OwnAddressChanges = {},
): EncryptedVault {
  const merged: VaultRecord = { ...(server as unknown as VaultRecord) };
  const next_record = next as unknown as VaultRecord;
  const base_record = base ? (base as unknown as VaultRecord) : null;
  const keys = new Set([
    ...Object.keys(next_record),
    ...Object.keys(base_record ?? {}),
  ]);
  const held_fields = base ? null : held_current_fields(server);

  for (const key of keys) {
    if (
      key === "legacy_keks" ||
      key === "vault_format" ||
      key === RETIRED_STORAGE_HASHES_FIELD ||
      key === "lane_replay" ||
      key === "bootstrap_replay" ||
      key === "bootstrap_seen" ||
      key === "delivery_log" ||
      key === OWN_ADDRESS_VAULT_FIELD ||
      key === CONFIRMED_OWN_ADDRESS_FIELD
    ) {
      continue;
    }
    if (is_storage_key_field(key) && !owns_storage_key) continue;
    if (held_fields?.has(key)) continue;
    if (!base && key in merged && !FIELDS_WRITTEN_WITHOUT_BASE.has(key)) {
      continue;
    }

    const changed = base_record
      ? !same(next_record[key], base_record[key])
      : key in next_record;

    if (!changed) continue;
    if (!base && !next_record[key] && HISTORY_FIELDS.has(key)) continue;

    if (next_record[key] === undefined) {
      delete merged[key];
    } else {
      merged[key] = next_record[key];
    }
  }

  if (!same(next.previous_keys, base?.previous_keys)) {
    const known = new Set([
      ...(base?.previous_keys ?? []),
      ...(next.previous_keys ?? []),
    ]);
    const added = (server.previous_keys ?? []).filter((key) => !known.has(key));

    if (added.length > 0) {
      merged.previous_keys = [...added, ...(next.previous_keys ?? [])];
    }
  }

  if (!same(next.legacy_identity_keys, base?.legacy_identity_keys)) {
    const known = new Set([
      ...(base?.legacy_identity_keys ?? []),
      ...(next.legacy_identity_keys ?? []),
    ]);
    const added = (server.legacy_identity_keys ?? []).filter(
      (key) => !known.has(key),
    );

    if (added.length > 0) {
      merged.legacy_identity_keys = [
        ...(next.legacy_identity_keys ?? []),
        ...added,
      ];
    }
  }

  if (!same(next.ratchet_previous_keys, base?.ratchet_previous_keys)) {
    const known = new Set(
      [
        ...(base?.ratchet_previous_keys ?? []),
        ...(next.ratchet_previous_keys ?? []),
      ].map((set) => JSON.stringify(set)),
    );
    const added = (server.ratchet_previous_keys ?? []).filter(
      (set) => !known.has(JSON.stringify(set)),
    );

    if (added.length > 0) {
      merged.ratchet_previous_keys = merge_ratchet_key_history(
        current_ratchet_key_set(merged as unknown as EncryptedVault),
        added,
        next.ratchet_previous_keys,
      );
    }
  }

  keep_replaced_identity(merged, server, base);
  if (!base) keep_unused_keys(merged, next);

  const legacy_keks = merge_legacy_keks(
    server.legacy_keks,
    base ? base.legacy_keks : null,
    next.legacy_keks,
  );

  if (legacy_keks) merged.legacy_keks = legacy_keks;

  const known_ids = merge_server_known_ids(server.server_known_kek_ids, [
    ...(base?.server_known_kek_ids ?? []),
    ...(next.server_known_kek_ids ?? []),
  ]);

  if (known_ids.length > 0) merged.server_known_kek_ids = known_ids;

  const swept_ids = merge_server_known_ids(server.server_known_swept_ids, [
    ...(base?.server_known_swept_ids ?? []),
    ...(next.server_known_swept_ids ?? []),
  ]);

  if (swept_ids.length > 0) merged.server_known_swept_ids = swept_ids;

  const unswept = merge_unswept_server_known_keks(
    [
      server.unswept_server_known_keks,
      base?.unswept_server_known_keks,
      next.unswept_server_known_keks,
    ],
    swept_ids,
  );

  if (unswept.length > 0) {
    merged.unswept_server_known_keks = unswept;
  } else {
    delete merged.unswept_server_known_keks;
  }

  const retired_ids = merge_server_known_ids(server.retired_storage_kek_ids, [
    ...(base?.retired_storage_kek_ids ?? []),
    ...(next.retired_storage_kek_ids ?? []),
  ]);

  if (retired_ids.length > 0) merged.retired_storage_kek_ids = retired_ids;

  const set_aside = merge_set_aside_keks(
    server.set_aside_storage_keks,
    base?.set_aside_storage_keks,
    next.set_aside_storage_keks,
  );

  if (set_aside.length > 0) merged.set_aside_storage_keks = set_aside;

  const retired_marker = merge_mail_legacy_retired_marker(
    server.mail_legacy_retired,
    base?.mail_legacy_retired,
    next.mail_legacy_retired,
  );

  if (retired_marker) merged.mail_legacy_retired = retired_marker;

  const retirements = merge_format_retirements(
    server.format_retirements,
    base?.format_retirements,
    next.format_retirements,
  );

  if (retirements) merged.format_retirements = retirements;

  const folder_key_pins = merge_folder_key_pins(
    server.folder_key_pins,
    base?.folder_key_pins,
    next.folder_key_pins,
  );

  if (folder_key_pins) merged.folder_key_pins = folder_key_pins;

  const untagged_snapshot = merge_untagged_snapshot(
    server.scheduled_untagged,
    base?.scheduled_untagged,
    next.scheduled_untagged,
  );

  if (
    server.scheduled_untagged !== undefined &&
    !is_valid_untagged_snapshot(server.scheduled_untagged)
  ) {
    merged.scheduled_untagged = server.scheduled_untagged;
  } else if (untagged_snapshot) {
    merged.scheduled_untagged = untagged_snapshot;
  }

  if (server.scheduled_untagged_ids !== undefined) {
    merged.scheduled_untagged_ids = server.scheduled_untagged_ids;
  }

  const retired_hashes = merge_retired_storage_hashes(server, base, next);

  if (retired_hashes) {
    merged[RETIRED_STORAGE_HASHES_FIELD] = retired_hashes;
  }

  if (server.lane_replay !== undefined || next.lane_replay !== undefined) {
    merged.lane_replay = merge_lane_replay_maps(
      server.lane_replay,
      next.lane_replay,
    );
  }

  if (
    server.bootstrap_replay !== undefined ||
    next.bootstrap_replay !== undefined
  ) {
    merged.bootstrap_replay = merge_lane_replay_maps(
      server.bootstrap_replay,
      next.bootstrap_replay,
    );
  }

  if (
    server.bootstrap_seen !== undefined ||
    next.bootstrap_seen !== undefined
  ) {
    merged.bootstrap_seen = merge_bootstrap_seen_maps(
      server.bootstrap_seen,
      next.bootstrap_seen,
    );
  }

  if (server.delivery_log !== undefined || next.delivery_log !== undefined) {
    merged.delivery_log = merge_delivery_logs(
      server.delivery_log,
      next.delivery_log,
      DELIVERY_LOG_VAULT_LIMIT,
    );
  }

  keep_monotonic_fields(merged, server, next);

  const own_addresses = merge_own_address_record(
    server.proven_own_addresses,
    base?.proven_own_addresses,
    next.proven_own_addresses,
    { removed: own_address_changes.removed },
  );

  if (own_addresses) merged.proven_own_addresses = own_addresses;
  else delete merged.proven_own_addresses;

  const confirmed = merge_confirmed_own_address_record(
    server.confirmed_own_addresses,
    base?.confirmed_own_addresses,
    next.confirmed_own_addresses,
    own_address_changes,
  );

  if (confirmed) merged.confirmed_own_addresses = confirmed;
  else delete merged.confirmed_own_addresses;

  merged.vault_format = Math.max(
    server.vault_format ?? 1,
    next.vault_format ?? 1,
  );

  if (server.data_kek_random === true && merged.data_kek_random !== true) {
    for (const key of STORAGE_KEY_FIELDS) {
      merged[key] = field(server, key);
    }
  }

  if (typeof server.prekey_seal_key === "string") {
    merged.prekey_seal_key = server.prekey_seal_key;
  }

  if (server.prekey_seal_migrated === true) {
    merged.prekey_seal_migrated = true;
  }

  return strip_retired_storage_keks(
    retain_overwritten_ratchet_keys(
      server,
      merged as unknown as EncryptedVault,
    ),
  );
}

const DROPPED_KEY_CODE = "identity_continuity_required";

interface VaultWriteError {
  status?: number;
  code?: string;
  server_code?: string;
  error?: string;
}

function drops_published_key(response: VaultWriteError): boolean {
  return [response.server_code, response.code, response.error].some((text) =>
    text?.toLowerCase().includes(DROPPED_KEY_CODE),
  );
}

export function is_vault_conflict(response: VaultWriteError): boolean {
  return is_conflict(response);
}

function is_conflict(response: VaultWriteError): boolean {
  if (drops_published_key(response)) return false;

  return response.status === 409 || response.code === "CONFLICT";
}

export async function fetch_latest_vault(
  request_owner?: RequestOwner,
): Promise<FetchResult> {
  try {
    const response = await api_client.get<ServerVaultView>(VAULT_PATH, {
      skip_cache: true,
      skip_dedup: true,
      ...(request_owner ? { request_owner } : {}),
    });

    if (response.code === "NOT_FOUND") return { kind: "missing" };

    const data = response.data;

    if (response.error || !data?.encrypted_vault || !data.vault_nonce) {
      return { kind: "error" };
    }

    return {
      kind: "ok",
      snapshot: {
        encrypted_vault: data.encrypted_vault,
        vault_nonce: data.vault_nonce,
        vault_sha256: data.vault_sha256 ?? null,
        vault_recovered_write_count: data.vault_recovered_write_count,
        ...(typeof data.vault_format === "number"
          ? { vault_format: data.vault_format }
          : {}),
      },
    };
  } catch {
    return { kind: "error" };
  }
}

export async function fetch_server_vault_snapshot(
  request_owner?: RequestOwner,
): Promise<ServerVaultSnapshot | null> {
  const fetched = await fetch_latest_vault(request_owner);

  if (fetched.kind !== "ok" || !fetched.snapshot.vault_sha256) return null;

  return {
    encrypted_vault: fetched.snapshot.encrypted_vault,
    vault_nonce: fetched.snapshot.vault_nonce,
    vault_sha256: fetched.snapshot.vault_sha256,
  };
}

async function open_snapshot(
  snapshot: { encrypted_vault: string; vault_nonce: string },
  passphrase: string,
): Promise<EncryptedVault | null> {
  try {
    return await decrypt_vault(
      snapshot.encrypted_vault,
      snapshot.vault_nonce,
      passphrase,
      undefined,
      true,
    );
  } catch {
    return null;
  }
}

export interface LatestVault {
  vault: EncryptedVault;
  vault_sha256: string | null;
  encrypted_vault: string;
  vault_nonce: string;
  server_vault_format?: number;
}

export function latest_vault_format(latest: LatestVault): number {
  return Math.max(
    latest.vault.vault_format ?? 1,
    latest.vault.data_kek ? MASTER_KEY_VAULT_FORMAT : 1,
    latest.server_vault_format ?? 1,
  );
}

export async function read_latest_vault(
  passphrase: string,
): Promise<LatestVault | null> {
  const fetched = await fetch_latest_vault();

  if (fetched.kind !== "ok") return null;

  const vault = await open_snapshot(fetched.snapshot, passphrase);

  return vault
    ? {
        vault,
        vault_sha256: fetched.snapshot.vault_sha256,
        encrypted_vault: fetched.snapshot.encrypted_vault,
        vault_nonce: fetched.snapshot.vault_nonce,
        ...(fetched.snapshot.vault_format !== undefined
          ? { server_vault_format: fetched.snapshot.vault_format }
          : {}),
      }
    : null;
}

export async function adopt_latest_vault_when(
  accept: (vault: EncryptedVault) => boolean,
): Promise<EncryptedVault | null> {
  const since = account_write_epoch();
  const passphrase = vault_passphrase();
  const owner_id = get_vault_owner_id();

  if (!passphrase || !owner_id) return null;

  const latest = await read_latest_vault(passphrase);

  if (
    !latest ||
    is_rolled_back_vault(owner_id, latest.vault) ||
    !accept(latest.vault) ||
    get_vault_owner_id() !== owner_id ||
    account_write_refused(owner_id, since)
  ) {
    return null;
  }

  persist_local_vault(owner_id, latest.encrypted_vault, latest.vault_nonce);
  await store_vault_in_memory(latest.vault, passphrase, owner_id);

  return latest.vault;
}

export function persist_local_vault(
  user_id: string,
  encrypted_vault: string,
  vault_nonce: string,
): void {
  try {
    localStorage.setItem(
      `astermail_encrypted_vault_${user_id}`,
      encrypted_vault,
    );
    localStorage.setItem(`astermail_vault_nonce_${user_id}`, vault_nonce);
  } catch (caught) {
    ignore_error("services/crypto/vault_cas_write:persist", caught);
  }
}

async function sealed_matches(
  encrypted_vault: string,
  vault_nonce: string,
  passphrase: string,
  expected: EncryptedVault,
): Promise<boolean> {
  const roundtrip = await open_snapshot(
    { encrypted_vault, vault_nonce },
    passphrase,
  );

  return (
    !!roundtrip &&
    roundtrip.identity_key === expected.identity_key &&
    roundtrip.data_kek === expected.data_kek &&
    roundtrip.data_kek_random === expected.data_kek_random &&
    roundtrip.storage_rekey?.state === expected.storage_rekey?.state
  );
}

function loaded_account_changed(
  user_id: string,
  loaded_owner_id: string | null,
): boolean {
  const owner_id = get_vault_owner_id();

  return owner_id !== user_id && owner_id !== loaded_owner_id;
}

export const VAULT_MAX_BYTES = 720 * 1024;

function private_key_texts(set: Partial<RatchetKeySet>): string[] {
  return [
    ...private_key_ids(set),
    set.ratchet_pq_identity_key,
    set.ratchet_pq_identity_seed,
  ].filter((text): text is string => !!text);
}

function adds_only_replaced_set(
  merged: EncryptedVault,
  server: EncryptedVault,
): boolean {
  const on_server = new Set(
    [server, ...(server.ratchet_previous_keys ?? [])].flatMap(
      private_key_texts,
    ),
  );

  return (merged.ratchet_previous_keys ?? [])
    .flatMap(private_key_texts)
    .every((text) => on_server.has(text));
}

function outgrows_history(
  merged: EncryptedVault,
  server: EncryptedVault,
  request: VaultWriteRequest,
): boolean {
  const sets = merged.ratchet_previous_keys ?? [];

  if (
    fits_ratchet_history(sets) ||
    ratchet_history_bytes(sets) <=
      ratchet_history_bytes(server.ratchet_previous_keys ?? [])
  ) {
    return false;
  }

  return (
    (!request.required_rotation && !adds_only_replaced_set(merged, server)) ||
    new TextEncoder().encode(JSON.stringify(merged)).length >
      (request.key_repair ? VAULT_JSON_LIMIT_BYTES : VAULT_MAX_BYTES)
  );
}

function without_device_copies(
  merged: EncryptedVault,
  server: EncryptedVault,
): EncryptedVault {
  const sets = merged.ratchet_previous_keys ?? [];
  const on_server = list_ratchet_key_sets(server);
  const copies_of = (set: RatchetKeySet) =>
    on_server.filter(
      (held) => ratchet_key_set_id(held) === ratchet_key_set_id(set),
    );
  const dropped = sets.filter((set) => {
    const copies = copies_of(set);

    return copies.length > 0 && !secrets_are_held(set, copies);
  });

  if (dropped.length === 0) return merged;

  const kept = sets.filter((set) => !dropped.includes(set));

  for (const held of dropped.flatMap(copies_of)) {
    const holders = list_ratchet_key_sets({
      ...merged,
      ratchet_previous_keys: kept,
    });

    if (!secrets_are_held(held, holders)) kept.push(held);
  }

  return { ...merged, ratchet_previous_keys: working_copies_first(kept) };
}

async function write_once(
  request: VaultWriteRequest,
  base: EncryptedVault | null,
  passphrase: string,
  user_id: string,
  fetched: FetchResult,
  since: number,
  loaded_owner_id: string | null,
): Promise<VaultWriteResult> {
  const account_changed = (): VaultWriteResult | null =>
    account_write_refused(user_id, since) ||
    loaded_account_changed(user_id, loaded_owner_id)
      ? { status: "failed", error: "account_changed" }
      : null;

  if (fetched.kind === "error") {
    return { status: "failed", error: "vault_unavailable" };
  }

  let server: EncryptedVault | null = null;
  const reported_recovery =
    fetched.kind === "ok"
      ? fetched.snapshot.vault_recovered_write_count
      : undefined;

  if (fetched.kind === "ok") {
    server = await open_snapshot(fetched.snapshot, passphrase);
    if (!server) return { status: "failed", error: "vault_unreadable" };
  }

  const refused_before_markers = account_changed();

  if (refused_before_markers) return refused_before_markers;

  if (server) {
    accept_recovered_vault(user_id, server, reported_recovery);

    if (is_rolled_back_vault(user_id, server)) {
      return { status: "failed", error: VAULT_ROLLED_BACK };
    }

    server = with_saved_vault_markers(user_id, server);

    hold_vault_open_floor(user_id);
  }

  if (
    server &&
    request.owns_storage_key &&
    base &&
    !storage_key_fields_match(server, base)
  ) {
    return { status: "superseded", vault: server };
  }

  const combined = clean_for_seal(
    without_dropped_keks(
      server
        ? merge_vault_for_write(
            server,
            base,
            request.next,
            request.owns_storage_key === true,
            request.own_address_changes,
          )
        : request.next,
      request.drop_legacy_keks,
    ),
  );
  const fitted = fit_vault_sections(
    with_legacy_identity_texts(
      combined,
      await missing_same_key_texts(combined, [server, base]),
    ),
  );

  const merged =
    server && outgrows_history(fitted, server, request)
      ? without_device_copies(fitted, server)
      : fitted;

  if (server && outgrows_history(merged, server, request)) {
    return { status: "failed", error: KEY_HISTORY_FULL };
  }

  const refused_before_generation = account_changed();

  if (refused_before_generation) return refused_before_generation;

  merged.vault_generation = next_vault_generation(
    user_id,
    ...(server ? [server] : []),
    request.next,
  );
  apply_generation_markers(
    user_id,
    merged,
    ...(server ? [server] : []),
    request.next,
  );
  const vault_key_fingerprints = await collect_vault_key_fingerprints(merged);
  const storage_key_field = storage_key_fields(merged, server);
  const vault_format = Math.max(
    merged.vault_format ?? 1,
    request.vault_format ?? 1,
    merged.data_kek ? MASTER_KEY_VAULT_FORMAT : 1,
    fetched.kind === "ok" ? (fetched.snapshot.vault_format ?? 1) : 1,
  );
  const expected_vault_sha256 =
    fetched.kind === "ok" ? fetched.snapshot.vault_sha256 : null;
  let roundtrip_failed = false;
  const seal = async (iterations: VaultKdfIterations): Promise<SealedVault> => {
    const sealed = await encrypt_vault(merged, passphrase, iterations);

    if (
      !(await sealed_matches(
        sealed.encrypted_vault,
        sealed.vault_nonce,
        passphrase,
        merged,
      ))
    ) {
      roundtrip_failed = true;
    }

    return sealed;
  };
  const send = async (
    sealed: SealedVault,
    field: { vault_kdf_iterations?: VaultKdfIterations },
  ) => {
    if (roundtrip_failed) return { roundtrip_failed: true as const };

    return api_client.put<{ success: boolean }>(VAULT_PATH, {
      encrypted_vault: sealed.encrypted_vault,
      vault_nonce: sealed.vault_nonce,
      expected_user_id: user_id,
      vault_format,
      preserve_pq_prekeys: request.preserve_pq_prekeys ?? true,
      ...field,
      ...(expected_vault_sha256 ? { expected_vault_sha256 } : {}),
      ...(vault_key_fingerprints.length ? { vault_key_fingerprints } : {}),
      ...storage_key_field,
    });
  };
  const written = await write_vault_at_level(
    vault_write_iterations(
      fetched.kind === "ok" ? fetched.snapshot.encrypted_vault : null,
    ),
    seal,
    send,
  );
  const response = written.response;

  if ("roundtrip_failed" in response) {
    return { status: "failed", error: "roundtrip_failed" };
  }
  if (is_conflict(response)) return { status: "conflict" };
  if (response.error) return { status: "failed", error: response.error };

  const refused_after_upload = account_changed();

  if (refused_after_upload) return refused_after_upload;

  const { encrypted_vault, vault_nonce } = written.sealed;

  note_vault_written(written.sealed, written.iterations);
  persist_local_vault(user_id, encrypted_vault, vault_nonce);
  await store_vault_in_memory(
    carry_displaced_ratchet_keys(merged, request.next),
    passphrase,
    user_id,
  );
  notify_vault_written({ user_id, previous: server, vault: merged });

  return { status: "written", vault: merged, encrypted_vault, vault_nonce };
}

export function vault_passphrase(): string | null {
  return get_passphrase_from_memory();
}

export function vault_passphrase_bytes(): Uint8Array | null {
  return get_passphrase_bytes();
}

export function put_vault_with_expected_hash(
  body: Record<string, unknown>,
): Promise<ApiResponse<unknown>> {
  return api_client.put<unknown>(VAULT_PATH, body);
}

export async function open_vault_for_write(
  encrypted_vault: string,
  vault_nonce: string,
  vault?: EncryptedVault | null,
): Promise<{ next: EncryptedVault; passphrase: string } | null> {
  const passphrase = vault_passphrase();

  if (!passphrase) return null;
  if (vault) return { next: vault, passphrase };

  try {
    const next = await decrypt_vault(encrypted_vault, vault_nonce, passphrase);

    return { next, passphrase };
  } catch {
    return null;
  }
}

export async function write_vault_merged(
  request: VaultWriteRequest,
): Promise<VaultWriteResult> {
  const since = account_write_epoch();
  const passphrase = request.passphrase ?? vault_passphrase();
  const loaded_owner_id = get_vault_owner_id();
  const owner_id = request.user_id ?? loaded_owner_id;
  const account = await get_current_account();
  const account_id = account?.user?.id ?? null;
  const user_id = owner_id ?? account_id;

  if (!passphrase || !user_id) return { status: "failed", error: "no_session" };
  if (account_id && account_id !== user_id) {
    return { status: "failed", error: "account_changed" };
  }
  if (
    account_write_refused(user_id, since) ||
    loaded_account_changed(user_id, loaded_owner_id) ||
    (request.passphrase === undefined &&
      loaded_owner_id !== null &&
      loaded_owner_id !== user_id)
  ) {
    return { status: "failed", error: "account_changed" };
  }

  const base =
    request.base === undefined ? get_vault_from_memory() : request.base;
  const retries = request.max_conflict_retries ?? MAX_VAULT_CONFLICT_RETRIES;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const fetched: FetchResult =
      attempt === 0 && request.snapshot
        ? { kind: "ok", snapshot: request.snapshot }
        : await fetch_latest_vault();
    const result = await write_once(
      request,
      base,
      passphrase,
      user_id,
      fetched,
      since,
      loaded_owner_id,
    );

    if (result.status !== "conflict") return result;
  }

  return { status: "conflict" };
}
