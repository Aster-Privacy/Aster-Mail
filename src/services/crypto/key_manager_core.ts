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
import { import_passphrase_material } from "@/services/crypto/session_secret";
import { array_to_base64 } from "./base64";
import { HASH_ALG } from "./constants";
import {
  pq_copy_check,
  pq_secret_match,
  type PqCopyCheck,
} from "./pq_secret_copies";
import {
  order_private_copies,
  private_keys_agree,
  works_better,
} from "./private_key_copies";

import { zero_uint8_array } from "@/services/crypto/secure_memory";

export { array_to_base64, base64_to_array } from "./base64";
export { HASH_ALG } from "./constants";

export const KEY_DERIVATION_ITERATIONS = 310000;

const ENTROPY_QUALITY_THRESHOLD = 0.7;
const MAX_USAGE_LOG_SIZE = 10000;

export interface KeyPair {
  public_key: string;
  secret_key: string;
  fingerprint: string;
}

export interface PgpKeyData {
  fingerprint: string;
  key_id: string;
  public_key_armored: string;
  ["encrypted_private_key"]: string;
  ["private_key_nonce"]: string;
  algorithm: string;
  key_size: number;
}

export interface LegacyDerivedKek {
  k: string;
  added_at: string;
}

export interface RatchetKeySet {
  ratchet_identity_key: string;
  ratchet_identity_public: string;
  ratchet_signed_prekey: string;
  ratchet_signed_prekey_public: string;
  ratchet_pq_identity_key?: string;
  ratchet_pq_identity_public?: string;
  ratchet_pq_identity_seed?: string;
}

export const RATCHET_PREVIOUS_KEYS_LIMIT = 32;
export const RATCHET_HISTORY_MAX_BYTES = 480 * 1024;

function ratchet_key_set_bytes(set: RatchetKeySet): number {
  return JSON.stringify(set).length + 1;
}

export function ratchet_history_bytes(sets: RatchetKeySet[]): number {
  return sets.reduce((total, set) => total + ratchet_key_set_bytes(set), 0);
}

export function fits_ratchet_history(sets: RatchetKeySet[]): boolean {
  return (
    sets.length <= RATCHET_PREVIOUS_KEYS_LIMIT ||
    ratchet_history_bytes(sets) <= RATCHET_HISTORY_MAX_BYTES
  );
}

export function is_only_pq_copy(
  set: RatchetKeySet,
  others: RatchetKeySet[],
  is_held: PqCopyCheck,
): boolean {
  const identity_is_held =
    !set.ratchet_identity_public ||
    others.some(
      (other) => other.ratchet_identity_public === set.ratchet_identity_public,
    );

  return identity_is_held && !is_held(set, others);
}

export function cap_ratchet_history(
  sets: RatchetKeySet[],
  count_limit: number | null = null,
  current: RatchetKeySet | null = null,
): RatchetKeySet[] {
  const kept = [...working_copies_first(sets)];
  const limit = count_limit ?? sets.length;
  const is_held = pq_copy_check();
  let bytes = ratchet_history_bytes(kept);

  for (let index = kept.length - 1; index >= 0; index--) {
    const over_count = index >= limit;
    const over_bytes =
      kept.length > RATCHET_PREVIOUS_KEYS_LIMIT &&
      bytes > RATCHET_HISTORY_MAX_BYTES;

    if (!over_count && !over_bytes) break;

    const others = kept.filter((_, other) => other !== index);

    if (
      is_only_pq_copy(
        kept[index],
        current ? [current, ...others] : others,
        is_held,
      )
    ) {
      continue;
    }

    bytes -= ratchet_key_set_bytes(kept[index]);
    kept.splice(index, 1);
  }

  return kept;
}

export function merge_previous_ratchet_keys(
  ...groups: Array<RatchetKeySet[] | undefined>
): RatchetKeySet[] {
  return cap_ratchet_history(dedupe_ratchet_keys(...groups));
}

export function dedupe_ratchet_keys(
  ...groups: Array<RatchetKeySet[] | undefined>
): RatchetKeySet[] {
  const sets = groups
    .flatMap((group) => group ?? [])
    .flatMap((set) => {
      const id = ratchet_key_set_id(set);

      return id === null ? [] : [{ id, set }];
    });

  return merge_ratchet_key_sets(sets, fill_ratchet_key_set);
}

