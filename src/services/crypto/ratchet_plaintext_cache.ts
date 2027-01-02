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
  encrypted_delete,
  encrypted_delete_where,
  encrypted_get,
  encrypted_list_keys,
} from "./encrypted_storage";
import { is_undecided_opening } from "./opening_claims";
import {
  get_derived_encryption_key,
  get_vault_owner_id,
  has_vault_in_memory,
} from "./memory_key_store";
import {
  mark_downgraded_plaintext,
  mark_unauthenticated_plaintext,
  mark_unconfirmed_sender_plaintext,
} from "./ratchet_verification_status";
import {
  same_cached_entry,
  with_plaintext_entry_lock,
} from "./ratchet_plaintext_swap";
import {
  forget_first_seen,
  hold_first_seen,
  is_seen_record,
  read_first_seen,
} from "./ratchet_plaintext_seen";
import {
  RATCHET_PLAINTEXT_PREFIX,
  delete_scoped_entries,
  scoped_delete,
  scoped_get,
  scoped_set,
} from "./storage_key_names";

import { ignore_error } from "@/lib/ignore_error";
import { zero_uint8_array } from "@/services/crypto/secure_memory";

const REFRESH_AFTER_MS = 24 * 60 * 60 * 1000;
export const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const SWAP_ATTEMPTS = 3;

interface CachedPlaintext {
  plaintext: string;
  stored_at: number;
  unauthenticated?: boolean;
  unconfirmed_sender?: boolean;
  sender_identity_key?: string;
  sender?: string;
  conversation_id?: string;
  delivery?: string;
  position?: string;
  downgraded?: boolean;
  account_unbound?: boolean;
  sent_at?: number;
  server_sent_at?: number;
  first_seen?: number;
  claimed?: boolean;
  undecided?: boolean;
  unsettled?: boolean;
  session_bound?: boolean;
  weak_session?: number;
  sender_unchecked?: boolean;
  owner_fingerprint?: string;
  item_id?: string;
  opening_gap?: boolean;
}

function item_id_of(message_id: string): string {
  return message_id.split(":")[0];
}

export interface CachedOpening {
  downgraded?: boolean;
  account_unbound?: boolean;
  sent_at?: number;
  server_sent_at?: number;
  undecided?: boolean;
  unsettled?: boolean;
  session_bound?: boolean;
  weak_session?: number;
  sender_unchecked?: boolean;
  sender_confirmed?: boolean;
  sender_checked?: boolean;
  owner_fingerprint?: string;
  opening_gap?: boolean;
}

export interface CachedOpeningState {
  downgraded: boolean;
  account_unbound: boolean;
  sent_at: number | undefined;
  server_sent_at: number | undefined;
  undecided?: boolean;
  unsettled?: boolean;
  session_bound?: boolean;
  weak_session?: number;
  sender_unchecked?: boolean;
  owner_fingerprint?: string;
  opening_gap?: boolean;
  unconfirmed_sender?: boolean;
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
    ...(opening.undecided ? { undecided: true } : {}),
    ...(opening.unsettled ? { unsettled: true } : {}),
    ...(opening.unsettled && opening.session_bound
      ? { session_bound: true }
      : {}),
    ...(opening.weak_session !== undefined
      ? { weak_session: opening.weak_session }
      : {}),
    ...(opening.sender_unchecked ? { sender_unchecked: true } : {}),
    ...(opening.owner_fingerprint
      ? { owner_fingerprint: opening.owner_fingerprint }
      : {}),
    ...(typeof opening.opening_gap === "boolean"
      ? { opening_gap: opening.opening_gap }
      : {}),
    ...(sent_at !== undefined ? { sent_at } : {}),
    ...(server_sent_at !== undefined ? { server_sent_at } : {}),
  };
}

export interface PlaintextBinding {
  sender: string;
  conversation_id: string;
  delivery?: string;
  position?: string;
  owner_id: string | null;
}

function normalize_binding(
  binding: PlaintextBinding,
): Pick<PlaintextBinding, "sender" | "conversation_id"> {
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
  return (
    entry.unauthenticated === true ||
    entry.claimed === true ||
    typeof entry.sender !== "string"
  );
}

function is_heritable_entry(entry: CachedPlaintext | null): boolean {
  return !!entry && typeof entry.sender === "string" && entry.claimed !== true;
}

