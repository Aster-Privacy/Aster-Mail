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
  derive_pq_identity_from_seed,
  embedded_pq_public,
  pq_identity_secret_works,
} from "./ratchet_keys";

export interface PqHolder {
  ratchet_pq_identity_key?: string;
  ratchet_pq_identity_public?: string;
  ratchet_pq_identity_seed?: string;
}

export type PqCopyCheck = (entry: PqHolder, holders: PqHolder[]) => boolean;

function secret_texts(holder: PqHolder): string[] {
  return [
    holder.ratchet_pq_identity_key,
    holder.ratchet_pq_identity_seed,
  ].filter((text): text is string => !!text);
}

function remembered<T>(compute: (text: string) => T): (text: string) => T {
  const known = new Map<string, T>();

  return (text) => {
    if (!known.has(text)) known.set(text, compute(text));

    return known.get(text) as T;
  };
}

export function pq_secret_match(): (a: PqHolder, b: PqHolder) => boolean {
  const expand = remembered(derive_pq_identity_from_seed);

  return (a, b) => {
    const keys = [a, b].map((holder) => holder.ratchet_pq_identity_key || "");
    const seeds = [a, b].map((holder) => holder.ratchet_pq_identity_seed || "");
    const holds_nothing = [0, 1].some((at) => !keys[at] && !seeds[at]);

    if (holds_nothing || (keys[0] && keys[0] === keys[1])) {
      return !seeds[0] || !seeds[1] || seeds[0] === seeds[1];
    }
    if (keys[0] && keys[1]) return false;
    if (seeds[0] && seeds[1] && seeds[0] !== seeds[1]) return false;

    const key = keys[0] || keys[1];
    const derived = key ? expand(keys[0] ? seeds[1] : seeds[0]) : null;

    return derived ? derived.pq_identity_secret === key : seeds[0] === seeds[1];
  };
}

export function pq_texts_are_held(
  entry: PqHolder,
  holders: PqHolder[],
): boolean {
  return secret_texts(entry).every((text) =>
    holders.some(
      (holder) =>
        holder.ratchet_pq_identity_key === text ||
        holder.ratchet_pq_identity_seed === text,
    ),
  );
}

function pq_secret_reader() {
  const public_of = remembered(embedded_pq_public);
  const expand = remembered(derive_pq_identity_from_seed);
  const works = remembered(pq_identity_secret_works);

  const claims = (holder: PqHolder): string[] =>
    [
      holder.ratchet_pq_identity_public,
      holder.ratchet_pq_identity_key &&
        public_of(holder.ratchet_pq_identity_key),
    ].filter((text): text is string => !!text);

  const working_secrets = (holder: PqHolder): Map<string, string> => {
    const working = new Map<string, string>();
    const stored = holder.ratchet_pq_identity_key;
    const derived = holder.ratchet_pq_identity_seed
      ? expand(holder.ratchet_pq_identity_seed)
      : null;

    if (derived) {
      working.set(derived.pq_identity_secret, derived.pq_identity_public);
    }
    if (stored && !working.has(stored) && works(stored)) {
      working.set(stored, public_of(stored)!);
    }

    return working;
  };

  return { claims, working_secrets };
}

export function holds_valid_pq_secret(holder: PqHolder): boolean {
  const publics = [...pq_secret_reader().working_secrets(holder).values()];
  const stated = holder.ratchet_pq_identity_public;

  return stated ? publics.includes(stated) : publics.length > 0;
}

export function pq_copy_check(): PqCopyCheck {
  const { claims, working_secrets } = pq_secret_reader();

  return (entry, holders) => {
    if (secret_texts(entry).length === 0) return true;

    const named = claims(entry);
    const alike = holders.filter(
      (holder) =>
        secret_texts(holder).length > 0 &&
        claims(holder).some((text) => named.includes(text)),
    );

    if (named.length === 0) return pq_texts_are_held(entry, holders);
    if (alike.length === 0) return false;
    if (pq_texts_are_held(entry, alike)) return true;

    const own = [...working_secrets(entry).keys()];
    const held = new Map(
      alike.flatMap((holder) => [...working_secrets(holder)]),
    );

    return own.length > 0
      ? own.every((secret) => held.has(secret))
      : [...held.values()].some((text) => named.includes(text));
  };
}