export function merge_ratchet_key_sets(
  sets: { id: string; set: RatchetKeySet }[],
  fill: (held: RatchetKeySet, other: RatchetKeySet) => RatchetKeySet,
): RatchetKeySet[] {
  const merged: RatchetKeySet[] = [];
  const places = new Map<string, number[]>();
  const same_secret = pq_secret_match();

  for (const { id, set } of sets) {
    const held_at = places.get(id) ?? [];
    const place = held_at.find(
      (at) =>
        private_keys_agree(merged[at], set) && same_secret(merged[at], set),
    );

    if (place === undefined) {
      places.set(id, [...held_at, merged.push(set) - 1]);
    } else {
      merged[place] = works_better(set, merged[place])
        ? fill(set, merged[place])
        : fill(merged[place], set);
    }
  }

  return working_copies_first(merged);
}

export function working_copies_first(sets: RatchetKeySet[]): RatchetKeySet[] {
  const ordered = [...sets];
  const places = new Map<string, number[]>();

  sets.forEach((set, at) => {
    const id = ratchet_key_set_id(set);

    if (id !== null) places.set(id, [...(places.get(id) ?? []), at]);
  });

  for (const held_at of places.values()) {
    if (held_at.length < 2) continue;

    order_private_copies(held_at.map((at) => sets[at])).forEach((set, index) => {
      ordered[held_at[index]] = set;
    });
  }

  return ordered.every((set, at) => set === sets[at]) ? sets : ordered;
}

export function ratchet_key_set_id(set: RatchetKeySet): string | null {
  const pq_id =
    set.ratchet_pq_identity_public ||
    set.ratchet_pq_identity_key ||
    set.ratchet_pq_identity_seed ||
    "";

  if (!set.ratchet_identity_public && !pq_id) return null;

  return [
    set.ratchet_identity_public ?? "",
    set.ratchet_signed_prekey_public ?? "",
    pq_id,
  ].join("|");
}

function fill_ratchet_key_set(
  held: RatchetKeySet,
  other: RatchetKeySet,
): RatchetKeySet {
  const missing = Object.entries(other).filter(
    ([field, value]) => value && !held[field as keyof RatchetKeySet],
  );

  if (missing.length === 0) return held;

  return { ...held, ...Object.fromEntries(missing) };
}

export function stored_ratchet_key_set(
  vault: EncryptedVault,
): RatchetKeySet | null {
  const holds_identity = Boolean(
    vault.ratchet_identity_key && vault.ratchet_identity_public,
  );

  if (
    !holds_identity &&
    !vault.ratchet_pq_identity_key &&
    !vault.ratchet_pq_identity_seed
  ) {
    return null;
  }

  return {
    ratchet_identity_key: vault.ratchet_identity_key ?? "",
    ratchet_identity_public: vault.ratchet_identity_public ?? "",
    ratchet_signed_prekey: vault.ratchet_signed_prekey ?? "",
    ratchet_signed_prekey_public: vault.ratchet_signed_prekey_public ?? "",
    ratchet_pq_identity_key: vault.ratchet_pq_identity_key,
    ratchet_pq_identity_public: vault.ratchet_pq_identity_public,
    ratchet_pq_identity_seed: vault.ratchet_pq_identity_seed,
  };
}

export function list_ratchet_key_sets(vault: EncryptedVault): RatchetKeySet[] {
  const previous = vault.ratchet_previous_keys
    ? [...vault.ratchet_previous_keys]
    : [];
  const stored = stored_ratchet_key_set(vault);

  if (stored) previous.unshift(stored);

  return previous;
}

export function retain_previous_ratchet_keys(
  vault: EncryptedVault,
): RatchetKeySet[] {
  return cap_ratchet_history(list_ratchet_key_sets(vault));
}

