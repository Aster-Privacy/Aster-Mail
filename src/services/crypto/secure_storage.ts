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
import { array_to_base64, base64_to_array } from "./base64";
import {
  get_derived_encryption_key,
  has_vault_in_memory,
  clear_vault_from_memory,
} from "./memory_key_store";
import {
  close_database,
  delete_database as delete_encrypted_db,
  encrypted_clear_all,
  encrypted_delete_where,
} from "./encrypted_storage";
import { zero_uint8_array } from "./secure_memory";
import { clear_key_manager_state } from "./key_manager";
import { is_contact_history_key } from "./account_contact_history";
import {
  get_device_wrap_key,
  get_other_device_wrap_keys,
  clear_device_wrap_key_cache,
  delete_device_wrap_key,
  device_wrap_keys_incomplete,
} from "./device_key_store";

import { get_active_translations } from "@/lib/i18n/translations";
import { decrypt_aes_gcm_with_fallback } from "@/services/crypto/legacy_keks";
import { HASH_ALG } from "@/services/crypto/constants";
import { stop_session_timeout } from "@/services/session_timeout_service";
import { sync_client } from "@/services/sync_client";
import { undo_send_manager } from "@/services/undo_send_manager";
import { clear_notification_state } from "@/services/notification_service";
import { clear_external_key_cache } from "@/services/api/keys";
import { clear_csrf_cache } from "@/services/api/csrf";
import { delete_external_key_cache } from "@/services/crypto/external_pgp_cache";
import { ignore_error } from "@/lib/ignore_error";
import {
  safe_local_get,
  safe_local_keys,
  safe_local_remove,
  safe_local_set,
  safe_session_get,
  safe_session_keys,
  safe_session_remove,
  safe_session_set,
} from "@/lib/safe_storage";

const CURRENT_VERSION = 1;
const DEVICE_LEGACY_VERSION = 1;
const DEVICE_WRAPPED_VERSION = 2;
const DEVICE_SESSION_VERSION = 3;
const STORAGE_SALT_KEY = "aster_storage_salt";
const DEVICE_ID_KEY = "aster_device_id";

const SENSITIVE_STORAGE_KEYS = [
  "receipt_review_v1",
  "astermail_session_key",
  "astermail_hmac_key",
  "astermail_encrypted_vault",
  "astermail_vault_nonce",
  "astermail_session_passphrase",
  "astermail_csrf_token",
  "astermail_ratchet_states_v2",
  "astermail_accounts_v3",
  "astermail_pending_send",
  "auth_token",
  "vault",
  "user",
];

interface EncryptedPayload {
  version: number;
  nonce: string;
  ciphertext: string;
  hmac: string;
}

interface DerivedKeys {
  storage_key: CryptoKey;
  hmac_key: CryptoKey;
}

let cached_keys: DerivedKeys | null = null;
let cached_key_fingerprint: string | null = null;

function generate_random_bytes(length: number): Uint8Array {
  const arr = new Uint8Array(length);
  const max = 65536;

  for (let i = 0; i < length; i += max) {
    crypto.getRandomValues(arr.subarray(i, Math.min(i + max, length)));
  }

  return arr;
}

async function fingerprint_key(key_bytes: Uint8Array): Promise<string> {
  const hash = await crypto.subtle.digest(HASH_ALG, key_bytes);

  return array_to_base64(new Uint8Array(hash));
}

let fallback_device_id: string | null = null;

function get_or_create_device_id(): string {
  const device_id = safe_local_get(DEVICE_ID_KEY) ?? fallback_device_id;

  if (device_id) return device_id;

  const random_bytes = generate_random_bytes(32);
  const created = array_to_base64(random_bytes);

  fallback_device_id = created;
  safe_local_set(DEVICE_ID_KEY, created);

  return created;
}

let fallback_storage_salt: string | null = null;

function get_or_create_storage_salt(): Uint8Array {
  const stored = safe_local_get(STORAGE_SALT_KEY) ?? fallback_storage_salt;

  if (stored) return base64_to_array(stored);

  const salt = generate_random_bytes(32);
  const created = array_to_base64(salt);

  fallback_storage_salt = created;
  safe_local_set(STORAGE_SALT_KEY, created);

  return base64_to_array(created);
}

