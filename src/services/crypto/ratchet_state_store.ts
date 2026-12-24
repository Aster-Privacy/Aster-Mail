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
  encrypted_get,
  encrypted_delete,
  encrypted_update,
} from "./encrypted_storage";
import { has_vault_in_memory } from "./memory_key_store";
import { load_storage_write_key_bytes } from "./storage_write_key";
import { DoubleRatchet, type SerializedState } from "./double_ratchet";
import {
  RATCHET_STATE_PREFIX,
  delete_scoped_entries,
  scoped_delete,
  scoped_get,
  scoped_update,
} from "./storage_key_names";
import {
  next_write_stamp,
  remember_stamp,
  stamp_of_write,
  stored_stamp,
  with_saved_promotion,
  without_revision,
  type RatchetWriteStamp,
  type StoredRatchetState,
} from "./ratchet_state_revision";
import {
  join_reached_chains,
  reached_field,
  read_reached_chains,
  type ReachedChain,
} from "./ratchet_reached_chains";
import {
  settle_archive,
  trim_archive,
  with_archived_session,
  with_promoted_session,
  type ArchivedRatchetState,
} from "./ratchet_archive_entries";

import { zero_uint8_array } from "@/services/crypto/secure_memory";

const RATCHET_INDEX_KEY = "ratchet_conversation_index";

export const ARCHIVED_RATCHET_STATE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

async function get_storage_encryption_key(): Promise<CryptoKey> {
  if (!has_vault_in_memory()) {
    throw new Error("Session expired. Please log in again.");
  }

  const encryption_key = await load_storage_write_key_bytes();

  if (!encryption_key) {
    throw new Error("Key material unavailable. Please log in again.");
  }

  const crypto_key = await crypto.subtle.importKey(
    "raw",
    encryption_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  zero_uint8_array(encryption_key);

  return crypto_key;
}

async function current_account_uid(): Promise<string | null> {
  const { get_current_account_id, accounts_storage_unreadable } =
    await import("@/services/account_manager");

  const uid = await get_current_account_id();

  if (uid === null && accounts_storage_unreadable()) {
    throw new Error("Account storage unavailable. Retry once it is readable.");
  }

  return uid;
}

function archive_name(conversation_id: string): string {
  return `${conversation_id}_archive`;
}

function index_key_for(uid: string | null): string {
  if (!uid) return RATCHET_INDEX_KEY;

  return `${RATCHET_INDEX_KEY}_${uid}`;
}

async function add_conversation_to_index(
  _storage_key: CryptoKey,
  uid: string | null,
  conversation_id: string,
): Promise<void> {
  const key = index_key_for(uid);
  const index = (await encrypted_get<string[]>(key)) || [];

  if (index.includes(conversation_id)) return;

  await encrypted_update<string[]>(key, (current) => [
    ...(current ?? []).filter((id) => id !== conversation_id),
    conversation_id,
  ]);
}

function deserialize_or_null(
  serialized: SerializedState,
): DoubleRatchet | null {
  try {
    return DoubleRatchet.deserialize(serialized);
  } catch (error) {
    if (error instanceof Error && error.name === "InvalidRatchetStateError") {
      return null;
    }
    throw error;
  }
}

function archived_reached_chains(
  entries: ArchivedRatchetState[] | null | undefined,
): ReachedChain[] {
  return join_reached_chains(
    ...(entries ?? []).map(({ reached_chains }) =>
      read_reached_chains(reached_chains),
    ),
  );
}

async function stored_archive_reached_chains(
  storage_key: CryptoKey,
  uid: string | null,
  conversation_id: string,
): Promise<ReachedChain[] | null> {
  try {
    return archived_reached_chains(
      await scoped_get<ArchivedRatchetState[]>(
        RATCHET_STATE_PREFIX,
        uid,
        archive_name(conversation_id),
        storage_key,
        { include_unscoped: false },
      ),
    );
  } catch {
    return null;
  }
}

export async function save_ratchet_state(
  ratchet: DoubleRatchet,
  promotion: string | null = null,
): Promise<void> {
  const serialized = await ratchet.serialize();
  const storage_key = await get_storage_encryption_key();
  const uid = await current_account_uid();
  const written: {
    stamp?: RatchetWriteStamp;
    replaced?: StoredRatchetState | null;
    reached_chains?: ReachedChain[];
    promotions?: string[];
  } = {};
  const archived_chains = await stored_archive_reached_chains(
    storage_key,
    uid,
    serialized.conversation_id,
  );

  await scoped_get<StoredRatchetState>(
    RATCHET_STATE_PREFIX,
    uid,
    serialized.conversation_id,
    storage_key,
  );
  await scoped_update<StoredRatchetState>(
    RATCHET_STATE_PREFIX,
    uid,
    serialized.conversation_id,
    (current) => {
      written.stamp = next_write_stamp(ratchet, current);
      written.replaced = current;
      written.promotions = with_saved_promotion(current, promotion);
      written.reached_chains = join_reached_chains(
        archived_chains ?? [],
        read_reached_chains(current?.reached_chains),
        serialized.reached_chains,
      );

      return {
        ...serialized,
        ...reached_field(written.reached_chains),
        ...written.stamp,
        ...(written.promotions.length > 0
          ? { saved_promotions: written.promotions }
          : {}),
      };
    },
    storage_key,
  );
  if (written.stamp) {
    remember_stamp(ratchet, stamp_of_write(written.stamp));
  }
  if (written.reached_chains?.length) {
    ratchet.learn_reached_chains(written.reached_chains);
  }
  await add_conversation_to_index(storage_key, uid, serialized.conversation_id);

  if (archived_chains === null) return;

  await settle_stored_archive(
    storage_key,
    uid,
    serialized,
    written.replaced ?? null,
    written.promotions ?? [],
  ).catch(() => undefined);
}

async function settle_stored_archive(
  storage_key: CryptoKey,
  uid: string | null,
  active: SerializedState,
  replaced: SerializedState | null,
  saved_promotions: string[],
): Promise<void> {
  const name = archive_name(active.conversation_id);
  const stored = await scoped_get<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    storage_key,
    { include_unscoped: false },
  );

  if (
    !stored?.length ||
    !settle_archive(stored, active, replaced, saved_promotions).changed
  ) {
    return;
  }

  let kept = stored;

  await scoped_update<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    (current) => {
      kept = settle_archive(
        current ?? [],
        active,
        replaced,
        saved_promotions,
      ).kept;

      return kept;
    },
    storage_key,
  );

  if (kept.length === 0) await scoped_delete(RATCHET_STATE_PREFIX, uid, name);
}

