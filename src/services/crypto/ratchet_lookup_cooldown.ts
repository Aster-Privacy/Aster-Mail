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
import { api_client } from "../api/client";

type RatchetLookupKind = "identity" | "bundle" | "history";

const DEFAULT_COOLDOWN_SECS = 60;
const URGENT_RETRY_WINDOW_MS = 45_000;
const URGENT_RETRY_WAIT_MS = 5_000;
const lookup_cooldowns = new Map<RatchetLookupKind, number>();
const lookups_in_flight = new Map<string, Promise<unknown>>();
let lookup_generation = 0;

export function clear_ratchet_lookup_cooldowns(): void {
  lookup_generation += 1;
  lookup_cooldowns.clear();
  lookups_in_flight.clear();
}

function request<T>(path: string) {
  return api_client.get<T>(path);
}

type LookupReply<T> = Awaited<ReturnType<typeof request<T>>>;

export function get_lookup<T>(
  kind: RatchetLookupKind,
  path: string,
): Promise<LookupReply<T>> {
  const pending = lookups_in_flight.get(path);

  if (pending) return pending as Promise<LookupReply<T>>;

  const lookup = run_lookup<T>(kind, path).finally(() => {
    if (lookups_in_flight.get(path) === lookup) lookups_in_flight.delete(path);
  });

  lookups_in_flight.set(path, lookup);

  return lookup;
}

async function run_lookup<T>(
  kind: RatchetLookupKind,
  path: string,
): Promise<LookupReply<T>> {
  if (Date.now() < (lookup_cooldowns.get(kind) ?? 0)) {
    return {
      data: undefined,
      error: "rate limited",
      code: "RATE_LIMIT_EXCEEDED",
      status: 429,
    } as LookupReply<T>;
  }

  const generation = lookup_generation;
  const response = await request<T>(path);

  if (response.status === 429 && generation === lookup_generation) {
    const secs = response.retry_after_secs ?? DEFAULT_COOLDOWN_SECS;

    lookup_cooldowns.set(kind, Date.now() + secs * 1000);
  }

  return response;
}

export function ask<T>(
  kind: RatchetLookupKind,
  path: string,
  is_background: boolean,
): Promise<LookupReply<T>> {
  return is_background ? get_lookup<T>(kind, path) : get_urgent_lookup<T>(path);
}

async function get_urgent_lookup<T>(path: string): Promise<LookupReply<T>> {
  const generation = lookup_generation;
  const deadline = Date.now() + URGENT_RETRY_WINDOW_MS;
  let response = await request<T>(path);

  while (response.status === 429 && Date.now() < deadline) {
    const wait_ms = Math.min(
      (response.retry_after_secs ?? DEFAULT_COOLDOWN_SECS) * 1000,
      URGENT_RETRY_WAIT_MS,
    );

    await new Promise((resolve) => setTimeout(resolve, wait_ms));
    if (generation !== lookup_generation) return response;
    response = await request<T>(path);
  }

  return response;
}