async function derive_master_key_from_encryption_key(
  encryption_key: Uint8Array,
  device_id: string,
): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const salt = get_or_create_storage_salt();

  const combined = new Uint8Array(
    encryption_key.length + encoder.encode(device_id).length,
  );

  combined.set(encryption_key, 0);
  combined.set(encoder.encode(device_id), encryption_key.length);

  const key_material = await crypto.subtle.importKey(
    "raw",
    combined,
    "HKDF",
    false,
    ["deriveBits", "deriveKey"],
  );

  const master_bits = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt: salt,
      info: encoder.encode("aster-storage-master-v2"),
    },
    key_material,
    256,
  );

  crypto.getRandomValues(combined);

  return crypto.subtle.importKey("raw", master_bits, "HKDF", false, [
    "deriveBits",
    "deriveKey",
  ]);
}

async function hkdf_derive_key(
  master_key: CryptoKey,
  info: string,
  key_usage: KeyUsage[],
): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const info_bytes = encoder.encode(info);
  const salt_source = encoder.encode(`aster-salt:${info}`);
  const salt_hash = await crypto.subtle.digest(HASH_ALG, salt_source);
  const derived_salt = new Uint8Array(salt_hash);

  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt: derived_salt,
      info: info_bytes,
    },
    master_key,
    { name: "AES-GCM", length: 256 },
    false,
    key_usage,
  );
}

async function hkdf_derive_hmac_key(
  master_key: CryptoKey,
  info: string,
): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const info_bytes = encoder.encode(info);
  const salt_source = encoder.encode(`aster-hmac-salt:${info}`);
  const salt_hash = await crypto.subtle.digest(HASH_ALG, salt_source);
  const derived_salt = new Uint8Array(salt_hash);

  const derived_bits = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      hash: HASH_ALG,
      salt: derived_salt,
      info: info_bytes,
    },
    master_key,
    256,
  );

  return crypto.subtle.importKey(
    "raw",
    derived_bits,
    { name: "HMAC", hash: HASH_ALG },
    false,
    ["sign", "verify"],
  );
}

async function get_derived_keys(): Promise<DerivedKeys> {
  if (!has_vault_in_memory()) {
    throw new Error(get_active_translations().errors.session_expired_login);
  }

  const encryption_key = get_derived_encryption_key();

  if (!encryption_key) {
    throw new Error(get_active_translations().errors.key_material_unavailable);
  }

  const key_fingerprint = await fingerprint_key(encryption_key);

  if (cached_keys && cached_key_fingerprint === key_fingerprint) {
    crypto.getRandomValues(encryption_key);

    return cached_keys;
  }

  const device_id = get_or_create_device_id();
  const master_key = await derive_master_key_from_encryption_key(
    encryption_key,
    device_id,
  );

  crypto.getRandomValues(encryption_key);

  const storage_key = await hkdf_derive_key(
    master_key,
    "aster-storage-encryption-v2",
    ["encrypt", "decrypt"],
  );

  const hmac_key = await hkdf_derive_hmac_key(
    master_key,
    "aster-storage-hmac-v2",
  );

  cached_keys = { storage_key, hmac_key };
  cached_key_fingerprint = key_fingerprint;

  return cached_keys;
}

function constant_time_compare(a: Uint8Array, b: Uint8Array): boolean {
  const len = Math.max(a.length, b.length);
  let result = a.length ^ b.length;

  for (let i = 0; i < len; i++) {
    result |= (a[i] || 0) ^ (b[i] || 0);
  }

  return result === 0;
}

async function compute_hmac(
  hmac_key: CryptoKey,
  version: number,
  nonce: Uint8Array,
  ciphertext: Uint8Array,
): Promise<Uint8Array> {
  const version_bytes = new Uint8Array([version]);
  const combined = new Uint8Array(1 + nonce.length + ciphertext.length);

  combined.set(version_bytes, 0);
  combined.set(nonce, 1);
  combined.set(ciphertext, 1 + nonce.length);

  const signature = await crypto.subtle.sign("HMAC", hmac_key, combined);

  return new Uint8Array(signature);
}