function valid_stamp(value: unknown, now: number): number | undefined {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    value > 0 &&
    value <= now
    ? value
    : undefined;
}

function entry_since(
  entry: CachedPlaintext,
  now: number,
  seen?: number,
): number | undefined {
  const stored = valid_stamp(entry.stored_at, now);

  if (!is_unverified_entry(entry)) return stored;

  const stamps = [
    stored,
    valid_stamp(entry.sent_at, now),
    valid_stamp(entry.first_seen, now),
    valid_stamp(seen, now),
  ].filter((stamp): stamp is number => stamp !== undefined);

  return stamps.length > 0 ? Math.min(...stamps) : undefined;
}

function pinned_entry(
  entry: CachedPlaintext,
  since: number | undefined,
  now: number,
): CachedPlaintext {
  if (!is_unverified_entry(entry)) return entry;

  const first = since ?? now;
  const stored = valid_stamp(entry.stored_at, now);

  if (valid_stamp(entry.first_seen, now) === first && stored !== undefined) {
    return entry;
  }

  return { ...entry, stored_at: stored ?? first, first_seen: first };
}

function claimed_entry(
  entry: CachedPlaintext,
  binding: PlaintextBinding | undefined,
): CachedPlaintext {
  if (typeof entry.sender === "string" || !binding) return entry;

  const bound = normalize_binding(binding);
  const claimed: CachedPlaintext = {
    ...entry,
    unauthenticated: true,
    claimed: true,
    sender: bound.sender,
    conversation_id: bound.conversation_id,
  };

  delete claimed.sender_identity_key;
  delete claimed.delivery;
  delete claimed.position;

  return claimed;
}

function is_unusable_entry(
  entry: CachedPlaintext,
  binding: PlaintextBinding | undefined,
): boolean {
  return (
    is_unverified_entry(entry) ||
    is_foreign_entry(entry, binding) ||
    is_expired_entry(entry, Date.now())
  );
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
  position?: string,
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
    ...(position && !unauthenticated ? { position } : {}),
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

  return entry && !is_seen_record(entry) ? { entry, key, scope } : null;
}

async function swap_entry(
  scope: CacheScope,
  key: CryptoKey,
  message_id: string,
  expected: CachedPlaintext | null,
  next: CachedPlaintext | null,
): Promise<boolean> {
  const name = JSON.stringify([scope.uid, message_id]);

  return with_plaintext_entry_lock(name, async () => {
    const live = await scoped_get<CachedPlaintext>(
      RATCHET_PLAINTEXT_PREFIX,
      scope.uid,
      message_id,
      key,
      { include_unscoped: false },
    );

    if (!same_cached_entry(live, expected)) return false;

    if (next) {
      await scoped_set(
        RATCHET_PLAINTEXT_PREFIX,
        scope.uid,
        message_id,
        next,
        key,
      );
    } else {
      await scoped_delete(RATCHET_PLAINTEXT_PREFIX, scope.uid, message_id);
    }

    return true;
  });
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
    const unverified = is_unverified_entry(entry);
    const seen = unverified
      ? await read_first_seen(scope.uid, message_id, key, now)
      : undefined;
    const since = entry_since(entry, now, seen);

    if (since !== undefined && now - since > RETENTION_MS) {
      if (await swap_entry(scope, key, message_id, entry, null)) {
        await forget_first_seen(scope.uid, message_id, key);
      }

      return null;
    }

    const pinned = pinned_entry(entry, since, now);
    const hidden =
      is_foreign_entry(entry, binding) ||
      is_other_delivery(entry, binding) ||
      (read.skip_unverified === true && unverified);
    const stale =
      !unverified && (since === undefined || now - since > REFRESH_AFTER_MS);
    const chosen = hidden
      ? pinned
      : stale
        ? { ...entry, stored_at: now }
        : claimed_entry(pinned, binding);
    const next =
      chosen.item_id === undefined
        ? { ...chosen, item_id: item_id_of(message_id) }
        : chosen;

    if (next !== entry) {
      await swap_entry(scope, key, message_id, entry, next);
    }

    if (unverified && seen !== (since ?? now)) {
      await hold_first_seen(scope.uid, message_id, key, since ?? now);
    }

    if (hidden) return null;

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

  return get_cached_ratchet_plaintext(
    message_id,
    {
      sender: binding.sender,
      conversation_id: binding.conversation_id,
      owner_id: binding.owner_id,
    },
    { skip_unverified: true },
  );
}

