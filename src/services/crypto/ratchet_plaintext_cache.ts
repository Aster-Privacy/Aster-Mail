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
import { encrypted_delete_where } from "./encrypted_storage";
import {
  get_derived_encryption_key,
  has_vault_in_memory,
} from "./memory_key_store";

import {
  mark_downgraded_plaintext,
  mark_unauthenticated_plaintext,
  mark_unconfirmed_sender_plaintext,
} from "./ratchet_verification_status";
import {
  RATCHET_PLAINTEXT_PREFIX,
  delete_scoped_entries,
  scoped_delete,
  scoped_get,
  scoped_set,
} from "./storage_key_names";

import { zero_uint8_array } from "@/services/crypto/secure_memory";

const REFRESH_AFTER_MS = 24 * 60 * 60 * 1000;
const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;

interface CachedPlaintext {
  plaintext: string;
  stored_at: number;
  unauthenticated?: boolean;
  unconfirmed_sender?: boolean;
  sender_identity_key?: string;
  sender?: string;
  conversation_id?: string;
  delivery?: string;
  downgraded?: boolean;
  account_unbound?: boolean;
  sent_at?: number;
  server_sent_at?: number;
}

export interface CachedOpening {
  downgraded?: boolean;
  account_unbound?: boolean;
  sent_at?: number;
  server_sent_at?: number;
}

export interface CachedOpeningState {
  downgraded: boolean;
  account_unbound: boolean;
  sent_at: number | undefined;
  server_sent_at: number | undefined;
}

function valid_sent_at(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : undefined;
}

function opening_fields(opening: CachedOpening): CachedOpening {
  const sent_at = valid_sent_at(opening.sent_at);
  const server_sent_at =
    sent_at !== undefined ? valid_sent_at(opening.server_sent_at) : undefined;

  return {
    ...(opening.downgraded ? { downgraded: true } : {}),
    ...(opening.account_unbound ? { account_unbound: true } : {}),
    ...(sent_at !== undefined ? { sent_at } : {}),
    ...(server_sent_at !== undefined ? { server_sent_at } : {}),
  };
}

export interface PlaintextBinding {
  sender: string;
  conversation_id: string;
  delivery?: string;
}

function normalize_binding(binding: PlaintextBinding): PlaintextBinding {
  return {
    sender: binding.sender.trim().toLowerCase(),
    conversation_id: binding.conversation_id,
  };
}

function is_foreign_entry(
  entry: CachedPlaintext,
  binding: PlaintextBinding | undefined,
): boolean {
  if (typeof entry.sender !== "string") return false;
  if (!binding) return true;

  const bound = normalize_binding(binding);

  if (entry.sender !== bound.sender) return true;

  return (
    typeof entry.conversation_id === "string" &&
    !!bound.conversation_id &&
    entry.conversation_id !== bound.conversation_id
  );
}

function is_authenticated_entry(entry: CachedPlaintext): boolean {
  return !entry.unauthenticated && typeof entry.sender === "string";
}

function is_unverified_entry(entry: CachedPlaintext): boolean {
  return entry.unauthenticated === true || typeof entry.sender !== "string";
}

function valid_stamp(value: unknown, now: number): number | undefined {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    value > 0 &&
    value <= now
    ? value
    : undefined;
}

function entry_since(entry: CachedPlaintext, now: number): number | undefined {
  const stored = valid_stamp(entry.stored_at, now);

  if (!is_unverified_entry(entry)) return stored;

  const seen = valid_stamp(entry.sent_at, now);

  if (stored === undefined) return seen;

  return seen === undefined ? stored : Math.min(stored, seen);
}

function is_expired_entry(entry: CachedPlaintext, now: number): boolean {
  const since = entry_since(entry, now);

  return since !== undefined && now - since > RETENTION_MS;
}

function is_other_delivery(
  entry: CachedPlaintext,
  binding: PlaintextBinding | undefined,
): boolean {
  return (
    typeof entry.delivery === "string" &&
    typeof binding?.delivery === "string" &&
    entry.delivery !== binding.delivery
  );
}