export async function secure_encrypt(data: string): Promise<string> {
  const { storage_key, hmac_key } = await get_derived_keys();

  const encoder = new TextEncoder();
  const plaintext = encoder.encode(data);
  const nonce = generate_random_bytes(12);

  const ciphertext_buffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    storage_key,
    plaintext,
  );

  const ciphertext = new Uint8Array(ciphertext_buffer);
  const hmac = await compute_hmac(hmac_key, CURRENT_VERSION, nonce, ciphertext);

  const payload: EncryptedPayload = {
    version: CURRENT_VERSION,
    nonce: array_to_base64(nonce),
    ciphertext: array_to_base64(ciphertext),
    hmac: array_to_base64(hmac),
  };

  return JSON.stringify(payload);
}

export type SecureStorageErrorCode =
  | "version_drift"
  | "tampered"
  | "missing_key"
  | "wrong_password";

export class SecureStorageError extends Error {
  code: SecureStorageErrorCode;
  i18n_key: string;
  constructor(code: SecureStorageErrorCode) {
    super(code);
    this.code = code;
    this.i18n_key =
      code === "version_drift"
        ? "errors.vault_version_drift"
        : code === "tampered"
          ? "errors.vault_tampered"
          : code === "missing_key"
            ? "errors.vault_missing_key"
            : "errors.wrong_vault_password";
  }
}

export async function secure_decrypt(encrypted_data: string): Promise<string> {
  const payload: EncryptedPayload = JSON.parse(encrypted_data);

  if (payload.version > CURRENT_VERSION) {
    throw new SecureStorageError("version_drift");
  }

  let storage_key: CryptoKey;
  let hmac_key: CryptoKey;

  try {
    const derived = await get_derived_keys();

    storage_key = derived.storage_key;
    hmac_key = derived.hmac_key;
  } catch {
    throw new SecureStorageError("missing_key");
  }

  const nonce = base64_to_array(payload.nonce);
  const ciphertext = base64_to_array(payload.ciphertext);
  const stored_hmac = base64_to_array(payload.hmac);

  const computed_hmac = await compute_hmac(
    hmac_key,
    payload.version,
    nonce,
    ciphertext,
  );

  const hmac_valid = constant_time_compare(stored_hmac, computed_hmac);

  if (!hmac_valid) {
    throw new SecureStorageError("tampered");
  }

  try {
    const plaintext_buffer = await decrypt_aes_gcm_with_fallback(
      storage_key,
      ciphertext,
      nonce,
    );
    const decoder = new TextDecoder();

    return decoder.decode(plaintext_buffer);
  } catch (error) {
    if (import.meta.env.DEV) {
      const name = error instanceof Error ? error.name : "unknown";

      console.error("secure_decrypt: AES-GCM decrypt failed", { name });
    }
    throw new SecureStorageError("wrong_password");
  }
}

export async function secure_store(key: string, value: unknown): Promise<void> {
  const serialized = JSON.stringify(value);
  const encrypted = await secure_encrypt(serialized);

  localStorage.setItem(key, encrypted);
}

export async function secure_retrieve<T>(key: string): Promise<T | null> {
  const encrypted = safe_local_get(key);

  if (!encrypted) {
    return null;
  }

  try {
    const decrypted = await secure_decrypt(encrypted);

    return JSON.parse(decrypted) as T;
  } catch {
    return null;
  }
}

export function secure_remove(key: string): void {
  safe_local_remove(key);
}

export function clear_secure_storage_cache(): void {
  cached_keys = null;
  cached_key_fingerprint = null;
}

function secure_clear_session_storage(): void {
  for (const key of safe_session_keys()) {
    const value = safe_session_get(key);

    if (value) {
      const random_data = generate_random_bytes(value.length);
      const random_string = Array.from(random_data)
        .map((b) => String.fromCharCode(b % 256))
        .join("");

      safe_session_set(key, random_string);
      zero_uint8_array(random_data);
    }
    safe_session_remove(key);
  }
}

