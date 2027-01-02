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
import {
  account_write_epoch,
  account_write_refused,
} from "./account_write_gate";
import { encrypted_has, encrypted_set_if_absent } from "./encrypted_storage";
import {
  get_vault_account_epoch,
  get_vault_owner_id,
} from "./memory_key_store";
import { ESCROW_COPY_PREFIX, scoped_storage_name } from "./storage_key_names";
import { array_to_base64, base64_to_array } from "./base64";
import {
  IDENTITY_ESCROW_KEY_PREFIX,
  identity_escrow_aad,
  identity_escrow_keys,
  type IdentityEscrowKey,
  identity_escrow_row_id,
} from "./identity_escrow";
import {
  request_first_storage_step,
  wait_for_storage_key,
} from "./storage_key_gate";
import {
  get_storage_write_key_bytes,
  is_message_copy_key_ready,
  load_storage_write_key_bytes,
  load_verifying_storage_key_bytes,
} from "./storage_write_key";
import {
  hold_escrow_copy,
  send_waiting_escrow_copies,
} from "./waiting_escrow_copies";
import { decrypt_with_legacy_derived_keys } from "./legacy_keks";
import { stored_unbound_policy } from "./aes_gcm_aad_fallback";
import {
  is_cached_plaintext_foreign,
  set_cached_ratchet_plaintext,
  type PlaintextBinding,
  get_cached_ratchet_sender_key,
  read_cached_opening,
} from "./ratchet_plaintext_cache";
import {
  mark_downgraded_plaintext,
  mark_unconfirmed_sender_plaintext,
} from "./ratchet_verification_status";

import { ignore_error } from "@/lib/ignore_error";
import { api_client } from "@/services/api/client";
import { HASH_ALG } from "@/services/crypto/constants";
import { note_transient_failure } from "@/services/crypto/decrypt_readiness";

const API_BASE = "/crypto/v1/ratchet";
const MAX_ESCROW_PLAINTEXT_BYTES = 100 * 1024;
const ESCROW_MISS_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_TRACKED_ESCROW_MISSES = 5000;
const ESCROW_MISS_STORAGE_KEY = "astermail_escrow_misses";

const escrow_misses = new Map<string, number>();
const escrow_uploads = new Map<string, number>();

let escrow_misses_loaded = false;
let escrow_miss_flush_handle: ReturnType<typeof setTimeout> | null = null;

function load_escrow_misses(): void {
  if (escrow_misses_loaded) return;

  escrow_misses_loaded = true;

  try {
    const raw = localStorage.getItem(ESCROW_MISS_STORAGE_KEY);

    if (!raw) return;

    const parsed = JSON.parse(raw) as Record<string, number>;
    const now = Date.now();

    for (const [key, missed_at] of Object.entries(parsed)) {
      if (typeof missed_at !== "number") continue;
      if (now - missed_at > ESCROW_MISS_TTL_MS) continue;

      escrow_misses.set(key, missed_at);
    }
  } catch {
    escrow_misses.clear();
  }
}

function flush_escrow_misses(): void {
  if (escrow_miss_flush_handle !== null) return;

  escrow_miss_flush_handle = setTimeout(() => {
    escrow_miss_flush_handle = null;

    try {
      localStorage.setItem(
        ESCROW_MISS_STORAGE_KEY,
        JSON.stringify(Object.fromEntries(escrow_misses)),
      );
    } catch (caught) {
      ignore_error(
        "services/crypto/message_escrow:flush_escrow_misses",
        caught,
      );
    }
  }, 2000);
}

function record_escrow_miss(dedupe_key: string): void {
  load_escrow_misses();

  if (escrow_misses.size >= MAX_TRACKED_ESCROW_MISSES) {
    const now = Date.now();

    for (const [key, missed_at] of escrow_misses) {
      if (now - missed_at > ESCROW_MISS_TTL_MS) escrow_misses.delete(key);
    }

    while (escrow_misses.size >= MAX_TRACKED_ESCROW_MISSES) {
      const oldest = escrow_misses.keys().next();

      if (oldest.done) break;

      escrow_misses.delete(oldest.value);
    }
  }

  escrow_misses.set(dedupe_key, Date.now());
  flush_escrow_misses();
}

