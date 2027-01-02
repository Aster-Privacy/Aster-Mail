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
  describe_pin_contact,
  dotted_spellings,
  names_exact_contact,
  resolve_pin_contact,
  type PeerKind,
  type PinContact,
} from "./pin_identity";
import {
  EXTERNAL_ROUTE_PREFIX,
  PIN_SPELLINGS_PREFIX,
  StorageNamesUnavailableError,
  canonical_storage_name,
  forget_stored_names,
  legacy_opaque_names,
  legacy_opaque_starts,
  plain_rest_of,
  readable_earlier_ids,
  stored_names,
  stored_read,
  stored_remove,
  stored_replace_unopenable,
  stored_write,
} from "./storage_key_names";
import { read_earlier_ids } from "./earlier_account_ids";
import { get_derived_encryption_key } from "./memory_key_store";

import { zero_uint8_array } from "@/services/crypto/secure_memory";

export type ContactRead<T> =
  | { state: "found"; value: T; conflict: boolean }
  | { state: "absent" }
  | { state: "unreadable"; shared?: true; kept?: T }
  | { state: "unknown" };

export function is_shared_unreadable(
  read: ContactRead<unknown> | null,
): boolean {
  return read?.state === "unreadable" && read.shared === true;
}

export interface ContactSlot {
  contact: PinContact;
  uid: string | null;
  storage_key: CryptoKey;
}

const DOTTED_SPELLING_LIMIT = 2048;
const OPAQUE_TAIL = /^[A-Za-z0-9_-]{43}$/;
const LOCK_PREFIX = "aster_contact_lock_";
const REVIEWED_PREFIX = PIN_SPELLINGS_PREFIX;

let dotted_matches = new WeakMap<Set<string>, Map<string, string[]>>();
const contact_chains = new Map<string, Promise<void>>();

export function reset_contact_entry_state(): void {
  dotted_matches = new WeakMap();
}

