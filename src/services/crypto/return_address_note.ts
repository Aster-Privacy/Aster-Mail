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
import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64 } from "./base64";

export const RETURN_ADDRESS_PREFIX = "astermail_vault_return_address_";

const ADDRESS_DOMAIN = "aster-return-address-v1:";
const SALT_BYTES = 16;

function address_tag(salt: string, address: string): string {
  return array_to_base64(
    sha256(new TextEncoder().encode(`${ADDRESS_DOMAIN}${salt}:${address}`)),
  );
}

function read_note(user_id: string): { salt: string; tag: string } | null {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(`${RETURN_ADDRESS_PREFIX}${user_id}`) ?? "null",
    );
    const { salt, tag } = (parsed ?? {}) as { salt?: unknown; tag?: unknown };

    return typeof salt === "string" && typeof tag === "string"
      ? { salt, tag }
      : null;
  } catch {
    return null;
  }
}

export function has_return_address(user_id: string): boolean {
  return read_note(user_id) !== null;
}

export function matches_return_address(
  user_id: string,
  address: string,
): boolean {
  const note = read_note(user_id);

  return note !== null && address_tag(note.salt, address) === note.tag;
}

export function note_return_address(user_id: string, address: string): void {
  if (!address || matches_return_address(user_id, address)) return;

  const salt = array_to_base64(
    crypto.getRandomValues(new Uint8Array(SALT_BYTES)),
  );

  try {
    localStorage.setItem(
      `${RETURN_ADDRESS_PREFIX}${user_id}`,
      JSON.stringify({ salt, tag: address_tag(salt, address) }),
    );
  } catch {
    return;
  }
}