function is_archive_expired(entry: ArchivedRatchetState, now: number): boolean {
  return (
    typeof entry.archived_at === "number" &&
    now - entry.archived_at > ARCHIVED_RATCHET_STATE_MAX_AGE_MS
  );
}

function stamp_and_prune(
  stored: ArchivedRatchetState[],
  now: number,
): { kept: ArchivedRatchetState[]; changed: boolean } {
  let changed = false;
  const kept: ArchivedRatchetState[] = [];

  for (const entry of stored) {
    if (is_archive_expired(entry, now)) {
      changed = true;
      continue;
    }

    if (typeof entry.archived_at !== "number" || entry.archived_at > now) {
      changed = true;
      kept.push({ ...entry, archived_at: now });
      continue;
    }

    kept.push(entry);
  }

  const trimmed = trim_archive(kept);

  if (trimmed.length < kept.length) return { kept: trimmed, changed: true };

  return { kept, changed };
}

async function prune_archive(
  storage_key: CryptoKey,
  uid: string | null,
  conversation_id: string,
): Promise<ArchivedRatchetState[]> {
  const name = archive_name(conversation_id);
  const archived = await scoped_get<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    storage_key,
    { include_unscoped: false },
  );

  if (!archived || archived.length === 0) return [];

  const now = Date.now();
  const pruned = stamp_and_prune(archived, now);

  if (!pruned.changed) return pruned.kept;

  let kept = pruned.kept;

  await scoped_update<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    (current) => {
      kept = stamp_and_prune(current ?? [], now).kept;

      return kept;
    },
    storage_key,
  );

  if (kept.length === 0) await scoped_delete(RATCHET_STATE_PREFIX, uid, name);

  return kept;
}

export async function prune_ratchet_archives(): Promise<void> {
  const storage_key = await get_storage_encryption_key();
  const uid = await current_account_uid();
  const index = (await encrypted_get<string[]>(index_key_for(uid))) || [];

  for (const conversation_id of index) {
    await prune_archive(storage_key, uid, conversation_id);
  }
}

export async function load_archived_ratchet_states(
  conversation_id: string,
): Promise<DoubleRatchet[]> {
  const storage_key = await get_storage_encryption_key();
  const uid = await current_account_uid();
  const kept = await prune_archive(storage_key, uid, conversation_id);

  return kept.flatMap((entry) => {
    const ratchet = deserialize_or_null({
      state: entry.state,
      conversation_id: entry.conversation_id,
      ...reached_field(read_reached_chains(entry.reached_chains)),
    });

    return ratchet ? [ratchet] : [];
  });
}

