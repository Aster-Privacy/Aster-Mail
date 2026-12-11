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
import { open_pin_contact } from "../ratchet_identity_pin";
import {
  dismiss_peer_identity_event,
  get_peer_identity_event,
  record_peer_identity_event,
} from "../ratchet_verification_status";
import { HANDSHAKE_DOWNGRADE_PREFIX } from "../storage_key_names";

interface StoredDowngradeMarker {
  marked_at: number;
}

function same_marker(): boolean {
  return true;
}

function marker_peer(peer: string): string {
  return peer.trim().toLowerCase();
}

export async function persist_handshake_downgrade(peer: string): Promise<void> {
  const slot = await open_pin_contact(marker_peer(peer));

  if (!slot) return;

  await write_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot, {
    marked_at: Date.now(),
  } satisfies StoredDowngradeMarker);
}

export function note_persistent_downgrade(peer: string): void {
  record_peer_identity_event(peer, "downgraded");
  persist_handshake_downgrade(peer).catch(() => undefined);
}

export async function restore_handshake_downgrade(
  peer: string,
): Promise<boolean> {
  if (get_peer_identity_event(peer)?.event === "downgraded") return true;

  try {
    const slot = await open_pin_contact(marker_peer(peer));

    if (!slot) return false;

    const marker = await read_contact_entry<StoredDowngradeMarker>(
      HANDSHAKE_DOWNGRADE_PREFIX,
      slot,
      same_marker,
    );

    if (marker.state !== "found") return false;
  } catch {
    return false;
  }

  if (!get_peer_identity_event(peer)) {
    record_peer_identity_event(peer, "downgraded");
  }

  return true;
}

export async function forget_handshake_downgrade(peer: string): Promise<void> {
  if (get_peer_identity_event(peer)?.event === "downgraded") {
    dismiss_peer_identity_event(peer);
  }

  const slot = await open_pin_contact(marker_peer(peer));

  if (slot) await delete_contact_entry(HANDSHAKE_DOWNGRADE_PREFIX, slot);
}