export interface EncryptedVault {
  identity_key: string;
  previous_keys?: string[];
  legacy_identity_keys?: string[];
  signed_prekey: string;
  signed_prekey_private: string;
  recovery_codes: string[];
  ratchet_identity_key?: string;
  ratchet_identity_public?: string;
  ratchet_signed_prekey?: string;
  ratchet_signed_prekey_public?: string;
  ratchet_pq_identity_key?: string;
  ratchet_pq_identity_public?: string;
  ratchet_pq_identity_seed?: string;
  ratchet_previous_keys?: RatchetKeySet[];
  ratchet_regen_v4_done?: boolean;
  legacy_keks?: LegacyDerivedKek[];
  data_kek?: string;
  escrow_seed?: string;
  lane_replay?: Record<string, unknown>;
  bootstrap_replay?: Record<string, unknown>;
  bootstrap_seen?: unknown;
  delivery_log?: string[];
  escrow_format?: number;
  vault_format?: number;
  kdf_version?: number;
  mk_created_at?: string;
  data_kek_random?: boolean;
  storage_rekey?: StorageRekeyState;
  identity_rotation_pending?: boolean;
  pending_rekey_fingerprint?: string;
  server_known_kek_ids?: string[];
  server_known_swept_ids?: string[];
  unswept_server_known_keks?: string[];
  pending_retire_kek_ids?: string[];
  retired_storage_kek_ids?: string[];
  set_aside_storage_keks?: LegacyDerivedKek[];
  vault_generation?: number;
  vault_generation_ready?: boolean;
  retired_identity_fingerprints?: string[];
  vault_kdf_floor?: number;
  mail_legacy_retired?: MailLegacyRetiredMarker;
  folder_key_pins?: Record<string, number>;
  scheduled_untagged?: ScheduledUntaggedSnapshot;
  scheduled_untagged_ids?: string[];
  retired_storage_key_hashes?: string[];
  recovery_backup_generation?: number;
  ratchet_state_v2?: boolean;
  ratchet_sync_floors?: Record<string, number>;
  prekey_seal_key?: string;
  prekey_seal_migrated?: boolean;
  folder_pins?: Record<string, { key: string; current: boolean }>;
  format_retirements?: FormatRetirements;
  proven_own_addresses?: string[];
  confirmed_own_addresses?: string[];
}

export interface FormatRetirements {
  v: number;
  classes: Record<string, MailLegacyRetiredMarker>;
}

export interface ScheduledUntaggedSnapshot {
  v: number;
  at: string;
  ids: string[];
}

export interface MailLegacyRetiredMarker {
  v: number;
  at: string;
}

export interface StorageRekeyState {
  state: "pending" | "done";
  started_at?: string;
  done_at?: string;
  prior_keys?: string[];
}

export interface VaultEncryptionResult {
  encrypted_vault: string;
  vault_nonce: string;
}

export interface EncryptedKeyHandle {
  encrypted_key: Uint8Array;
  key_id: string;
  algorithm: string;
  created_at: number;
  fingerprint: string;
  key_type: KeyType;
}

export interface SecureVaultHandle {
  identity_handle: EncryptedKeyHandle;
  signed_prekey_handle: EncryptedKeyHandle;
  signed_prekey_public: string;
  recovery_codes_hash: string;
  vault_id: string;
  created_at: number;
}

export interface KeyUsageRecord {
  key_id: string;
  operation: KeyOperation;
  timestamp: number;
  success: boolean;
  context?: string;
}

export interface PinnedFingerprint {
  key_id: string;
  fingerprint: string;
  key_type: KeyType;
  pinned_at: number;
  last_verified: number;
}

export type KeyType = "identity" | "signed_prekey" | "one_time_prekey";
export type KeyOperation =
  "decrypt" | "sign" | "verify" | "encrypt" | "load" | "generate";

export const KEY_USAGE_LOG: KeyUsageRecord[] = [];
export const PINNED_FINGERPRINTS: Map<string, PinnedFingerprint> = new Map();

export function generate_random_bytes(length: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(length));
}

export function generate_key_id(): string {
  const bytes = generate_random_bytes(16);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  zero_uint8_array(bytes);

  return hex;
}

export async function compute_hash(data: Uint8Array): Promise<string> {
  const hash_buffer = await crypto.subtle.digest(HASH_ALG, data);

  return array_to_base64(new Uint8Array(hash_buffer));
}

export function verify_entropy_quality(bytes: Uint8Array): {
  valid: boolean;
  quality: number;
} {
  if (bytes.length < 32) {
    return { valid: false, quality: 0 };
  }

  const byte_counts = new Uint32Array(256);

  for (let i = 0; i < bytes.length; i++) {
    byte_counts[bytes[i]]++;
  }

  const expected = bytes.length / 256;
  let chi_squared = 0;

  for (let i = 0; i < 256; i++) {
    const diff = byte_counts[i] - expected;

    chi_squared += (diff * diff) / expected;
  }

  const normalized = Math.max(0, 1 - chi_squared / (bytes.length * 2));

  let runs = 1;

  for (let i = 1; i < bytes.length; i++) {
    if (bytes[i] !== bytes[i - 1]) {
      runs++;
    }
  }
  const expected_runs = (bytes.length + 1) / 2;
  const runs_quality = Math.min(1, runs / expected_runs);

  const quality = (normalized + runs_quality) / 2;

  return {
    valid: quality >= ENTROPY_QUALITY_THRESHOLD,
    quality,
  };
}

export function log_key_usage(
  key_id: string,
  operation: KeyOperation,
  success: boolean,
  context?: string,
): void {
  const record: KeyUsageRecord = {
    key_id,
    operation,
    timestamp: Date.now(),
    success,
    context,
  };

  KEY_USAGE_LOG.push(record);

  if (KEY_USAGE_LOG.length > MAX_USAGE_LOG_SIZE) {
    KEY_USAGE_LOG.splice(0, KEY_USAGE_LOG.length - MAX_USAGE_LOG_SIZE);
  }
}

