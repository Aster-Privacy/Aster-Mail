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
import type { StoredIdentityPin } from "./ratchet_pin_records";
import type { ContactRead } from "./contact_entries";

import { verify_address_entry } from "./address_identity_entry";
import { base64_to_array, compute_hash } from "./key_manager_core";

export const RETIRED_KEYS_LIMIT = 64;

interface EntryKeys {
  kem_identity_key: string;
  signed_prekey: string;
  signed_prekey_signature?: string;
  pq_kem_public_key?: string | null;
}

export async function entry_endorser_fingerprints(
  pin_id: string,
  entry: EntryKeys | null,
): Promise<string[]> {
  if (!entry?.signed_prekey_signature) return [];

  try {
    const { endorsers } = verify_address_entry(pin_id, {
      ...entry,
      signed_prekey_signature: entry.signed_prekey_signature,
    });

    return await Promise.all(
      endorsers.map((endorser) => compute_hash(base64_to_array(endorser))),
    );
  } catch {
    return [];
  }
}

export function retired_field(
  fingerprint: string,
  ...sources: (readonly string[] | null | undefined)[]
): { retired?: string[] } {
  const kept: string[] = [];

  for (const source of sources) {
    for (const value of Array.isArray(source) ? source : []) {
      if (typeof value !== "string" || !value || value === fingerprint) {
        continue;
      }

      const index = kept.indexOf(value);

      if (index >= 0) kept.splice(index, 1);
      kept.push(value);
    }
  }

  const retired = kept.slice(-RETIRED_KEYS_LIMIT);

  return retired.length > 0 ? { retired } : {};
}

interface RetiredHistory {
  fingerprint: string;
  retired?: string[];
}

export function with_retired_of<T extends RetiredHistory>(
  kept: T,
  other: T,
): T {
  return {
    ...kept,
    ...retired_field(kept.fingerprint, kept.retired, other.retired),
  };
}

export function replaced_pin_field(
  existing: RetiredHistory | null | undefined,
  fingerprint: string,
): { retired?: string[] } {
  return retired_field(
    fingerprint,
    existing?.retired,
    existing ? [existing.fingerprint] : [],
  );
}

export function without_retired_key<T extends RetiredHistory>(
  pin: T | null,
  fingerprint: string | null,
): T | null {
  if (!pin || !fingerprint) return pin;

  const { retired, ...rest } = pin;

  return {
    ...rest,
    ...retired_field(
      pin.fingerprint,
      retired?.filter((value) => value !== fingerprint),
    ),
  } as T;
}

export function is_retired_key(
  existing: RetiredHistory,
  fingerprint: string,
): boolean {
  return (
    Array.isArray(existing.retired) && existing.retired.includes(fingerprint)
  );
}

export type TrustRecipientKeysResult = "trusted" | "retired" | "unreadable";

export function is_replaced_key(
  existing: RetiredHistory | null | undefined,
  fingerprint: string,
): boolean {
  return (
    !!existing &&
    existing.fingerprint !== fingerprint &&
    is_retired_key(existing, fingerprint)
  );
}

type ChangeTrace = { previous_fingerprint?: string } | null | undefined;

export function with_change_history(
  existing: StoredIdentityPin,
  change: ChangeTrace,
): StoredIdentityPin;
export function with_change_history(
  existing: StoredIdentityPin | null,
  change: ChangeTrace,
): StoredIdentityPin | null;
export function with_change_history(
  existing: StoredIdentityPin | null,
  change: ChangeTrace,
): StoredIdentityPin | null {
  const previous = change?.previous_fingerprint;

  if (!existing || typeof previous !== "string" || !previous) return existing;

  return {
    ...existing,
    ...retired_field(existing.fingerprint, existing.retired, [previous]),
  };
}

export function retired_fingerprints(
  existing: StoredIdentityPin | null,
  change: ChangeTrace,
): string[] {
  return with_change_history(existing, change)?.retired ?? [];
}

export function trust_refusal(
  reads: (ContactRead<unknown> | null)[],
  offered: [RetiredHistory | null, string | null][],
): "retired" | "unreadable" | null {
  const settled = reads.every(
    (read) => read?.state === "found" || read?.state === "absent",
  );

  if (!settled) return "unreadable";

  return offered.some(
    ([existing, fingerprint]) =>
      fingerprint !== null && is_replaced_key(existing, fingerprint),
  )
    ? "retired"
    : null;
}

interface OfferedPins {
  identity_fingerprint: string | null;
  owner_fingerprint?: string | null;
  retired?: string[];
  owner_retired?: string[];
}

function offers_retired(
  pinned: string | null | undefined,
  retired: string[] | undefined,
  offered: string | null,
): boolean {
  return (
    offered !== null && offered !== pinned && (retired ?? []).includes(offered)
  );
}

export function is_offered_key_retired(
  pins: OfferedPins,
  fingerprint: string | null,
  owner_fingerprint: string | null = null,
): boolean {
  return (
    offers_retired(pins.identity_fingerprint, pins.retired, fingerprint) ||
    offers_retired(
      pins.owner_fingerprint,
      pins.owner_retired,
      owner_fingerprint,
    )
  );
}

export function has_identity_history(existing: StoredIdentityPin): boolean {
  return (
    existing.address_rooted === true ||
    existing.rotated === true ||
    existing.confirmed === true ||
    (existing.retired?.length ?? 0) > 0
  );
}

export function is_identity_break(
  existing: StoredIdentityPin,
  fingerprint: string,
  address_scoped: boolean,
  endorsers: readonly string[],
): boolean {
  if (is_retired_key(existing, fingerprint)) return true;
  if (!address_scoped || endorsers.includes(existing.fingerprint)) return false;

  return has_identity_history(existing);
}
