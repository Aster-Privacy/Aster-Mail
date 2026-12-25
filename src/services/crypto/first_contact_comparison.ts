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

import { write_contact_entry, type ContactSlot } from "./contact_entries";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  capped_keys,
  load_first_contact,
  lookup_identity_pin_record,
  read_sender_history,
  type StoredFirstContact,
} from "./ratchet_identity_pin";
import { is_settled, settled_value } from "./ratchet_pin_records";
import { FIRST_CONTACT_PREFIX } from "./storage_key_names";

async function settled_record(
  slot: ContactSlot,
): Promise<StoredFirstContact | null> {
  const read = await load_first_contact(slot).catch(() => null);

  if (!read || !is_settled(read)) return null;

  return settled_value(read) ?? { pending: [], confirmed: [] };
}

function with_key(keys: string[], identity_key: string): string[] {
  return capped_keys([
    ...keys.filter((key) => key !== identity_key),
    identity_key,
  ]);
}

export async function key_with_fingerprint(
  keys: string[],
  fingerprint: string,
): Promise<string | null> {
  for (const key of keys) {
    if ((await compute_hash(base64_to_array(key))) === fingerprint) return key;
  }

  return null;
}

export async function received_key_fingerprints(
  slot: ContactSlot,
): Promise<string[]> {
  const history = await read_sender_history(slot);

  if (!is_settled(history)) throw new Error("sender history is not settled");

  return Promise.all(
    [...new Set(settled_value(history) ?? [])].map((key) =>
      compute_hash(base64_to_array(key)),
    ),
  );
}

export async function confirm_compared_key_in_lock(
  slot: ContactSlot,
  identity_key: string,
): Promise<() => Promise<void>> {
  const record = await settled_record(slot);

  if (!record) throw new Error("first contact record is not settled");

  await write_contact_entry(FIRST_CONTACT_PREFIX, slot, {
    pending: record.pending.filter((key) => key !== identity_key),
    confirmed: with_key(record.confirmed, identity_key),
  } satisfies StoredFirstContact);

  return () => write_contact_entry(FIRST_CONTACT_PREFIX, slot, record);
}

async function reopen_keys_in_lock(
  slot: ContactSlot,
  fingerprints: Iterable<string>,
): Promise<void> {
  const record = await settled_record(slot);

  if (!record) throw new Error("first contact record is not settled");

  let { pending, confirmed } = record;

  for (const fingerprint of fingerprints) {
    const identity_key = await key_with_fingerprint(confirmed, fingerprint);

    if (!identity_key) continue;

    pending = with_key(pending, identity_key);
    confirmed = confirmed.filter((key) => key !== identity_key);
  }

  if (confirmed.length === record.confirmed.length) return;

  await write_contact_entry(FIRST_CONTACT_PREFIX, slot, {
    pending,
    confirmed,
  } satisfies StoredFirstContact);
}

export async function reopen_first_contact_in_lock(
  address: string,
  slot: ContactSlot,
  compared_fingerprint: string | null = null,
): Promise<void> {
  const pinned = await lookup_identity_pin_record(address).catch(
    () => "unreadable" as const,
  );
  const fingerprints = new Set<string>();

  if (compared_fingerprint) fingerprints.add(compared_fingerprint);
  if (pinned && pinned !== "unreadable") fingerprints.add(pinned.fingerprint);

  if (fingerprints.size > 0) await reopen_keys_in_lock(slot, fingerprints);
  if (pinned === "unreadable") throw new Error("identity pin is not settled");
}
