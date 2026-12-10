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
import type { PrivateKey } from "openpgp";

import { clamp_password } from "@/services/sanitize";
import { load_openpgp } from "@/services/crypto/openpgp_loader";

const HANDLE_PREFIX = "aster-session-handle:";
const HANDLE_RANDOM_BYTES = 32;
const PGP_PRIVATE_KEY_HEADER = "-----BEGIN PGP PRIVATE KEY BLOCK";

export class session_secret_unavailable_error extends Error {
  constructor() {
    super("session secret unavailable");
    this.name = "session_secret_unavailable_error";
  }
}

interface ClonablePrivateKey {
  clone(clone_key_packet?: boolean): PrivateKey;
}

interface WipablePrivateKey {
  clearPrivateParams?(): void;
}

interface UnlockedSessionKey {
  locked: Uint8Array;
  unlocked: PrivateKey;
}

interface SessionSecretState {
  handle: string;
  handle_bytes: Uint8Array;
  base_key: CryptoKey;
  clamped_base_key: CryptoKey;
  verifier_key: CryptoKey;
  verifier: Uint8Array;
  clamped_verifier: Uint8Array;
  unlocked_keys: Map<string, UnlockedSessionKey[]>;
  keys_ready: Promise<void>;
  storage_raws: Map<number, Promise<Uint8Array | null>>;
}

type MissingSessionKeyHandler = (
  attempt: (password: string) => Promise<PrivateKey>,
  fingerprint: string,
) => Promise<PrivateKey | null>;

let state: SessionSecretState | null = null;
let active_password: Uint8Array | null = null;
let missing_key_handler: MissingSessionKeyHandler | null = null;

export function is_session_secret_scoped(): boolean {
  const raw = import.meta.env.VITE_SCOPE_SESSION_SECRET;

  return raw === "1" || raw === "true";
}

function bytes_equal(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;

  let diff = 0;

  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }

  return diff === 0;
}

function to_hex(bytes: Uint8Array): string {
  let out = "";

  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, "0");
  }

  return out;
}

function create_verifier_key(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]) as Promise<CryptoKey>;
}

async function compute_verifier(
  key: CryptoKey,
  secret: Uint8Array,
): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, secret));
}

function import_base_key(bytes: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", bytes, "PBKDF2", false, [
    "deriveKey",
    "deriveBits",
  ]);
}

function collect_armored_private_keys(
  value: unknown,
  found: Set<string>,
  depth: number,
): void {
  if (depth > 6 || value === null || value === undefined) return;
  if (typeof value === "string") {
    if (value.trimStart().startsWith(PGP_PRIVATE_KEY_HEADER)) found.add(value);

    return;
  }
  if (Array.isArray(value)) {
    for (const entry of value) {
      collect_armored_private_keys(entry, found, depth + 1);
    }

    return;
  }
  if (typeof value === "object") {
    for (const entry of Object.values(value as Record<string, unknown>)) {
      collect_armored_private_keys(entry, found, depth + 1);
    }
  }
}

async function unlock_all_keys(
  target: Map<string, UnlockedSessionKey[]>,
  armored_keys: string[],
  password: string,
): Promise<void> {
  if (armored_keys.length === 0) return;

  const openpgp = await load_openpgp();

  for (const armored of armored_keys) {
    try {
      const private_key = await openpgp.readPrivateKey({
        armoredKey: armored,
      });
      if (private_key.isDecrypted()) continue;

      const fingerprint = private_key.getFingerprint().toUpperCase();
      const locked = private_key.write();
      const entries = target.get(fingerprint) ?? [];

      if (entries.some((entry) => bytes_equal(entry.locked, locked))) continue;

      const unlocked = await openpgp.decryptKey({
        ["privateKey" as const]: private_key,
        passphrase: password,
      });

      entries.push({ locked, unlocked });
      target.set(fingerprint, entries);
    } catch {
      continue;
    }
  }
}

export async function establish_session_secret(
  password: string,
  key_source: unknown,
): Promise<string> {
  const encoder = new TextEncoder();
  const random = crypto.getRandomValues(new Uint8Array(HANDLE_RANDOM_BYTES));
  const handle = HANDLE_PREFIX + to_hex(random);

  random.fill(0);

  const password_bytes = encoder.encode(password);
  const clamped = clamp_password(password);
  const clamped_bytes =
    clamped === password ? password_bytes : encoder.encode(clamped);
  const base_key = await import_base_key(password_bytes);
  const clamped_base_key =
    clamped === password ? base_key : await import_base_key(clamped_bytes);
  const verifier_key = await create_verifier_key();
  const verifier = await compute_verifier(verifier_key, password_bytes);
  const clamped_verifier = await compute_verifier(verifier_key, clamped_bytes);

  password_bytes.fill(0);
  clamped_bytes.fill(0);

  const armored = new Set<string>();

  collect_armored_private_keys(key_source, armored, 0);

  const unlocked_keys = new Map<string, UnlockedSessionKey[]>();
  const keys_ready = unlock_all_keys(unlocked_keys, [...armored], password);

  state = {
    handle,
    handle_bytes: encoder.encode(handle),
    base_key,
    clamped_base_key,
    verifier_key,
    verifier,
    clamped_verifier,
    unlocked_keys,
    keys_ready,
    storage_raws: new Map(),
  };

  return handle;
}

export function get_session_handle(): string | null {
  return state?.handle ?? null;
}

export function is_session_handle(value: string | null | undefined): boolean {
  if (!state || typeof value !== "string") return false;

  return value === state.handle;
}