function has_recent_escrow_miss(dedupe_key: string): boolean {
  load_escrow_misses();

  const missed_at = escrow_misses.get(dedupe_key);

  if (missed_at === undefined) return false;

  if (Date.now() - missed_at > ESCROW_MISS_TTL_MS) {
    escrow_misses.delete(dedupe_key);
    flush_escrow_misses();

    return false;
  }

  return true;
}

export function clear_escrow_miss_cache(): void {
  escrow_misses.clear();
  escrow_misses_loaded = true;

  try {
    localStorage.removeItem(ESCROW_MISS_STORAGE_KEY);
  } catch (caught) {
    ignore_error(
      "services/crypto/message_escrow:clear_escrow_miss_cache",
      caught,
    );
  }
}

interface EscrowEntry {
  message_id: string;
  encrypted_plaintext: string;
  plaintext_nonce: string;
}

export async function derive_escrow_key_from_base(
  key_material: CryptoKey,
): Promise<CryptoKey> {
  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      salt: new TextEncoder().encode("Aster_Mail_Plaintext_Escrow"),
      info: new TextEncoder().encode("plaintext_escrow_key"),
      hash: HASH_ALG,
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function derive_escrow_key(master_key: Uint8Array): Promise<CryptoKey> {
  const key_material = await crypto.subtle.importKey(
    "raw",
    master_key,
    "HKDF",
    false,
    ["deriveKey"],
  );

  return derive_escrow_key_from_base(key_material);
}

async function escrow_key_from(
  master_key: Uint8Array | null,
): Promise<CryptoKey | null> {
  if (!master_key) return null;

  try {
    return await derive_escrow_key(master_key);
  } finally {
    master_key.fill(0);
  }
}

export async function get_escrow_key(): Promise<CryptoKey | null> {
  return escrow_key_from(await load_storage_write_key_bytes());
}

export async function get_verifying_escrow_key(): Promise<CryptoKey | null> {
  return escrow_key_from(await load_verifying_storage_key_bytes());
}

const ESCROW_AAD_V2_PREFIX = "aster.escrow.v2\0";

export function escrow_aad_v2(dedupe_key: string): Uint8Array {
  return new TextEncoder().encode(ESCROW_AAD_V2_PREFIX + dedupe_key);
}

async function open_escrow(
  escrow_key: CryptoKey,
  ciphertext: Uint8Array,
  nonce: Uint8Array,
  additional_data?: Uint8Array,
): Promise<ArrayBuffer | null> {
  const params: AesGcmParams = additional_data
    ? { name: "AES-GCM", iv: nonce, additionalData: additional_data }
    : { name: "AES-GCM", iv: nonce };

  return crypto.subtle
    .decrypt(params, escrow_key, ciphertext)
    .catch(() => null);
}

async function decrypt_escrow_payload(
  escrow_key: CryptoKey,
  ciphertext: Uint8Array,
  nonce: Uint8Array,
  dedupe_key: string,
  has_verifying_key: boolean,
): Promise<ArrayBuffer> {
  const bound = await open_escrow(
    escrow_key,
    ciphertext,
    nonce,
    escrow_aad_v2(dedupe_key),
  );

  if (bound) return bound;

  const accepts_unbound =
    !has_verifying_key &&
    stored_unbound_policy() === "accept_unbound" &&
    !(await unbound_escrow_writes_retired());
  const unbound = accepts_unbound
    ? await open_escrow(escrow_key, ciphertext, nonce)
    : null;

  if (unbound) return unbound;

  const legacy_bound = await decrypt_with_legacy_derived_keys(
    derive_escrow_key_from_base,
    ciphertext,
    nonce,
    escrow_aad_v2(dedupe_key),
  );

  if (legacy_bound) return legacy_bound;

  if (!accepts_unbound) throw new Error("escrow entry did not decrypt");

  const recovered = await decrypt_with_legacy_derived_keys(
    derive_escrow_key_from_base,
    ciphertext,
    nonce,
  );

  if (!recovered) throw new Error("escrow entry did not decrypt");

  return recovered;
}

const ESCROW_AAD_V3_PREFIX = "aster.escrow.v3\0";
const BOUND_ESCROW_KEY_PREFIX = "v3:";

export function escrow_aad_v3(dedupe_key: string): Uint8Array {
  return new TextEncoder().encode(ESCROW_AAD_V3_PREFIX + dedupe_key);
}

export function bound_escrow_key(dedupe_key: string): string {
  return BOUND_ESCROW_KEY_PREFIX + dedupe_key;
}

interface BoundEscrowPayload {
  retired_key?: boolean;
  sender: string;
  conversation_id: string;
  plaintext: string;
  unconfirmed_sender: boolean;
  downgraded: boolean;
  account_unbound: boolean;
  sender_identity_key?: string;
  opening_gap?: boolean;
  sent_at?: number;
  server_sent_at?: number;
}

export interface EscrowedPlaintext {
  plaintext: string;
  verified: boolean;
  unconfirmed_sender: boolean;
  downgraded: boolean;
  account_unbound: boolean;
  sent_at?: number;
  server_sent_at?: number;
}

export interface EscrowOpening {
  sender_identity_key?: string;
  opening_gap?: boolean;
  account_unbound?: boolean;
  account_bound?: boolean;
  sent_at?: number;
  server_sent_at?: number;
}

function escrow_sent_at(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : undefined;
}

function normalize_sender(sender: string): string {
  return sender.trim().toLowerCase();
}

function encode_bound_payload(
  binding: PlaintextBinding,
  plaintext: string,
  unconfirmed_sender: boolean,
  downgraded: boolean,
  opening: EscrowOpening,
): Uint8Array {
  const sent_at = escrow_sent_at(opening.sent_at);
  const server_sent_at =
    sent_at !== undefined ? escrow_sent_at(opening.server_sent_at) : undefined;
  const header = JSON.stringify({
    s: normalize_sender(binding.sender),
    c: binding.conversation_id,
    ...(unconfirmed_sender || downgraded ? { u: 1 } : {}),
    ...(downgraded ? { m: 1 } : {}),
    ...(opening.account_unbound === true ? { a: 1 } : {}),
    ...(opening.account_bound === true ? { b: 1 } : {}),
    ...(sent_at !== undefined ? { t: sent_at } : {}),
    ...(server_sent_at !== undefined ? { r: server_sent_at } : {}),
    ...(opening.sender_identity_key ? { k: opening.sender_identity_key } : {}),
    ...(opening.opening_gap !== undefined
      ? { g: opening.opening_gap ? 1 : 0 }
      : {}),
  });

  return new TextEncoder().encode(`${header}\n${plaintext}`);
}

function decode_bound_payload(bytes: ArrayBuffer): BoundEscrowPayload | null {
  const text = new TextDecoder().decode(bytes);
  const split = text.indexOf("\n");

  if (split < 0) return null;

  try {
    const header = JSON.parse(text.slice(0, split)) as {
      s?: unknown;
      c?: unknown;
      u?: unknown;
      m?: unknown;
      a?: unknown;
      b?: unknown;
      t?: unknown;
      r?: unknown;
      k?: unknown;
      g?: unknown;
    };

    if (typeof header.s !== "string" || typeof header.c !== "string") {
      return null;
    }

    return {
      sender: header.s,
      conversation_id: header.c,
      plaintext: text.slice(split + 1),
      unconfirmed_sender: header.u === 1 || header.m === 1,
      downgraded: header.m === 1,
      account_unbound: header.a === 1 || header.b !== 1,
      ...(typeof header.k === "string"
        ? { sender_identity_key: header.k }
        : {}),
      ...(header.g === 0 || header.g === 1
        ? { opening_gap: header.g === 1 }
        : {}),
      sent_at: escrow_sent_at(header.t),
      server_sent_at:
        escrow_sent_at(header.t) !== undefined
          ? escrow_sent_at(header.r)
          : undefined,
    };
  } catch {
    return null;
  }
}

function payload_matches_binding(
  payload: BoundEscrowPayload,
  binding: PlaintextBinding,
): boolean {
  return (
    payload.sender === normalize_sender(binding.sender) &&
    payload.conversation_id === binding.conversation_id
  );
}

const pending_copies = new Set<string>();
let pending_epoch = -1;

function copy_scope() {
  const owner = get_vault_owner_id();
  const epoch = get_vault_account_epoch();
  const since = account_write_epoch();

  if (pending_epoch !== epoch) {
    pending_copies.clear();
    pending_epoch = epoch;
  }

  function current(): boolean {
    return (
      owner === get_vault_owner_id() &&
      epoch === get_vault_account_epoch() &&
      !account_write_refused(owner, since)
    );
  }

  async function remember(key: string): Promise<void> {
    if (!owner || !current()) throw new EscrowUnavailableError();
    const slot = JSON.stringify([owner, key]);

    pending_copies.add(slot);
    try {
      const name = await scoped_storage_name(ESCROW_COPY_PREFIX, owner, key);

      if (!(await encrypted_has(name))) {
        if (!current()) throw new EscrowUnavailableError();
        await encrypted_set_if_absent(name, true, since);
      }
      if (!current()) throw new EscrowUnavailableError();
      pending_copies.delete(slot);
    } catch {
      throw new EscrowUnavailableError();
    }
  }

  async function allows_older(key: string): Promise<boolean> {
    if (!owner || !current()) return false;
    const slot = JSON.stringify([owner, key]);

    try {
      const name = await scoped_storage_name(ESCROW_COPY_PREFIX, owner, key);

      return (
        !(await encrypted_has(name)) && current() && !pending_copies.has(slot)
      );
    } catch {
      throw new EscrowUnavailableError();
    }
  }

  return { current, remember, allows_older };
}

export interface SavedCopy {
  stored: boolean;
  durable: boolean;
}

const NOT_SAVED: SavedCopy = { stored: false, durable: false };

async function post_escrow_entry(
  escrow_key: CryptoKey,
  row_key: string,
  payload: Uint8Array,
  additional_data: Uint8Array,
): Promise<SavedCopy> {
  const nonce = crypto.getRandomValues(new Uint8Array(12));

  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce, additionalData: additional_data },
    escrow_key,
    payload,
  );

  const response = await api_client.post<{
    durable?: boolean;
    stored_permanently?: boolean;
  }>(`${API_BASE}/plaintext`, {
    message_id: row_key,
    encrypted_plaintext: array_to_base64(new Uint8Array(ciphertext)),
    plaintext_nonce: array_to_base64(nonce),
    durable: true,
  });

  escrow_uploads.set(row_key, (escrow_uploads.get(row_key) ?? 0) + 1);
  escrow_misses.delete(row_key);
  flush_escrow_misses();

  const durable = !response?.error && response?.data?.durable === true;

  return {
    stored: durable || response?.data?.stored_permanently === true,
    durable,
  };
}

