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
import { with_plaintext_entry_lock } from "./ratchet_plaintext_swap";
import {
  RATCHET_PLAINTEXT_PREFIX,
  scoped_delete,
  scoped_get,
  scoped_set,
} from "./storage_key_names";

interface SeenRecord {
  seen_at: number;
}

function seen_name(message_id: string): string {
  return JSON.stringify(["seen", message_id]);
}

function seen_lock(uid: string | null, message_id: string): string {
  return JSON.stringify([uid, seen_name(message_id)]);
}

export function is_seen_record(value: unknown): boolean {
  return (
    !!value &&
    typeof value === "object" &&
    !("plaintext" in value) &&
    "seen_at" in value
  );
}

function seen_stamp(value: unknown, now: number): number | undefined {
  if (!is_seen_record(value)) return undefined;

  const stamp = (value as SeenRecord).seen_at;

  return typeof stamp === "number" &&
    Number.isFinite(stamp) &&
    stamp > 0 &&
    stamp <= now
    ? stamp
    : undefined;
}

function read_seen_slot(
  uid: string | null,
  message_id: string,
  key: CryptoKey,
): Promise<unknown> {
  return scoped_get<unknown>(
    RATCHET_PLAINTEXT_PREFIX,
    uid,
    seen_name(message_id),
    key,
    { include_unscoped: false },
  );
}

export async function read_first_seen(
  uid: string | null,
  message_id: string,
  key: CryptoKey,
  now: number,
): Promise<number | undefined> {
  return seen_stamp(await read_seen_slot(uid, message_id, key), now);
}

export function hold_first_seen(
  uid: string | null,
  message_id: string,
  key: CryptoKey,
  stamp: number,
): Promise<void> {
  return with_plaintext_entry_lock(seen_lock(uid, message_id), async () => {
    const slot = await read_seen_slot(uid, message_id, key);

    if (slot && !is_seen_record(slot)) return;

    const known = seen_stamp(slot, Date.now());

    if (known !== undefined && known <= stamp) return;

    await scoped_set(
      RATCHET_PLAINTEXT_PREFIX,
      uid,
      seen_name(message_id),
      { seen_at: stamp },
      key,
    );
  });
}

export function forget_first_seen(
  uid: string | null,
  message_id: string,
  key: CryptoKey,
): Promise<void> {
  return with_plaintext_entry_lock(seen_lock(uid, message_id), async () => {
    const slot = await read_seen_slot(uid, message_id, key);

    if (!is_seen_record(slot)) return;

    await scoped_delete(RATCHET_PLAINTEXT_PREFIX, uid, seen_name(message_id));
  });
}
