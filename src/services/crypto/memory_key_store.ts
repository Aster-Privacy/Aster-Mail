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

import { sha256 } from "@noble/hashes/sha2.js";

import { base64_to_array } from "./base64";
import {
  note_vault_floor_owner,
  reset_vault_binding_state,
} from "./vault_binding";
import { note_vault_owner } from "./vault_owner_note";
import { join_earlier_accounts } from "./returned_account";
import { array_to_base64 } from "./key_manager_core";
import {
  SecureBuffer,
  zero_uint8_array,
  DEFAULT_AUTO_ZERO_TIMEOUT_MS,
} from "./secure_memory";
import {
  store_key,
  get_key,
  clear_all_keys as clear_crypto_key_cache,
  start_session,
  refresh_session,
  on_session_expire,
  has_key,
} from "./crypto_key_cache";
import { clear_unlocked_key_cache } from "./key_manager_pgp";
import { clear_envelope_key_cache } from "./envelope_key_cache";
import { clear_pq_seed_identity_cache } from "./ratchet_keys";
import {
  load_legacy_keks_into_memory,
  load_previous_key_derived_keks_into_memory,
  clear_legacy_keks_from_memory,
  clear_account_key_derived_keks,
  clear_account_data_write_keys,
  get_account_key_generation,
  append_legacy_key_raw_bytes,
  prepend_keks_keeping_all,
} from "./legacy_keks";
import {
  forget_open_generations,
  pin_vault_generation,
  with_saved_vault_markers,
} from "./vault_generation";
import {
  clear_session_secret,
  drop_active_session_password,
  establish_session_secret,
  get_active_session_password,
  is_session_handle,
  is_session_handle_bytes,
  is_session_secret_scoped,
  remember_session_storage_raw,
  session_secret_unavailable_error,
  session_storage_raw,
  verify_session_secret,
} from "./session_secret";
import {
  clear_password_storage_keys,
  hold_local_password_bases,
  note_password_storage_keys,
} from "./password_storage_keys";
import {
  reset_mail_legacy_retirement,
  sync_mail_legacy_retirement,
} from "./mail_legacy_retirement";
import {
  clear_server_known_keys,
  note_server_known_raws,
  strip_server_known_keks,
} from "./server_known_keys";
import {
  retired_storage_kek_id,
  strip_retired_storage_keks,
} from "./retired_storage_keks";

import { clear_preview_memo } from "@/utils/preview_text";
import {
  is_format_refused,
  reset_format_retirements,
  sync_format_retirements,
} from "@/services/format_retirement/record";
import { without_refused_public_keks } from "@/services/format_retirement/keys";
import { HASH_ALG } from "@/services/crypto/constants";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  forget_decrypt_attempts,
  note_decrypt_key_change,
  register_keys_settled_probe,
} from "@/services/crypto/decrypt_readiness";

export const MASTER_KEY_VAULT_FORMAT = 2;

export function is_master_key_vault(
  vault: Pick<EncryptedVault, "vault_format" | "data_kek"> | null,
): boolean {
  return (
    !!vault &&
    (vault.vault_format ?? 1) >= MASTER_KEY_VAULT_FORMAT &&
    !!vault.data_kek
  );
}

function arrays_equal(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }

  let diff = 0;

  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }

  return diff === 0;
}

async function remember_stored_data_kek(
  encoded: string,
  primary_key: Uint8Array,
): Promise<void> {
  let stored: Uint8Array;

  try {
    stored = base64_to_array(encoded);
  } catch {
    return;
  }

  if (
    stored.length === primary_key.length &&
    !arrays_equal(stored, primary_key)
  ) {
    await append_legacy_key_raw_bytes(stored);
  }
  zero_uint8_array(stored);
}

async function load_prior_storage_keys_into_memory(
  prior_keys: string[] | undefined,
): Promise<void> {
  if (!prior_keys) return;

  for (const encoded of prior_keys) {
    let raw: Uint8Array;

    try {
      raw = base64_to_array(encoded);
    } catch {
      continue;
    }

    await append_legacy_key_raw_bytes(raw);
    zero_uint8_array(raw);
  }
}

