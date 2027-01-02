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
import type { LegacyDerivedKek } from "./key_manager_core";

import { array_to_base64, base64_to_array } from "./base64";
import { zero_uint8_array } from "./secure_memory";
import { open_resealed_or_legacy } from "./reseal_mark";
import { notify_account_keys_added } from "./account_key_events";
import {
  ACCOUNT_DATA_CONTEXTS,
  ACCOUNT_KEY_LENGTH,
  derive_account_data_key_raw,
  type AccountDataContext,
} from "./account_data_key";
import {
  is_public_constant_kek_raw,
  retired_kek_context,
} from "./retired_identity_keks";
import { is_usable_identity_key } from "./identity_key_required";
import { is_public_mail_kek, server_known_kek_id } from "./server_known_keys";
import { load_fallback_storage_keys } from "./stored_data_fallback";

import { HASH_ALG } from "@/services/crypto/constants";
import { ignore_error } from "@/lib/ignore_error";

const DERIVED_KEY_LENGTH = 32;
const DERIVED_KEY_INFO = "aster-storage-encryption-key-v1";
const SALT_DERIVATION_PREFIX = "aster-hkdf-salt-v1:";

export const MAX_LEGACY_KEKS = 64;

const PREVIOUS_KEY_CONTEXTS = [
  "astermail-tags-v1",
  "astermail-labels-v1",
  "astermail-preferences-v1",
  "astermail-devmode-v1",
  "astermail-draft-v1",
  "astermail-draft-v2",
  "astermail-scheduled-v1",
  "astermail-onboarding-v1",
  "astermail-subscriptions-v1",
  "astermail-recovery-email-v1",
  "astermail-calendar-v1",
];

let legacy_crypto_keys: CryptoKey[] = [];
let legacy_hkdf_keys: CryptoKey[] = [];
let mail_envelope_crypto_keys: CryptoKey[] = [];
let mail_envelope_hkdf_keys: CryptoKey[] = [];
let account_crypto_keys: CryptoKey[] = [];
let account_hkdf_keys: CryptoKey[] = [];
let loaded_account_key_ids = new Set<string>();
let account_write_keys = new Map<AccountDataContext, CryptoKey>();
let account_base_keys = new Map<AccountDataContext, CryptoKey[]>();
let account_context_crypto_keys = new Map<AccountDataContext, CryptoKey[]>();
let account_write_base_keys = new Map<AccountDataContext, CryptoKey>();
let account_write_key_id: string | null = null;
let account_write_epoch = 0;
let account_key_generation = 0;
let hinted_raw_keys: CryptoKey[] = [];
let remembered_hkdf_key: CryptoKey | null = null;
let retired_context_keys = new Map<AccountDataContext, CryptoKey>();
let retired_read_guard: ((context: AccountDataContext) => boolean) | null =
  null;

export const PUBLIC_FALLBACK_KEY = "public";

const fallback_key_ids = new WeakMap<CryptoKey, string>();

export const UNOPENABLE_CACHE_LIMIT = 4096;
const RAW_KEY_HINT_LIMIT = 8;
const GCM_TAG_LENGTH = 16;

let fallback_key_set_epoch = 0;
let unopenable_fallbacks = new Map<string, true>();

export function get_fallback_key_set_epoch(): number {
  return fallback_key_set_epoch;
}

export function get_unopenable_fallback_count(): number {
  return unopenable_fallbacks.size;
}

function fallback_key_set_changed(): void {
  fallback_key_set_epoch += 1;
  unopenable_fallbacks = new Map();
}

function byte_view(source: BufferSource): Uint8Array {
  if (ArrayBuffer.isView(source)) {
    return new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
  }

  return new Uint8Array(source);
}

function bytes_to_hex(bytes: Uint8Array): string {
  let out = "";

  for (let index = 0; index < bytes.length; index += 1) {
    out += bytes[index].toString(16).padStart(2, "0");
  }

  return out;
}

function fallback_fingerprint(
  scope: string,
  ciphertext: BufferSource,
  iv: BufferSource,
): string {
  const sealed = byte_view(ciphertext);
  const tag = sealed.subarray(Math.max(0, sealed.length - GCM_TAG_LENGTH));

  return `${scope}:${sealed.length}:${bytes_to_hex(byte_view(iv))}:${bytes_to_hex(tag)}`;
}

function is_known_unopenable(fingerprint: string): boolean {
  if (!unopenable_fallbacks.has(fingerprint)) return false;

  unopenable_fallbacks.delete(fingerprint);
  unopenable_fallbacks.set(fingerprint, true);

  return true;
}