const PRESERVED_LOCAL_KEYS: ReadonlySet<string> = new Set([
  "astermail_theme",
  "astermail_language",
  "astermail_session_timeout_migrated_v2",
  "aster_preferred_sender_id",
  "aster_preferred_currency",
  "aster_connection_method",
  "aster_cdn_relay_url",
  "aster_onion_api_url",
  "aster_onion_mail_url",
  "aster_sw_reset_v1",
  "aster_onboarding_install_app_done",
  "aster_pending_contact_cleanup",
]);

const ERROR_REPORT_CHOICE_KEY = "aster_error_reports";
const ERROR_REPORTS_DECLINED = "off";

const PRESERVED_LOCAL_KEY_PREFIXES: readonly string[] = [
  "aster_family_setup_",
  "aster_family_welcome_seen_",
  "aster_family_2fa_banner_dismissed",
  "aster_family_checklist_dismissed_",
  "aster_onboarding_checklist_dismissed_",
  "astermail_login_v3_pin:",
];

function should_preserve_local_key(key: string): boolean {
  if (PRESERVED_LOCAL_KEYS.has(key)) return true;
  if (key === ERROR_REPORT_CHOICE_KEY) {
    return safe_local_get(key) === ERROR_REPORTS_DECLINED;
  }

  return PRESERVED_LOCAL_KEY_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export type KeepVaultHistory = boolean | ((key: string) => boolean);

function keeps_history_key(keep: KeepVaultHistory, key: string): boolean {
  if (!is_contact_history_key(key)) return false;

  return typeof keep === "function" ? keep(key) : keep;
}

function overwrite_and_remove_local_key(key: string): void {
  const value = safe_local_get(key);

  if (value) {
    const random_data = generate_random_bytes(value.length);
    const random_string = Array.from(random_data)
      .map((b) => String.fromCharCode(b % 256))
      .join("");

    safe_local_set(key, random_string);
    zero_uint8_array(random_data);
  }
  safe_local_remove(key);
}

export function secure_clear_local_storage(
  keep_vault_history: KeepVaultHistory = false,
): void {
  for (const key of SENSITIVE_STORAGE_KEYS) {
    overwrite_and_remove_local_key(key);
  }

  const astermail_keys = safe_local_keys().filter(
    (key) =>
      (key.startsWith("astermail_") || key.startsWith("aster_")) &&
      !should_preserve_local_key(key) &&
      !keeps_history_key(keep_vault_history, key),
  );

  for (const key of astermail_keys) {
    overwrite_and_remove_local_key(key);
  }
}

export interface WipeStorageOptions {
  keep_encrypted_entry?: (key: string) => boolean;
  keep_vault_history?: KeepVaultHistory;
}

const DELETE_ATTEMPTS = 3;

async function delete_entries_except(
  keep_entry: (key: string) => boolean,
): Promise<void> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      await encrypted_delete_where((key) => !keep_entry(key));

      return;
    } catch (error) {
      if (attempt === DELETE_ATTEMPTS) throw error;
      close_database();
    }
  }
}

export async function wipe_all_storage(
  options: WipeStorageOptions = {},
): Promise<void> {
  const keep_entry = options.keep_encrypted_entry;
  let delete_error: unknown = null;

  clear_vault_from_memory();

  clear_secure_storage_cache();
  clear_device_encryption_cache();

  clear_key_manager_state();
  clear_notification_state();
  clear_external_key_cache();
  clear_csrf_cache();

  stop_session_timeout();
  sync_client.disconnect();
  undo_send_manager.destroy();

  try {
    const { Capacitor } = await import("@capacitor/core");

    if (Capacitor.isNativePlatform()) {
      const { native_token_store } =
        await import("@/services/api/client/native_token_store");

      await native_token_store.clear_all();
      const { native_token_clear_all } = await import(
        "@/native/secure_token_store"
      );

      await native_token_clear_all();
    }
  } catch (caught) {
    ignore_error("services/crypto/secure_storage:wipe_all_storage", caught);
  }

  if (keep_entry) {
    try {
      await delete_entries_except(keep_entry);
    } catch (error) {
      delete_error = error;
    }
  } else {
    try {
      await encrypted_clear_all();
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
    }

    try {
      await delete_encrypted_db();
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
    }
  }

  try {
    await delete_device_wrap_key();
  } catch (error) {
    if (import.meta.env.DEV) console.error(error);
  }
  try {
    await delete_external_key_cache();
  } catch (error) {
    if (import.meta.env.DEV) console.error(error);
  }

  try {
    await new Promise<void>((resolve) => {
      const request = indexedDB.deleteDatabase("astermail_offline_cache");

      request.onsuccess = () => resolve();
      request.onerror = () => resolve();
      request.onblocked = () => resolve();
    });
  } catch (error) {
    if (import.meta.env.DEV) console.error(error);
  }

  secure_clear_session_storage();

  secure_clear_local_storage(options.keep_vault_history);

  if (delete_error) throw delete_error;
}

