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
  open_contact,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
  type ContactRead,
  type ContactSlot,
} from "./contact_entries";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  is_settled,
  load_identity_pin,
  settled_value,
} from "./ratchet_pin_records";
import { OWNER_KEY_EVIDENCE_PREFIX } from "./storage_key_names";

interface OwnerKeyEvidence {
  owner: string;
  seen_at: number;
}

type StoredEvidence = Record<string, OwnerKeyEvidence>;

export type OwnerKeyProof = "new" | "matched" | "conflict" | "unproven";

const MAX_IDENTITIES = 24;
const OWNER_FINGERPRINT = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;

function stored_evidence(value: unknown): StoredEvidence {
  const evidence: StoredEvidence = {};

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return evidence;
  }

  for (const [identity, entry] of Object.entries(
    value as Record<string, Partial<OwnerKeyEvidence> | null>,
  )) {
    if (typeof entry?.owner !== "string") continue;
    if (typeof entry.seen_at !== "number") continue;

    const owner = entry.owner.toLowerCase();

    if (OWNER_FINGERPRINT.test(owner)) {
      evidence[identity] = { owner, seen_at: entry.seen_at };
    }
  }

  return evidence;
}

function merge_evidence(left: unknown, right: unknown): StoredEvidence {
  const merged = stored_evidence(right);

  for (const [identity, entry] of Object.entries(stored_evidence(left))) {
    const other = merged[identity];

    if (!other || other.seen_at < entry.seen_at) merged[identity] = entry;
  }

  return merged;
}

async function read_evidence(
  slot: ContactSlot,
): Promise<StoredEvidence | null> {
  const read = await read_contact_entry<unknown>(
    OWNER_KEY_EVIDENCE_PREFIX,
    slot,
    () => true,
    merge_evidence,
  );

  if (read.state === "absent") return {};

  return read.state === "found" ? stored_evidence(read.value) : null;
}

function identity_fingerprint(identity_key: string): Promise<string> {
  return compute_hash(base64_to_array(identity_key));
}

export async function note_owner_key_evidence(
  peer_email: string,
  identity_key: string | null | undefined,
  owner_fingerprint: string | undefined,
  seen_at: number = Date.now(),
): Promise<void> {
  const owner = owner_fingerprint?.toLowerCase();

  if (!identity_key || !owner || !OWNER_FINGERPRINT.test(owner)) return;

  try {
    const slot = await open_contact(peer_email.trim().toLowerCase());

    if (!slot) return;

    const identity = await identity_fingerprint(identity_key);
    const is_noted = (evidence: StoredEvidence | null): boolean =>
      evidence === null ||
      (evidence[identity] !== undefined &&
        evidence[identity].seen_at >= seen_at);

    if (is_noted(await read_evidence(slot))) return;

    await with_contact_lock(slot, async () => {
      const current = await read_evidence(slot);

      if (current === null || is_noted(current)) return;

      const kept = Object.entries(current)
        .filter(([known]) => known !== identity)
        .sort(([, left], [, right]) => left.seen_at - right.seen_at)
        .slice(1 - MAX_IDENTITIES);

      await write_contact_entry(OWNER_KEY_EVIDENCE_PREFIX, slot, {
        ...Object.fromEntries(kept),
        [identity]: { owner, seen_at },
      });
    });
  } catch {
    return;
  }
}

async function newest_named_owner(
  slot: ContactSlot,
  identities: string[],
): Promise<string | null> {
  const evidence = await read_evidence(slot).catch(() => null);
  const [newest] = identities
    .flatMap((identity) => evidence?.[identity] ?? [])
    .sort((left, right) => right.seen_at - left.seen_at);

  return newest?.owner ?? null;
}

async function proof_for(
  slot: ContactSlot,
  identities: string[],
  owner_fingerprint: string,
): Promise<"matched" | "conflict" | "unproven"> {
  const named = await newest_named_owner(slot, identities);

  if (!named) return "unproven";

  return named === owner_fingerprint.toLowerCase() ? "matched" : "conflict";
}

export async function is_owner_key_proven(
  slot: ContactSlot,
  owner_fingerprint: string,
): Promise<boolean> {
  const identity = await load_identity_pin(slot).catch(() => null);

  return (
    identity?.state === "found" &&
    !identity.conflict &&
    (await proof_for(slot, [identity.value.fingerprint], owner_fingerprint)) ===
      "matched"
  );
}

async function known_identities(
  slot: ContactSlot,
  history: ContactRead<string[]> | null,
): Promise<string[]> {
  const identity = await load_identity_pin(slot).catch(() => null);

  if (identity?.state === "found") return [identity.value.fingerprint];

  return Promise.all(
    ((history && is_settled(history) && settled_value(history)) || []).map(
      identity_fingerprint,
    ),
  );
}

export async function named_owner_key(
  slot: ContactSlot,
  history: ContactRead<string[]> | null,
): Promise<string | null> {
  return newest_named_owner(slot, await known_identities(slot, history));
}

export async function names_other_owner(
  pin_id: string,
  identity: string,
  owner_fingerprint: string,
): Promise<boolean> {
  const slot = await open_contact(pin_id).catch(() => null);

  return (
    slot !== null &&
    (await proof_for(slot, [identity], owner_fingerprint)) === "conflict"
  );
}

export async function owner_key_standing(
  slot: ContactSlot,
  history: ContactRead<string[]>,
  owner_fingerprint: string,
): Promise<"matched" | "conflict" | "unproven"> {
  return proof_for(
    slot,
    await known_identities(slot, history),
    owner_fingerprint,
  );
}

export async function has_owner_evidence(
  slot: ContactSlot,
  history: ContactRead<string[]>,
): Promise<boolean> {
  const evidence = await read_evidence(slot);

  return (await known_identities(slot, history)).some(
    (identity) => evidence?.[identity] !== undefined,
  );
}

export async function is_owner_evidence_readable(
  slot: ContactSlot,
): Promise<boolean> {
  return (await read_evidence(slot).catch(() => null)) !== null;
}

export async function is_owner_evidence_damaged(
  slot: ContactSlot,
): Promise<boolean> {
  const evidence = await read_evidence(slot).catch(() => read_evidence(slot));

  return evidence === null;
}

export async function first_owner_key_proof(
  slot: ContactSlot,
  history: ContactRead<string[]>,
  identity_key: string | undefined,
  owner_fingerprint: string,
): Promise<OwnerKeyProof> {
  const received = (is_settled(history) && settled_value(history)) || [];
  const known = identity_key
    ? [await identity_fingerprint(identity_key)]
    : await known_identities(slot, history);
  const proof = await proof_for(slot, known, owner_fingerprint);

  if (proof !== "unproven") return proof;

  return is_settled(history) && received.length === 0 ? "new" : "unproven";
}
