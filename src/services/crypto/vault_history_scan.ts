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
import { safe_local_get, safe_local_set } from "@/lib/safe_storage";
import { array_to_base64 } from "@/services/crypto/base64";

type HistoryScanKind = "ratchet" | "pgp" | "identity_text";

const SCAN_PREFIX = "aster_vault_history_scan_v1:";
const DAY_MS = 24 * 60 * 60 * 1000;
const SCAN_VALID_MS = 7 * DAY_MS;

function scan_key(kind: HistoryScanKind, user_id: string): string {
  return `${SCAN_PREFIX}${kind}:${user_id}`;
}

async function held_digest(held: readonly string[]): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify([...held].sort())),
  );

  return array_to_base64(new Uint8Array(digest));
}

export async function history_scan_is_current(
  kind: HistoryScanKind,
  user_id: string,
  held: readonly string[],
  unopened_sent_at = 0,
): Promise<boolean> {
  const stored = safe_local_get(scan_key(kind, user_id));

  if (!stored) return false;

  const [scanned_at, digest] = stored.split("|");
  const age_ms = Date.now() - Number(scanned_at);
  const valid_ms =
    unopened_sent_at > Number(scanned_at) ? DAY_MS : SCAN_VALID_MS;

  if (!(age_ms >= 0 && age_ms < valid_ms)) return false;

  return digest === (await held_digest(held));
}

export async function note_history_scan(
  kind: HistoryScanKind,
  user_id: string,
  held: readonly string[],
): Promise<void> {
  safe_local_set(
    scan_key(kind, user_id),
    `${Date.now()}|${await held_digest(held)}`,
  );
}