let legacy_device_encryption_key: CryptoKey | null = null;

async function get_legacy_device_encryption_key(): Promise<CryptoKey> {
  if (legacy_device_encryption_key) {
    return legacy_device_encryption_key;
  }

  const device_id = get_or_create_device_id();
  const salt = get_or_create_storage_salt();

  const encoder = new TextEncoder();
  const key_material = await crypto.subtle.importKey(
    "raw",
    encoder.encode(device_id),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"],
  );

  legacy_device_encryption_key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 100000,
      hash: HASH_ALG,
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  return legacy_device_encryption_key;
}

let session_device_key: Promise<CryptoKey> | null = null;

function get_session_device_key(): Promise<CryptoKey> {
  if (!session_device_key) {
    session_device_key = crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  }

  return session_device_key;
}

async function get_device_write_key(holds_no_secrets = false): Promise<{
  key: CryptoKey;
  version: number;
}> {
  const wrap_key = await get_device_wrap_key();

  if (wrap_key) {
    return { key: wrap_key, version: DEVICE_WRAPPED_VERSION };
  }

  if (holds_no_secrets) {
    return {
      key: await get_legacy_device_encryption_key(),
      version: DEVICE_LEGACY_VERSION,
    };
  }

  return {
    key: await get_session_device_key(),
    version: DEVICE_SESSION_VERSION,
  };
}

async function get_device_read_key(version: number): Promise<CryptoKey> {
  if (version === DEVICE_SESSION_VERSION) {
    if (!session_device_key) {
      throw new SecureStorageError("missing_key");
    }

    return session_device_key;
  }

  if (version >= DEVICE_WRAPPED_VERSION) {
    const wrap_key = await get_device_wrap_key();

    if (!wrap_key) {
      throw new SecureStorageError("missing_key");
    }

    return wrap_key;
  }

  return get_legacy_device_encryption_key();
}

export async function device_encrypt(data: string): Promise<string> {
  return encrypt_device_payload(data, await get_device_write_key());
}

async function encrypt_device_payload(
  data: string,
  { key, version }: { key: CryptoKey; version: number },
): Promise<string> {
  const encoder = new TextEncoder();
  const plaintext = encoder.encode(data);
  const nonce = generate_random_bytes(12);

  const ciphertext_buffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    plaintext,
  );

  const ciphertext = new Uint8Array(ciphertext_buffer);

  const payload = {
    v: version,
    n: array_to_base64(nonce),
    c: array_to_base64(ciphertext),
  };

  return JSON.stringify(payload);
}

function parse_device_payload(encrypted_data: string): {
  version: number;
  nonce: Uint8Array;
  ciphertext: Uint8Array;
} {
  const payload = JSON.parse(encrypted_data);

  return {
    version: typeof payload.v === "number" ? payload.v : DEVICE_LEGACY_VERSION,
    nonce: base64_to_array(payload.n),
    ciphertext: base64_to_array(payload.c),
  };
}

async function decrypt_with_other_wrap_keys(
  nonce: Uint8Array,
  ciphertext: Uint8Array,
): Promise<ArrayBuffer | null> {
  try {
    for (const key of await get_other_device_wrap_keys()) {
      try {
        return await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: nonce },
          key,
          ciphertext,
        );
      } catch {
        continue;
      }
    }
  } catch {
    return null;
  }

  return null;
}

