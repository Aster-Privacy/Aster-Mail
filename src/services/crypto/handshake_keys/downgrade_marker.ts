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
//
import {
  delete_contact_entry,
  read_contact_entry,
  write_contact_entry,
} from "../contact_entries";
import {
  lower_remembered_handshake,
  open_pin_contact,
} from "../ratchet_identity_pin";
import {
  dismiss_peer_identity_event,
  get_peer_identity_event,
  record_peer_identity_event,
  record_peer_identity_event_once,
  type HandshakeChangeKind,
} from "../ratchet_verification_status";
import { HANDSHAKE_DOWNGRADE_PREFIX } from "../storage_key_names";

interface StoredDowngradeMarker {
  marked_at: number;
  change?: HandshakeChangeKind;
}

const STORED_CHANGES: readonly HandshakeChangeKind[] = [
  "lowered",
  "unsigned",
  "pq_stripped",
];

function same_marker(): boolean {
  return true;
}

function marker_peer(peer: string): string {
  return peer.trim().toLowerCase();
}

function stored_change(
  marker: StoredDowngradeMarker | undefined,
): HandshakeChangeKind {
  return marker?.change && STORED_CHANGES.includes(marker.change)
    ? marker.change
    : "pq_stripped";
}

function stronger_change(
  left: HandshakeChangeKind,
  right: HandshakeChangeKind,
): HandshakeChangeKind {
  return STORED_CHANGES.indexOf(left) > STORED_CHANGES.indexOf(right)
    ? left
    : right;
}

export class HandshakeChangeUnsignedError extends Error {
  constructor(readonly peer: string) {
    super("Handshake change is not signed by the contact");
    this.name = "HandshakeChangeUnsignedError";
  }
}

const MARKER_WRITE_ATTEMPTS = 3;
const unsaved_markers = new Map<string, HandshakeChangeKind>();

async function write_marker(
  key: string,
  change: HandshakeChangeKind,
): Promise<boolean> {
  const slot = await open_pin_contact(key);

  if (!slot) return false;

  const existing = await read_contact_entry<StoredDowngradeMarker>(
    HANDSHAKE_DOWNGRADE_PREFIX,
    slot,
    same_marker,
  ).catch(() => ({ state: "unreadable" }) as const);
  const kept =
    existing.state === "found"
      ? stronger_change(stored_change(existing.value), change)
      : change;

  await write_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot, {
    marked_at: Date.now(),
    change: kept,
  } satisfies StoredDowngradeMarker);

  return true;
}

export async function persist_handshake_downgrade(
  peer: string,
  change: HandshakeChangeKind = "pq_stripped",
): Promise<boolean> {
  const key = marker_peer(peer);
  const pending = unsaved_markers.get(key);
  const wanted = pending ? stronger_change(pending, change) : change;

  for (let attempt = 0; attempt < MARKER_WRITE_ATTEMPTS; attempt += 1) {
    if (await write_marker(key, wanted).catch(() => false)) {
      unsaved_markers.delete(key);

      return true;
    }
  }

  unsaved_markers.set(key, wanted);

  return false;
}

export function note_persistent_downgrade(
  peer: string,
  change: HandshakeChangeKind = "pq_stripped",
): Promise<boolean> {
  record_peer_identity_event(peer, "downgraded", change);

  return persist_handshake_downgrade(peer, change);
}

export async function note_signed_handshake_drop(
  peer: string,
): Promise<boolean> {
  if (!record_peer_identity_event_once(peer, "downgraded", "lowered")) {
    return false;
  }

  return persist_handshake_downgrade(peer, "lowered");
}

export function handshake_change_kind(peer: string): HandshakeChangeKind {
  const event = get_peer_identity_event(peer);

  return event?.event === "downgraded" && event.change
    ? event.change
    : "pq_stripped";
}

export async function restore_handshake_downgrade(
  peer: string,
): Promise<boolean> {
  const pending = unsaved_markers.get(marker_peer(peer));

  if (pending) {
    if (!get_peer_identity_event(peer)) {
      record_peer_identity_event(peer, "downgraded", pending);
    }

    await persist_handshake_downgrade(peer, pending);

    return true;
  }

  if (get_peer_identity_event(peer)?.event === "downgraded") return true;

  let change: HandshakeChangeKind;

  try {
    const slot = await open_pin_contact(marker_peer(peer));

    if (!slot) return false;

    const marker = await read_contact_entry<StoredDowngradeMarker>(
      HANDSHAKE_DOWNGRADE_PREFIX,
      slot,
      same_marker,
    );

    if (marker.state !== "found") return false;

    change = stored_change(marker.value);
  } catch {
    return false;
  }

  if (!get_peer_identity_event(peer)) {
    record_peer_identity_event(peer, "downgraded", change);
  }

  return true;
}

export async function forget_handshake_downgrade(peer: string): Promise<void> {
  unsaved_markers.delete(marker_peer(peer));

  if (get_peer_identity_event(peer)?.event === "downgraded") {
    dismiss_peer_identity_event(peer);
  }

  const slot = await open_pin_contact(marker_peer(peer));

  if (slot) await delete_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot);
}

export async function accept_handshake_change(peer: string): Promise<void> {
  const key = marker_peer(peer);

  if (handshake_change_kind(key) !== "lowered") {
    throw new HandshakeChangeUnsignedError(key);
  }

  await lower_remembered_handshake(key);
  unsaved_markers.delete(key);

  if (get_peer_identity_event(key)?.event === "downgraded") {
    dismiss_peer_identity_event(key);
  }
}
