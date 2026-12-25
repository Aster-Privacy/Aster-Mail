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
import { useEffect, useSyncExternalStore } from "react";

import type { quote_basis } from "@/lib/reply_quote";

import { live_account_id } from "@/services/compose_owner";

export type quote_basis_stage = "unread" | "unauthenticated";

export type plain_quote_proof = "open" | quote_basis_stage;

interface stored_basis {
  basis: quote_basis;
  content_tag?: string;
  stage?: quote_basis_stage;
}

export interface quote_basis_details {
  content_tag?: string;
  stage?: quote_basis_stage;
  sender_checked?: boolean;
}

const MAX_STORED_BASES = 5000;

const UNPROVEN: quote_basis = { kind: "unproven" };

const bases = new Map<string, stored_basis>();
const basis_owners = new Map<string, string | null>();
const shown_bodies = new Map<string, number>();
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of Array.from(listeners)) listener();
}

function same_basis(a: quote_basis, b: quote_basis): boolean {
  if (a.kind !== b.kind) return false;

  return a.kind !== "pgp" || b.kind !== "pgp" || a.signed_by === b.signed_by;
}

function merged_basis(
  existing: stored_basis | undefined,
  next: stored_basis,
  sender_checked: boolean,
): stored_basis {
  if (!existing) return next;
  if (existing.basis.kind === "open") {
    return next.stage === "unread" ? existing : next;
  }
  if (existing.stage) {
    return next.stage === "unread" ? existing : next;
  }
  if (existing.basis.kind === "unproven") {
    return next.basis.kind === "pgp" ? next : existing;
  }
  if (next.basis.kind !== "pgp") return existing;

  if (existing.content_tag !== next.content_tag) {
    return {
      basis: { kind: "pgp", signed_by: null },
      content_tag: next.content_tag,
    };
  }

  return sender_checked ? next : existing;
}

export function record_quote_basis(
  mail_item_id: string | undefined,
  basis: quote_basis,
  { content_tag, stage, sender_checked = false }: quote_basis_details = {},
): void {
  if (!mail_item_id) return;

  const existing = bases.get(mail_item_id);
  const merged = merged_basis(
    existing,
    { basis, content_tag, stage },
    sender_checked,
  );

  bases.delete(mail_item_id);
  bases.set(mail_item_id, merged);
  basis_owners.set(
    mail_item_id,
    live_account_id() ?? basis_owners.get(mail_item_id) ?? null,
  );

  while (bases.size > MAX_STORED_BASES) {
    const oldest = bases.keys().next().value;

    if (oldest === undefined) break;
    bases.delete(oldest);
    basis_owners.delete(oldest);
  }

  if (
    !existing ||
    existing.stage !== merged.stage ||
    !same_basis(existing.basis, merged.basis)
  ) {
    notify();
  }
}

export function record_plain_quote_basis(
  mail_item_id: string | undefined,
  proof: plain_quote_proof,
): void {
  if (proof === "open") {
    record_quote_basis(mail_item_id, { kind: "open" });

    return;
  }

  record_quote_basis(mail_item_id, UNPROVEN, { stage: proof });
}

export function quote_basis_for(mail_item_id: string | undefined): quote_basis {
  return (mail_item_id && bases.get(mail_item_id)?.basis) || UNPROVEN;
}

export function is_quote_basis_settled(mail_item_id: string): boolean {
  const stored = bases.get(mail_item_id);

  return !!stored && !stored.stage;
}

export function clear_quote_basis(account_id?: string): void {
  for (const mail_item_id of Array.from(bases.keys())) {
    const owner = basis_owners.get(mail_item_id);

    if (account_id && owner && owner !== account_id) continue;
    bases.delete(mail_item_id);
    basis_owners.delete(mail_item_id);
  }

  notify();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function use_quote_basis(mail_item_id: string | undefined): quote_basis {
  const read = () => quote_basis_for(mail_item_id);

  return useSyncExternalStore(subscribe, read, read);
}

export function use_quote_text_ready(
  mail_item_id: string | undefined,
): boolean {
  const read = () => {
    const stored = mail_item_id ? bases.get(mail_item_id) : undefined;

    return !!stored && stored.stage !== "unread";
  };

  return useSyncExternalStore(subscribe, read, read);
}

export function is_body_shown(mail_item_id: string | undefined): boolean {
  return !!mail_item_id && (shown_bodies.get(mail_item_id) ?? 0) > 0;
}

export function mark_body_shown(mail_item_id: string): () => void {
  shown_bodies.set(mail_item_id, (shown_bodies.get(mail_item_id) ?? 0) + 1);

  let released = false;

  return () => {
    if (released) return;
    released = true;

    const count = (shown_bodies.get(mail_item_id) ?? 1) - 1;

    if (count > 0) shown_bodies.set(mail_item_id, count);
    else shown_bodies.delete(mail_item_id);
  };
}

export function use_body_shown(
  mail_item_id: string | undefined,
  is_visible: boolean,
): void {
  useEffect(() => {
    if (!mail_item_id || !is_visible) return;

    return mark_body_shown(mail_item_id);
  }, [mail_item_id, is_visible]);
}
