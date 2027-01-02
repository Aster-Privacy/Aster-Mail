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
import type { EncryptedVault, RatchetKeySet } from "./key_manager_core";

import {
  merge_ratchet_key_sets,
  stored_ratchet_key_set,
} from "./key_manager_core";
import { pq_texts_are_held } from "./pq_secret_copies";
import { private_keys_are_held } from "./private_key_copies";

export function current_ratchet_key_set(
  vault: EncryptedVault | null | undefined,
): RatchetKeySet | null {
  if (
    !vault?.ratchet_identity_key ||
    !vault.ratchet_identity_public ||
    !vault.ratchet_signed_prekey ||
    !vault.ratchet_signed_prekey_public
  ) {
    return null;
  }

  return {
    ratchet_identity_key: vault.ratchet_identity_key,
    ratchet_identity_public: vault.ratchet_identity_public,
    ratchet_signed_prekey: vault.ratchet_signed_prekey,
    ratchet_signed_prekey_public: vault.ratchet_signed_prekey_public,
    ratchet_pq_identity_key: vault.ratchet_pq_identity_key,
    ratchet_pq_identity_public: vault.ratchet_pq_identity_public,
    ratchet_pq_identity_seed: vault.ratchet_pq_identity_seed,
  };
}

export function retain_replaced_pq_secret(
  replaced: EncryptedVault,
  next: EncryptedVault,
): RatchetKeySet[] | undefined {
  const held = stored_ratchet_key_set(replaced);
  const previous = next.ratchet_previous_keys;

  if (!held || pq_texts_are_held(held, [next, ...(previous ?? [])])) {
    return previous;
  }

  return merge_ratchet_key_history(current_ratchet_key_set(next), previous, [
    held,
  ]);
}

function key_set_id(set: {
  ratchet_identity_public?: string;
  ratchet_signed_prekey_public?: string;
  ratchet_pq_identity_public?: string;
  ratchet_pq_identity_key?: string;
  ratchet_pq_identity_seed?: string;
}): string {
  return [
    set.ratchet_identity_public ?? "",
    set.ratchet_signed_prekey_public ?? "",
    set.ratchet_pq_identity_public ||
      set.ratchet_pq_identity_key ||
      set.ratchet_pq_identity_seed ||
      "",
  ].join("|");
}

const PQ_SECRET_BYTES = 2400;
const PQ_PUBLIC_OFFSET = 1152;
const PQ_PUBLIC_BYTES = 1184;

function with_pq_public(set: RatchetKeySet): RatchetKeySet {
  if (set.ratchet_pq_identity_public || !set.ratchet_pq_identity_key) {
    return set;
  }

  let secret: string;

  try {
    secret = atob(set.ratchet_pq_identity_key);
  } catch {
    return set;
  }

  if (secret.length !== PQ_SECRET_BYTES) return set;

  return {
    ...set,
    ratchet_pq_identity_public: btoa(
      secret.slice(PQ_PUBLIC_OFFSET, PQ_PUBLIC_OFFSET + PQ_PUBLIC_BYTES),
    ),
  };
}

function holds_pq_secret(set: RatchetKeySet): boolean {
  return Boolean(set.ratchet_pq_identity_key || set.ratchet_pq_identity_seed);
}

function has_prekey(set: RatchetKeySet): boolean {
  return Boolean(set.ratchet_signed_prekey && set.ratchet_signed_prekey_public);
}

export function secrets_are_held(
  set: RatchetKeySet,
  holders: RatchetKeySet[],
): boolean {
  return private_keys_are_held(set, holders) && pq_texts_are_held(set, holders);
}

function without_redundant_sets(
  current: RatchetKeySet | null,
  sets: RatchetKeySet[],
): RatchetKeySet[] {
  const with_prekey = sets.filter(has_prekey);
  const identities = new Set(
    with_prekey.map((set) => set.ratchet_identity_public),
  );
  const held = current ? [current, ...with_prekey] : with_prekey;

  return sets.filter((set) => {
    if (has_prekey(set) || !identities.has(set.ratchet_identity_public)) {
      return true;
    }

    const same_identity = held.filter(
      (other) => other.ratchet_identity_public === set.ratchet_identity_public,
    );

    if (secrets_are_held(set, same_identity)) return false;

    held.push(set);

    return true;
  });
}

function fill_missing_fields(
  kept: RatchetKeySet,
  incoming: RatchetKeySet,
): RatchetKeySet {
  return {
    ratchet_identity_key:
      kept.ratchet_identity_key || incoming.ratchet_identity_key,
    ratchet_identity_public: kept.ratchet_identity_public,
    ratchet_signed_prekey:
      kept.ratchet_signed_prekey || incoming.ratchet_signed_prekey,
    ratchet_signed_prekey_public:
      kept.ratchet_signed_prekey_public ||
      incoming.ratchet_signed_prekey_public,
    ratchet_pq_identity_key:
      kept.ratchet_pq_identity_key || incoming.ratchet_pq_identity_key,
    ratchet_pq_identity_public:
      kept.ratchet_pq_identity_public ?? incoming.ratchet_pq_identity_public,
    ratchet_pq_identity_seed:
      kept.ratchet_pq_identity_seed || incoming.ratchet_pq_identity_seed,
  };
}