interface HmrState {
  vault_in_memory: EncryptedVault | null;
  derived_encryption_key: Uint8Array | null;
  passphrase_string: string | null;
  vault_owner_id: string | null;
}

let vault_in_memory: EncryptedVault | null = null;
let vault_owner_id: string | null = null;
let secure_passphrase: SecureBuffer | null = null;
let derived_encryption_key: Uint8Array | null = null;
let session_expire_unsubscribe: (() => void) | null = null;
let keys_ready_listeners: Set<() => void> = new Set();
let keys_ready_seen = false;
let storage_keys_loaded = false;

export interface VaultClearedEvent {
  same_owner: boolean;
}

const vault_cleared_listeners: Set<(event: VaultClearedEvent) => void> =
  new Set();
let vault_account_epoch = 0;
let last_vault_owner_id: string | null = null;

export interface VaultStoredEvent {
  owner_id: string | null;
  same_owner: boolean;
}

const vault_stored_listeners: Set<(event: VaultStoredEvent) => void> =
  new Set();

export function on_vault_stored(
  callback: (event: VaultStoredEvent) => void,
): () => void {
  vault_stored_listeners.add(callback);

  return () => {
    vault_stored_listeners.delete(callback);
  };
}

function emit_vault_stored(event: VaultStoredEvent): void {
  vault_stored_listeners.forEach((callback) => {
    try {
      callback(event);
    } catch {
      return;
    }
  });
}

export function get_vault_account_epoch(): number {
  return vault_account_epoch;
}

export function get_last_vault_owner_id(): string | null {
  return last_vault_owner_id;
}

export function on_vault_cleared(
  callback: (event: VaultClearedEvent) => void,
): () => void {
  vault_cleared_listeners.add(callback);

  return () => {
    vault_cleared_listeners.delete(callback);
  };
}

if (import.meta.hot) {
  const hmr_state = import.meta.hot.data as HmrState | undefined;

  if (hmr_state?.vault_in_memory) {
    vault_in_memory = hmr_state.vault_in_memory;
  }
  if (hmr_state?.vault_owner_id) {
    vault_owner_id = hmr_state.vault_owner_id;
    note_vault_owner(vault_owner_id);
  }
  if (hmr_state?.derived_encryption_key) {
    derived_encryption_key = hmr_state.derived_encryption_key;
  }
  if (hmr_state?.passphrase_string) {
    secure_passphrase = SecureBuffer.from_string(
      hmr_state.passphrase_string,
      DEFAULT_AUTO_ZERO_TIMEOUT_MS,
    );
  }

  import.meta.hot.dispose((data: HmrState) => {
    data.vault_in_memory = vault_in_memory;
    data.derived_encryption_key = derived_encryption_key;
    data.passphrase_string = secure_passphrase?.to_string() ?? null;
    data.vault_owner_id = vault_owner_id;
  });
}

const DERIVED_KEY_LENGTH = 32;
const DERIVED_KEY_INFO = "aster-storage-encryption-key-v1";
const SALT_DERIVATION_PREFIX = "aster-hkdf-salt-v1:";
const DERIVED_KEY_INFO_STRETCHED = "aster-storage-encryption-key-v2";
const STRETCH_SALT_STRETCHED = "aster-storage-stretch-salt-v2";
const EXPANSION_SALT_STRETCHED = "aster-storage-expansion-salt-v2";
const STRETCH_ITERATIONS = 600000;

export const STORAGE_KDF_VERSION_LEGACY = 1;
export const STORAGE_KDF_VERSION_STRETCHED = 2;

export function get_storage_kdf_version(
  vault: Pick<EncryptedVault, "kdf_version"> | null | undefined,
): number {
  const version = vault?.kdf_version;

  return version === STORAGE_KDF_VERSION_STRETCHED
    ? STORAGE_KDF_VERSION_STRETCHED
    : STORAGE_KDF_VERSION_LEGACY;
}

async function derive_salt_from_passphrase(
  passphrase_bytes: Uint8Array,
): Promise<Uint8Array> {
  const prefix = new TextEncoder().encode(SALT_DERIVATION_PREFIX);
  const combined = new Uint8Array(prefix.length + passphrase_bytes.length);

  combined.set(prefix, 0);
  combined.set(passphrase_bytes, prefix.length);

  const hash = await crypto.subtle.digest(HASH_ALG, combined);

  return new Uint8Array(hash);
}

