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
import { get_derived_encryption_key } from "./memory_key_store";
import { own_address_form } from "./own_address_form";
import {
  announce_own_address_change,
  watch_own_address_changes,
} from "./own_address_release_signal";
import {
  is_buried_own_address,
  next_own_address_stamp,
  take_own_address_stamp,
  unbury_own_address,
} from "./own_address_tombstones";
import {
  drop_own_addresses_from_vault,
  record_own_addresses_in_vault,
  vault_own_addresses,
} from "./own_address_vault_record";
import {
  OWN_ADDRESSES_PREFIX,
  scoped_set,
  scoped_storage_name,
  stored_read,
} from "./storage_key_names";

import { zero_uint8_array } from "@/services/crypto/secure_memory";

interface StoredOwnAddresses {
  proven: string[];
  released?: string[];
}

interface HeldRecord {
  held: Set<string>;
  released: Set<string>;
}

const RECORD_NAME = "confirmed";
const EARLIER_RECORD_NAME = "proven";
const MAX_REMEMBERED_ENTRIES = 10000;
const MAX_RELEASED_ENTRIES = 2000;
const RECORD_LOCK_WAIT_MS = 5000;

const loaded = new Map<string, Promise<HeldRecord | null>>();
const write_chains = new Map<string, Promise<void>>();

export function reset_remembered_own_addresses(): void {
  loaded.clear();
  write_chains.clear();
}

