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
export const RECOVERY_BACKUP_FLOOR_KEY_PREFIX = "aster_recovery_backup_floor:";
export const MAX_RECOVERY_BACKUP_GENERATION = Number.MAX_SAFE_INTEGER;
export const MAX_RECOVERY_BACKUP_GENERATION_STEP = 1024;

export interface RecoveryBackupBinding {
  user_id: string;
  generation: number;
}

export class RecoveryBackupBindingUnavailableError extends Error {
  constructor() {
    super("recovery backup generation is not available yet");
    this.name = "RecoveryBackupBindingUnavailableError";
  }
}

export function usable_recovery_backup_generation(value: unknown): number {
  return typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value > 0 &&
    value < MAX_RECOVERY_BACKUP_GENERATION
    ? value
    : 0;
}

export class RecoveryBackupStaleError extends Error {
  constructor() {
    super("recovery backup is older than one this device has seen");
    this.name = "RecoveryBackupStaleError";
  }
}

export class RecoveryBackupOlderError extends RecoveryBackupStaleError {
  constructor(readonly can_continue: boolean) {
    super();
    this.name = "RecoveryBackupOlderError";
  }
}

export function ungenerated_backup_refused(): boolean {
  const raw = (import.meta.env as Record<string, unknown>)
    .VITE_REFUSE_UNGENERATED_RECOVERY_BACKUP;

  return raw === "1" || raw === "true";
}

function floor_key(user_id: string): string {
  return `${RECOVERY_BACKUP_FLOOR_KEY_PREFIX}${user_id}`;
}

export function read_recovery_backup_floor(user_id: string): number {
  if (!user_id) return 0;

  try {
    const raw = globalThis.localStorage?.getItem(floor_key(user_id));

    return usable_recovery_backup_generation(raw ? Number(raw) : 0);
  } catch {
    return 0;
  }
}

export function raise_recovery_backup_floor(
  user_id: string,
  generation: number,
): void {
  if (!user_id || !usable_recovery_backup_generation(generation)) return;

  if (generation <= read_recovery_backup_floor(user_id)) return;

  try {
    globalThis.localStorage?.setItem(floor_key(user_id), String(generation));
  } catch {
    return;
  }
}

export function forget_recovery_backup_floor(user_id: string): void {
  try {
    globalThis.localStorage?.removeItem(floor_key(user_id));
  } catch {
    return;
  }
}

export function next_recovery_backup_binding(
  user_id: string,
  known_generation = 0,
): RecoveryBackupBinding {
  const known =
    Number.isSafeInteger(known_generation) && known_generation > 0
      ? known_generation
      : 0;

  return {
    user_id,
    generation: Math.max(read_recovery_backup_floor(user_id), known) + 1,
  };
}

export function backup_floor_within_reach(
  local_floor: number,
  server_floor: number,
): boolean {
  const server = usable_recovery_backup_generation(server_floor);

  if (!server && server_floor !== 0) return true;

  return (
    usable_recovery_backup_generation(local_floor) + 1 - server <=
    MAX_RECOVERY_BACKUP_GENERATION_STEP
  );
}

export function is_backup_ahead(
  binding: RecoveryBackupBinding | null,
  server_floor: number | null,
): boolean {
  return (
    binding !== null &&
    server_floor !== null &&
    !backup_floor_within_reach(binding.generation - 1, server_floor)
  );
}

export function fit_recovery_backup_binding(
  binding: RecoveryBackupBinding,
): RecoveryBackupBinding | null {
  return usable_recovery_backup_generation(binding.generation) ? binding : null;
}