async function stretch_passphrase(
  passphrase_bytes: Uint8Array,
): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const key_material = await crypto.subtle.importKey(
    "raw",
    passphrase_bytes,
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  const stretched = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(STRETCH_SALT_STRETCHED),
      iterations: STRETCH_ITERATIONS,
      hash: HASH_ALG,
    },
    key_material,
    DERIVED_KEY_LENGTH * 8,
  );

  return new Uint8Array(stretched);
}

async function derive_stretched_encryption_key(
  passphrase_bytes: Uint8Array,
): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const stretched = await stretch_passphrase(passphrase_bytes);

  const key_material = await crypto.subtle.importKey(
    "raw",
    stretched,
    "HKDF",
    false,
    ["deriveBits"],
  );

  const derived_bits = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt: encoder.encode(EXPANSION_SALT_STRETCHED),
      info: encoder.encode(DERIVED_KEY_INFO_STRETCHED),
    },
    key_material,
    DERIVED_KEY_LENGTH * 8,
  );

  zero_uint8_array(stretched);

  return new Uint8Array(derived_bits);
}

let password_v1_kek_id: string | null = null;

async function derive_password_storage_raws(
  passphrase_bytes: Uint8Array,
  kdf_version: number,
): Promise<Uint8Array[]> {
  const current = await derive_encryption_key_from_passphrase(
    passphrase_bytes,
    kdf_version,
  );

  if (
    kdf_version < STORAGE_KDF_VERSION_STRETCHED ||
    is_format_refused("storage_password_v1")
  ) {
    return [current];
  }

  const v1 = await derive_encryption_key_from_passphrase(
    passphrase_bytes,
    STORAGE_KDF_VERSION_LEGACY,
  );

  password_v1_kek_id = retired_storage_kek_id(v1);

  return [current, v1];
}

export function get_password_v1_storage_kek_id(): string | null {
  return password_v1_kek_id;
}

export async function derive_encryption_key_from_passphrase(
  passphrase_bytes: Uint8Array,
  kdf_version: number = STORAGE_KDF_VERSION_LEGACY,
): Promise<Uint8Array> {
  if (is_session_handle_bytes(passphrase_bytes)) {
    const raw = await session_storage_raw(
      kdf_version >= STORAGE_KDF_VERSION_STRETCHED
        ? STORAGE_KDF_VERSION_STRETCHED
        : STORAGE_KDF_VERSION_LEGACY,
    );

    if (!raw) throw new session_secret_unavailable_error();

    return raw;
  }

  if (kdf_version >= STORAGE_KDF_VERSION_STRETCHED) {
    return derive_stretched_encryption_key(passphrase_bytes);
  }

  const key_material = await crypto.subtle.importKey(
    "raw",
    passphrase_bytes,
    "HKDF",
    false,
    ["deriveBits"],
  );

  const info = new TextEncoder().encode(DERIVED_KEY_INFO);
  const salt = await derive_salt_from_passphrase(passphrase_bytes);

  const derived_bits = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt: salt,
      info: info,
    },
    key_material,
    DERIVED_KEY_LENGTH * 8,
  );

  return new Uint8Array(derived_bits);
}

const ACCOUNT_KEY_RETRY_DELAYS_MS = [2000, 5000, 15000, 30000, 60000];

let account_key_load_generation: number | null = null;
let account_key_load_key_set: string | null = null;
let account_key_retry_timer: ReturnType<typeof setTimeout> | null = null;
let account_key_load_pending = false;
let account_key_load_sequence = 0;
let account_key_load_waiters: Array<() => void> = [];

function settle_account_key_load(): void {
  account_key_load_pending = false;
  const waiters = account_key_load_waiters;

  account_key_load_waiters = [];
  for (const resolve of waiters) resolve();
}

export function are_storage_keys_settled(): boolean {
  return (
    storage_keys_loaded &&
    are_keys_ready() &&
    !account_key_load_pending &&
    account_key_load_generation === get_account_key_generation()
  );
}