function with_reached_chains(
  entries: ArchivedRatchetState[],
  reached_chains: ReachedChain[],
): ArchivedRatchetState[] {
  return entries.map((entry, index) =>
    index === entries.length - 1
      ? { ...entry, ...reached_field(reached_chains) }
      : entry,
  );
}

export async function archive_ratchet_state(
  state: SerializedState,
  {
    keep_progress = false,
    replaces = null,
    promoted = null,
    promotion,
  }: {
    keep_progress?: boolean;
    replaces?: SerializedState | null;
    promoted?: SerializedState | null;
    promotion?: string;
  } = {},
): Promise<void> {
  const storage_key = await get_storage_encryption_key();
  const uid = await current_account_uid();
  const name = archive_name(state.conversation_id);
  const now = Date.now();

  await scoped_get<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    storage_key,
    { include_unscoped: false },
  );
  await scoped_update<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    (current) => {
      const { kept: live } = stamp_and_prune(current ?? [], now);
      const stored = with_archived_session(live, state, now, keep_progress);
      const updated = promoted
        ? with_promoted_session(stored, state, promoted, promotion)
        : stored;

      const kept = replaces
        ? trim_archive(with_archived_session(updated, replaces, now), state)
        : trim_archive(updated);

      return with_reached_chains(
        kept,
        join_reached_chains(
          archived_reached_chains(current),
          replaces?.reached_chains,
          state.reached_chains,
        ),
      );
    },
    storage_key,
  );
}

export async function load_ratchet_state(
  conversation_id: string,
): Promise<DoubleRatchet | null> {
  const storage_key = await get_storage_encryption_key();
  const uid = await current_account_uid();
  const state = await scoped_get<StoredRatchetState>(
    RATCHET_STATE_PREFIX,
    uid,
    conversation_id,
    storage_key,
  );

  if (state && uid) {
    await add_conversation_to_index(storage_key, uid, conversation_id);
  }

  if (!state) return null;

  const ratchet = deserialize_or_null(without_revision(state));

  if (ratchet) {
    const archived_chains = await stored_archive_reached_chains(
      storage_key,
      uid,
      conversation_id,
    );

    remember_stamp(ratchet, stored_stamp(state));
    if (archived_chains?.length) {
      ratchet.learn_reached_chains(archived_chains);
    }
  }

  return ratchet;
}

export async function delete_ratchet_state(
  conversation_id: string,
): Promise<void> {
  await get_storage_encryption_key();
  const uid = await current_account_uid();

  await scoped_delete(RATCHET_STATE_PREFIX, uid, conversation_id, {
    include_unscoped: true,
  });
  await scoped_delete(RATCHET_STATE_PREFIX, uid, archive_name(conversation_id));

  const index_key = index_key_for(uid);
  const index = (await encrypted_get<string[]>(index_key)) || [];

  if (index.every((id) => id === conversation_id)) {
    await encrypted_delete(index_key);
  } else {
    await encrypted_update<string[]>(index_key, (current) =>
      (current ?? []).filter((id) => id !== conversation_id),
    );
  }
}

export async function read_ratchet_index(): Promise<string[]> {
  await get_storage_encryption_key();
  const uid = await current_account_uid();
  const index = await encrypted_get<string[]>(index_key_for(uid));

  return index || [];
}

export async function list_ratchet_conversations(): Promise<string[]> {
  return read_ratchet_index().catch(() => []);
}

async function clear_unscoped_ratchet_states(): Promise<void> {
  await get_storage_encryption_key();
  const index = (await encrypted_get<string[]>(RATCHET_INDEX_KEY)) || [];

  for (const conversation_id of index) {
    await scoped_delete(RATCHET_STATE_PREFIX, null, conversation_id);
    await scoped_delete(
      RATCHET_STATE_PREFIX,
      null,
      archive_name(conversation_id),
    );
  }

  await encrypted_delete(RATCHET_INDEX_KEY);
}

export async function clear_all_ratchet_states(
  account_id?: string,
): Promise<void> {
  try {
    if (account_id) {
      await delete_scoped_entries(RATCHET_STATE_PREFIX, account_id);
      await encrypted_delete(index_key_for(account_id));

      return;
    }

    await get_storage_encryption_key();

    const uid = await current_account_uid();

    if (uid) {
      await delete_scoped_entries(RATCHET_STATE_PREFIX, uid);
      await encrypted_delete(index_key_for(uid));
    }

    await clear_unscoped_ratchet_states();
  } catch {
    return;
  }
}