function build_entry(
  plaintext: string,
  unauthenticated: boolean,
  binding: PlaintextBinding | undefined,
  unconfirmed_sender: boolean,
  sender_identity_key: string | undefined,
  opening: CachedOpening = {},
  delivery?: string,
): CachedPlaintext {
  const bound = binding ? normalize_binding(binding) : null;

  return {
    plaintext,
    stored_at: Date.now(),
    ...(unauthenticated ? { unauthenticated: true } : {}),
    ...(unconfirmed_sender || opening.downgraded
      ? { unconfirmed_sender: true }
      : {}),
    ...opening_fields(opening),
    ...(sender_identity_key && !unauthenticated ? { sender_identity_key } : {}),
    ...(delivery && !unauthenticated ? { delivery } : {}),
    ...(bound
      ? {
          sender: bound.sender,
          conversation_id: bound.conversation_id,
        }
      : {}),
  };
}

interface CacheScope {
  uid: string | null;
}

async function current_cache_scope(): Promise<CacheScope | null> {
  try {
    const { get_current_account_id, accounts_storage_unreadable } =
      await import("@/services/account_manager");
    const uid = await get_current_account_id();

    if (uid === null && accounts_storage_unreadable()) return null;

    return { uid };
  } catch {
    return null;
  }
}

async function get_cache_key(): Promise<CryptoKey | null> {
  if (!has_vault_in_memory()) return null;

  const raw = get_derived_encryption_key();

  if (!raw) return null;

  const key = await crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  zero_uint8_array(raw);

  return key;
}

interface FoundEntry {
  entry: CachedPlaintext;
  key: CryptoKey;
  scope: CacheScope;
}

async function read_entry(message_id: string): Promise<FoundEntry | null> {
  const key = await get_cache_key();

  if (!key) return null;

  const scope = await current_cache_scope();

  if (!scope) return null;

  const entry = await scoped_get<CachedPlaintext>(
    RATCHET_PLAINTEXT_PREFIX,
    scope.uid,
    message_id,
    key,
    { include_unscoped: false },
  );

  return entry ? { entry, key, scope } : null;
}

export async function is_cached_plaintext_foreign(
  message_id: string,
  binding: PlaintextBinding,
): Promise<boolean> {
  if (!message_id) return false;
  try {
    const found = await read_entry(message_id);

    return found
      ? is_foreign_entry(found.entry, binding) && !found.entry.unauthenticated
      : false;
  } catch {
    return true;
  }
}

export interface CachedPlaintextRead {
  skip_unverified?: boolean;
}

export async function get_cached_ratchet_plaintext(
  message_id: string,
  binding?: PlaintextBinding,
  read: CachedPlaintextRead = {},
): Promise<string | null> {
  if (!message_id) return null;
  try {
    const found = await read_entry(message_id);

    if (!found) return null;

    const { entry, key, scope } = found;
    const now = Date.now();
    const since = entry_since(entry, now);

    if (is_expired_entry(entry, now)) {
      await scoped_delete(RATCHET_PLAINTEXT_PREFIX, scope.uid, message_id);

      return null;
    }

    if (is_foreign_entry(entry, binding)) return null;
    if (is_other_delivery(entry, binding)) return null;
    if (read.skip_unverified && is_unverified_entry(entry)) return null;

    const stale =
      since !== undefined &&
      now - since > REFRESH_AFTER_MS &&
      !is_unverified_entry(entry);

    if (since === undefined || stale) {
      const refreshed: CachedPlaintext = { ...entry, stored_at: now };

      await scoped_set(
        RATCHET_PLAINTEXT_PREFIX,
        scope.uid,
        message_id,
        refreshed,
        key,
      );
    }

    if (is_unverified_entry(entry)) {
      mark_unauthenticated_plaintext(entry.plaintext, message_id);
    }

    if (entry.unconfirmed_sender) {
      mark_unconfirmed_sender_plaintext(entry.plaintext, message_id);
    }

    if (entry.downgraded) {
      mark_downgraded_plaintext(entry.plaintext, message_id);
    }

    return entry.plaintext;
  } catch {
    return null;
  }
}

export async function get_authenticated_ratchet_plaintext(
  message_id: string,
  binding?: PlaintextBinding,
): Promise<string | null> {
  if (!message_id || !binding) return null;

  const found = await read_entry(message_id).catch(() => null);

  if (
    !found ||
    !is_authenticated_entry(found.entry) ||
    is_foreign_entry(found.entry, binding)
  ) {
    return null;
  }

  return get_cached_ratchet_plaintext(message_id, {
    sender: binding.sender,
    conversation_id: binding.conversation_id,
  });
}

export async function get_cached_ratchet_sender_key(
  message_id: string,
  binding?: PlaintextBinding,
): Promise<string | null> {
  if (!message_id) return null;
  try {
    const found = await read_entry(message_id);

    if (!found || is_foreign_entry(found.entry, binding)) return null;
    if (is_expired_entry(found.entry, Date.now())) return null;

    return found.entry.sender_identity_key ?? null;
  } catch {
    return null;
  }
}

