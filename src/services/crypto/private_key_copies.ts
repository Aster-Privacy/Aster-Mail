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
import { p256 } from "@noble/curves/nist.js";

import { base64url_decode } from "./address_sender_identity";
import { array_to_base64 } from "./base64";

export interface PrivateKeyHolder {
  ratchet_identity_key?: string;
  ratchet_identity_public?: string;
  ratchet_signed_prekey?: string;
  ratchet_signed_prekey_public?: string;
}

const PRIVATE_FIELDS = [
  "ratchet_identity_key",
  "ratchet_signed_prekey",
] as const satisfies readonly (keyof PrivateKeyHolder)[];

function private_scalar(private_jwk: string): string {
  try {
    const { d } = JSON.parse(private_jwk) as { d?: unknown };

    return typeof d === "string" && d ? d.replace(/=+$/, "") : private_jwk;
  } catch {
    return private_jwk;
  }
}

export function private_key_ids(holder: PrivateKeyHolder): string[] {
  return PRIVATE_FIELDS.flatMap((field) => {
    const text = holder[field];

    return text ? [`${field}|${private_scalar(text)}`] : [];
  });
}

export function private_keys_agree(
  a: PrivateKeyHolder,
  b: PrivateKeyHolder,
): boolean {
  return PRIVATE_FIELDS.every((field) => {
    const texts = [a[field], b[field]];

    return (
      !texts[0] ||
      !texts[1] ||
      texts[0] === texts[1] ||
      private_scalar(texts[0]) === private_scalar(texts[1])
    );
  });
}

export function private_keys_are_held(
  entry: PrivateKeyHolder,
  holders: PrivateKeyHolder[],
): boolean {
  const held = new Set(holders.flatMap(private_key_ids));

  return private_key_ids(entry).every((id) => held.has(id));
}

function public_point(private_jwk: string): Uint8Array | null {
  let scalar: Uint8Array | null = null;

  try {
    scalar = base64url_decode(private_scalar(private_jwk));

    return p256.getPublicKey(scalar, false);
  } catch {
    return null;
  } finally {
    scalar?.fill(0);
  }
}

function coordinates_match(private_jwk: string, point: Uint8Array): boolean {
  try {
    const jwk = JSON.parse(private_jwk) as { x?: string; y?: string };

    return [jwk.x, jwk.y].every(
      (text, at) =>
        text === undefined ||
        array_to_base64(base64url_decode(text)) ===
          array_to_base64(point.slice(1 + at * 32, 33 + at * 32)),
    );
  } catch {
    return false;
  }
}

function private_key_works(private_jwk?: string, public_key?: string): boolean {
  if (!private_jwk || !public_key) return false;

  const point = public_point(private_jwk);

  return (
    point !== null &&
    array_to_base64(point) === public_key &&
    coordinates_match(private_jwk, point)
  );
}

export function with_derived_publics<T extends PrivateKeyHolder>(holder: T): T {
  const derived: PrivateKeyHolder = {};

  for (const field of PRIVATE_FIELDS) {
    const public_field = `${field.replace(/_key$/, "")}_public` as
      "ratchet_identity_public" | "ratchet_signed_prekey_public";
    const private_jwk = holder[field];

    if (!private_jwk || holder[public_field]) continue;

    const point = public_point(private_jwk);

    if (point) derived[public_field] = array_to_base64(point);
  }

  return Object.keys(derived).length > 0 ? { ...holder, ...derived } : holder;
}

function working_key_count(holder: PrivateKeyHolder): number {
  return [
    private_key_works(
      holder.ratchet_identity_key,
      holder.ratchet_identity_public,
    ),
    private_key_works(
      holder.ratchet_signed_prekey,
      holder.ratchet_signed_prekey_public,
    ),
  ].filter(Boolean).length;
}

export function works_better(
  copy: PrivateKeyHolder,
  held: PrivateKeyHolder,
): boolean {
  const is_same_text = PRIVATE_FIELDS.every(
    (field) => !copy[field] || !held[field] || copy[field] === held[field],
  );

  return !is_same_text && working_key_count(copy) > working_key_count(held);
}

export function order_private_copies<T extends PrivateKeyHolder>(
  copies: T[],
): T[] {
  if (copies.every((copy) => private_keys_agree(copies[0], copy))) {
    return copies;
  }

  return copies
    .map((copy) => ({
      copy,
      working: working_key_count(copy),
      ids: private_key_ids(copy).join("|"),
    }))
    .sort((a, b) => {
      if (a.working !== b.working) return b.working - a.working;
      if (a.ids === b.ids) return 0;

      return a.ids < b.ids ? -1 : 1;
    })
    .map(({ copy }) => copy);
}