export function merge_ratchet_key_history(
  current: RatchetKeySet | null,
  ...groups: Array<RatchetKeySet[] | undefined>
): RatchetKeySet[] {
  const current_id = current ? key_set_id(with_pq_public(current)) : null;
  const sets: { id: string; set: RatchetKeySet }[] = [];

  for (const stored of groups.flatMap((group) => group ?? [])) {
    if (!stored) continue;

    const set = with_pq_public(stored);

    if (!set.ratchet_identity_public && !holds_pq_secret(set)) continue;

    const id = key_set_id(set);

    if (current && id === current_id && secrets_are_held(set, [current])) {
      continue;
    }

    sets.push({ id, set });
  }

  return without_redundant_sets(
    current,
    merge_ratchet_key_sets(sets, fill_missing_fields),
  );
}

export function retain_replaced_ratchet_keys(
  replaced: EncryptedVault,
  next: EncryptedVault,
): RatchetKeySet[] | undefined {
  const replaced_set = current_ratchet_key_set(replaced);
  const merged = merge_ratchet_key_history(
    current_ratchet_key_set(next),
    replaced_set ? [replaced_set] : undefined,
    next.ratchet_previous_keys,
    replaced.ratchet_previous_keys,
  );

  return merged.length ? merged : next.ratchet_previous_keys;
}

const PRIVATE_KEY_FIELDS = [
  "ratchet_identity_key",
  "ratchet_signed_prekey",
  "ratchet_pq_identity_key",
  "ratchet_pq_identity_seed",
] as const;

export function retain_overwritten_ratchet_keys(
  stored: EncryptedVault,
  written: EncryptedVault,
): EncryptedVault {
  const overwritten = PRIVATE_KEY_FIELDS.some(
    (field) => stored[field] && stored[field] !== written[field],
  );

  if (!overwritten) return written;

  const ratchet_previous_keys = merge_ratchet_key_history(
    current_ratchet_key_set(written),
    [
      {
        ratchet_identity_key: stored.ratchet_identity_key ?? "",
        ratchet_identity_public: stored.ratchet_identity_public ?? "",
        ratchet_signed_prekey: stored.ratchet_signed_prekey ?? "",
        ratchet_signed_prekey_public: stored.ratchet_signed_prekey_public ?? "",
        ratchet_pq_identity_key: stored.ratchet_pq_identity_key,
        ratchet_pq_identity_public: stored.ratchet_pq_identity_public,
        ratchet_pq_identity_seed: stored.ratchet_pq_identity_seed,
      },
    ],
    written.ratchet_previous_keys,
  );

  return { ...written, ratchet_previous_keys };
}

function vaults_share_account(
  target: EncryptedVault,
  displaced: EncryptedVault,
): boolean {
  if (!target.identity_key || !displaced.identity_key) return false;

  if (target.identity_key === displaced.identity_key) return true;

  return (
    (target.previous_keys ?? []).includes(displaced.identity_key) ||
    (displaced.previous_keys ?? []).includes(target.identity_key)
  );
}

export function carry_displaced_ratchet_keys(
  target: EncryptedVault,
  displaced: EncryptedVault | null | undefined,
): EncryptedVault {
  if (!displaced || !vaults_share_account(target, displaced)) return target;

  const displaced_set = current_ratchet_key_set(displaced);
  const ratchet_previous_keys = merge_ratchet_key_history(
    current_ratchet_key_set(target),
    target.ratchet_previous_keys,
    displaced_set ? [displaced_set] : undefined,
    displaced.ratchet_previous_keys,
  );

  if (!ratchet_previous_keys.length) return target;

  return { ...target, ratchet_previous_keys };
}

export function vault_holds_ratchet_keys(
  holder: EncryptedVault | null | undefined,
  published: EncryptedVault,
): boolean {
  if (!holder || !published.ratchet_identity_public) return false;

  if (
    !holder.ratchet_identity_key ||
    !holder.ratchet_signed_prekey ||
    holder.ratchet_identity_public !== published.ratchet_identity_public ||
    holder.ratchet_signed_prekey_public !==
      published.ratchet_signed_prekey_public
  ) {
    return false;
  }

  const published_pq = published.ratchet_pq_identity_public ?? null;

  if ((holder.ratchet_pq_identity_public ?? null) !== published_pq) {
    return false;
  }

  if (!published_pq) return true;

  return Boolean(
    holder.ratchet_pq_identity_key || holder.ratchet_pq_identity_seed,
  );
}