export function wait_for_account_key_load(timeout_ms: number): Promise<void> {
  if (!account_key_load_pending) return Promise.resolve();

  return new Promise((resolve) => {
    const timer = setTimeout(done, timeout_ms);

    function done(): void {
      clearTimeout(timer);
      account_key_load_waiters = account_key_load_waiters.filter(
        (waiter) => waiter !== done,
      );
      resolve();
    }

    account_key_load_waiters.push(done);
  });
}

function cancel_account_key_retry(): void {
  if (account_key_retry_timer) {
    clearTimeout(account_key_retry_timer);
    account_key_retry_timer = null;
  }
}

function run_account_key_load(
  generation: number,
  sequence: number,
  attempt: number,
  vault: EncryptedVault,
  passphrase: string,
): void {
  import("./account_key_loader")
    .then(({ load_account_keys_for_session }) =>
      load_account_keys_for_session(vault, passphrase, vault_owner_id),
    )
    .then(() => {
      if (sequence === account_key_load_sequence) settle_account_key_load();
    })
    .catch(() => {
      if (sequence !== account_key_load_sequence) return;

      if (account_key_load_generation !== generation) {
        settle_account_key_load();

        return;
      }

      const delay = ACCOUNT_KEY_RETRY_DELAYS_MS[attempt];

      if (delay === undefined || generation !== get_account_key_generation()) {
        account_key_load_generation = null;
        settle_account_key_load();

        return;
      }

      cancel_account_key_retry();
      account_key_retry_timer = setTimeout(() => {
        account_key_retry_timer = null;
        if (
          sequence !== account_key_load_sequence ||
          account_key_load_generation !== generation
        ) {
          return;
        }

        const latest_vault = vault_in_memory;
        const latest_passphrase = get_passphrase_from_memory();

        if (!latest_vault || !latest_passphrase) {
          account_key_load_generation = null;
          settle_account_key_load();

          return;
        }

        run_account_key_load(
          generation,
          sequence,
          attempt + 1,
          latest_vault,
          latest_passphrase,
        );
      }, delay);
    });
}

function request_account_key_load(
  vault: EncryptedVault,
  passphrase: string,
): void {
  const generation = get_account_key_generation();
  const key_set = [vault.identity_key, ...(vault.previous_keys ?? [])].join(
    "\n",
  );

  if (
    account_key_load_generation === generation &&
    account_key_load_key_set === key_set
  ) {
    return;
  }
  account_key_load_generation = generation;
  account_key_load_key_set = key_set;
  account_key_load_pending = true;
  account_key_load_sequence += 1;
  clear_account_data_write_keys();
  cancel_account_key_retry();
  run_account_key_load(
    generation,
    account_key_load_sequence,
    0,
    vault,
    passphrase,
  );
}

function retain_untrusted_raws(encoded: readonly string[]): void {
  const raws: Uint8Array[] = [];

  for (const entry of encoded) {
    try {
      raws.push(base64_to_array(entry));
    } catch {
      continue;
    }
  }
  note_server_known_raws(raws);
  raws.forEach((raw) => zero_uint8_array(raw));
}

async function scope_session_secret(
  password: string,
  vault: EncryptedVault,
): Promise<string> {
  const handle = await establish_session_secret(password, vault);
  const password_bytes = new TextEncoder().encode(password);
  const stretched = derive_encryption_key_from_passphrase(
    password_bytes,
    STORAGE_KDF_VERSION_STRETCHED,
  ).catch(() => null);
  const legacy = derive_encryption_key_from_passphrase(
    password_bytes,
    STORAGE_KDF_VERSION_LEGACY,
  ).catch(() => null);

  remember_session_storage_raw(STORAGE_KDF_VERSION_STRETCHED, stretched);
  remember_session_storage_raw(STORAGE_KDF_VERSION_LEGACY, legacy);
  await Promise.all([stretched, legacy]);
  zero_uint8_array(password_bytes);

  return handle;
}