export function detect_anomalous_usage(key_id: string): boolean {
  const recent_window = Date.now() - 60000;
  const recent_uses = KEY_USAGE_LOG.filter(
    (r) => r.key_id === key_id && r.timestamp > recent_window,
  );

  if (recent_uses.length > 100) {
    return true;
  }

  const failed_uses = recent_uses.filter((r) => !r.success);

  if (failed_uses.length > 10) {
    return true;
  }

  return false;
}

export function pin_fingerprint(
  key_id: string,
  fingerprint: string,
  key_type: KeyType,
): void {
  const existing = PINNED_FINGERPRINTS.get(key_id);

  if (existing && existing.fingerprint !== fingerprint) {
    throw new Error("fingerprint_mismatch: key fingerprint has changed");
  }

  PINNED_FINGERPRINTS.set(key_id, {
    key_id,
    fingerprint,
    key_type,
    pinned_at: existing?.pinned_at ?? Date.now(),
    last_verified: Date.now(),
  });
}

async function constant_time_string_compare(
  a: string,
  b: string,
): Promise<boolean> {
  const encoder = new TextEncoder();
  const a_bytes = encoder.encode(a);
  const b_bytes = encoder.encode(b);

  const a_hash = new Uint8Array(await crypto.subtle.digest(HASH_ALG, a_bytes));
  const b_hash = new Uint8Array(await crypto.subtle.digest(HASH_ALG, b_bytes));

  let result = 0;

  for (let i = 0; i < 32; i++) {
    result |= a_hash[i] ^ b_hash[i];
  }

  return result === 0;
}

export async function verify_pinned_fingerprint(
  key_id: string,
  fingerprint: string,
): Promise<boolean> {
  const pinned = PINNED_FINGERPRINTS.get(key_id);

  if (!pinned) {
    log_key_usage(key_id, "verify", false, "fingerprint_not_pinned");

    return false;
  }

  const fingerprints_match = await constant_time_string_compare(
    pinned.fingerprint,
    fingerprint,
  );

  if (!fingerprints_match) {
    log_key_usage(key_id, "verify", false, "fingerprint_verification_failed");

    return false;
  }

  pinned.last_verified = Date.now();

  return true;
}

export async function derive_key_encryption_key(
  passphrase: Uint8Array,
  salt: Uint8Array,
): Promise<CryptoKey> {
  const key_material = await import_passphrase_material(passphrase, [
    "deriveKey",
  ]);

  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: KEY_DERIVATION_ITERATIONS,
      hash: HASH_ALG,
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function encrypt_key_material(
  key_material: Uint8Array,
  passphrase: Uint8Array,
): Promise<{ encrypted: Uint8Array; salt: Uint8Array; nonce: Uint8Array }> {
  const salt = generate_random_bytes(32);
  const nonce = generate_random_bytes(12);

  const kek = await derive_key_encryption_key(passphrase, salt);

  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    kek,
    key_material,
  );

  return {
    encrypted: new Uint8Array(encrypted),
    salt,
    nonce,
  };
}

export async function decrypt_key_material(
  encrypted: Uint8Array,
  salt: Uint8Array,
  nonce: Uint8Array,
  passphrase: Uint8Array,
): Promise<Uint8Array> {
  const kek = await derive_key_encryption_key(passphrase, salt);

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: nonce },
    kek,
    encrypted,
  );

  return new Uint8Array(decrypted);
}

export function create_encrypted_key_handle(
  encrypted_key: Uint8Array,
  fingerprint: string,
  key_type: KeyType,
  algorithm: string = "ecc_curve25519",
): EncryptedKeyHandle {
  const key_id = generate_key_id();

  pin_fingerprint(key_id, fingerprint, key_type);

  return {
    encrypted_key: encrypted_key.slice(),
    key_id,
    algorithm,
    created_at: Date.now(),
    fingerprint,
    key_type,
  };
}

export function get_unbiased_random_index(max: number): number {
  const bytes_needed = Math.ceil(Math.log2(max) / 8) || 1;
  const max_valid = Math.floor(256 ** bytes_needed / max) * max;

  let value: number;

  do {
    const random_bytes = crypto.getRandomValues(new Uint8Array(bytes_needed));

    value = random_bytes.reduce((acc, byte, i) => acc + byte * 256 ** i, 0);
  } while (value >= max_valid);

  return value % max;
}
