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

import {
  safe_session_get,
  safe_session_remove,
  safe_session_set,
} from "./safe_storage";

const STORAGE_KEY = "aster_pending_address_change";
const ENCRYPTED_PREFIX = "v1:";

export interface PendingAddressChange {
  current_address: string;
  local_part: string;
  domain: string;
  expires_at: string;
}

let pending_write: {
  ticket: string;
  change: PendingAddressChange;
} | null = null;

function is_pending_address_change(
  value: unknown,
): value is PendingAddressChange {
  if (typeof value !== "object" || value === null) return false;

  const record = value as Record<string, unknown>;

  return ["current_address", "local_part", "domain", "expires_at"].every(
    (field) => typeof record[field] === "string",
  );
}

export async function save_pending_address_change({
  current_address,
  local_part,
  domain,
  expires_at,
}: PendingAddressChange): Promise<void> {
  clear_pending_address_change();
  const change = { current_address, local_part, domain, expires_at };

  try {
    const ticket = crypto.randomUUID();

    if (!safe_session_set(STORAGE_KEY, ticket)) return;
    pending_write = { ticket, change };

    const { secure_encrypt } = await import("@/services/crypto/secure_storage");
    const encrypted = await secure_encrypt(JSON.stringify(change));

    if (safe_session_get(STORAGE_KEY) !== ticket) return;
    if (safe_session_set(STORAGE_KEY, ENCRYPTED_PREFIX + encrypted)) {
      pending_write = null;
    }
  } catch {
    return;
  }
}

export function clear_pending_address_change(): void {
  pending_write = null;
  safe_session_remove(STORAGE_KEY);
}

export async function read_pending_address_change(
  current_address: string,
): Promise<PendingAddressChange | null> {
  const stored = safe_session_get(STORAGE_KEY);

  if (!stored) return null;
  let parsed: unknown;

  if (pending_write?.ticket === stored) {
    parsed = pending_write.change;
  } else if (stored.startsWith(ENCRYPTED_PREFIX)) {
    try {
      const { secure_decrypt } = await import("@/services/crypto/secure_storage");

      const encrypted = stored.slice(ENCRYPTED_PREFIX.length);

      parsed = JSON.parse(await secure_decrypt(encrypted));
    } catch {
      return null;
    }
    if (safe_session_get(STORAGE_KEY) !== stored) return null;
  } else {
    clear_pending_address_change();

    return null;
  }

  if (
    !is_pending_address_change(parsed) ||
    !(Date.parse(parsed.expires_at) > Date.now())
  ) {
    clear_pending_address_change();

    return null;
  }

  return parsed.current_address.toLowerCase() === current_address.toLowerCase()
    ? parsed
    : null;
}

export function resume_pending_address_change(
  current_address: string | undefined,
  resume: (change: PendingAddressChange) => void,
): (() => void) | undefined {
  if (!current_address) return;

  let active = true;

  void read_pending_address_change(current_address).then((pending) => {
    if (active && pending) resume(pending);
  });

  return () => {
    active = false;
  };
}

export async function extend_pending_address_change(
  current_address: string,
  expires_at: string,
): Promise<void> {
  const stored = safe_session_get(STORAGE_KEY);
  const pending = await read_pending_address_change(current_address);

  if (pending && safe_session_get(STORAGE_KEY) === stored) {
    await save_pending_address_change({ ...pending, expires_at });
  }
}

export async function is_address_change_resumable(
  current_address: string | undefined,
  is_dialog_open: boolean,
): Promise<boolean> {
  if (is_dialog_open || !current_address) return false;

  return (await read_pending_address_change(current_address)) !== null;
}