export async function store_vault_in_memory(
  source_vault: EncryptedVault,
  passphrase: string,
  owner_user_id?: string,
): Promise<void> {
  const previous_owner_id = vault_owner_id;
  const next_owner_id = owner_user_id ?? previous_owner_id;
  const same_owner =
    previous_owner_id !== null && next_owner_id === previous_owner_id;

  if (next_owner_id) join_earlier_accounts(next_owner_id, source_vault);

  const scoped = is_session_secret_scoped();
  const reuse_session_secret = scoped && is_session_handle(passphrase);

  clear_vault_from_memory({
    keep_account_keys: same_owner,
    keep_session_secret: reuse_session_secret,
  });

  const stripped = strip_server_known_keks(
    strip_retired_storage_keks(
      with_saved_vault_markers(next_owner_id, source_vault),
    ),
  );
  const vault = stripped.vault;

  retain_untrusted_raws([
    ...stripped.removed,
    ...(vault.unswept_server_known_keks ?? []),
  ]);
  vault_owner_id = next_owner_id;
  note_vault_owner(next_owner_id);
  note_vault_floor_owner(next_owner_id);
  if (next_owner_id !== null) {
    last_vault_owner_id = next_owner_id;
    pin_vault_generation(next_owner_id, vault);
  }
  sync_mail_legacy_retirement(vault, next_owner_id);
  sync_format_retirements(vault);

  vault_in_memory = {
    ...vault,
    identity_key: vault.identity_key,
    previous_keys: vault.previous_keys ? [...vault.previous_keys] : [],
    legacy_identity_keys: vault.legacy_identity_keys
      ? [...vault.legacy_identity_keys]
      : undefined,
    signed_prekey: vault.signed_prekey,
    signed_prekey_private: vault.signed_prekey_private,
    recovery_codes: vault.recovery_codes ? [...vault.recovery_codes] : [],
    ratchet_identity_key: vault.ratchet_identity_key,
    ratchet_identity_public: vault.ratchet_identity_public,
    ratchet_signed_prekey: vault.ratchet_signed_prekey,
    ratchet_signed_prekey_public: vault.ratchet_signed_prekey_public,
    ratchet_pq_identity_key: vault.ratchet_pq_identity_key,
    ratchet_pq_identity_public: vault.ratchet_pq_identity_public,
    ratchet_pq_identity_seed: vault.ratchet_pq_identity_seed,
    ratchet_previous_keys: vault.ratchet_previous_keys
      ? vault.ratchet_previous_keys.map((k) => ({ ...k }))
      : undefined,
    ratchet_regen_v4_done: vault.ratchet_regen_v4_done,
    mail_legacy_retired: vault.mail_legacy_retired
      ? { ...vault.mail_legacy_retired }
      : undefined,
    folder_key_pins: vault.folder_key_pins
      ? { ...vault.folder_key_pins }
      : undefined,
    legacy_keks: vault.legacy_keks ? [...vault.legacy_keks] : undefined,
    data_kek: vault.data_kek,
    vault_format: vault.vault_format,
    kdf_version: vault.kdf_version,
    mk_created_at: vault.mk_created_at,
    storage_rekey: vault.storage_rekey
      ? {
          ...vault.storage_rekey,
          prior_keys: vault.storage_rekey.prior_keys
            ? [...vault.storage_rekey.prior_keys]
            : undefined,
        }
      : undefined,
    retired_storage_key_hashes: vault.retired_storage_key_hashes
      ? [...vault.retired_storage_key_hashes]
      : undefined,
  };

  await load_legacy_keks_into_memory(
    without_refused_public_keks(vault.legacy_keks),
  );
  await load_prior_storage_keys_into_memory(vault.storage_rekey?.prior_keys);
  await load_previous_key_derived_keks_into_memory([
    ...(vault.previous_keys ?? []),
    ...(vault.legacy_identity_keys ?? []),
  ]);
  const session_secret =
    scoped && !reuse_session_secret
      ? await scope_session_secret(passphrase, vault)
      : passphrase;

  request_account_key_load(vault, session_secret);

  secure_passphrase = SecureBuffer.from_string(
    session_secret,
    DEFAULT_AUTO_ZERO_TIMEOUT_MS,
  );

  const passphrase_bytes = secure_passphrase.get_bytes();

  const uses_master_key = is_master_key_vault(vault);
  const kdf_version = get_storage_kdf_version(vault);
  const retired_ids = new Set(vault.retired_storage_kek_ids ?? []);
  const password_keys = passphrase_bytes
    ? await derive_password_storage_raws(passphrase_bytes, kdf_version)
    : [];

  if (passphrase_bytes) zero_uint8_array(passphrase_bytes);
  note_password_storage_keys(password_keys);
  await hold_local_password_bases(password_keys);

  if (uses_master_key && vault.data_kek) {
    derived_encryption_key = base64_to_array(vault.data_kek);
    for (const raw of password_keys) {
      if (
        !arrays_equal(raw, derived_encryption_key) &&
        !retired_ids.has(retired_storage_kek_id(raw))
      ) {
        await append_legacy_key_raw_bytes(raw);
      }
    }
  } else if (password_keys.length > 0) {
    const read_only_lookup_keys: string[] = [];

    derived_encryption_key = password_keys[0].slice();
    for (const raw of password_keys.slice(1)) {
      await append_legacy_key_raw_bytes(raw);
      read_only_lookup_keys.push(array_to_base64(raw));
    }
    if (vault.data_kek && derived_encryption_key) {
      await remember_stored_data_kek(vault.data_kek, derived_encryption_key);
      if (vault.data_kek !== array_to_base64(derived_encryption_key)) {
        read_only_lookup_keys.push(vault.data_kek);
      }
    }
    if (vault_in_memory && derived_encryption_key) {
      vault_in_memory.data_kek = array_to_base64(derived_encryption_key);
      delete vault_in_memory.data_kek_random;
      if (read_only_lookup_keys.length > 0) {
        const added_at = new Date().toISOString();

        vault_in_memory.legacy_keks = prepend_keks_keeping_all(
          vault_in_memory.legacy_keks,
          read_only_lookup_keys.map((k) => ({ k, added_at })),
        );
      }
    }
  }
  password_keys.forEach(zero_uint8_array);

  secure_passphrase.on_zero(() => {
    if (derived_encryption_key) {
      zero_uint8_array(derived_encryption_key);
      derived_encryption_key = null;
    }
    keys_ready_seen = false;
    clear_crypto_key_cache();
  });

  start_session();

  session_expire_unsubscribe = on_session_expire(() => {
    clear_vault_from_memory();
  });

  if (derived_encryption_key) {
    await import_and_cache_derived_key(derived_encryption_key);
    storage_keys_loaded = true;
    notify_keys_ready();
  }

  if (vault_in_memory && vault_owner_id === next_owner_id) {
    emit_vault_stored({ owner_id: next_owner_id, same_owner });
  }

  if (is_master_key_vault(vault_in_memory)) {
    void import("./external_pgp_key")
      .then((module) => module.request_external_pgp_key_load())
      .catch(() => undefined);
  }
}

