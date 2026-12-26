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
const session_owners = new WeakMap<object, string>();

export class RatchetSessionOwnerError extends Error {
  constructor() {
    super("Ratchet session belongs to a different account");
    this.name = "RatchetSessionOwnerError";
  }
}

export async function capture_session_owner(): Promise<string | null> {
  try {
    const { get_current_account_id } = await import(
      "@/services/account_manager"
    );

    return await get_current_account_id();
  } catch {
    return null;
  }
}

export async function resolve_session_owner(
  captured: string | null | undefined,
): Promise<string | null> {
  return captured !== undefined ? captured : await capture_session_owner();
}

export function assert_session_owner(
  current: string | null,
  ratchet: object,
  owner: string | null,
): void {
  const captured = session_owners.get(ratchet) ?? owner;

  if (
    (owner && captured !== owner) ||
    (current && captured && captured !== current)
  ) {
    throw new RatchetSessionOwnerError();
  }
}

export function bind_session_owner(
  ratchet: object,
  owner: string | null,
): void {
  if (owner && !session_owners.has(ratchet)) {
    session_owners.set(ratchet, owner);
  }
}

export function session_owner_of(ratchet: object): string | null {
  return session_owners.get(ratchet) ?? null;
}
