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
import { peek_account_key_capabilities } from "@/services/api/account_key";
import {
  is_format_refused,
  is_format_retired,
} from "@/services/format_retirement/record";

export const OPEN_FLOOR_KEY_PREFIX = "aster_vault_open_floor:";

let bound_seen = false;
let last_open_bound: boolean | null = null;
let unchecked_open: OwnVaultOpen | null = null;
let floor_owner: string | null = null;

export interface OwnVaultOpen {
  bound: boolean;
  iterations: number;
}

export interface VaultOpenFloor {
  strong_kdf: boolean;
  bound: boolean;
}

export function note_own_vault_opened(
  bound: boolean,
  iterations?: number,
): void {
  last_open_bound = bound;
  if (bound) bound_seen = true;
  if (iterations !== undefined && vault_open_floor_enabled()) {
    unchecked_open = { bound, iterations };
  }
}

export function take_own_vault_open(): OwnVaultOpen | null {
  const taken = unchecked_open;

  unchecked_open = null;

  return taken;
}

function open_floor_key(user_id: string): string {
  return `${OPEN_FLOOR_KEY_PREFIX}${user_id}`;
}

export function read_vault_open_floor(user_id: string): VaultOpenFloor {
  try {
    const raw = globalThis.localStorage?.getItem(open_floor_key(user_id));
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    const record =
      parsed && typeof parsed === "object"
        ? (parsed as Record<string, unknown>)
        : {};

    return {
      strong_kdf: record.strong_kdf === true,
      bound: record.bound === true,
    };
  } catch {
    return { strong_kdf: false, bound: false };
  }
}

export function raise_vault_open_floor(
  user_id: string,
  seen: VaultOpenFloor,
): void {
  const current = read_vault_open_floor(user_id);

  write_vault_open_floor(user_id, {
    strong_kdf: current.strong_kdf || seen.strong_kdf,
    bound: current.bound || seen.bound,
  });
}

export function write_vault_open_floor(
  user_id: string,
  next: VaultOpenFloor,
): void {
  const stored = read_vault_open_floor(user_id);

  if (next.strong_kdf === stored.strong_kdf && next.bound === stored.bound) {
    return;
  }

  try {
    globalThis.localStorage?.setItem(
      open_floor_key(user_id),
      JSON.stringify(next),
    );
  } catch {
    return;
  }
}

export function clear_vault_open_floor(user_id: string): void {
  if (floor_owner === user_id) floor_owner = null;

  try {
    globalThis.localStorage?.removeItem(open_floor_key(user_id));
  } catch {
    return;
  }
}

export function note_vault_floor_owner(user_id: string | null): void {
  floor_owner = user_id;
}

function owner_holds_bound_floor(): boolean {
  if (!floor_owner) return false;

  return read_vault_open_floor(floor_owner).bound;
}

export function note_own_vault_sealed(bound: boolean): void {
  if (bound) bound_seen = true;
}

export function own_vault_last_open_bound(): boolean | null {
  return last_open_bound;
}

export function own_vault_bound_seen(): boolean {
  return bound_seen;
}

export function server_requests_bound_vault(): boolean {
  return peek_account_key_capabilities().bound_vault_writes === true;
}

export function vault_write_binds(own_vault: boolean): boolean {
  if (server_requests_bound_vault()) return true;
  if (!own_vault) return false;

  if (bound_seen || is_format_retired("vault_unbound")) return true;

  return vault_open_floor_enabled() && owner_holds_bound_floor();
}

function env_flag(name: string): boolean {
  const raw = (import.meta.env as Record<string, unknown>)[name];

  return raw === "1" || raw === "true";
}

export function vault_open_floor_enabled(): boolean {
  return env_flag("VITE_ENFORCE_VAULT_OPEN_FLOOR");
}

export function own_vault_open_refuses_unbound(): boolean {
  if (!vault_open_floor_enabled()) return false;

  return is_format_refused("vault_unbound");
}

export function reset_vault_binding_state(): void {
  bound_seen = false;
  last_open_bound = null;
  unchecked_open = null;
  floor_owner = null;
}