async function import_and_cache_derived_key(
  key_bytes: Uint8Array,
): Promise<void> {
  const aes_key = await crypto.subtle.importKey(
    "raw",
    key_bytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  store_key("derived_encryption_key", aes_key, "aes");
}

export function get_vault_from_memory(): EncryptedVault | null {
  return vault_in_memory;
}

export function get_passphrase_bytes(): Uint8Array | null {
  if (!secure_passphrase || secure_passphrase.is_cleared()) {
    return null;
  }

  return secure_passphrase.get_bytes();
}

export function get_derived_encryption_key(): Uint8Array | null {
  if (!derived_encryption_key) {
    return null;
  }
  const copy = new Uint8Array(derived_encryption_key.length);

  copy.set(derived_encryption_key);

  return copy;
}

export async function get_or_create_derived_encryption_crypto_key(): Promise<CryptoKey | null> {
  let cached = get_key("derived_encryption_key");

  if (cached) {
    return cached;
  }

  const key_bytes = get_derived_encryption_key();

  if (!key_bytes) {
    return null;
  }

  await import_and_cache_derived_key(key_bytes);
  zero_uint8_array(key_bytes);

  return get_key("derived_encryption_key");
}

export function get_passphrase_from_memory(): string | null {
  if (!secure_passphrase || secure_passphrase.is_cleared()) {
    return null;
  }

  return secure_passphrase.to_string();
}

export function get_raw_passphrase_from_memory(): string | null {
  const stored = get_passphrase_from_memory();

  if (stored === null) return null;
  if (is_session_handle(stored)) return get_active_session_password();

  return stored;
}

export async function matches_passphrase_in_memory(
  candidate: string,
): Promise<boolean> {
  const stored = get_passphrase_from_memory();

  if (stored === null) return false;
  if (is_session_handle(stored)) return verify_session_secret(candidate);

  return stored === candidate;
}

export function clear_passphrase(): void {
  zero_passphrase_buffer();
  clear_session_secret();
  drop_active_session_password();
}

function zero_passphrase_buffer(): void {
  clear_password_storage_keys();
  if (secure_passphrase) {
    secure_passphrase.zero();
    secure_passphrase = null;
  }
  if (derived_encryption_key) {
    zero_uint8_array(derived_encryption_key);
    derived_encryption_key = null;
  }
  keys_ready_seen = false;
  storage_keys_loaded = false;
}

export function clear_vault_from_memory(
  options: { keep_account_keys?: boolean; keep_session_secret?: boolean } = {},
): void {
  zero_passphrase_buffer();
  if (!options.keep_session_secret) clear_session_secret();
  clear_legacy_keks_from_memory();
  reset_mail_legacy_retirement();
  reset_format_retirements();
  password_v1_kek_id = null;
  if (!options.keep_account_keys) {
    drop_active_session_password();
    reset_vault_binding_state();
    clear_server_known_keys();
    cancel_account_key_retry();
    clear_account_key_derived_keks();
    account_key_load_generation = null;
    account_key_load_key_set = null;
    settle_account_key_load();
  }
  vault_in_memory = null;
  vault_owner_id = null;
  forget_open_generations();
  note_vault_owner(null);
  clear_password_storage_keys();
  clear_crypto_key_cache();
  clear_unlocked_key_cache();
  clear_envelope_key_cache();
  clear_pq_seed_identity_cache();
  clear_preview_memo();
  keys_ready_seen = false;

  if (session_expire_unsubscribe) {
    session_expire_unsubscribe();
    session_expire_unsubscribe = null;
  }

  const event: VaultClearedEvent = { same_owner: !!options.keep_account_keys };

  if (!event.same_owner) vault_account_epoch += 1;

  note_decrypt_key_change();
  vault_cleared_listeners.forEach((callback) => {
    try {
      callback(event);
    } catch {
      return;
    }
  });
}

export function has_vault_in_memory(): boolean {
  return vault_in_memory !== null;
}

export function get_vault_owner_id(): string | null {
  return vault_owner_id;
}

export function is_vault_owned_by(user_id: string | null | undefined): boolean {
  if (!user_id) {
    return false;
  }

  return vault_owner_id === null || vault_owner_id === user_id;
}

export function has_vault_in_memory_for(
  user_id: string | null | undefined,
): boolean {
  return vault_in_memory !== null && is_vault_owned_by(user_id);
}

export function has_passphrase_in_memory(): boolean {
  return secure_passphrase !== null && !secure_passphrase.is_cleared();
}

export function are_keys_ready(): boolean {
  return derived_encryption_key !== null && has_passphrase_in_memory();
}

export function on_keys_ready(callback: () => void): () => void {
  if (derived_encryption_key !== null && has_passphrase_in_memory()) {
    callback();
  }
  keys_ready_listeners.add(callback);

  return () => {
    keys_ready_listeners.delete(callback);
  };
}

register_keys_settled_probe(() => are_keys_ready() && vault_in_memory !== null);
on_vault_cleared((event) => {
  if (!event.same_owner) forget_decrypt_attempts();
});

const KEYS_READY_WAIT_MS = 15000;

export function wait_for_keys_ready(
  timeout_ms: number = KEYS_READY_WAIT_MS,
): Promise<boolean> {
  if (derived_encryption_key !== null && has_passphrase_in_memory()) {
    return Promise.resolve(true);
  }

  if (keys_ready_seen) {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    let unsubscribe: (() => void) | null = null;
    let settled = false;

    const settle = (ready: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      unsubscribe?.();
      resolve(ready);
    };

    const timer = setTimeout(() => {
      keys_ready_seen = true;
      settle(false);
    }, timeout_ms);

    unsubscribe = on_keys_ready(() => settle(true));
    if (settled) unsubscribe();
  });
}

