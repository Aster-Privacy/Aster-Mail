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
import { useSyncExternalStore } from "react";

import { api_client } from "@/services/api/client";

export const SENT_COPIES_PATH = "/settings/v1/preferences/sent-copies";

let cached: boolean | null = null;
let generation = 0;
const listeners = new Set<() => void>();

async function settle<T>(request: () => Promise<T>): Promise<T | null> {
  try {
    return await request();
  } catch {
    return null;
  }
}

function publish(value: boolean | null): void {
  if (cached === value) return;
  cached = value;
  listeners.forEach((listener) => listener());
}

export function peek_saves_sent_copies(): boolean | null {
  return cached;
}

export function subscribe_saves_sent_copies(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function clear_saves_sent_copies_cache(): void {
  generation += 1;
  publish(null);
}

export async function load_saves_sent_copies(): Promise<boolean | null> {
  const started = ++generation;
  const response = await settle(() =>
    api_client.get<{ save_sent_copies: boolean }>(SENT_COPIES_PATH),
  );

  if (!response || response.error) return cached;
  if (typeof response.data?.save_sent_copies !== "boolean") return cached;
  if (started !== generation) return cached;

  publish(response.data.save_sent_copies);

  return response.data.save_sent_copies;
}

export async function set_saves_sent_copies(enabled: boolean): Promise<void> {
  const previous = cached;
  const started = ++generation;

  publish(enabled);

  const response = await settle(() =>
    api_client.put<{ save_sent_copies: boolean }>(SENT_COPIES_PATH, {
      save_sent_copies: enabled,
    }),
  );

  if (
    !response ||
    response.error ||
    typeof response.data?.save_sent_copies !== "boolean"
  ) {
    if (started === generation) publish(previous);
    throw new Error(response?.error || "sent_copies_save_failed");
  }

  if (started === generation) publish(response.data.save_sent_copies);
}

export function sent_copy_expected(sent_id?: string | null): boolean {
  if (sent_id && !sent_id.startsWith("temp_")) return true;

  return cached !== false;
}

export function use_saves_sent_copies(): boolean | null {
  return useSyncExternalStore(
    subscribe_saves_sent_copies,
    peek_saves_sent_copies,
    peek_saves_sent_copies,
  );
}
