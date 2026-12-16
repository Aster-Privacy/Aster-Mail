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
import type { PendingSend, PendingSendPayload } from "@/hooks/use_undo_send";

import { array_to_base64, base64_to_array } from "@/services/crypto/base64";
import { ignore_error } from "@/lib/ignore_error";

export interface HeldCompose {
  id: string;
  pending: PendingSend;
  payload?: PendingSendPayload;
  holder_tab?: string;
}

export const HELD_DRAFT_ID_PREFIX = "draft:";
const HELD_COMPOSE_KEY_PREFIX = "astermail_held_compose_";
const SWITCH_SENDS_KEY_PREFIX = "astermail_switch_sends_";
const TAB_LOCK_PREFIX = "astermail_held_compose_tab_";
const STORE_LOCK_PREFIX = "astermail_held_compose_lock_";
const BUFFER_TAG = "$held_buffer";

let write_chain: Promise<unknown> = Promise.resolve();
const kept_in_memory = new Map<string, Map<string, HeldCompose>>();

function new_tab_id(): string {
  const bytes = new Uint8Array(12);

  crypto.getRandomValues(bytes);

  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

const TAB_ID = new_tab_id();

function tab_locks(): LockManager | null {
  try {
    return typeof navigator !== "undefined" && navigator.locks
      ? navigator.locks
      : null;
  } catch {
    return null;
  }
}

function hold_tab_presence(): void {
  const locks = tab_locks();

  if (!locks) return;

  locks
    .request(`${TAB_LOCK_PREFIX}${TAB_ID}`, () => new Promise<never>(() => {}))
    .catch((caught) =>
      ignore_error("services/held_compose_store:tab_presence", caught),
    );
}

hold_tab_presence();

async function live_tabs(): Promise<Set<string> | null> {
  const locks = tab_locks();

  if (!locks) return null;

  try {
    const snapshot = await locks.query();
    const tabs = new Set<string>();

    for (const lock of snapshot.held ?? []) {
      if (lock.name?.startsWith(TAB_LOCK_PREFIX)) {
        tabs.add(lock.name.slice(TAB_LOCK_PREFIX.length));
      }
    }

    return tabs;
  } catch {
    return null;
  }
}

function memory_for(account_id: string): Map<string, HeldCompose> {
  let entries = kept_in_memory.get(account_id);

  if (!entries) {
    entries = new Map();
    kept_in_memory.set(account_id, entries);
  }

  return entries;
}

function storage_key(account_id: string): string {
  return `${HELD_COMPOSE_KEY_PREFIX}${account_id}`;
}

function encode_value(value: unknown): unknown {
  if (value instanceof ArrayBuffer) {
    return { [BUFFER_TAG]: array_to_base64(new Uint8Array(value)) };
  }
  if (ArrayBuffer.isView(value)) {
    return {
      [BUFFER_TAG]: array_to_base64(
        new Uint8Array(value.buffer, value.byteOffset, value.byteLength),
      ),
    };
  }
  if (Array.isArray(value)) return value.map(encode_value);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};

    for (const [key, inner] of Object.entries(value)) {
      if (typeof inner === "function") continue;
      out[key] = encode_value(inner);
    }

    return out;
  }

  return value;
}

function decode_value(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(decode_value);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const tagged = record[BUFFER_TAG];

    if (typeof tagged === "string" && Object.keys(record).length === 1) {
      const bytes = base64_to_array(tagged);

      return bytes.buffer.slice(
        bytes.byteOffset,
        bytes.byteOffset + bytes.byteLength,
      );
    }

    const out: Record<string, unknown> = {};

    for (const [key, inner] of Object.entries(record)) {
      out[key] = decode_value(inner);
    }

    return out;
  }

  return value;
}

const RUNTIME_FIELDS = [
  "timeout_id",
  "on_send_immediately",
  "on_undo",
  "is_in_flight",
] as const;

function strip_pending(pending: PendingSend): PendingSend {
  const rest: PendingSend = { ...pending };

  for (const field of RUNTIME_FIELDS) delete rest[field];

  return rest;
}

async function read_entries(account_id: string): Promise<HeldCompose[]> {
  const { device_retrieve } = await import("@/services/crypto/secure_storage");
  const stored = await device_retrieve<unknown[]>(storage_key(account_id));

  if (!Array.isArray(stored)) return [];

  return stored
    .map((entry) => decode_value(entry) as HeldCompose)
    .filter(
      (entry) =>
        !!entry &&
        typeof entry.id === "string" &&
        !!entry.pending &&
        typeof entry.pending === "object",
    );
}

async function write_entries(
  account_id: string,
  entries: HeldCompose[],
): Promise<void> {
  const key = storage_key(account_id);

  if (entries.length === 0) {
    try {
      localStorage.removeItem(key);
    } catch {
      return;
    }

    return;
  }

  const { device_store } = await import("@/services/crypto/secure_storage");

  try {
    await device_store(key, entries.map(encode_value), () => []);
  } catch {
    const without_files = entries.map((entry) =>
      encode_value({
        ...entry,
        payload: entry.payload
          ? {
              ...entry.payload,
              attachments: undefined,
              attachments_missing:
                entry.payload.attachments_missing ||
                (entry.payload.attachments?.length ?? 0) > 0 ||
                undefined,
            }
          : undefined,
      }),
    );

    await device_store(key, without_files, () => []);
  }
}