function notify_keys_ready(): void {
  keys_ready_seen = false;
  note_decrypt_key_change();
  keys_ready_listeners.forEach((callback) => {
    try {
      callback();
    } catch {
      return;
    }
  });
}

export function re_trigger_keys_ready(): void {
  if (derived_encryption_key !== null && has_passphrase_in_memory()) {
    notify_keys_ready();
  }
}

export function extend_passphrase_timeout(): void {
  if (secure_passphrase) {
    secure_passphrase.extend_timeout();
  }
  refresh_session();
}

async function validate_passphrase(entered: string): Promise<string | null> {
  if (!secure_passphrase || secure_passphrase.is_cleared())
    return get_active_translations().errors.session_expired_login;

  if (is_session_handle(secure_passphrase.to_string())) {
    if (!(await verify_session_secret(entered)))
      return get_active_translations().errors.incorrect_password;
    if (!vault_in_memory)
      return get_active_translations().errors.no_keys_available;

    return null;
  }

  const entered_bytes = new TextEncoder().encode(entered);
  const stored_bytes = secure_passphrase.get_bytes();

  if (!stored_bytes)
    return get_active_translations().errors.session_expired_login;

  const entered_hash = sha256(entered_bytes);
  const stored_hash = sha256(stored_bytes);

  let result = 0;

  for (let i = 0; i < 32; i++) {
    result |= entered_hash[i] ^ stored_hash[i];
  }

  zero_uint8_array(entered_bytes);
  zero_uint8_array(stored_bytes);
  zero_uint8_array(entered_hash);
  zero_uint8_array(stored_hash);

  if (result !== 0) return get_active_translations().errors.incorrect_password;
  if (!vault_in_memory)
    return get_active_translations().errors.no_keys_available;

  return null;
}

