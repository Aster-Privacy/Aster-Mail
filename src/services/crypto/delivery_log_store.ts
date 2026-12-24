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
import { DELIVERY_LOG_PREFIX } from "./storage_key_names";
import {
  open_contact_as,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import {
  DELIVERY_LOG_LOCAL_LIMIT,
  merge_delivery_logs,
  read_delivery_log,
  settle_delivery_entry,
  unsynced_delivery_entries,
  write_delivery_log,
  type DeliveryEntry,
} from "./delivery_log";
import { queue_delivery_log, vault_delivery_log } from "./delivery_log_sync";

const DELIVERY_LOG_CONTACT = "delivery-log";

export interface DeliveryLogChange<T> {
  result: T;
  changed: DeliveryEntry[];
}

async function read_merged_log(slot: ContactSlot) {
  const read = await read_contact_entry<unknown>(
    DELIVERY_LOG_PREFIX,
    slot,
    () => true,
    (left, right) => merge_delivery_logs(left, right),
  );
  const entries = read_delivery_log(read.state === "found" ? read.value : null);
  const vault = read_delivery_log(vault_delivery_log());

  for (const entry of vault.values()) settle_delivery_entry(entries, entry);

  return { state: read.state, entries, vault };
}

export async function logged_delivery_item(
  key: string,
): Promise<string | null> {
  try {
    const slot = await open_contact_as(DELIVERY_LOG_CONTACT, "external");

    return await with_contact_lock(slot, async () => {
      const { entries } = await read_merged_log(slot);

      return entries.get(key)?.m ?? null;
    });
  } catch {
    return null;
  }
}

export async function with_delivery_log<T>(
  task: (entries: Map<string, DeliveryEntry>) => DeliveryLogChange<T>,
): Promise<T | null> {
  try {
    const slot = await open_contact_as(DELIVERY_LOG_CONTACT, "external");

    return await with_contact_lock(slot, async () => {
      const { state, entries, vault } = await read_merged_log(slot);
      const { result, changed } = task(entries);
      const writable = state === "found" || state === "absent";

      if (changed.length > 0 && writable) {
        await write_contact_entry(
          DELIVERY_LOG_PREFIX,
          slot,
          write_delivery_log(entries, DELIVERY_LOG_LOCAL_LIMIT),
        );
      }

      queue_delivery_log(unsynced_delivery_entries(entries, vault));

      return result;
    });
  } catch {
    return null;
  }
}
