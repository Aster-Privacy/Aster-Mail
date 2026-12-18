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
import { decrypt_private_key_for_session } from "@/services/crypto/session_secret";
import type { PrivateKey } from "openpgp";

import { compute_hash } from "./key_manager_core";
import { clear_key_id_cache } from "./pgp_key_selection";

import { load_openpgp } from "@/services/crypto/openpgp_loader";

const UNLOCKED_KEY_CACHE_MAX_ENTRIES = 64;
const FAILED_UNLOCK_MAX_ENTRIES = 64;
export const UNLOCKED_KEY_IDLE_TTL_MS = 15 * 60 * 1000;

interface UnlockedKeyEntry {
  key: Promise<PrivateKey>;
  last_used: number;
}

const UNLOCKED_KEY_CACHE = new Map<string, UnlockedKeyEntry>();
const FAILED_UNLOCKS = new Set<string>();

export class unlock_failed_error extends Error {
  constructor() {
    super("private key unlock failed");
    this.name = "unlock_failed_error";
  }
}

async function unlocked_key_cache_id(
  secret_key: string,
  passphrase: string,
): Promise<string> {
  const encoder = new TextEncoder();

  return compute_hash(
    encoder.encode(`${secret_key.length}:${secret_key}\x00${passphrase}`),
  );
}

function drop_idle_keys(now: number): void {
  for (const [id, entry] of UNLOCKED_KEY_CACHE) {
    if (now - entry.last_used >= UNLOCKED_KEY_IDLE_TTL_MS) {
      UNLOCKED_KEY_CACHE.delete(id);
    }
  }
}

function evict_oldest<T>(entries: Map<string, T> | Set<string>, max: number) {
  while (entries.size > max) {
    const oldest = entries.keys().next();

    if (oldest.done) return;
    entries.delete(oldest.value);
  }
}

const IN_FLIGHT_UNLOCKS = new Map<string, Promise<PrivateKey>>();

export function unlock_private_key(
  secret_key: string,
  passphrase: string,
): Promise<PrivateKey> {
  const in_flight_id = `${secret_key.length}:${secret_key}:${passphrase}`;
  const in_flight = IN_FLIGHT_UNLOCKS.get(in_flight_id);

  if (in_flight) return in_flight;

  const pending = resolve_unlocked_key(secret_key, passphrase).finally(() => {
    if (IN_FLIGHT_UNLOCKS.get(in_flight_id) === pending) {
      IN_FLIGHT_UNLOCKS.delete(in_flight_id);
    }
  });

  IN_FLIGHT_UNLOCKS.set(in_flight_id, pending);

  return pending;
}

async function resolve_unlocked_key(
  secret_key: string,
  passphrase: string,
): Promise<PrivateKey> {
  const openpgp = await load_openpgp();
  const cache_id = await unlocked_key_cache_id(secret_key, passphrase);

  if (FAILED_UNLOCKS.has(cache_id)) throw new unlock_failed_error();

  const now = Date.now();

  drop_idle_keys(now);

  const cached = UNLOCKED_KEY_CACHE.get(cache_id);

  if (cached) {
    UNLOCKED_KEY_CACHE.delete(cache_id);
    UNLOCKED_KEY_CACHE.set(cache_id, { key: cached.key, last_used: now });

    return cached.key;
  }

  const pending = openpgp
    .readPrivateKey({ armoredKey: secret_key })
    .then((private_key) =>
      decrypt_private_key_for_session(private_key, passphrase),
    );

  UNLOCKED_KEY_CACHE.set(cache_id, { key: pending, last_used: now });
  evict_oldest(UNLOCKED_KEY_CACHE, UNLOCKED_KEY_CACHE_MAX_ENTRIES);

  try {
    return await pending;
  } catch (error) {
    UNLOCKED_KEY_CACHE.delete(cache_id);
    FAILED_UNLOCKS.add(cache_id);
    evict_oldest(FAILED_UNLOCKS, FAILED_UNLOCK_MAX_ENTRIES);

    throw error;
  }
}

export function clear_unlocked_key_cache(): void {
  UNLOCKED_KEY_CACHE.clear();
  FAILED_UNLOCKS.clear();
  IN_FLIGHT_UNLOCKS.clear();
  clear_key_id_cache();
}