async function save_identity_copy(
  dedupe_key: string,
  payload: Uint8Array,
  copies: ReturnType<typeof copy_scope>,
): Promise<void> {
  const current = (await identity_escrow_keys()).find(
    ({ retired }) => !retired,
  );

  if (!current || !copies.current()) return;

  const saved = await post_escrow_entry(
    current.key,
    identity_escrow_row_id(dedupe_key),
    payload,
    identity_escrow_aad(dedupe_key),
  );

  if (saved.stored) await copies.remember(dedupe_key);
}

export async function remove_identity_copy(dedupe_key: string): Promise<void> {
  await api_client.delete(
    `${API_BASE}/plaintext/${encodeURIComponent(identity_escrow_row_id(dedupe_key))}`,
  );
}

export async function upload_to_escrow(
  dedupe_key: string,
  plaintext: string,
  binding: PlaintextBinding,
  unconfirmed_sender = false,
  downgraded = false,
  opening: EscrowOpening = {},
): Promise<boolean> {
  const saved = await save_escrow_copy(
    dedupe_key,
    plaintext,
    binding,
    unconfirmed_sender,
    downgraded,
    opening,
  );

  return saved.durable;
}

export async function save_escrow_copy(
  dedupe_key: string,
  plaintext: string,
  binding: PlaintextBinding,
  unconfirmed_sender: boolean,
  downgraded: boolean,
  opening: EscrowOpening,
): Promise<SavedCopy> {
  if (!dedupe_key || !plaintext) return NOT_SAVED;

  if (new TextEncoder().encode(plaintext).length > MAX_ESCROW_PLAINTEXT_BYTES) {
    return NOT_SAVED;
  }

  if (binding.owner_id !== get_vault_owner_id()) return NOT_SAVED;

  const copies = copy_scope();
  const since = account_write_epoch();

  await wait_for_storage_key();

  const was_ready = is_message_copy_key_ready();
  const escrow_key = was_ready
    ? await escrow_key_from(get_storage_write_key_bytes())
    : null;

  if (was_ready && !escrow_key) return NOT_SAVED;

  const encode_copy = async () => {
    const saved_key = await get_cached_ratchet_sender_key(dedupe_key, binding);
    const saved = await read_cached_opening(dedupe_key, binding);

    return encode_bound_payload(
      binding,
      plaintext,
      unconfirmed_sender,
      downgraded,
      {
        ...(saved_key ? { sender_identity_key: saved_key } : {}),
        ...(saved?.opening_gap !== undefined
          ? { opening_gap: saved.opening_gap }
          : {}),
        ...opening,
      },
    );
  };

  const hold_copy = async (): Promise<SavedCopy> => {
    if (!copies.current()) return NOT_SAVED;
    await hold_escrow_copy(
      dedupe_key,
      { binding, unconfirmed_sender, downgraded, opening },
      since,
    ).catch((caught) =>
      ignore_error("services/crypto/message_escrow:hold_copy", caught),
    );
    await save_identity_copy(dedupe_key, await encode_copy(), copies).catch(
      (caught) =>
        ignore_error("services/crypto/message_escrow:identity_copy", caught),
    );
    request_first_storage_step();
    void send_waiting_escrow_copies();

    return NOT_SAVED;
  };

  if (!escrow_key) return hold_copy();

  const payload = await encode_copy();
  const verifying_key = await get_verifying_escrow_key();

  if (!verifying_key || !is_message_copy_key_ready()) return hold_copy();
  if (!copies.current()) return NOT_SAVED;
  const bound_copy = await post_escrow_entry(
    verifying_key,
    bound_escrow_key(dedupe_key),
    payload,
    escrow_aad_v3(dedupe_key),
  );

  if (bound_copy.stored) await copies.remember(dedupe_key);
  if (!copies.current()) return NOT_SAVED;

  if (
    stored_unbound_policy() === "refuse_unbound" ||
    (await unbound_escrow_writes_retired())
  ) {
    return bound_copy;
  }

  if (!is_message_copy_key_ready()) return hold_copy();
  if (!copies.current()) return NOT_SAVED;
  const unbound_copy = await post_escrow_entry(
    escrow_key,
    dedupe_key,
    new TextEncoder().encode(plaintext),
    escrow_aad_v2(dedupe_key),
  );

  return {
    stored: unbound_copy.stored && bound_copy.stored,
    durable: unbound_copy.durable && bound_copy.durable,
  };
}

