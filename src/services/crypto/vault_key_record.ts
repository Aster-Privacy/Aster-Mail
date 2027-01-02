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
import type { EncryptedVault, RatchetKeySet } from "./key_manager_core";

import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64 } from "./base64";
import { armored_key_fingerprint } from "./pgp_key_fingerprint";
import { private_key_ids } from "./private_key_copies";
import {
  open_vault_markers,
  seal_vault_markers,
  type VaultMarkers,
} from "./vault_markers";

export type KeyRecordVault = Partial<EncryptedVault>;

const KEY_RECORD_VERSION = 1;
const KEY_RECORD_DOMAIN = "aster-vault-key-record-v1";
const KEY_ID_BYTES = 16;

const encoder = new TextEncoder();

function digest(user_id: string, kind: string, value: string): string {
  return array_to_base64(
    sha256(
      encoder.encode(JSON.stringify([KEY_RECORD_DOMAIN, user_id, kind, value])),
    ).slice(0, KEY_ID_BYTES),
  );
}

function keyed_digest(secret: string, kind: string, value: string): string {
  return array_to_base64(
    hmac(
      sha256,
      encoder.encode(secret),
      encoder.encode(JSON.stringify([KEY_RECORD_DOMAIN, kind, value])),
    ).slice(0, KEY_ID_BYTES),
  );
}

function ratchet_set_values(set: Partial<RatchetKeySet>): string[] {
  const values = private_key_ids(set);
  const pq_private =
    set.ratchet_pq_identity_key || set.ratchet_pq_identity_seed;

  if (pq_private) {
    values.push(`pq|${set.ratchet_pq_identity_public || pq_private}`);
  }

  return values;
}

function pgp_keys(vault: KeyRecordVault): string[] {
  return [
    vault.identity_key,
    ...(vault.previous_keys ?? []),
    ...(vault.legacy_identity_keys ?? []),
  ].filter((key): key is string => typeof key === "string" && !!key);
}

function older_storage_keys(vault: KeyRecordVault): string[] {
  return [
    ...(vault.legacy_keks ?? []).map((entry) => entry.k),
    ...(vault.set_aside_storage_keks ?? []).map((entry) => entry.k),
    ...(vault.storage_rekey?.prior_keys ?? []),
  ].filter((key) => typeof key === "string" && !!key);
}

interface VaultKeyIds {
  ids: string[];
  complete: boolean;
}

function collect_key_ids(user_id: string, vault: KeyRecordVault): VaultKeyIds {
  const ids = new Set<string>();
  let complete = !!vault.identity_key;

  for (const key of pgp_keys(vault)) {
    const fingerprint = armored_key_fingerprint(key);

    if (fingerprint) ids.add(digest(user_id, "pgp", fingerprint));
    else complete = false;
  }

  for (const set of [vault, ...(vault.ratchet_previous_keys ?? [])]) {
    for (const value of ratchet_set_values(set)) {
      ids.add(digest(user_id, "ratchet", value));
    }
  }

  for (const kind of ["prekey_seal_key", "escrow_seed"] as const) {
    const secret = vault[kind];

    if (secret) ids.add(digest(user_id, kind, secret));
  }

  const older = older_storage_keys(vault);

  if (vault.data_kek && vault.data_kek_random === true) {
    ids.add(digest(user_id, "storage", vault.data_kek));
    for (const key of older) {
      ids.add(keyed_digest(vault.data_kek, "older_storage", key));
    }
  } else if (vault.data_kek || older.length > 0) {
    complete = false;
  }

  return { ids: [...ids].sort(), complete };
}

export function vault_key_record(
  user_id: string,
  vault: KeyRecordVault,
): string | null {
  const { ids, complete } = collect_key_ids(user_id, vault);

  if (!complete || !vault.data_kek) return null;

  return JSON.stringify({
    v: KEY_RECORD_VERSION,
    ids,
    markers: seal_vault_markers(user_id, vault.data_kek, vault),
  });
}

interface SavedKeyRecord {
  ids: string[];
  markers: unknown;
}

function parse_key_record(record: string | null): SavedKeyRecord | null {
  if (!record) return null;

  try {
    const parsed = JSON.parse(record) as {
      v?: unknown;
      ids?: unknown;
      markers?: unknown;
    };

    return parsed?.v === KEY_RECORD_VERSION &&
      Array.isArray(parsed.ids) &&
      parsed.ids.length > 0 &&
      parsed.ids.every((id) => typeof id === "string")
      ? { ids: parsed.ids as string[], markers: parsed.markers }
      : null;
  } catch {
    return null;
  }
}

function holds_recorded_keys(
  user_id: string,
  vault: KeyRecordVault,
  saved: SavedKeyRecord,
): boolean {
  const held = new Set(collect_key_ids(user_id, vault).ids);

  return saved.ids.every((id) => held.has(id));
}

export function readable_vault_markers(
  user_id: string,
  vault: KeyRecordVault,
  record: string | null,
): VaultMarkers | null {
  const saved = parse_key_record(record);
  const markers = saved
    ? open_vault_markers(user_id, vault.data_kek, saved.markers)
    : null;

  if (!saved || !markers) return null;
  if (holds_recorded_keys(user_id, vault, saved)) return markers;

  const {
    escrow_format: _escrow_format,
    prekey_seal_migrated: _prekey_seal_migrated,
    ...carried
  } = markers;

  return carried;
}

export function recorded_vault_markers(
  user_id: string,
  vault: KeyRecordVault,
  record: string | null,
): VaultMarkers | null {
  const saved = parse_key_record(record);

  if (!saved) return null;

  if (!holds_recorded_keys(user_id, vault, saved)) return null;

  return open_vault_markers(user_id, vault.data_kek, saved.markers);
}