async function contact_storage_key(): Promise<CryptoKey> {
  const key_bytes = get_derived_encryption_key();

  if (!key_bytes) {
    throw new Error("contact storage key unavailable");
  }

  const crypto_key = await crypto.subtle.importKey(
    "raw",
    key_bytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  zero_uint8_array(key_bytes);

  return crypto_key;
}

async function current_account_uid(): Promise<string | null> {
  const accounts = await import("@/services/account_manager");
  const uid = await accounts.get_current_account_id();

  if (uid === null && accounts.accounts_storage_unreadable()) {
    throw new StorageNamesUnavailableError();
  }

  return uid;
}

export async function open_contact(raw: string): Promise<ContactSlot | null> {
  const storage_key = await contact_storage_key();
  const uid = await current_account_uid();
  const contact = await resolve_pin_contact(raw);

  return contact ? { contact, uid, storage_key } : null;
}

export async function open_contact_as(
  raw: string,
  kind: PeerKind,
): Promise<ContactSlot> {
  const storage_key = await contact_storage_key();
  const uid = await current_account_uid();

  return { contact: describe_pin_contact(raw, kind), uid, storage_key };
}

async function dotted_names(
  prefix: string,
  slot: ContactSlot,
  stored: Set<string>,
): Promise<string[]> {
  const cache_key = `${slot.uid ?? ""}|${prefix}|${slot.contact.id}`;
  const matches = dotted_matches.get(stored) ?? new Map<string, string[]>();
  let known = matches.get(cache_key);

  dotted_matches.set(stored, matches);

  if (!known) {
    known = [];

    for (const spelling of dotted_spellings(
      slot.contact.id,
      DOTTED_SPELLING_LIMIT,
    )) {
      for (const name of await legacy_opaque_names(
        prefix,
        slot.uid,
        spelling,
        slot.storage_key,
      )) {
        if (stored.has(name)) known.push(name);
      }
    }

    matches.set(cache_key, known);
  }

  return known.filter((name) => stored.has(name));
}

async function survey_legacy(
  prefix: string,
  slot: ContactSlot,
): Promise<string[]> {
  const found = new Set(await survey_account(prefix, slot));
  const earlier_ids = slot.uid ? read_earlier_ids(slot.uid) : [];

  if (earlier_ids.length === 0) return [...found];
  if (prefix === EXTERNAL_ROUTE_PREFIX && earlier_ids.length > 1) {
    return [...found];
  }

  for (const uid of await readable_earlier_ids(slot.uid)) {
    const earlier = { ...slot, uid };
    const name = await canonical_storage_name(prefix, uid, slot.contact.id);

    if ((await stored_names()).has(name)) found.add(name);
    for (const older of await survey_account(prefix, earlier)) found.add(older);
  }

  return [...found];
}

async function survey_account(
  prefix: string,
  slot: ContactSlot,
): Promise<string[]> {
  const stored = await stored_names();
  const starts = await legacy_opaque_starts(prefix, slot.uid, slot.storage_key);
  const found = new Set<string>();
  const opaque: string[] = [];

  for (const name of stored) {
    if (!name.startsWith(prefix)) continue;

    const rest = plain_rest_of(prefix, slot.uid, name);

    if (rest) {
      if (names_exact_contact(rest, slot.contact)) found.add(name);

      continue;
    }

    if (
      starts.some(
        (start) =>
          name.startsWith(start) && OPAQUE_TAIL.test(name.slice(start.length)),
      )
    ) {
      opaque.push(name);
    }
  }

  for (const former of slot.contact.former_ids) {
    const name = await canonical_storage_name(prefix, slot.uid, former);

    if (stored.has(name)) found.add(name);
  }

  if (opaque.length === 0) return [...found];

  for (const spelling of slot.contact.spellings) {
    for (const name of await legacy_opaque_names(
      prefix,
      slot.uid,
      spelling,
      slot.storage_key,
    )) {
      if (stored.has(name)) found.add(name);
    }
  }

  const unclaimed = opaque.some((name) => !found.has(name));

  if (slot.contact.kind === "builtin" && unclaimed) {
    for (const name of await dotted_names(prefix, slot, stored)) {
      found.add(name);
    }
  }

  return [...found];
}

async function reviewed_name(slot: ContactSlot): Promise<string> {
  return canonical_storage_name(REVIEWED_PREFIX, slot.uid, slot.contact.id);
}

export async function mark_contact_reviewed(slot: ContactSlot): Promise<void> {
  await stored_write(
    await reviewed_name(slot),
    { reviewed_at: Date.now() },
    slot.storage_key,
  );
}

function is_shared_legacy(
  prefix: string,
  slot: ContactSlot,
  legacy: string,
): boolean {
  if (!slot.uid) return false;

  return ![slot.uid, ...read_earlier_ids(slot.uid)].some((uid) =>
    legacy.startsWith(`${prefix}${uid}_`),
  );
}

export async function read_contact_entry<T>(
  prefix: string,
  slot: ContactSlot,
  same: (left: T, right: T) => boolean,
  merge: (left: T, right: T) => T = (left) => left,
  fold: (left: T, right: T) => T = (left) => left,
  relisted = false,
): Promise<ContactRead<T>> {
  const name = await canonical_storage_name(prefix, slot.uid, slot.contact.id);
  const current = await stored_read<T>(name, slot.storage_key);

  const legacy_names = await survey_legacy(prefix, slot);
  const values: T[] = current.state === "found" ? [current.value] : [];
  const readable: string[] = [];
  let unreadable = current.state === "unreadable";
  let own_unreadable = unreadable;
  let moved = false;

  for (const legacy of legacy_names) {
    const entry = await stored_read<T>(legacy, slot.storage_key);

    if (entry.state === "unreadable") {
      unreadable = true;
      own_unreadable ||= !is_shared_legacy(prefix, slot, legacy);
    }

    if (entry.state === "found") {
      values.push(entry.value);
      readable.push(legacy);
    }

    if (entry.state === "absent") moved = true;
  }

  if (moved && !relisted) {
    forget_stored_names();

    return read_contact_entry(prefix, slot, same, merge, fold, true);
  }

  if (own_unreadable || (current.state !== "found" && unreadable)) {
    if (values.length > 0) {
      return { state: "unreadable", kept: values.reduce((a, b) => fold(a, b)) };
    }

    return own_unreadable
      ? { state: "unreadable" }
      : { state: "unreadable", shared: true };
  }

  if (values.length === 0) return { state: "absent" };

  const [first, ...rest] = values;

  if (rest.some((value) => !same(first, value))) {
    const value = rest.reduce((kept, other) => fold(kept, other), first);

    return { state: "found", value, conflict: true };
  }

  if (readable.length === 0) {
    return { state: "found", value: first, conflict: false };
  }

  const merged = rest.reduce((settled, value) => merge(settled, value), first);

  await stored_write(name, merged, slot.storage_key);

  for (const legacy of readable) {
    await stored_remove(legacy);
  }

  return { state: "found", value: merged, conflict: false };
}

async function remove_legacy(prefix: string, slot: ContactSlot): Promise<void> {
  for (const legacy of await survey_legacy(prefix, slot)) {
    if (is_shared_legacy(prefix, slot, legacy)) {
      const entry = await stored_read<unknown>(legacy, slot.storage_key);

      if (entry.state === "unreadable") continue;
    }

    await stored_remove(legacy);
  }
}

export async function write_contact_entry(
  prefix: string,
  slot: ContactSlot,
  value: unknown,
): Promise<void> {
  await stored_write(
    await canonical_storage_name(prefix, slot.uid, slot.contact.id),
    value,
    slot.storage_key,
  );
  await remove_legacy(prefix, slot);
}

export async function replace_unopenable_contact_entry(
  prefix: string,
  slot: ContactSlot,
  value: unknown,
  still_allowed: () => boolean,
): Promise<boolean> {
  return stored_replace_unopenable(
    await canonical_storage_name(prefix, slot.uid, slot.contact.id),
    value,
    still_allowed,
  );
}

export async function replace_unopenable_contact_entries(
  prefix: string,
  slot: ContactSlot,
  value: unknown,
  still_allowed: () => boolean,
): Promise<boolean> {
  const older_names = await survey_legacy(prefix, slot);
  const own_names = new Set([
    await canonical_storage_name(prefix, slot.uid, slot.contact.id),
    ...older_names.filter((name) => !is_shared_legacy(prefix, slot, name)),
  ]);
  let replaced = false;

  for (const name of own_names) {
    const { state } = await stored_read(name, slot.storage_key);

    if (state !== "unreadable") continue;
    if (!(await stored_replace_unopenable(name, value, still_allowed))) {
      return false;
    }

    replaced = true;
  }

  return replaced || value === null;
}

export async function create_contact_entry(
  prefix: string,
  slot: ContactSlot,
  value: unknown,
): Promise<boolean> {
  return stored_write(
    await canonical_storage_name(prefix, slot.uid, slot.contact.id),
    value,
    slot.storage_key,
    { if_absent: true },
  );
}

export async function delete_contact_entry(
  prefix: string,
  slot: ContactSlot,
): Promise<void> {
  await stored_remove(
    await canonical_storage_name(prefix, slot.uid, slot.contact.id),
  );
  await remove_legacy(prefix, slot);
}

function cross_tab_locks(): LockManager | null {
  try {
    if (typeof navigator === "undefined") return null;

    const manager = navigator.locks;

    return typeof manager?.request === "function" ? manager : null;
  } catch {
    return null;
  }
}

export async function with_contact_lock<T>(
  slot: ContactSlot,
  task: () => Promise<T>,
): Promise<T> {
  const lock_name = await canonical_storage_name(
    LOCK_PREFIX,
    slot.uid,
    slot.contact.id,
  );
  const manager = cross_tab_locks();
  const guarded = (): Promise<T> =>
    manager ? (manager.request(lock_name, task) as Promise<T>) : task();
  const previous = contact_chains.get(lock_name) ?? Promise.resolve();
  const next = previous.then(guarded, guarded);
  const settled = next.then(
    () => undefined,
    () => undefined,
  );

  contact_chains.set(lock_name, settled);
  void settled.then(() => {
    if (contact_chains.get(lock_name) === settled) {
      contact_chains.delete(lock_name);
    }
  });

  return next;
}