function serialize<T>(account_id: string, task: () => Promise<T>): Promise<T> {
  const locks = tab_locks();
  const locked = locks
    ? () => locks.request(`${STORE_LOCK_PREFIX}${account_id}`, task)
    : task;
  const run = write_chain.then(locked, locked) as Promise<T>;

  write_chain = run.catch((caught) =>
    ignore_error("services/held_compose_store:serialize", caught),
  );

  return run;
}

export function keep_held_compose(
  account_id: string,
  held: HeldCompose,
): Promise<void> {
  const entry: HeldCompose = {
    id: held.id,
    pending: strip_pending(held.pending),
    payload: held.payload,
    holder_tab: TAB_ID,
  };

  memory_for(account_id).set(entry.id, entry);

  return serialize(account_id, async () => {
    const entries = (await read_entries(account_id)).filter(
      (existing) => existing.id !== entry.id,
    );

    entries.push(entry);
    await write_entries(account_id, entries);
  });
}

export function forget_held_compose(
  account_id: string,
  id: string,
): Promise<void> {
  kept_in_memory.get(account_id)?.delete(id);

  return serialize(account_id, async () => {
    const entries = await read_entries(account_id);
    const remaining = entries.filter((entry) => entry.id !== id);

    if (remaining.length !== entries.length) {
      await write_entries(account_id, remaining);
    }
  });
}

export function take_held_compose(account_id: string): Promise<HeldCompose[]> {
  return serialize(account_id, async () => {
    const all_stored = await read_entries(account_id);
    const alive = await live_tabs();
    const held_elsewhere = (entry: HeldCompose): boolean =>
      !!alive &&
      !!entry.holder_tab &&
      entry.holder_tab !== TAB_ID &&
      alive.has(entry.holder_tab);
    const stored = all_stored.filter((entry) => !held_elsewhere(entry));
    const in_memory = kept_in_memory.get(account_id);

    kept_in_memory.delete(account_id);
    if (stored.length > 0) {
      await write_entries(account_id, all_stored.filter(held_elsewhere));
    }

    const merged = new Map<string, HeldCompose>();

    for (const entry of stored) merged.set(entry.id, entry);
    for (const [id, entry] of in_memory ?? []) merged.set(id, entry);

    return [...merged.values()];
  });
}

export function claim_held_compose(account_id: string): Promise<HeldCompose[]> {
  return serialize(account_id, async () => {
    const all_stored = await read_entries(account_id);
    const alive = await live_tabs();
    const held_elsewhere = (entry: HeldCompose): boolean =>
      !!alive &&
      !!entry.holder_tab &&
      entry.holder_tab !== TAB_ID &&
      alive.has(entry.holder_tab);
    const claimed = all_stored.filter((entry) => !held_elsewhere(entry));

    if (claimed.some((entry) => entry.holder_tab !== TAB_ID)) {
      await write_entries(
        account_id,
        all_stored.map((entry) =>
          held_elsewhere(entry) ? entry : { ...entry, holder_tab: TAB_ID },
        ),
      );
    }

    const merged = new Map<string, HeldCompose>();

    for (const entry of claimed) merged.set(entry.id, entry);
    for (const [id, entry] of kept_in_memory.get(account_id) ?? []) {
      merged.set(id, entry);
    }

    return [...merged.values()];
  });
}

export function clear_held_compose_memory(): void {
  kept_in_memory.clear();
}

export function forget_account_held_compose(account_id: string): Promise<void> {
  kept_in_memory.delete(account_id);
  remove_local(switch_sends_key(account_id));

  return serialize(account_id, async () => {
    remove_local(storage_key(account_id));
    remove_local(switch_sends_key(account_id));
  });
}

function remove_local(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    return;
  }
}

function switch_sends_key(account_id: string): string {
  return `${SWITCH_SENDS_KEY_PREFIX}${account_id}`;
}

function read_switch_sends(account_id: string): string[] {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(switch_sends_key(account_id)) ?? "[]",
    );

    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function write_switch_sends(account_id: string, ids: string[]): void {
  try {
    if (ids.length === 0) {
      localStorage.removeItem(switch_sends_key(account_id));
    } else {
      localStorage.setItem(switch_sends_key(account_id), JSON.stringify(ids));
    }
  } catch {
    return;
  }
}

export function mark_switch_send(account_id: string, id: string): void {
  const ids = read_switch_sends(account_id);

  if (!ids.includes(id)) write_switch_sends(account_id, [...ids, id]);
}

export function settle_switch_send(account_id: string, id: string): void {
  write_switch_sends(
    account_id,
    read_switch_sends(account_id).filter((existing) => existing !== id),
  );
}

export function take_lost_switch_sends(
  account_id: string,
  found: ReadonlySet<string>,
): number {
  const lost = read_switch_sends(account_id).filter((id) => !found.has(id));

  write_switch_sends(account_id, []);

  return lost.length;
}
