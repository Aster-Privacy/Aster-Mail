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
import type { EncryptedVault } from "./key_manager_core";

import { get_sync_format_readiness } from "../api/sync_format_readiness";

import { get_vault_from_memory, get_vault_owner_id } from "./memory_key_store";
import {
  canonicalize_recovery_code,
  is_valid_recovery_code,
} from "./recovery_key";
import {
  marks_bound_backup,
  recovery_codes_of,
} from "./recovery_backup_refresh";
import { adopt_latest_vault_when } from "./vault_cas_write";

export const CURRENT_RECOVERY_CODE_SEGMENTS = 4;

let is_dismissed_for_session = false;
let dismissed_owner_id: string | null = null;

function is_dismissed_for_current_account(): boolean {
  const owner_id = get_vault_owner_id();

  return is_dismissed_for_session && dismissed_owner_id === owner_id;
}

export function is_outdated_recovery_code(code: unknown): boolean {
  if (typeof code !== "string" || !is_valid_recovery_code(code)) return false;

  return (
    canonicalize_recovery_code(code).split("-").length - 1 <
    CURRENT_RECOVERY_CODE_SEGMENTS
  );
}

export function has_outdated_recovery_codes(
  codes: readonly unknown[] | null | undefined,
): boolean {
  if (!Array.isArray(codes)) return false;

  return codes.some((code) => is_outdated_recovery_code(code));
}

export function needs_new_recovery_codes(
  vault: EncryptedVault | null | undefined,
  requires_bound_backup: boolean,
): boolean {
  if (has_outdated_recovery_codes(vault?.recovery_codes)) return true;

  return requires_bound_backup && !!vault && !marks_bound_backup(vault);
}

function needs_required_replacement(
  vault: EncryptedVault | null | undefined,
  requires_bound_backup: boolean,
): boolean {
  if (!vault || recovery_codes_of(vault).length > 0) return false;

  return needs_new_recovery_codes(vault, requires_bound_backup);
}

export async function confirm_outdated_recovery_codes(): Promise<boolean> {
  const has_outdated = (vault: EncryptedVault | null) =>
    has_outdated_recovery_codes(vault?.recovery_codes);

  if (!has_outdated(get_vault_from_memory())) return false;

  return (await adopt_latest_vault_when(has_outdated)) !== null;
}

export async function requires_bound_recovery_backup(): Promise<boolean> {
  try {
    return (await get_sync_format_readiness()).recovery_backup_bound === true;
  } catch {
    return false;
  }
}

export function is_recovery_code_refresh_deferred(): boolean {
  return is_dismissed_for_current_account();
}

export function dismiss_recovery_code_refresh(): void {
  const owner_id = get_vault_owner_id();

  is_dismissed_for_session = true;
  dismissed_owner_id = owner_id;
}

export function reset_recovery_code_refresh(): void {
  is_dismissed_for_session = false;
  dismissed_owner_id = null;
}

export async function confirm_recovery_code_refresh_due(
  has_codes: boolean,
): Promise<boolean> {
  if (!has_codes || is_recovery_code_refresh_deferred()) return false;

  if (!needs_required_replacement(get_vault_from_memory(), true)) return false;

  const requires_bound = await requires_bound_recovery_backup();

  if (!needs_required_replacement(get_vault_from_memory(), requires_bound)) {
    return false;
  }

  const adopted = await adopt_latest_vault_when(
    (vault) => !needs_required_replacement(vault, requires_bound),
  );

  return adopted === null;
}
