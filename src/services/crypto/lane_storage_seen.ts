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

import { array_to_base64, base64_to_array } from "./base64";
import { get_vault_owner_id } from "./memory_key_store";

const SEEN_PREFIX = "aster_lane_storage_seen:";
const CHECKED_PREFIX = "aster_lane_storage_checked:";
const SEEN_LIMIT = 1024;

const seen_identities = new Set<string>();

function seen_key(): string | null {
  const user_id = get_vault_owner_id();

  return user_id ? `${SEEN_PREFIX}${user_id}` : null;
}

function read_seen(key: string | null): string[] {
  if (!key) return [];

  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");

    return Array.isArray(parsed)
      ? parsed.filter((entry): entry is string => typeof entry === "string")
      : [];
  } catch {
    return [];
  }
}

function mark_of(identity_public: string): string {
  return array_to_base64(sha256(base64_to_array(identity_public)));
}

export function note_sealed_identity(identity_public: string): void {
  if (seen_identities.has(identity_public)) return;

  seen_identities.add(identity_public);

  const key = seen_key();

  if (!key) return;

  const mark = mark_of(identity_public);
  const kept = read_seen(key).filter((entry) => entry !== mark);

  try {
    localStorage.setItem(
      key,
      JSON.stringify([mark, ...kept].slice(0, SEEN_LIMIT)),
    );
  } catch {
    return;
  }
}

export function has_sealed_identity(identity_public: string): boolean {
  return (
    seen_identities.has(identity_public) ||
    read_seen(seen_key()).includes(mark_of(identity_public))
  );
}

export function rows_checked_key(user_id: string): string {
  return `${CHECKED_PREFIX}${user_id}`;
}

export function forget_rows_checked(): void {
  const user_id = get_vault_owner_id();

  if (!user_id) return;

  try {
    localStorage.removeItem(rows_checked_key(user_id));
  } catch {
    return;
  }
}

export function forget_sealed_identities(): void {
  seen_identities.clear();
}
