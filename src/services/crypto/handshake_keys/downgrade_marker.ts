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
  with_contact_lock,
  write_contact_entry,
  type ContactRead,
  type ContactSlot,
} from "../contact_entries";
import { stronger_handshake_change } from "../handshake_change_rank";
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
  dismissed_at?: number;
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

function read_marker(
  slot: ContactSlot,
): Promise<ContactRead<StoredDowngradeMarker>> {
  return read_contact_entry<StoredDowngradeMarker>(
    HANDSHAKE_DOWNGRADE_PREFIX,
    slot,
    same_marker,
  ).catch((): ContactRead<StoredDowngradeMarker> => ({ state: "unreadable" }));
}

function raise_event(peer: string, change: HandshakeChangeKind): void {
  const event = get_peer_identity_event(peer);

  if (event?.event !== "downgraded" || !event.change) return;

  if (stronger_handshake_change(event.change, change) !== event.change) {
    record_peer_identity_event(peer, "downgraded", change);
  }
}

export class HandshakeChangeUnsignedError extends Error {
  constructor(readonly peer: string) {
    super("Handshake change is not signed by the contact");
    this.name = "HandshakeChangeUnsignedError";
  }
}

const MARKER_WRITE_ATTEMPTS = 3;
const unsaved_markers = new Map<string, HandshakeChangeKind>();

export function clear_unsaved_handshake_markers(): void {
  unsaved_markers.clear();
}

async function write_marker(
  key: string,
  change: HandshakeChangeKind,
): Promise<HandshakeChangeKind | null> {
  const slot = await open_pin_contact(key);

  if (!slot) return null;

  return with_contact_lock(slot, async () => {
    const existing = await read_marker(slot);
    const kept =
      existing.state === "absent"
        ? change
        : stronger_handshake_change(
            existing.state === "found"
              ? stored_change(existing.value)
              : "pq_stripped",
            change,
          );

    await write_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot, {
      marked_at: Date.now(),
      change: kept,
    } satisfies StoredDowngradeMarker);

    return kept;
  });
}

export async function persist_handshake_downgrade(
  peer: string,
  change: HandshakeChangeKind = "pq_stripped",
): Promise<boolean> {
  const key = marker_peer(peer);
  const pending = unsaved_markers.get(key);
  const wanted = pending ? stronger_handshake_change(pending, change) : change;

  for (let attempt = 0; attempt < MARKER_WRITE_ATTEMPTS; attempt += 1) {
    const kept = await write_marker(key, wanted).catch(() => null);

    if (kept) {
      unsaved_markers.delete(key);
      raise_event(peer, kept);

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

async function open_marker_slot(key: string): Promise<ContactSlot | null> {
  try {
    return await open_pin_contact(key);
  } catch {
    return null;
  }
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

  const shown = get_peer_identity_event(peer)?.event === "downgraded";
  const slot = await open_marker_slot(marker_peer(peer));
  const marker = slot ? await read_marker(slot) : null;

  if (marker?.state !== "found") return shown;

  if (shown) {
    raise_event(peer, stored_change(marker.value));

    return true;
  }

  if (marker.value.dismissed_at) return false;

  record_peer_identity_event(peer, "downgraded", stored_change(marker.value));

  return true;
}

export async function forget_handshake_downgrade(peer: string): Promise<void> {
  const key = marker_peer(peer);
  const pending = unsaved_markers.get(key);

  unsaved_markers.delete(key);

  if (get_peer_identity_event(peer)?.event === "downgraded") {
    dismiss_peer_identity_event(peer);
  }

  const slot = await open_marker_slot(key);
  const handled = slot
    ? await with_contact_lock(slot, () => dismiss_marker(slot, pending)).catch(
        () => false,
      )
    : false;

  if (!handled && pending && pending !== "lowered") {
    unsaved_markers.set(key, pending);
  }
}

async function dismiss_marker(
  slot: ContactSlot,
  pending: HandshakeChangeKind | undefined,
): Promise<boolean> {
  const existing = await read_marker(slot);

  if (existing.state !== "found" && existing.state !== "absent") return false;

  const stored = existing.state === "found" ? existing.value : null;
  const change = stored
    ? stronger_handshake_change(stored_change(stored), pending ?? "lowered")
    : (pending ?? "lowered");

  if (change === "lowered") {
    await delete_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot);
  } else {
    await write_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot, {
      marked_at: stored?.marked_at ?? Date.now(),
      change,
      dismissed_at: Date.now(),
    } satisfies StoredDowngradeMarker);
  }

  return true;
}

function accepts_stored_change(
  pending: HandshakeChangeKind | undefined,
): (marker: ContactRead<unknown>) => boolean {
  return (marker) =>
    marker.state === "found"
      ? !marker.conflict &&
        stored_change(marker.value as StoredDowngradeMarker) === "lowered"
      : marker.state === "absent" && pending === "lowered";
}

export async function accept_handshake_change(peer: string): Promise<void> {
  const key = marker_peer(peer);
  const pending = unsaved_markers.get(key);

  if (
    handshake_change_kind(key) !== "lowered" ||
    (pending && pending !== "lowered") ||
    !(await lower_remembered_handshake(key, accepts_stored_change(pending)))
  ) {
    await restore_handshake_downgrade(key);

    throw new HandshakeChangeUnsignedError(key);
  }

  unsaved_markers.delete(key);

  if (get_peer_identity_event(key)?.event === "downgraded") {
    dismiss_peer_identity_event(key);
  }
}