async function decrypt_with_reloaded_wrap_keys(
  nonce: Uint8Array,
  ciphertext: Uint8Array,
): Promise<ArrayBuffer | null> {
  if (!device_wrap_keys_incomplete()) return null;

  clear_device_wrap_key_cache();

  const main = await get_device_wrap_key();

  if (!main) return null;

  try {
    return await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: nonce },
      main,
      ciphertext,
    );
  } catch {
    return decrypt_with_other_wrap_keys(nonce, ciphertext);
  }
}

export async function device_decrypt(encrypted_data: string): Promise<string> {
  let parsed: ReturnType<typeof parse_device_payload>;

  try {
    parsed = parse_device_payload(encrypted_data);
  } catch {
    throw new SecureStorageError("tampered");
  }

  const { version, nonce, ciphertext } = parsed;
  const key = await get_device_read_key(version);

  let plaintext_buffer: ArrayBuffer;

  try {
    plaintext_buffer =
      version >= DEVICE_WRAPPED_VERSION
        ? await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: nonce },
            key,
            ciphertext,
          )
        : await decrypt_aes_gcm_with_fallback(key, ciphertext, nonce);
  } catch {
    const recovered =
      version >= DEVICE_WRAPPED_VERSION
        ? ((await decrypt_with_other_wrap_keys(nonce, ciphertext)) ??
          (version === DEVICE_WRAPPED_VERSION
            ? await decrypt_with_reloaded_wrap_keys(nonce, ciphertext)
            : null))
        : null;

    if (!recovered) {
      throw new SecureStorageError("wrong_password");
    }

    plaintext_buffer = recovered;
  }

  const decoder = new TextDecoder();

  return decoder.decode(plaintext_buffer);
}

export async function device_store<T>(
  key: string,
  value: T,
  redact_without_device_key?: (value: T) => unknown,
): Promise<void> {
  const write_key = await get_device_write_key(
    redact_without_device_key !== undefined,
  );
  const stored =
    write_key.version === DEVICE_LEGACY_VERSION && redact_without_device_key
      ? redact_without_device_key(value)
      : value;
  const encrypted = await encrypt_device_payload(
    JSON.stringify(stored),
    write_key,
  );

  localStorage.setItem(key, encrypted);
}

async function rewrap_legacy_device_entry(
  key: string,
  stored: string,
  plaintext: string,
): Promise<void> {
  try {
    const wrap_key = await get_device_wrap_key();

    if (!wrap_key) {
      return;
    }

    if (localStorage.getItem(key) !== stored) {
      return;
    }

    const rewrapped = await device_encrypt(plaintext);

    if (localStorage.getItem(key) !== stored) {
      return;
    }

    localStorage.setItem(key, rewrapped);
  } catch (caught) {
    ignore_error(
      "services/crypto/secure_storage:rewrap_legacy_device_entry",
      caught,
    );
  }
}

export async function device_retrieve<T>(key: string): Promise<T | null> {
  try {
    return await device_retrieve_strict<T>(key);
  } catch {
    return null;
  }
}

export async function device_retrieve_strict<T>(
  key: string,
): Promise<T | null> {
  const encrypted = safe_local_get(key);

  if (!encrypted) {
    return null;
  }

  const decrypted = await device_decrypt(encrypted);

  let parsed: T;

  try {
    parsed = JSON.parse(decrypted) as T;
  } catch {
    throw new SecureStorageError("tampered");
  }

  if (is_legacy_device_payload(encrypted)) {
    await rewrap_legacy_device_entry(key, encrypted, decrypted);
  }

  return parsed;
}

function is_legacy_device_payload(encrypted: string): boolean {
  try {
    return parse_device_payload(encrypted).version < DEVICE_WRAPPED_VERSION;
  } catch {
    return false;
  }
}

export function clear_device_encryption_cache(): void {
  legacy_device_encryption_key = null;
  session_device_key = null;
  clear_device_wrap_key_cache();
}

export type { EncryptedPayload };