async function unbound_escrow_writes_retired(): Promise<boolean> {
  try {
    const { get_account_key_capabilities } =
      await import("@/services/api/account_key");

    return (await get_account_key_capabilities()).bound_escrow_writes === true;
  } catch {
    return false;
  }
}

type EscrowRowLookup =
  | { state: "absent" }
  | { state: "unavailable" }
  | { state: "found"; row: EscrowEntry };

async function lookup_escrow_row(row_key: string): Promise<EscrowRowLookup> {
  if (has_recent_escrow_miss(row_key)) return { state: "absent" };

  const uploads_before = escrow_uploads.get(row_key);
  const response = await api_client.get<EscrowEntry>(
    `${API_BASE}/plaintext/${encodeURIComponent(row_key)}`,
  );

  if (response.code === "NOT_FOUND") {
    if (escrow_uploads.get(row_key) !== uploads_before) {
      return { state: "unavailable" };
    }

    if (!row_key.startsWith(IDENTITY_ESCROW_KEY_PREFIX)) {
      record_escrow_miss(row_key);
    }

    return { state: "absent" };
  }

  if (response.error || !response.data) return { state: "unavailable" };

  escrow_misses.delete(row_key);
  flush_escrow_misses();

  return { state: "found", row: response.data };
}

async function get_escrow_row(row_key: string): Promise<EscrowEntry | null> {
  const lookup = await lookup_escrow_row(row_key);

  return lookup.state === "found" ? lookup.row : null;
}