export async function get_cached_ratchet_sender_key(
  message_id: string,
  binding?: PlaintextBinding,
): Promise<string | null> {
  if (!message_id) return null;
  try {
    const found = await read_entry(message_id);

    if (!found || is_unusable_entry(found.entry, binding)) return null;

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

    if (!found || is_unusable_entry(found.entry, binding)) return null;

    return found.entry.delivery ?? null;
  } catch {
    return null;
  }
}

export async function get_cached_ratchet_position(
  message_id: string,
  binding?: PlaintextBinding,
): Promise<string | null> {
  if (!message_id) return null;
  try {
    const found = await read_entry(message_id);

    if (!found || is_unusable_entry(found.entry, binding)) return null;

    return found.entry.position ?? null;
  } catch {
    return null;
  }
}

function next_written_entry(
  existing: CachedPlaintext | null,
  plaintext: string,
  unauthenticated: boolean,
  binding: PlaintextBinding | undefined,
  unconfirmed_sender: boolean,
  sender_identity_key: string | undefined,
  opening: CachedOpening,
  seen: number | undefined,
): CachedPlaintext | null {
  if (
    existing &&
    is_foreign_entry(existing, binding) &&
    (unauthenticated || !existing.unauthenticated || !binding)
  ) {
    return null;
  }

  const own =
    existing && !is_foreign_entry(existing, binding) ? existing : null;

  if (unauthenticated && own && is_authenticated_entry(own)) return null;

  const heir = own && is_heritable_entry(own) ? own : null;
  const kept: CachedOpening = heir
    ? {
        downgraded: opening.downgraded || heir.downgraded === true,
        account_unbound:
          opening.account_unbound || heir.account_unbound === true,
        ...(opening.undecided || heir.undecided === true
          ? { undecided: true }
          : {}),
        ...(opening.unsettled ||
        (heir.unsettled === true && !opening.sender_confirmed)
          ? {
              unsettled: true,
              session_bound: opening.unsettled
                ? opening.session_bound
                : heir.session_bound,
            }
          : {}),
        weak_session: heir.weak_session ?? opening.weak_session,
        owner_fingerprint: heir.owner_fingerprint ?? opening.owner_fingerprint,
        opening_gap:
          opening.opening_gap === false || heir.opening_gap === false
            ? false
            : (heir.opening_gap ?? opening.opening_gap),
        sender_unchecked:
          opening.sender_unchecked ||
          (heir.sender_unchecked === true &&
            !opening.sender_confirmed &&
            !opening.sender_checked),
        ...(valid_sent_at(heir.sent_at) !== undefined
          ? { sent_at: heir.sent_at, server_sent_at: heir.server_sent_at }
          : {
              sent_at: opening.sent_at,
              server_sent_at: opening.server_sent_at,
            }),
      }
    : opening;
  const entry = build_entry(
    plaintext,
    unauthenticated,
    binding,
    unconfirmed_sender ||
      (heir?.unconfirmed_sender === true && !opening.sender_confirmed),
    sender_identity_key ?? heir?.sender_identity_key,
    kept,
    binding?.delivery ?? heir?.delivery,
    binding?.position ?? heir?.position,
  );

  if (!is_unverified_entry(entry)) return entry;

  if (own && is_unverified_entry(own)) {
    entry.stored_at =
      entry_since(own, entry.stored_at, seen) ?? entry.stored_at;
  } else if (seen !== undefined && seen < entry.stored_at) {
    entry.stored_at = seen;
  }

  entry.first_seen = entry.stored_at;

  return entry;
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
    const marked: CachedOpening = is_undecided_opening(message_id)
      ? { ...opening, undecided: true }
      : opening;

    if (!scope || (binding && binding.owner_id !== get_vault_owner_id())) {
      return;
    }

    const seen =
      unauthenticated || !binding
        ? await read_first_seen(scope.uid, message_id, key, Date.now())
        : undefined;

    for (let attempt = 0; attempt < SWAP_ATTEMPTS; attempt += 1) {
      const existing =
        (await scoped_get<CachedPlaintext>(
          RATCHET_PLAINTEXT_PREFIX,
          scope.uid,
          message_id,
          key,
          { include_unscoped: false },
        )) ?? null;
      const entry = next_written_entry(
        existing,
        plaintext,
        unauthenticated,
        binding,
        unconfirmed_sender,
        sender_identity_key,
        marked,
        seen,
      );

      if (!entry || is_seen_record(existing)) return;
      entry.item_id = item_id_of(message_id);
      if (!(await swap_entry(scope, key, message_id, existing, entry))) {
        continue;
      }

      if (is_unverified_entry(entry)) {
        await hold_first_seen(
          scope.uid,
          message_id,
          key,
          entry_since(entry, Date.now()) ?? entry.stored_at,
        );
      } else if (existing && is_unverified_entry(existing)) {
        await forget_first_seen(scope.uid, message_id, key);
      }

      return;
    }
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

    const sent_at = is_heritable_entry(found.entry)
      ? valid_sent_at(found.entry.sent_at)
      : undefined;

    return {
      downgraded: found.entry.downgraded === true,
      account_unbound: found.entry.account_unbound === true,
      ...(found.entry.unconfirmed_sender === true
        ? { unconfirmed_sender: true }
        : {}),
      ...(found.entry.undecided === true ? { undecided: true } : {}),
      ...(found.entry.unsettled === true ? { unsettled: true } : {}),
      ...(found.entry.session_bound === true ? { session_bound: true } : {}),
      ...(found.entry.weak_session !== undefined
        ? { weak_session: found.entry.weak_session }
        : {}),
      ...(found.entry.sender_unchecked === true
        ? { sender_unchecked: true }
        : {}),
      ...(is_heritable_entry(found.entry) && found.entry.owner_fingerprint
        ? { owner_fingerprint: found.entry.owner_fingerprint }
        : {}),
      ...(typeof found.entry.opening_gap === "boolean"
        ? { opening_gap: found.entry.opening_gap }
        : {}),
      sent_at,
      server_sent_at:
        sent_at !== undefined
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
    for (let attempt = 0; attempt < SWAP_ATTEMPTS; attempt += 1) {
      const found = await read_entry(message_id);

      if (!found || is_foreign_entry(found.entry, binding)) return;

      mark_downgraded_plaintext(found.entry.plaintext, message_id);

      if (found.entry.downgraded) return;

      const next = {
        ...found.entry,
        downgraded: true,
        unconfirmed_sender: true,
      };

      if (
        await swap_entry(found.scope, found.key, message_id, found.entry, next)
      ) {
        return;
      }
    }
  } catch {
    return;
  }
}

