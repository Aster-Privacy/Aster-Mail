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
  format_retired_at,
  is_format_refused,
} from "@/services/format_retirement/record";
import { note_message_below_floor } from "@/services/crypto/ratchet_verification_status";
import { get_vault_owner_id } from "@/services/crypto/memory_key_store";

const FLOOR_CLASS = "inbound_pq_floor";
const ITEM_FLOOR_CLASS = "inbound_item_floor";
const ITEM_FLOOR_KEY_PREFIX = "aster_format_floor";
const BELOW_FLOOR_MARKERS: ReadonlySet<number> = new Set([
  0x02, 0x03, 0x04, 0x05,
]);
const ITEM_MARKERS: ReadonlySet<number> = new Set([0x08, 0x09, 0x0a]);
const BELOW_ITEM_FLOOR_MARKERS: ReadonlySet<number> = new Set([
  0x02, 0x03, 0x04, 0x05, 0x06, 0x07,
]);
const UUID_V7 =
  /^([0-9a-f]{8})-([0-9a-f]{4})-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const floors_seen = new Map<string, number>();

export function opened_below_floor(marker: number): boolean {
  return BELOW_FLOOR_MARKERS.has(marker) && is_format_refused(FLOOR_CLASS);
}

function item_created_at(mail_item_id: string | undefined): number | null {
  const match = UUID_V7.exec(mail_item_id ?? "");

  return match ? parseInt(match[1] + match[2], 16) : null;
}

function floor_key(): string | null {
  const owner = get_vault_owner_id();

  return owner ? `${ITEM_FLOOR_KEY_PREFIX}:${owner}:${ITEM_FLOOR_CLASS}` : null;
}

function stored_floor_at(key: string | null): number {
  if (!key) return Number.NaN;

  try {
    const raw = globalThis.localStorage?.getItem(key);

    return raw ? Number(raw) : Number.NaN;
  } catch {
    return Number.NaN;
  }
}

function kept_floor_at(): number | null {
  const key = floor_key();
  const stored = stored_floor_at(key);
  const seen = floors_seen.get(key ?? "");
  const known = [seen, stored].filter(
    (at): at is number => typeof at === "number" && Number.isFinite(at),
  );

  return known.length > 0 ? Math.min(...known) : null;
}

function keep_floor_at(at: number): void {
  const key = floor_key();
  const kept = kept_floor_at();
  const next = kept === null ? at : Math.min(kept, at);

  floors_seen.set(key ?? "", next);
  if (!key) return;
  try {
    globalThis.localStorage?.setItem(key, String(next));
  } catch {
    return;
  }
}

export function item_floor_at(): number | null {
  const kept = kept_floor_at();

  if (kept === null) return null;

  const from_vault = format_retired_at(ITEM_FLOOR_CLASS);

  if (from_vault === null || kept <= from_vault) return kept;
  keep_floor_at(from_vault);

  return from_vault;
}

export function reset_kept_item_floors(): void {
  floors_seen.clear();
}

export function opened_below_item_floor(
  marker: number,
  mail_item_id: string | undefined,
): boolean {
  return (
    BELOW_ITEM_FLOOR_MARKERS.has(marker) && created_after_floor(mail_item_id)
  );
}

function created_after_floor(mail_item_id: string | undefined): boolean {
  const created_at = item_created_at(mail_item_id);

  if (created_at === null) return false;

  const floor_at = item_floor_at();

  return floor_at !== null && created_at > floor_at;
}

function settle_unbound(mail_item_id: string): boolean {
  console.warn("inbound envelope is not bound to its message");
  if (is_format_refused(ITEM_FLOOR_CLASS)) return false;
  note_message_below_floor(mail_item_id);

  return true;
}

async function record_item_floor(): Promise<void> {
  if (item_floor_at() !== null) return;
  keep_floor_at(Date.now());

  try {
    const retirement = await import("@/services/format_retirement");

    await retirement.record_format_floor(ITEM_FLOOR_CLASS);
  } catch {
    return;
  }
}

export function settle_unbound_body(mail_item_id?: string): boolean {
  if (!mail_item_id || !created_after_floor(mail_item_id)) return true;

  return settle_unbound(mail_item_id);
}

export async function settle_inbound_floor(
  marker: number,
  mail_item_id?: string,
): Promise<boolean> {
  if (opened_below_floor(marker) && import.meta.env.DEV) {
    console.warn("inbound envelope opened below the account floor", marker);
  }

  if (ITEM_MARKERS.has(marker)) {
    await record_item_floor();

    return true;
  }

  if (!mail_item_id || !opened_below_item_floor(marker, mail_item_id)) {
    return true;
  }

  return settle_unbound(mail_item_id);
}