export function is_session_handle_bytes(
  value: Uint8Array | null | undefined,
): boolean {
  if (!state || !value) return false;

  return bytes_equal(value, state.handle_bytes);
}

export function assert_not_session_handle(
  value: string | Uint8Array | null | undefined,
): void {
  const matches =
    typeof value === "string"
      ? is_session_handle(value)
      : is_session_handle_bytes(value ?? null);

  if (matches) throw new session_secret_unavailable_error();
}

export async function import_passphrase_material(
  passphrase_bytes: Uint8Array,
  usages: KeyUsage[],
  options: { clamped?: boolean } = {},
): Promise<CryptoKey> {
  if (state && is_session_handle_bytes(passphrase_bytes)) {
    return options.clamped ? state.clamped_base_key : state.base_key;
  }

  return crypto.subtle.importKey(
    "raw",
    passphrase_bytes,
    "PBKDF2",
    false,
    usages,
  );
}

export async function verify_session_secret(
  candidate: string,
  options: { clamped?: boolean } = {},
): Promise<boolean> {
  const current = state;

  if (!current) return false;

  const bytes = new TextEncoder().encode(candidate);
  const digest = await compute_verifier(current.verifier_key, bytes);

  if (state !== current) {
    bytes.fill(0);
    digest.fill(0);

    return false;
  }

  const expected = options.clamped
    ? current.clamped_verifier
    : current.verifier;
  const matches = bytes_equal(digest, expected);

  bytes.fill(0);
  digest.fill(0);

  return matches;
}

export async function decrypt_private_key_for_session(
  private_key: PrivateKey,
  passphrase: string,
): Promise<PrivateKey> {
  if (!is_session_handle(passphrase)) {
    const openpgp = await load_openpgp();

    return openpgp.decryptKey({
      ["privateKey" as const]: private_key,
      passphrase,
    });
  }

  const current = state;

  if (!current) throw new session_secret_unavailable_error();
  await current.keys_ready;

  const fingerprint = private_key.getFingerprint().toUpperCase();
  const entries = current.unlocked_keys.get(fingerprint);
  const locked = private_key.write();
  const match = entries?.find((entry) => bytes_equal(entry.locked, locked));

  if (match) {
    const runtime = match.unlocked as unknown as ClonablePrivateKey;

    return runtime.clone(true);
  }

  const attempt = async (password: string): Promise<PrivateKey> => {
    const openpgp = await load_openpgp();
    const unlocked = await openpgp.decryptKey({
      ["privateKey" as const]: private_key,
      passphrase: password,
    });

    if (state === current) {
      const list = current.unlocked_keys.get(fingerprint) ?? [];

      if (!list.some((entry) => bytes_equal(entry.locked, locked))) {
        list.push({
          locked,
          unlocked: (unlocked as unknown as ClonablePrivateKey).clone(true),
        });
        current.unlocked_keys.set(fingerprint, list);
      }
    }

    return unlocked;
  };

  const active = get_active_session_password();

  if (active !== null) return attempt(active);

  const handler = missing_key_handler;

  if (handler) {
    const unlocked = await handler(attempt, fingerprint);

    if (unlocked) return unlocked;
  }

  throw new session_secret_unavailable_error();
}

export function set_missing_session_key_handler(
  handler: MissingSessionKeyHandler | null,
): void {
  missing_key_handler = handler;
}

export function set_active_session_password(bytes: Uint8Array | null): void {
  active_password = bytes;
}

export function has_active_session_password(): boolean {
  return active_password !== null && active_password.length > 0;
}

export function drop_active_session_password(): void {
  const bytes = active_password;

  active_password = null;
  bytes?.fill(0);
}

export function get_active_session_password(): string | null {
  if (!active_password || active_password.length === 0) return null;

  return new TextDecoder().decode(active_password);
}

export async function unlock_session_keys(
  key_source: unknown,
  password: string,
): Promise<void> {
  const current = state;

  if (!current) return;

  const armored = new Set<string>();

  collect_armored_private_keys(key_source, armored, 0);
  if (armored.size === 0) return;

  const pending = current.keys_ready.then(() =>
    unlock_all_keys(current.unlocked_keys, [...armored], password),
  );

  current.keys_ready = pending.catch(() => undefined);
  await current.keys_ready;
}

export function remember_session_storage_raw(
  kdf_version: number,
  raw: Promise<Uint8Array | null>,
): void {
  state?.storage_raws.set(kdf_version, raw);
}

export async function session_storage_raw(
  kdf_version: number,
): Promise<Uint8Array | null> {
  const pending = state?.storage_raws.get(kdf_version);

  if (!pending) return null;

  const raw = await pending;

  return raw ? raw.slice() : null;
}

function wipe_unlocked_keys(target: Map<string, UnlockedSessionKey[]>): void {
  for (const entries of target.values()) {
    for (const entry of entries) {
      entry.locked.fill(0);
      try {
        (entry.unlocked as unknown as WipablePrivateKey).clearPrivateParams?.();
      } catch {
        continue;
      }
    }
  }
  target.clear();
}

export function clear_session_secret(): void {
  const current = state;

  state = null;
  if (!current) return;

  current.handle_bytes.fill(0);
  current.verifier.fill(0);
  current.clamped_verifier.fill(0);
  wipe_unlocked_keys(current.unlocked_keys);
  void current.keys_ready
    .then(() => wipe_unlocked_keys(current.unlocked_keys))
    .catch(() => undefined);
  for (const pending of current.storage_raws.values()) {
    void pending.then((raw) => raw?.fill(0)).catch(() => undefined);
  }
  current.storage_raws.clear();
}
