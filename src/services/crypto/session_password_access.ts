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
import type { PrivateKey } from "openpgp";

import {
  get_passphrase_from_memory,
  get_vault_from_memory,
  matches_passphrase_in_memory,
} from "./memory_key_store";
import {
  get_active_session_password,
  get_session_handle,
  has_active_session_password,
  is_session_handle,
  is_session_secret_scoped,
  set_active_session_password,
  set_missing_session_key_handler,
  unlock_session_keys,
} from "./session_secret";

export const SESSION_PASSWORD_IDLE_MS = 5 * 60 * 1000;

export interface SessionPasswordRequest {
  verify: (candidate: string) => Promise<boolean>;
}

export type SessionPasswordPrompt = (
  request: SessionPasswordRequest,
) => Promise<Uint8Array | null>;

export interface SessionPasswordOptions {
  interactive: boolean;
  defer_key?: string;
}

let prompt_handler: SessionPasswordPrompt | null = null;
let pending_prompt: Promise<Uint8Array | null> | null = null;
let grant_bytes: Uint8Array | null = null;
let holders = 0;
let idle_timer: ReturnType<typeof setTimeout> | null = null;
let settling: Promise<void> | null = null;
const deferred_jobs = new Map<string, () => Promise<unknown>>();
const prompted_key_markers = new Set<string>();

export function register_session_password_prompt(
  handler: SessionPasswordPrompt,
): () => void {
  prompt_handler = handler;

  return () => {
    if (prompt_handler === handler) prompt_handler = null;
  };
}

export function session_password_needed(): boolean {
  if (!is_session_secret_scoped()) return false;

  const stored = get_passphrase_from_memory();

  if (stored === null || !is_session_handle(stored)) return false;

  return !has_active_session_password();
}

export function pending_session_password_jobs(): string[] {
  return [...deferred_jobs.keys()];
}

export function session_password_settled(): Promise<void> {
  return settling ?? Promise.resolve();
}

function grant_active(): boolean {
  return grant_bytes !== null && has_active_session_password();
}

function zero_grant(): void {
  if (idle_timer !== null) {
    clearTimeout(idle_timer);
    idle_timer = null;
  }
  const bytes = grant_bytes;

  grant_bytes = null;
  set_active_session_password(null);
  bytes?.fill(0);
}

function install_grant(bytes: Uint8Array): void {
  grant_bytes = bytes;
  set_active_session_password(bytes);
  if (idle_timer !== null) clearTimeout(idle_timer);
  idle_timer = setTimeout(() => {
    idle_timer = null;
    zero_grant();
  }, SESSION_PASSWORD_IDLE_MS);
}

async function ask_for_password(
  handler: SessionPasswordPrompt,
): Promise<Uint8Array | null> {
  const bytes = await handler({
    verify: (candidate) => matches_passphrase_in_memory(candidate),
  }).catch(() => null);

  if (!bytes || bytes.length === 0) return null;
  const matches = await matches_passphrase_in_memory(
    new TextDecoder().decode(bytes),
  );

  if (!matches) {
    bytes.fill(0);

    return null;
  }

  return bytes;
}

async function acquire_grant(): Promise<boolean> {
  if (grant_active()) return true;

  const handler = prompt_handler;

  if (!handler) return false;
  if (!pending_prompt) {
    pending_prompt = ask_for_password(handler).finally(() => {
      pending_prompt = null;
    });
  }

  const bytes = await pending_prompt;

  if (!bytes) return false;
  if (grant_bytes === bytes && grant_active()) return true;
  if (grant_active()) {
    bytes.fill(0);

    return true;
  }
  if (bytes.every((value) => value === 0)) return false;

  install_grant(bytes);

  return true;
}

async function settle_grant(): Promise<void> {
  holders += 1;
  try {
    while (deferred_jobs.size > 0 && grant_active()) {
      const [key, job] = deferred_jobs.entries().next().value as [
        string,
        () => Promise<unknown>,
      ];

      deferred_jobs.delete(key);
      await job().catch(() => undefined);
    }

    const password = get_active_session_password();

    if (password !== null) {
      await unlock_session_keys(get_vault_from_memory(), password).catch(
        () => undefined,
      );
    }
  } finally {
    holders -= 1;
    if (holders === 0) zero_grant();
  }
}

export async function with_session_password<T>(
  run: () => Promise<T>,
  options: SessionPasswordOptions,
): Promise<T | null> {
  if (!grant_active()) {
    if (!session_password_needed()) return run();

    if (!options.interactive || !prompt_handler) {
      if (options.defer_key) deferred_jobs.set(options.defer_key, run);

      return null;
    }

    if (!(await acquire_grant())) return null;
  }

  holders += 1;
  try {
    return await run();
  } finally {
    holders -= 1;
    if (holders === 0) {
      const next = settle_grant();

      settling = next.finally(() => {
        if (settling === next) settling = null;
      });
    }
  }
}

async function prompt_for_missing_key(
  attempt: (password: string) => Promise<PrivateKey>,
  fingerprint: string,
): Promise<PrivateKey | null> {
  if (!prompt_handler) return null;

  const marker = `${get_session_handle() ?? ""}|${fingerprint}`;

  if (prompted_key_markers.has(marker)) return null;
  prompted_key_markers.add(marker);

  return with_session_password(
    async () => {
      const password = get_active_session_password();

      return password === null ? null : attempt(password);
    },
    { interactive: true },
  ).catch(() => null);
}

set_missing_session_key_handler(prompt_for_missing_key);