export async function mark_cached_unproven(
  message_id: string,
  binding: PlaintextBinding,
): Promise<void> {
  if (!message_id) return;
  try {
    for (let attempt = 0; attempt < SWAP_ATTEMPTS; attempt += 1) {
      const found = await read_entry(message_id);

      if (!found || is_foreign_entry(found.entry, binding)) return;

      mark_unauthenticated_plaintext(found.entry.plaintext, message_id);

      const next: CachedPlaintext = {
        ...found.entry,
        unauthenticated: true,
        undecided: true,
      };

      delete next.unsettled;
      delete next.session_bound;
      delete next.sender_identity_key;
      delete next.delivery;
      delete next.position;

      if (
        await swap_entry(found.scope, found.key, message_id, found.entry, next)
      ) {
        return;
      }
    }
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

export async function forget_deleted_plaintext(
  item_ids: readonly string[],
): Promise<void> {
  if (item_ids.length === 0) return;
  try {
    const key = await get_cache_key();
    const scope = await current_cache_scope();

    if (!key || !scope?.uid) return;

    const doomed = new Set(item_ids);
    const start = `${RATCHET_PLAINTEXT_PREFIX}${scope.uid}_`;

    for (const name of await encrypted_list_keys()) {
      if (!name.startsWith(start)) continue;

      const entry = await encrypted_get<CachedPlaintext>(name);

      if (entry?.item_id && doomed.has(entry.item_id)) {
        await encrypted_delete(name);
      }
    }
  } catch (caught) {
    ignore_error(
      "services/crypto/ratchet_plaintext_cache:forget_deleted_plaintext",
      caught,
    );
  }
}