async function open_bound_row(
  escrow_key: CryptoKey,
  row: EscrowEntry,
  additional_data: Uint8Array,
): Promise<BoundEscrowPayload | null> {
  try {
    const ciphertext = base64_to_array(row.encrypted_plaintext);
    const nonce = base64_to_array(row.plaintext_nonce);
    const opened = await open_escrow(
      escrow_key,
      ciphertext,
      nonce,
      additional_data,
    );

    return opened ? decode_bound_payload(opened) : null;
  } catch {
    return null;
  }
}

async function open_identity_row(
  keys: IdentityEscrowKey[],
  row: EscrowEntry,
  dedupe_key: string,
): Promise<BoundEscrowPayload | null> {
  for (const { key, retired } of keys) {
    const payload = await open_bound_row(
      key,
      row,
      identity_escrow_aad(dedupe_key),
    );

    if (payload) return retired ? { ...payload, retired_key: true } : payload;
  }

  return null;
}

export class EscrowUnavailableError extends Error {
  constructor() {
    super("escrow lookup unavailable");
    this.name = "EscrowUnavailableError";
    note_transient_failure();
  }
}

type BoundEscrowLookup =
  | { state: "absent" }
  | { state: "unavailable" }
  | { state: "refused" }
  | { state: "opened"; payload: BoundEscrowPayload };