function remember_unopenable(fingerprint: string, epoch: number): void {
  if (epoch !== fallback_key_set_epoch) return;

  unopenable_fallbacks.set(fingerprint, true);

  while (unopenable_fallbacks.size > UNOPENABLE_CACHE_LIMIT) {
    const oldest = unopenable_fallbacks.keys().next().value;

    if (oldest === undefined) break;
    unopenable_fallbacks.delete(oldest);
  }
}

function note_raw_key_hint(key: CryptoKey): void {
  hinted_raw_keys = [
    key,
    ...hinted_raw_keys.filter((held) => held !== key),
  ].slice(0, RAW_KEY_HINT_LIMIT);
}

function hinted_keys_within(candidates: CryptoKey[]): CryptoKey[] {
  return hinted_raw_keys.filter((key) => candidates.includes(key));
}

export function fallback_key_server_id(key: CryptoKey): string | null {
  return fallback_key_ids.get(key) ?? null;
}

function tag_fallback_key(key: CryptoKey, id: string): CryptoKey {
  fallback_key_ids.set(key, id);

  return key;
}

export interface FallbackOpen {
  plaintext: ArrayBuffer;
  fallback_key: CryptoKey | null;
}

export function set_retired_read_guard(
  guard: ((context: AccountDataContext) => boolean) | null,
): void {
  retired_read_guard = guard;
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

export async function derive_kek_from_password(
  password: string,
): Promise<Uint8Array> {
  const passphrase_bytes = new TextEncoder().encode(password);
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

  zero_uint8_array(passphrase_bytes);

  return new Uint8Array(derived_bits);
}

export function serialize_kek_for_vault(
  raw_key: Uint8Array,
  added_at: Date = new Date(),
): LegacyDerivedKek {
  return {
    k: array_to_base64(raw_key),
    added_at: added_at.toISOString(),
  };
}

export function prepend_kek_to_list(
  existing: LegacyDerivedKek[] | undefined,
  new_entry: LegacyDerivedKek,
): LegacyDerivedKek[] {
  const list = existing ? [...existing] : [];

  const duplicate = list.findIndex((entry) => entry.k === new_entry.k);

  if (duplicate >= 0) {
    list.splice(duplicate, 1);
  }

  list.unshift(new_entry);

  return list;
}

export function prepend_keks_keeping_all(
  existing: LegacyDerivedKek[] | undefined,
  new_entries: LegacyDerivedKek[],
): LegacyDerivedKek[] {
  const fresh_keys = new Set(new_entries.map((entry) => entry.k));
  const kept = (existing ?? []).filter((entry) => !fresh_keys.has(entry.k));
  const unique_new: LegacyDerivedKek[] = [];

  for (const entry of new_entries) {
    if (!unique_new.some((held) => held.k === entry.k)) unique_new.push(entry);
  }

  return [...unique_new, ...kept];
}

export function append_keks_keeping_all(
  existing: LegacyDerivedKek[],
  new_entries: LegacyDerivedKek[],
): LegacyDerivedKek[] {
  const list = [...existing];
  const held = new Set(list.map((entry) => entry.k));

  for (const entry of new_entries) {
    if (held.has(entry.k)) continue;

    held.add(entry.k);
    list.push(entry);
  }

  return list;
}

export function keep_password_change_keks(
  existing: LegacyDerivedKek[] | undefined,
  raws: Uint8Array[],
): LegacyDerivedKek[] {
  return prepend_keks_keeping_all(
    existing,
    raws.map((raw) => serialize_kek_for_vault(raw)),
  );
}

export function append_keks_to_list(
  existing: LegacyDerivedKek[] | undefined,
  new_entries: LegacyDerivedKek[],
): { list: LegacyDerivedKek[]; dropped: number } {
  const list = existing ? [...existing] : [];
  const held = new Set(list.map((entry) => entry.k));
  let dropped = 0;

  for (const entry of new_entries) {
    if (held.has(entry.k)) continue;

    if (list.length >= MAX_LEGACY_KEKS) {
      dropped += 1;
      continue;
    }

    held.add(entry.k);
    list.push(entry);
  }

  return { list, dropped };
}

async function import_raw_as_aes_key(raw: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
}

async function import_raw_as_aes_write_key(
  raw: Uint8Array,
): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function import_raw_as_hkdf_key(raw: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", raw, "HKDF", false, ["deriveKey"]);
}

async function import_raw_as_base_key(raw: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", raw, "HKDF", false, ["deriveBits"]);
}

async function remember_legacy_raw(raw: Uint8Array): Promise<void> {
  if (is_public_constant_kek_raw(raw)) {
    await remember_mail_envelope_raw(raw);

    return;
  }

  const id = server_known_kek_id(raw);

  fallback_key_set_changed();
  legacy_crypto_keys.push(
    tag_fallback_key(await import_raw_as_aes_key(raw), id),
  );

  try {
    legacy_hkdf_keys.push(
      tag_fallback_key(await import_raw_as_hkdf_key(raw), id),
    );
  } catch (caught) {
    ignore_error("services/crypto/legacy_keks:remember_legacy_raw", caught);
  }
}

async function remember_mail_envelope_raw(raw: Uint8Array): Promise<void> {
  fallback_key_set_changed();
  mail_envelope_crypto_keys.push(
    tag_fallback_key(await import_raw_as_aes_key(raw), PUBLIC_FALLBACK_KEY),
  );
  mail_envelope_hkdf_keys.push(
    tag_fallback_key(await import_raw_as_hkdf_key(raw), PUBLIC_FALLBACK_KEY),
  );
}

export async function load_legacy_keks_into_memory(
  list: LegacyDerivedKek[] | undefined,
): Promise<void> {
  clear_legacy_keks_from_memory();

  if (!list || list.length === 0) {
    return;
  }

  for (const entry of list) {
    try {
      const raw = base64_to_array(entry.k);
      const retired_context = retired_kek_context(entry.k);

      if (retired_context) {
        await remember_retired_raw(retired_context, raw);
      } else if (is_public_mail_kek(entry.k)) {
        await remember_mail_envelope_raw(raw);
      } else {
        await remember_legacy_raw(raw);
      }

      zero_uint8_array(raw);
    } catch {
      continue;
    }
  }
}

async function remember_retired_raw(
  context: AccountDataContext,
  raw: Uint8Array,
): Promise<void> {
  const key = await import_raw_as_aes_key(raw);

  retired_context_keys.set(context, key);
}

export function get_retired_context_key(
  context: AccountDataContext,
): CryptoKey | null {
  return retired_context_keys.get(context) ?? null;
}

export async function load_previous_key_derived_keks_into_memory(
  previous_keys: string[] | undefined,
): Promise<void> {
  if (!previous_keys || previous_keys.length === 0) {
    return;
  }

  for (const previous_key of previous_keys) {
    if (!is_usable_identity_key(previous_key)) continue;

    for (const context of PREVIOUS_KEY_CONTEXTS) {
      try {
        const material = new TextEncoder().encode(previous_key + context);
        const raw = new Uint8Array(
          await crypto.subtle.digest(HASH_ALG, material),
        );

        if (!retired_kek_context(array_to_base64(raw))) {
          await remember_legacy_raw(raw);
        }
        zero_uint8_array(raw);
      } catch {
        continue;
      }
    }
  }
}

export function get_account_key_generation(): number {
  return account_key_generation;
}

export async function load_account_key_derived_keks_into_memory(
  account_key: Uint8Array,
  generation: number,
  write_epoch: number | null = null,
  selection_current?: () => boolean,
): Promise<boolean> {
  if (account_key.length !== ACCOUNT_KEY_LENGTH) return false;

  const key_id = array_to_base64(
    new Uint8Array(await crypto.subtle.digest(HASH_ALG, account_key)),
  );
  const needs_pool = !loaded_account_key_ids.has(key_id);
  const needs_write_keys =
    write_epoch !== null &&
    write_epoch === account_write_epoch &&
    account_write_key_id !== key_id;

  if (!needs_pool && !needs_write_keys) return true;

  const aes_keys: CryptoKey[] = [];
  const hkdf_keys: CryptoKey[] = [];
  const write_keys = new Map<AccountDataContext, CryptoKey>();
  const base_keys = new Map<AccountDataContext, CryptoKey>();
  const context_aes_keys = new Map<AccountDataContext, CryptoKey>();
  const write_base_keys = new Map<AccountDataContext, CryptoKey>();

  for (const context of ACCOUNT_DATA_CONTEXTS) {
    const raw = await derive_account_data_key_raw(account_key, context);

    try {
      if (needs_pool) {
        const aes_key = await import_raw_as_aes_key(raw);

        aes_keys.push(aes_key);
        context_aes_keys.set(context, aes_key);
        hkdf_keys.push(await import_raw_as_hkdf_key(raw));
        base_keys.set(context, await import_raw_as_base_key(raw));
      }
      if (needs_write_keys) {
        write_keys.set(context, await import_raw_as_aes_write_key(raw));
        write_base_keys.set(context, await import_raw_as_base_key(raw));
      }
    } finally {
      zero_uint8_array(raw);
    }
  }

  if (generation !== account_key_generation) return false;

  if (
    needs_write_keys &&
    write_epoch === account_write_epoch &&
    (!selection_current || selection_current())
  ) {
    account_write_keys = write_keys;
    account_write_base_keys = write_base_keys;
    account_write_key_id = key_id;
  }

  if (loaded_account_key_ids.has(key_id)) return true;

  loaded_account_key_ids.add(key_id);
  fallback_key_set_changed();
  account_crypto_keys = [...account_crypto_keys, ...aes_keys];
  account_hkdf_keys = [...account_hkdf_keys, ...hkdf_keys];
  for (const [context, base] of base_keys) {
    account_base_keys.set(context, [
      ...(account_base_keys.get(context) ?? []),
      base,
    ]);
  }
  for (const [context, aes_key] of context_aes_keys) {
    account_context_crypto_keys.set(context, [
      ...(account_context_crypto_keys.get(context) ?? []),
      aes_key,
    ]);
  }
  notify_account_keys_added();

  return true;
}

export function get_account_write_epoch(): number {
  return account_write_epoch;
}

export function clear_account_data_write_keys(): void {
  account_write_keys = new Map();
  account_write_base_keys = new Map();
  account_write_key_id = null;
  account_write_epoch += 1;
}

export function get_account_data_write_key(
  context: AccountDataContext,
): CryptoKey | null {
  return account_write_keys.get(context) ?? null;
}

export function get_account_data_write_base_key(
  context: AccountDataContext,
): CryptoKey | null {
  return account_write_base_keys.get(context) ?? null;
}

export function get_account_data_base_keys(
  context: AccountDataContext,
): CryptoKey[] {
  return account_base_keys.get(context) ?? [];
}

export function get_account_data_crypto_keys(
  context: AccountDataContext,
): CryptoKey[] {
  return account_context_crypto_keys.get(context) ?? [];
}

export function clear_account_key_derived_keks(): void {
  account_crypto_keys = [];
  account_hkdf_keys = [];
  account_base_keys = new Map();
  account_context_crypto_keys = new Map();
  loaded_account_key_ids = new Set();
  clear_account_data_write_keys();
  account_key_generation += 1;
  hinted_raw_keys = [];
  remembered_hkdf_key = null;
  fallback_key_set_changed();
}

export function clear_legacy_keks_from_memory(): void {
  legacy_crypto_keys = [];
  legacy_hkdf_keys = [];
  mail_envelope_crypto_keys = [];
  mail_envelope_hkdf_keys = [];
  retired_context_keys = new Map();
  hinted_raw_keys = [];
  remembered_hkdf_key = null;
  fallback_key_set_changed();
}

export function get_legacy_crypto_keys(): CryptoKey[] {
  return [...legacy_crypto_keys, ...account_crypto_keys];
}

type LegacyKeyDeriver = (base: CryptoKey) => Promise<CryptoKey>;

function gcm_params(
  iv: BufferSource,
  additional_data?: BufferSource,
): AesGcmParams {
  return additional_data
    ? { name: "AES-GCM", iv, additionalData: additional_data }
    : { name: "AES-GCM", iv };
}

function held_hkdf_key(): CryptoKey | null {
  const key = remembered_hkdf_key;

  if (!key) return null;
  if (legacy_hkdf_keys.includes(key) || account_hkdf_keys.includes(key)) {
    return key;
  }

  return null;
}

async function open_with_derived(
  derive: LegacyKeyDeriver,
  base: CryptoKey,
  params: AesGcmParams,
  ciphertext: BufferSource,
): Promise<ArrayBuffer | null> {
  try {
    const key = await derive(base);

    return await crypto.subtle.decrypt(params, key, ciphertext);
  } catch {
    return null;
  }
}

async function open_with_derived_source(
  derive: LegacyKeyDeriver,
  base: CryptoKey,
  params: AesGcmParams,
  ciphertext: BufferSource,
): Promise<FallbackOpen | null> {
  const plaintext = await open_with_derived(derive, base, params, ciphertext);

  return plaintext ? { plaintext, fallback_key: base } : null;
}

export async function decrypt_with_remembered_derived_key(
  derive: LegacyKeyDeriver,
  ciphertext: BufferSource,
  iv: BufferSource,
  additional_data?: BufferSource,
): Promise<ArrayBuffer | null> {
  const base = held_hkdf_key();

  if (!base) return null;

  return open_with_derived(
    derive,
    base,
    gcm_params(iv, additional_data),
    ciphertext,
  );
}

export async function decrypt_with_legacy_derived_keys(
  derive: LegacyKeyDeriver,
  ciphertext: BufferSource,
  iv: BufferSource,
  additional_data?: BufferSource,
): Promise<ArrayBuffer | null> {
  const params = gcm_params(iv, additional_data);
  const remembered = held_hkdf_key();

  if (remembered) {
    const opened = await open_with_derived(
      derive,
      remembered,
      params,
      ciphertext,
    );

    if (opened) return opened;
  }

  for (const base of [...legacy_hkdf_keys, ...account_hkdf_keys]) {
    if (base === remembered) continue;

    const opened = await open_with_derived(derive, base, params, ciphertext);

    if (opened) {
      remembered_hkdf_key = base;

      return opened;
    }
  }

  return null;
}

export async function append_legacy_key_raw_bytes(
  raw: Uint8Array,
): Promise<void> {
  try {
    await remember_legacy_raw(raw);
  } catch (caught) {
    ignore_error(
      "services/crypto/legacy_keks:append_legacy_key_raw_bytes",
      caught,
    );
  }
}

async function open_with_raw_keys(
  keys: CryptoKey[],
  ciphertext: BufferSource,
  iv: BufferSource,
): Promise<FallbackOpen | null> {
  for (const key of keys) {
    let plaintext: ArrayBuffer;

    try {
      plaintext = await open_resealed_or_legacy(key, iv, ciphertext);
    } catch {
      continue;
    }

    note_raw_key_hint(key);

    return { plaintext, fallback_key: key };
  }

  return null;
}

async function open_with_primary_key(
  primary_key: CryptoKey | null,
  ciphertext: BufferSource,
  iv: BufferSource,
): Promise<FallbackOpen> {
  if (!primary_key) throw new Error("primary key unavailable");

  return {
    plaintext: await open_resealed_or_legacy(primary_key, iv, ciphertext),
    fallback_key: null,
  };
}

export async function open_aes_gcm_with_fallback(
  primary_key: CryptoKey | null,
  ciphertext: BufferSource,
  iv: BufferSource,
  derive?: LegacyKeyDeriver,
): Promise<FallbackOpen> {
  try {
    return await open_with_primary_key(primary_key, ciphertext, iv);
  } catch (primary_error) {
    const epoch = fallback_key_set_epoch;
    const candidates = [...legacy_crypto_keys, ...account_crypto_keys];
    const fingerprint = fallback_fingerprint("raw", ciphertext, iv);
    const skip_raw = is_known_unopenable(fingerprint);
    const hinted = skip_raw ? [] : hinted_keys_within(candidates);

    if (hinted.length > 0) {
      const opened = await open_with_raw_keys(hinted, ciphertext, iv);

      if (opened) return opened;
    }

    if (derive) {
      const base = held_hkdf_key();
      const opened = base
        ? await open_with_derived_source(
            derive,
            base,
            gcm_params(iv),
            ciphertext,
          )
        : null;

      if (opened) return opened;
    }

    if (!skip_raw) {
      const rest = candidates.filter((key) => !hinted.includes(key));
      const recovered = await open_with_raw_keys(rest, ciphertext, iv);

      if (recovered) return recovered;

      remember_unopenable(fingerprint, epoch);
    }

    throw primary_error;
  }
}

export async function decrypt_aes_gcm_with_fallback(
  primary_key: CryptoKey | null,
  ciphertext: BufferSource,
  iv: BufferSource,
  derive?: LegacyKeyDeriver,
): Promise<ArrayBuffer> {
  try {
    return (
      await open_aes_gcm_with_fallback(primary_key, ciphertext, iv, derive)
    ).plaintext;
  } catch (primary_error) {
    const opened = await open_with_stored_data_fallback(ciphertext, iv);

    if (opened) return opened;

    throw primary_error;
  }
}

export async function open_with_stored_data_fallback(
  ciphertext: BufferSource,
  iv: BufferSource,
): Promise<ArrayBuffer | null> {
  const epoch = fallback_key_set_epoch;
  const fingerprint = fallback_fingerprint("identity", ciphertext, iv);

  if (is_known_unopenable(fingerprint)) return null;

  const keys = await load_fallback_storage_keys();

  for (const { aes } of keys) {
    try {
      return await open_resealed_or_legacy(aes, iv, ciphertext);
    } catch {
      continue;
    }
  }

  if (keys.length > 0) remember_unopenable(fingerprint, epoch);

  return null;
}

async function open_with_mail_envelope_hkdf_keys(
  derive: LegacyKeyDeriver,
  ciphertext: BufferSource,
  iv: BufferSource,
): Promise<FallbackOpen | null> {
  for (const base of mail_envelope_hkdf_keys) {
    const opened = await open_with_derived_source(
      derive,
      base,
      gcm_params(iv),
      ciphertext,
    );

    if (opened) return opened;
  }

  return null;
}

export async function open_mail_envelope_with_fallback(
  primary_key: CryptoKey,
  ciphertext: BufferSource,
  iv: BufferSource,
  derive?: LegacyKeyDeriver,
): Promise<FallbackOpen> {
  try {
    return await open_aes_gcm_with_fallback(
      primary_key,
      ciphertext,
      iv,
      derive,
    );
  } catch (primary_error) {
    const epoch = fallback_key_set_epoch;
    const fingerprint = fallback_fingerprint("mail", ciphertext, iv);

    if (!is_known_unopenable(fingerprint)) {
      const opened = await open_with_raw_keys(
        [...mail_envelope_crypto_keys],
        ciphertext,
        iv,
      );

      if (opened) return opened;

      remember_unopenable(fingerprint, epoch);
    }

    const derived = derive
      ? await open_with_mail_envelope_hkdf_keys(derive, ciphertext, iv)
      : null;

    if (derived) return derived;

    throw primary_error;
  }
}

export async function decrypt_mail_envelope_with_fallback(
  primary_key: CryptoKey,
  ciphertext: BufferSource,
  iv: BufferSource,
  derive?: LegacyKeyDeriver,
): Promise<ArrayBuffer> {
  return (
    await open_mail_envelope_with_fallback(primary_key, ciphertext, iv, derive)
  ).plaintext;
}

export async function decrypt_mail_envelope_with_legacy_derived_keys(
  derive: LegacyKeyDeriver,
  ciphertext: BufferSource,
  iv: BufferSource,
  cache_scope?: string,
): Promise<ArrayBuffer | null> {
  const epoch = fallback_key_set_epoch;
  const fingerprint = cache_scope
    ? fallback_fingerprint(`derived:${cache_scope}`, ciphertext, iv)
    : null;

  if (fingerprint && is_known_unopenable(fingerprint)) return null;

  const opened =
    (await decrypt_with_legacy_derived_keys(derive, ciphertext, iv)) ??
    (await open_with_mail_envelope_hkdf_keys(derive, ciphertext, iv))
      ?.plaintext ??
    null;

  if (!opened && fingerprint) remember_unopenable(fingerprint, epoch);

  return opened;
}

export async function decrypt_account_context_with_fallback(
  context: AccountDataContext,
  primary_key: CryptoKey | null,
  ciphertext: BufferSource,
  iv: BufferSource,
  on_retired_key?: () => void,
): Promise<ArrayBuffer> {
  try {
    return await open_account_context_row(
      context,
      primary_key,
      ciphertext,
      iv,
      on_retired_key,
    );
  } catch (primary_error) {
    const opened = await open_with_stored_data_fallback(ciphertext, iv);

    if (opened) return opened;

    throw primary_error;
  }
}

async function open_account_context_row(
  context: AccountDataContext,
  primary_key: CryptoKey | null,
  ciphertext: BufferSource,
  iv: BufferSource,
  on_retired_key?: () => void,
): Promise<ArrayBuffer> {
  try {
    return (await open_aes_gcm_with_fallback(primary_key, ciphertext, iv))
      .plaintext;
  } catch (primary_error) {
    const retired = retired_context_keys.get(context);

    if (!retired) throw primary_error;

    let opened: ArrayBuffer;

    try {
      opened = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        retired,
        ciphertext,
      );
    } catch {
      throw primary_error;
    }

    if (retired_read_guard && !retired_read_guard(context)) {
      new Uint8Array(opened).fill(0);

      throw primary_error;
    }

    on_retired_key?.();

    return opened;
  }
}
