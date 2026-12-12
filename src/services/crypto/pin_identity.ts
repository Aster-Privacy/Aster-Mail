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
import { canonical_peer_address, unicode_address_form } from "./peer_address";

import { has_at_sign_lookalike } from "@/lib/at_sign_lookalikes";

export type PeerKind = "builtin" | "hosted" | "external";

export interface PinContact {
  id: string;
  kind: PeerKind;
  address: string;
  spellings: string[];
  former_ids: string[];
}

export class InvalidPeerAddressError extends Error {
  constructor() {
    super("invalid peer address");
    this.name = "InvalidPeerAddressError";
  }
}

function split_pin_address(
  lowered: string,
): { local: string; domain: string } | null {
  const at = lowered.lastIndexOf("@");

  if (at === -1) return null;

  return { local: lowered.slice(0, at), domain: lowered.slice(at + 1) };
}

function base_local_part(local: string): string {
  const plus = local.indexOf("+");

  return plus === -1 ? local : local.slice(0, plus);
}

function legacy_pin_id(raw: string, kind: PeerKind): string {
  const lowered = raw.trim().toLowerCase();
  const parts = split_pin_address(lowered);

  if (!parts || kind === "external") return lowered;

  const base = base_local_part(parts.local);
  const local = kind === "builtin" ? base.replace(/\./g, "") : base;

  if (!local || !parts.domain) return lowered;

  return `${local}@${parts.domain}`;
}

function is_address_like(lowered: string): boolean {
  return (
    lowered.includes("@") ||
    lowered.includes("<") ||
    has_at_sign_lookalike(lowered)
  );
}

export function try_canonical_pin_id(
  raw: string,
  kind: PeerKind,
): string | null {
  const lowered = raw.trim().toLowerCase();

  if (!is_address_like(lowered)) return lowered;

  const address = canonical_peer_address(raw);

  if (address === null) return null;

  return legacy_pin_id(address, kind);
}

function exact_pin_address(raw: string, kind: PeerKind): string | null {
  const lowered = raw.trim().toLowerCase();

  if (!is_address_like(lowered)) return lowered;

  const address = canonical_peer_address(raw);
  const parts = address === null ? null : split_pin_address(address);

  if (!parts || kind !== "builtin") return address;

  const base = base_local_part(parts.local);
  const dotless = base.replace(/\./g, "");

  if (!dotless) return address;

  return `${dotless}${parts.local.slice(base.length)}@${parts.domain}`;
}

export function names_exact_contact(raw: string, contact: PinContact): boolean {
  return (
    try_canonical_pin_id(raw, contact.kind) === contact.id &&
    exact_pin_address(raw, contact.kind) === contact.address
  );
}

export function canonical_pin_id(raw: string, kind: PeerKind): string {
  const id = try_canonical_pin_id(raw, kind);

  if (id === null) throw new InvalidPeerAddressError();

  return id;
}

function same_contact(spelling: string, kind: PeerKind, id: string): boolean {
  return try_canonical_pin_id(spelling, kind) === id;
}

function with_decomposed(candidates: string[]): string[] {
  return candidates.flatMap((candidate) => [
    candidate,
    candidate.normalize("NFD"),
  ]);
}

function owned_spellings(
  candidates: string[],
  kind: PeerKind,
  id: string,
): string[] {
  return [...new Set(with_decomposed(candidates))].filter(
    (spelling) => spelling !== "" && same_contact(spelling, kind, id),
  );
}

function former_pin_ids(raw: string, kind: PeerKind, id: string): string[] {
  const formers = [legacy_pin_id(raw, kind)];

  if (id.includes("@")) {
    const unicode = unicode_address_form(id);

    formers.push(`${id}.`);
    if (unicode) formers.push(unicode, `${unicode}.`);
  }

  return owned_spellings(formers, kind, id).filter((former) => former !== id);
}

function stored_spellings(raw: string, canonical: string): string[] {
  const untrimmed = raw.toLowerCase();
  const lowered = untrimmed.trim();
  const parts = split_pin_address(lowered);
  const variants = [canonical, lowered, untrimmed];

  if (parts) {
    const base = base_local_part(parts.local);

    if (base && parts.domain) {
      const tag = parts.local.slice(base.length);
      const dotless = base.replace(/\./g, "");

      if (tag && dotless) variants.push(`${dotless}${tag}@${parts.domain}`);

      variants.push(`${base}@${parts.domain}`);
    }
  }

  return [...new Set(variants)].filter((variant) => variant !== "");
}

export function describe_pin_contact(raw: string, kind: PeerKind): PinContact {
  const id = canonical_pin_id(raw, kind);
  const address = canonical_peer_address(raw);
  const exact = exact_pin_address(raw, kind) ?? id;
  const former_ids = former_pin_ids(raw, kind, id);
  const spellings =
    kind === "external"
      ? [id, raw.toLowerCase(), raw.trim().toLowerCase()]
      : [
          ...stored_spellings(raw, id),
          ...(address ? stored_spellings(address, id) : []),
        ];

  return {
    id,
    kind,
    address: exact,
    spellings: owned_spellings([...spellings, ...former_ids], kind, id),
    former_ids,
  };
}

export function dotted_spellings(canonical: string, limit: number): string[] {
  const parts = split_pin_address(canonical);

  if (!parts || parts.local.length < 2 || limit <= 0) return [];

  const letters = [...parts.local];
  const gaps = letters.length - 1;
  const spellings: string[] = [];

  const spell = (dots: number[]): string => {
    const marked = new Set(dots);

    return (
      letters
        .map((letter, index) => (marked.has(index) ? `${letter}.` : letter))
        .join("") + `@${parts.domain}`
    );
  };

  const place = (remaining: number, start: number, dots: number[]): void => {
    if (spellings.length >= limit) return;

    if (remaining === 0) {
      spellings.push(spell(dots));

      return;
    }

    for (let gap = start; gap <= gaps - remaining; gap += 1) {
      place(remaining - 1, gap + 1, [...dots, gap]);

      if (spellings.length >= limit) return;
    }
  };

  for (let count = 1; count <= gaps && spellings.length < limit; count += 1) {
    place(count, 0, []);
  }

  return spellings;
}

export async function resolve_peer_kind(raw: string): Promise<PeerKind | null> {
  const trimmed = raw.trim().toLowerCase();

  if (!trimmed) return null;
  if (!is_address_like(trimmed)) return "external";

  const lowered = canonical_peer_address(raw);

  if (lowered === null) return null;

  try {
    const { is_internal_email } = await import("@/services/api/keys");

    if (is_internal_email(lowered)) return "builtin";

    const { classify_recipients, get_cached_recipient_classification } =
      await import("@/services/recipient_classification");
    const known =
      get_cached_recipient_classification(lowered) ??
      (await classify_recipients([lowered], { require_resolved: true }))
        .values()
        .next().value;

    if (known === "internal") return "hosted";

    return known === "external" ? "external" : null;
  } catch {
    return null;
  }
}

export async function resolve_pin_contact(
  raw: string,
): Promise<PinContact | null> {
  const kind = await resolve_peer_kind(raw);

  if (!kind || try_canonical_pin_id(raw, kind) === null) return null;

  return describe_pin_contact(raw, kind);
}
