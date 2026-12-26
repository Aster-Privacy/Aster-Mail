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
import { ignore_error } from "@/lib/ignore_error";

const REFUSAL_KEY_PREFIX = "aster_recovery_backup_refusal:";
const REFUSAL_SERVER_CODE = "STEP_UP_REQUIRED";

export interface BackupRefusal {
  code_set: string;
  dismissed: boolean;
}

export function is_backup_refusal(response: {
  status?: number;
  server_code?: string;
}): boolean {
  return (
    response.status === 403 && response.server_code === REFUSAL_SERVER_CODE
  );
}

export function read_backup_refusal(user_id: string): BackupRefusal | null {
  try {
    const raw = localStorage.getItem(`${REFUSAL_KEY_PREFIX}${user_id}`);

    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<BackupRefusal>;

    if (typeof parsed.code_set !== "string") return null;

    return { code_set: parsed.code_set, dismissed: parsed.dismissed === true };
  } catch (caught) {
    ignore_error("services/crypto/recovery_backup_refusal:read", caught);

    return null;
  }
}

function write_backup_refusal(
  user_id: string,
  refusal: BackupRefusal,
): boolean {
  try {
    localStorage.setItem(
      `${REFUSAL_KEY_PREFIX}${user_id}`,
      JSON.stringify(refusal),
    );

    return true;
  } catch (caught) {
    ignore_error("services/crypto/recovery_backup_refusal:write", caught);

    return false;
  }
}

export function remember_backup_refusal(
  user_id: string,
  code_set: string,
): void {
  if (read_backup_refusal(user_id)?.code_set === code_set) return;

  write_backup_refusal(user_id, { code_set, dismissed: false });
}

export function dismiss_backup_refusal(user_id: string): boolean {
  const refusal = read_backup_refusal(user_id);

  if (!refusal) return true;

  return write_backup_refusal(user_id, { ...refusal, dismissed: true });
}

export function clear_backup_refusal(user_id: string): void {
  try {
    localStorage.removeItem(`${REFUSAL_KEY_PREFIX}${user_id}`);
  } catch (caught) {
    ignore_error("services/crypto/recovery_backup_refusal:clear", caught);
  }
}