async function lookup_escrow_row_with_retry(
  row_key: string,
): Promise<EscrowRowLookup> {
  const first = await lookup_escrow_row(row_key);

  return first.state === "unavailable" ? lookup_escrow_row(row_key) : first;
}

async function lookup_identity_escrow(
  dedupe_key: string,
): Promise<BoundEscrowLookup> {
  const keys = await identity_escrow_keys();

  if (keys.length === 0) return { state: "absent" };

  const lookup = await lookup_escrow_row_with_retry(
    identity_escrow_row_id(dedupe_key),
  );

  if (lookup.state === "absent") return { state: "absent" };
  if (lookup.state === "unavailable") return { state: "unavailable" };

  const payload = await open_identity_row(keys, lookup.row, dedupe_key);

  return payload ? { state: "opened", payload } : { state: "refused" };
}

async function lookup_bound_escrow(
  escrow_key: CryptoKey | null,
  dedupe_key: string,
): Promise<BoundEscrowLookup> {
  if (!escrow_key) return lookup_identity_escrow(dedupe_key);

  const lookup = await lookup_escrow_row_with_retry(
    bound_escrow_key(dedupe_key),
  );

  if (lookup.state === "absent") return lookup_identity_escrow(dedupe_key);
  if (lookup.state === "unavailable") return { state: "unavailable" };

  const payload = await open_bound_row(
    escrow_key,
    lookup.row,
    escrow_aad_v3(dedupe_key),
  );

  return payload ? { state: "opened", payload } : { state: "refused" };
}

async function claimed_by_other_sender(
  dedupe_key: string,
  binding: PlaintextBinding,
): Promise<boolean> {
  return is_cached_plaintext_foreign(dedupe_key, binding).catch(() => true);
}

async function adopt_bound_payload(
  dedupe_key: string,
  bound: BoundEscrowPayload,
  binding: PlaintextBinding,
): Promise<void> {
  if (bound.unconfirmed_sender) {
    mark_unconfirmed_sender_plaintext(bound.plaintext, dedupe_key);
  }

  if (bound.downgraded) {
    mark_downgraded_plaintext(bound.plaintext, dedupe_key);
  }

  await set_cached_ratchet_plaintext(
    dedupe_key,
    bound.plaintext,
    bound.retired_key === true,
    binding,
    bound.unconfirmed_sender,
    bound.sender_identity_key,
    {
      downgraded: bound.downgraded,
      account_unbound: bound.account_unbound,
      opening_gap: bound.opening_gap,
      sent_at: bound.sent_at,
      server_sent_at: bound.server_sent_at,
    },
  );
}

export async function fetch_verified_from_escrow(
  dedupe_key: string,
  binding: PlaintextBinding,
): Promise<string | null> {
  if (!dedupe_key) return null;

  const copies = copy_scope();

  if (await claimed_by_other_sender(dedupe_key, binding)) return null;

  const verifying_key = await get_verifying_escrow_key();

  const lookup = await lookup_bound_escrow(verifying_key, dedupe_key);

  if (lookup.state === "unavailable") throw new EscrowUnavailableError();
  if (lookup.state !== "opened") return null;

  const bound = lookup.payload;

  if (bound.retired_key || !payload_matches_binding(bound, binding)) {
    return null;
  }

  await copies.remember(dedupe_key);
  await adopt_bound_payload(dedupe_key, bound, binding);

  return bound.plaintext;
}