async function storage_key(): Promise<CryptoKey> {
  const key_bytes = get_derived_encryption_key();

  if (!key_bytes) throw new Error("own address storage key unavailable");

  try {
    return await crypto.subtle.importKey(
      "raw",
      key_bytes,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  } finally {
    zero_uint8_array(key_bytes);
  }
}

function stored_forms(value: unknown): Set<string> {
  const items: unknown[] = Array.isArray(value) ? value : [];

  return new Set(
    items.filter(
      (item): item is string =>
        typeof item === "string" && own_address_form(item) === item,
    ),
  );
}

async function read_stored(account_id: string): Promise<HeldRecord | null> {
  const key = await storage_key();
  const stored = await stored_read<StoredOwnAddresses>(
    await scoped_storage_name(OWN_ADDRESSES_PREFIX, account_id, RECORD_NAME),
    key,
  );

  if (stored.state === "unreadable") return null;

  if (stored.state === "found") {
    return {
      held: stored_forms(stored.value?.proven),
      released: stored_forms(stored.value?.released),
    };
  }

  const earlier = await stored_read<StoredOwnAddresses>(
    await scoped_storage_name(
      OWN_ADDRESSES_PREFIX,
      account_id,
      EARLIER_RECORD_NAME,
    ),
    key,
  );

  if (earlier.state === "unreadable") return null;

  return {
    held: stored_forms(
      earlier.state === "found" ? earlier.value?.proven : undefined,
    ),
    released: new Set(),
  };
}

function held_record(account_id: string): Promise<HeldRecord | null> {
  const cached = loaded.get(account_id);

  if (cached) return cached;

  const pending = read_stored(account_id).catch(() => null);

  loaded.set(account_id, pending);
  pending.then((value) => {
    if (!value && loaded.get(account_id) === pending) {
      loaded.delete(account_id);
    }
  });

  return pending;
}

export async function remembered_own_addresses(
  account_id: string,
): Promise<Set<string> | null> {
  return (await held_record(account_id))?.held ?? null;
}

export async function released_own_addresses(
  account_id: string,
): Promise<Set<string>> {
  return new Set((await held_record(account_id))?.released);
}

async function with_record_lock(
  account_id: string,
  run: () => Promise<void>,
): Promise<void> {
  const locks = typeof navigator !== "undefined" ? navigator.locks : undefined;

  if (!locks?.request || typeof AbortSignal?.timeout !== "function") {
    return run();
  }

  let started = false;

  try {
    await locks.request(
      `aster_own_addresses_${account_id}`,
      { signal: AbortSignal.timeout(RECORD_LOCK_WAIT_MS) },
      () => {
        started = true;

        return run();
      },
    );
  } catch (caught) {
    if (started) throw caught;

    await run();
  }
}

function queue_write(
  account_id: string,
  change: (current: HeldRecord) => boolean,
): Promise<void> {
  const previous = write_chains.get(account_id) ?? Promise.resolve();
  const next = previous.then(() =>
    with_record_lock(account_id, async () => {
      const current = await read_stored(account_id);

      if (!current) return;

      if (change(current)) {
        await scoped_set(
          OWN_ADDRESSES_PREFIX,
          account_id,
          RECORD_NAME,
          {
            proven: [...current.held],
            released: [...current.released].slice(-MAX_RELEASED_ENTRIES),
          },
          await storage_key(),
        );
      }

      loaded.set(account_id, Promise.resolve(current));
    }),
  );
  const settled = next.catch(() => undefined);

  write_chains.set(account_id, settled);

  return settled;
}

export function remember_own_addresses(
  account_id: string,
  proven: Iterable<string>,
  keep: (form: string) => boolean = () => true,
): Promise<void> {
  return queue_write(account_id, ({ held, released }) => {
    let changed = false;

    for (const form of proven) {
      if (held.size >= MAX_REMEMBERED_ENTRIES) break;
      if (
        !form ||
        own_address_form(form) !== form ||
        held.has(form) ||
        !keep(form)
      ) {
        continue;
      }
      held.add(form);
      released.delete(form);
      changed = true;
    }

    return changed;
  });
}

async function active_account_id(): Promise<string | null> {
  const { get_current_account_id } = await import("@/services/account_manager");

  return get_current_account_id().catch(() => null);
}

watch_own_address_changes((change) => {
  if (change) loaded.delete(change.account_id);
  else loaded.clear();
});

export function remember_created_own_address(address: string): Promise<void> {
  return remember_created_own_addresses([address]);
}

export async function remember_created_own_addresses(
  addresses: readonly string[],
): Promise<void> {
  const account_id = await active_account_id();
  const forms = [...new Set(addresses.map(own_address_form))].filter(Boolean);

  if (!account_id || forms.length === 0) return;

  const stamp = next_own_address_stamp();

  for (const form of forms) {
    take_own_address_stamp(account_id, form, stamp);
    unbury_own_address(account_id, form);
  }

  const kept = (item: string) => !is_buried_own_address(account_id, item);
  const announce = () =>
    announce_own_address_change({
      kind: "create",
      account_id,
      stamp,
      forms,
    });

  announce();
  await Promise.all([
    record_own_addresses_in_vault(account_id, forms, kept, true),
    remember_own_addresses(account_id, forms, kept),
  ]);
  announce();
}

export async function forget_own_forms(forms: string[]): Promise<void> {
  const dropped = new Set(forms);
  const account_id = dropped.size ? await active_account_id() : null;

  if (!account_id) return;

  const still_buried = (form: string) =>
    is_buried_own_address(account_id, form);
  const in_vault = vault_own_addresses(account_id);

  await drop_own_addresses_from_vault(account_id, dropped, still_buried);
  await queue_write(account_id, ({ held, released }) => {
    let changed = false;

    for (const form of dropped) {
      if (!still_buried(form) || !(held.has(form) || in_vault.has(form))) {
        continue;
      }
      held.delete(form);
      released.delete(form);
      released.add(form);
      changed = true;
    }

    return changed;
  });
}

export async function was_own_address(address: string): Promise<boolean> {
  const account_id = await active_account_id();
  const form = own_address_form(address);

  if (!account_id || !form) return false;
  if (vault_own_addresses(account_id).has(form)) return true;

  const record = await held_record(account_id);

  return !!record && (record.held.has(form) || record.released.has(form));
}
