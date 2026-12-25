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
import { encrypted_has } from "./encrypted_storage";
import {
  with_archived_session,
  type ArchivedRatchetState,
} from "./ratchet_archive_entries";
import {
  join_reached_chains,
  reached_field,
  read_reached_chains,
  type ReachedChain,
} from "./ratchet_reached_chains";
import {
  RATCHET_STATE_PREFIX,
  scoped_delete,
  scoped_get,
  scoped_storage_name,
  scoped_update,
} from "./storage_key_names";

export const MAX_ARCHIVE_SLOTS = 8;

export interface ArchiveSlot {
  name: string;
  entries: ArchivedRatchetState[] | null;
  followed: boolean;
}

export function archive_slot_name(conversation_id: string, slot = 0): string {
  const name = `${conversation_id}_archive`;

  return slot === 0 ? name : `${name}_${slot + 1}`;
}

export function archived_reached_chains(
  entries: ArchivedRatchetState[] | null | undefined,
): ReachedChain[] {
  return join_reached_chains(
    ...(entries ?? []).map(({ reached_chains }) =>
      read_reached_chains(reached_chains),
    ),
  );
}

export function with_reached_chains(
  entries: ArchivedRatchetState[],
  reached_chains: ReachedChain[],
): ArchivedRatchetState[] {
  return entries.map((entry, index) =>
    index === entries.length - 1
      ? { ...entry, ...reached_field(reached_chains) }
      : entry,
  );
}

async function is_stored(uid: string | null, name: string): Promise<boolean> {
  return encrypted_has(
    await scoped_storage_name(RATCHET_STATE_PREFIX, uid, name),
  );
}

function read_slot(
  storage_key: CryptoKey,
  uid: string | null,
  name: string,
): Promise<ArchivedRatchetState[] | null> {
  return scoped_get<ArchivedRatchetState[]>(
    RATCHET_STATE_PREFIX,
    uid,
    name,
    storage_key,
    { include_unscoped: false },
  );
}

function join_entries(
  entries: ArchivedRatchetState[],
  later: ArchivedRatchetState[],
): ArchivedRatchetState[] {
  const joined = later.reduce((list, entry) => {
    const next = with_archived_session(
      list,
      entry,
      entry.archived_at ?? Date.now(),
      true,
    );

    return next.length > list.length ? [...list, entry] : next;
  }, entries);

  return with_reached_chains(
    joined,
    join_reached_chains(
      archived_reached_chains(entries),
      archived_reached_chains(later),
    ),
  );
}

async function join_later_slots(
  storage_key: CryptoKey,
  uid: string | null,
  conversation_id: string,
  slot: number,
  entries: ArchivedRatchetState[],
): Promise<ArchiveSlot> {
  const name = archive_slot_name(conversation_id, slot);
  const joined: ArchiveSlot = { name, entries, followed: false };

  for (let next = slot + 1; next < MAX_ARCHIVE_SLOTS; next++) {
    const later_name = archive_slot_name(conversation_id, next);

    if (!(await is_stored(uid, later_name))) break;

    const later = await read_slot(storage_key, uid, later_name);

    if (!later) {
      joined.followed = true;
      continue;
    }

    if (later.length > 0) {
      await scoped_update<ArchivedRatchetState[]>(
        RATCHET_STATE_PREFIX,
        uid,
        name,
        (current) => {
          joined.entries = join_entries(current ?? [], later);

          return joined.entries;
        },
        storage_key,
      );
    }

    if (await is_stored(uid, archive_slot_name(conversation_id, next + 1))) {
      joined.followed = true;
      if (later.length > 0) {
        await scoped_update<ArchivedRatchetState[]>(
          RATCHET_STATE_PREFIX,
          uid,
          later_name,
          () => [],
          storage_key,
        );
      }
      continue;
    }

    await scoped_delete(RATCHET_STATE_PREFIX, uid, later_name);
  }

  return joined;
}

export async function open_archive_slot(
  storage_key: CryptoKey,
  uid: string | null,
  conversation_id: string,
): Promise<ArchiveSlot> {
  for (let slot = 0; slot < MAX_ARCHIVE_SLOTS; slot++) {
    const name = archive_slot_name(conversation_id, slot);
    const entries = await read_slot(storage_key, uid, name);

    if (entries) {
      return join_later_slots(storage_key, uid, conversation_id, slot, entries);
    }

    if (!(await is_stored(uid, name))) {
      return { name, entries: null, followed: false };
    }
  }

  return {
    name: archive_slot_name(conversation_id, MAX_ARCHIVE_SLOTS - 1),
    entries: null,
    followed: false,
  };
}

export async function delete_archive_slots(
  uid: string | null,
  conversation_id: string,
): Promise<void> {
  for (let slot = 0; slot < MAX_ARCHIVE_SLOTS; slot++) {
    const name = archive_slot_name(conversation_id, slot);

    if (slot > 0 && !(await is_stored(uid, name))) return;

    await scoped_delete(RATCHET_STATE_PREFIX, uid, name);
  }
}
