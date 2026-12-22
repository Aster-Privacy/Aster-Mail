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
import type { LanguageCode } from "@/services/translation/engine_types";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const MAX_REQUESTS = 200;

export interface TranslationRequest {
  language: LanguageCode;
}

const requests = new Map<string, TranslationRequest>();
const open_messages = new Map<string, number>();
const translatable_messages = new Map<string, number>();
const listeners = new Set<() => void>();
let vault_listener_registered = false;

function notify(): void {
  for (const listener of listeners) listener();
}

function retain(counts: Map<string, number>, id: string): () => boolean {
  counts.set(id, (counts.get(id) ?? 0) + 1);

  return () => {
    const remaining = (counts.get(id) ?? 1) - 1;

    if (remaining > 0) {
      counts.set(id, remaining);

      return false;
    }

    counts.delete(id);

    return true;
  };
}

function register_vault_listener(): void {
  if (vault_listener_registered) return;
  vault_listener_registered = true;
  import("@/services/crypto/memory_key_store")
    .then(({ on_vault_cleared }) =>
      on_vault_cleared(() => clear_translation_requests()),
    )
    .catch(() => {
      vault_listener_registered = false;
    });
}

export function get_translation_request(
  id: string,
): TranslationRequest | undefined {
  return requests.get(id);
}

export function request_translation(id: string, language: LanguageCode): void {
  if (!id) return;
  register_vault_listener();
  requests.delete(id);
  requests.set(id, { language });

  while (requests.size > MAX_REQUESTS) {
    const oldest = requests.keys().next().value;

    if (oldest === undefined) break;
    requests.delete(oldest);
  }

  notify();
}

export function clear_translation_requests(): void {
  if (requests.size === 0) return;
  requests.clear();
  notify();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function use_translation_request(
  id: string,
): TranslationRequest | undefined {
  const get_snapshot = useCallback(() => requests.get(id), [id]);

  return useSyncExternalStore(subscribe, get_snapshot, get_snapshot);
}

export function use_translation_request_scope(id: string): void {
  useEffect(() => {
    const release = retain(open_messages, id);

    return () => {
      if (release() && requests.delete(id)) notify();
    };
  }, [id]);
}

export function use_translatable_message(id: string, enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;

    const release = retain(translatable_messages, id);

    notify();

    return () => {
      if (release()) notify();
    };
  }, [id, enabled]);
}

export function use_can_translate(id: string): boolean {
  const get_snapshot = useCallback(() => translatable_messages.has(id), [id]);

  return useSyncExternalStore(subscribe, get_snapshot, get_snapshot);
}