export async function get_cached_ratchet_delivery(
  message_id: string,
  binding?: PlaintextBinding,
): Promise<string | null> {
  if (!message_id) return null;
  try {
    const found = await read_entry(message_id);

    if (!found || is_foreign_entry(found.entry, binding)) return null;
    if (is_expired_entry(found.entry, Date.now())) return null;
    if (found.entry.unauthenticated) return null;

    return found.entry.delivery ?? null;
  } catch {
    return null;
  }
}

export async function set_cached_ratchet_plaintext(
  message_id: string,
  plaintext: string,
  unauthenticated = false,
  binding?: PlaintextBinding,
  unconfirmed_sender = false,
  sender_identity_key?: string,
  opening: CachedOpening = {},
): Promise<void> {
  if (!message_id) return;
  try {
    const key = await get_cache_key();

    if (!key) return;

    const scope = await current_cache_scope();

    if (!scope) return;

    const existing = await scoped_get<CachedPlaintext>(
      RATCHET_PLAINTEXT_PREFIX,
      scope.uid,
      message_id,
      key,
      { include_unscoped: false },
    );

    if (
      existing &&
      is_foreign_entry(existing, binding) &&
      (unauthenticated || !existing.unauthenticated || !binding)
    ) {
      return;
    }

    const own =
      existing && !is_foreign_entry(existing, binding) ? existing : null;

    if (unauthenticated && own && is_authenticated_entry(own)) return;

    const kept: CachedOpening = own
      ? {
          downgraded: opening.downgraded || own.downgraded === true,
          account_unbound:
            opening.account_unbound || own.account_unbound === true,
          ...(valid_sent_at(own.sent_at) !== undefined
            ? {
                sent_at: own.sent_at,
                server_sent_at: own.server_sent_at,
              }
            : {
                sent_at: opening.sent_at,
                server_sent_at: opening.server_sent_at,
              }),
        }
      : opening;
    const delivery = binding?.delivery ?? own?.delivery;
    const entry = build_entry(
      plaintext,
      unauthenticated,
      binding,
      unconfirmed_sender,
      sender_identity_key ?? own?.sender_identity_key,
      kept,
      delivery,
    );

    if (unauthenticated && own && is_unverified_entry(own)) {
      entry.stored_at = entry_since(own, entry.stored_at) ?? entry.stored_at;
    }

    await scoped_set(
      RATCHET_PLAINTEXT_PREFIX,
      scope.uid,
      message_id,
      entry,
      key,
    );
  } catch {
    /* best-effort */
  }
}

export async function read_cached_opening(
  message_id: string,
  binding: PlaintextBinding,
): Promise<CachedOpeningState | null> {
  if (!message_id) return null;
  try {
    const found = await read_entry(message_id);

    if (!found || is_foreign_entry(found.entry, binding)) return null;

    return {
      downgraded: found.entry.downgraded === true,
      account_unbound: found.entry.account_unbound === true,
      sent_at: valid_sent_at(found.entry.sent_at),
      server_sent_at:
        valid_sent_at(found.entry.sent_at) !== undefined
          ? valid_sent_at(found.entry.server_sent_at)
          : undefined,
    };
  } catch {
    return null;
  }
}

export async function mark_cached_downgraded(
  message_id: string,
  binding: PlaintextBinding,
): Promise<void> {
  if (!message_id) return;
  try {
    const found = await read_entry(message_id);

    if (!found || is_foreign_entry(found.entry, binding)) return;

    mark_downgraded_plaintext(found.entry.plaintext, message_id);

    if (found.entry.downgraded) return;

    await scoped_set(
      RATCHET_PLAINTEXT_PREFIX,
      found.scope.uid,
      message_id,
      { ...found.entry, downgraded: true, unconfirmed_sender: true },
      found.key,
    );
  } catch {
    return;
  }
}

export async function clear_plaintext_cache(): Promise<void> {
  try {
    await encrypted_delete_where((key) =>
      key.startsWith(RATCHET_PLAINTEXT_PREFIX),
    );
  } catch {
    /* best-effort */
  }
}

export async function clear_account_plaintext_cache(
  account_id: string,
): Promise<void> {
  try {
    await delete_scoped_entries(RATCHET_PLAINTEXT_PREFIX, account_id);
  } catch {
    /* best-effort */
  }
}