export async function verify_passphrase_for_export(
  entered: string,
): Promise<boolean> {
  return (await validate_passphrase(entered)) === null;
}

const EXPORT_TOKEN_TTL_MS = 5 * 60 * 1000;
let active_export_token: { token: string; expires_at: number } | null = null;

export function issue_export_token(): string | null {
  if (!has_vault_in_memory() || !has_passphrase_in_memory()) return null;
  const rand = new Uint8Array(32);

  crypto.getRandomValues(rand);
  let token = "";

  for (let i = 0; i < rand.length; i++) {
    token += rand[i].toString(16).padStart(2, "0");
  }
  active_export_token = {
    token,
    expires_at: Date.now() + EXPORT_TOKEN_TTL_MS,
  };

  return token;
}

export function consume_export_token(token: string): boolean {
  if (!active_export_token) return false;
  if (active_export_token.expires_at < Date.now()) {
    active_export_token = null;

    return false;
  }

  const encoder = new TextEncoder();
  const expected = sha256(encoder.encode(active_export_token.token));
  const provided = sha256(encoder.encode(token));

  let mismatch = 0;

  for (let i = 0; i < expected.length; i++) {
    mismatch |= expected[i] ^ provided[i];
  }

  zero_uint8_array(expected);
  zero_uint8_array(provided);

  if (mismatch !== 0) return false;

  active_export_token = null;

  return true;
}

export function store_ke_crypto_key(id: string, key: CryptoKey): void {
  refresh_session();
  store_key(`ke:${id}`, key, "ke");
}

export function get_ke_crypto_key(id: string): CryptoKey | null {
  refresh_session();

  return get_key(`ke:${id}`);
}

export function has_ke_crypto_key(id: string): boolean {
  return has_key(`ke:${id}`);
}

export function store_aes_crypto_key(id: string, key: CryptoKey): void {
  refresh_session();
  store_key(`aes:${id}`, key, "aes");
}

export function get_aes_crypto_key(id: string): CryptoKey | null {
  refresh_session();

  return get_key(`aes:${id}`);
}

export function has_aes_crypto_key(id: string): boolean {
  return has_key(`aes:${id}`);
}
