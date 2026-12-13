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
const LOCK_PREFIX = "astermail_ratchet_plaintext:";

const entry_chains = new Map<string, Promise<void>>();

function cross_tab_locks(): LockManager | null {
  try {
    if (typeof navigator === "undefined") return null;

    const manager = navigator.locks;

    return typeof manager?.request === "function" ? manager : null;
  } catch {
    return null;
  }
}

export function with_plaintext_entry_lock<T>(
  name: string,
  task: () => Promise<T>,
): Promise<T> {
  const manager = cross_tab_locks();
  const guarded = (): Promise<T> =>
    manager
      ? (manager.request(`${LOCK_PREFIX}${name}`, task) as Promise<T>)
      : task();
  const previous = entry_chains.get(name) ?? Promise.resolve();
  const next = previous.then(guarded, guarded);
  const settled = next.then(
    () => undefined,
    () => undefined,
  );

  entry_chains.set(name, settled);
  void settled.then(() => {
    if (entry_chains.get(name) === settled) entry_chains.delete(name);
  });

  return next;
}

function sorted_fields(_key: string, value: unknown): unknown {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a < b ? -1 : a > b ? 1 : 0,
    ),
  );
}

export function same_cached_entry(a: unknown, b: unknown): boolean {
  return (
    JSON.stringify(a ?? null, sorted_fields) ===
    JSON.stringify(b ?? null, sorted_fields)
  );
}
