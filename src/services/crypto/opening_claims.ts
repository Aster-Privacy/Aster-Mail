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
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

import {
  bootstrap_seen_scope,
  bootstrap_seen_scope_keys,
  decrypt_scope_write_refused,
  decrypt_write_ticket,
  type DecryptWriteTicket,
} from "./bootstrap_seen_local";
import { note_decrypt_scope_owner } from "./decrypt_scope_owners";
import { get_vault_from_memory } from "./memory_key_store";

const MAX_UNDECIDED_OPENINGS = 2048;
const UNDECIDED_CLAIMS = new Set(["unknown", "disputed", "replayed"]);
const LEGACY_STORE_KEY = "astermail_undecided_openings";
const DIGEST_PATTERN = /^[0-9a-f]{32}$/;
const undecided = new Map<string, string>();
let loaded_key: string | null | undefined;

function digest(label: string): string {
  return bytesToHex(sha256(new TextEncoder().encode(label)).slice(0, 16));
}

function opening_digest(message_key: string): string {
  return digest(`undecided_opening:${message_key}`);
}

function current_store_key(): string | null {
  try {
    const scope = bootstrap_seen_scope(get_vault_from_memory());

    if (!scope) return null;

    note_decrypt_scope_owner(scope);

    return bootstrap_seen_scope_keys(scope).undecided;
  } catch {
    return null;
  }
}

function read_entry(value: unknown): [string, string] | null {
  if (typeof value === "string") {
    return DIGEST_PATTERN.test(value) ? [value, value] : null;
  }

  if (!Array.isArray(value) || value.length !== 2) return null;

  const [item, group] = value as unknown[];

  return typeof item === "string" &&
    typeof group === "string" &&
    DIGEST_PATTERN.test(item) &&
    DIGEST_PATTERN.test(group)
    ? [item, group]
    : null;
}

function read_store(key: string): [string, string][] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");

    if (!Array.isArray(stored)) return [];

    return stored
      .map(read_entry)
      .filter((entry): entry is [string, string] => entry !== null);
  } catch {
    return [];
  }
}

function evict_one(): void {
  const counts = new Map<string, number>();
  let crowded: string | null = null;

  for (const group of undecided.values()) {
    const count = (counts.get(group) ?? 0) + 1;

    counts.set(group, count);

    if (crowded === null || count > (counts.get(crowded) ?? 0)) {
      crowded = group;
    }
  }

  let first = true;
  let oldest: string | null = null;

  for (const [item, group] of undecided) {
    oldest ??= item;

    if (group !== crowded || (counts.get(crowded) ?? 0) < 2) continue;
    if (first) {
      first = false;
      continue;
    }

    undecided.delete(item);

    return;
  }

  if (oldest !== null) undecided.delete(oldest);
}

function absorb(entries: [string, string][]): void {
  for (const [item, group] of entries) {
    if (!undecided.has(item)) undecided.set(item, group);
  }

  while (undecided.size > MAX_UNDECIDED_OPENINGS) evict_one();
}

function load_undecided(): string | null {
  const key = current_store_key();

  if (key === loaded_key) return key;

  undecided.clear();
  loaded_key = key;

  if (key === null) return key;

  const legacy = read_store(LEGACY_STORE_KEY);

  absorb(read_store(key));

  if (legacy.length) {
    absorb(legacy);
    write_store(key, decrypt_write_ticket());
  }

  return key;
}

function write_store(key: string, ticket: DecryptWriteTicket): void {
  if (decrypt_scope_write_refused(ticket)) return;

  try {
    localStorage.setItem(
      key,
      JSON.stringify(
        [...undecided].map(([item, group]) =>
          item === group ? item : [item, group],
        ),
      ),
    );
  } catch {
    return;
  }
}

function merge_into_store(
  key: string,
  ticket: DecryptWriteTicket,
): void {
  const kept = [...undecided];

  undecided.clear();
  absorb(read_store(key));
  absorb(kept);
  write_store(key, ticket);
}

async function save_undecided(
  key: string,
  ticket: DecryptWriteTicket,
): Promise<void> {
  const locks = typeof navigator !== "undefined" ? navigator.locks : undefined;

  if (!locks) {
    merge_into_store(key, ticket);

    return;
  }

  try {
    await locks.request(key, () => {
      if (loaded_key === key) merge_into_store(key, ticket);
    });
  } catch {
    if (loaded_key === key) merge_into_store(key, ticket);
  }
}

export function note_opening_claim(
  message_key: string,
  claim: string | null,
  opening?: string,
): Promise<void> {
  if (!message_key || claim === null || !UNDECIDED_CLAIMS.has(claim)) {
    return Promise.resolve();
  }

  const ticket = decrypt_write_ticket();
  const key = load_undecided();
  const item = opening_digest(message_key);

  if (!undecided.has(item)) {
    undecided.set(
      item,
      opening ? digest(`undecided_opening_group:${opening}`) : item,
    );
  }

  while (undecided.size > MAX_UNDECIDED_OPENINGS) evict_one();

  return key === null ? Promise.resolve() : save_undecided(key, ticket);
}

export function is_undecided_opening(message_key: string): boolean {
  if (!message_key) return false;

  load_undecided();

  return undecided.has(opening_digest(message_key));
}

export function absorb_undecided_store(key: string | null): void {
  if (key === null || key !== load_undecided()) return;

  absorb(read_store(key));
}

export function clear_undecided_openings(): void {
  const key = load_undecided();

  undecided.clear();

  try {
    if (key !== null) localStorage.removeItem(key);
  } catch {
    return;
  }
}

export function clear_all_undecided_openings(): void {
  undecided.clear();
  loaded_key = undefined;

  try {
    const keys: string[] = [];

    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);

      if (key?.startsWith(LEGACY_STORE_KEY)) keys.push(key);
    }

    for (const key of keys) localStorage.removeItem(key);
  } catch {
    return;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) =>
    absorb_undecided_store(event.key),
  );
}