export async function fetch_from_escrow(
  dedupe_key: string,
  binding: PlaintextBinding,
): Promise<EscrowedPlaintext | null> {
  if (!dedupe_key) return null;

  const copies = copy_scope();

  if (await claimed_by_other_sender(dedupe_key, binding)) return null;

  const escrow_key = await get_escrow_key();

  if (!escrow_key) return null;

  const verifying_key = await get_verifying_escrow_key();
  const lookup = await lookup_bound_escrow(verifying_key, dedupe_key);

  if (lookup.state === "unavailable") throw new EscrowUnavailableError();
  if (lookup.state === "refused") return null;

  if (lookup.state === "opened") {
    const bound = lookup.payload;

    if (!payload_matches_binding(bound, binding)) return null;

    if (!bound.retired_key) await copies.remember(dedupe_key);
    await adopt_bound_payload(dedupe_key, bound, binding);

    return {
      plaintext: bound.plaintext,
      verified: !bound.retired_key,
      unconfirmed_sender: bound.unconfirmed_sender,
      downgraded: bound.downgraded,
      account_unbound: bound.account_unbound,
      sent_at: bound.sent_at,
      server_sent_at: bound.server_sent_at,
    };
  }

  if (!(await copies.allows_older(dedupe_key))) return null;

  const row = await get_escrow_row(dedupe_key);

  if (!row) return null;

  try {
    const plaintext_bytes = await decrypt_escrow_payload(
      escrow_key,
      base64_to_array(row.encrypted_plaintext),
      base64_to_array(row.plaintext_nonce),
      dedupe_key,
      verifying_key !== null,
    );

    if (!(await copies.allows_older(dedupe_key))) return null;
    const plaintext = new TextDecoder().decode(plaintext_bytes);

    await set_cached_ratchet_plaintext(dedupe_key, plaintext, true, binding);

    return {
      plaintext,
      verified: false,
      unconfirmed_sender: false,
      downgraded: false,
      account_unbound: true,
    };
  } catch {
    return null;
  }
}

async function open_listed_row(
  entry: EscrowEntry,
  escrow_key: CryptoKey | null,
  identity_keys: IdentityEscrowKey[],
): Promise<{ dedupe_key: string; payload: BoundEscrowPayload } | null> {
  if (escrow_key && entry.message_id.startsWith(BOUND_ESCROW_KEY_PREFIX)) {
    const dedupe_key = entry.message_id.slice(BOUND_ESCROW_KEY_PREFIX.length);
    const payload = dedupe_key
      ? await open_bound_row(escrow_key, entry, escrow_aad_v3(dedupe_key))
      : null;

    return payload ? { dedupe_key, payload } : null;
  }

  if (entry.message_id.startsWith(IDENTITY_ESCROW_KEY_PREFIX)) {
    const dedupe_key = entry.message_id.slice(
      IDENTITY_ESCROW_KEY_PREFIX.length,
    );
    const payload = dedupe_key
      ? await open_identity_row(identity_keys, entry, dedupe_key)
      : null;

    return payload ? { dedupe_key, payload } : null;
  }

  return null;
}

export async function sync_escrow_to_cache(): Promise<void> {
  const copies = copy_scope();
  const owner_id = get_vault_owner_id();
  const escrow_key = await get_verifying_escrow_key();
  const identity_keys = await identity_escrow_keys();

  if (!escrow_key && identity_keys.length === 0) return;

  const response = await api_client.get<EscrowEntry[]>(
    `${API_BASE}/plaintexts`,
  );

  if (response.error || !response.data) return;

  const bound_rows = new Set(response.data.map((entry) => entry.message_id));

  for (const entry of response.data) {
    if (
      entry.message_id.startsWith(IDENTITY_ESCROW_KEY_PREFIX) &&
      bound_rows.has(
        bound_escrow_key(
          entry.message_id.slice(IDENTITY_ESCROW_KEY_PREFIX.length),
        ),
      )
    ) {
      continue;
    }

    const opened = await open_listed_row(entry, escrow_key, identity_keys);

    if (!opened) continue;
    const { dedupe_key, payload } = opened;

    if (!payload.retired_key) await copies.remember(dedupe_key);

    await set_cached_ratchet_plaintext(
      dedupe_key,
      payload.plaintext,
      payload.retired_key === true,
      {
        sender: payload.sender,
        conversation_id: payload.conversation_id,
        owner_id,
      },
      payload.unconfirmed_sender,
      payload.sender_identity_key,
      {
        downgraded: payload.downgraded,
        account_unbound: payload.account_unbound,
        opening_gap: payload.opening_gap,
        sent_at: payload.sent_at,
        server_sent_at: payload.server_sent_at,
      },
    );
  }
}
