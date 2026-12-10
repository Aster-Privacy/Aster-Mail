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
import {
  read_peer_downgrade_floor,
  type PeerDowngradeFloor,
} from "./ratchet_identity_pin";
import {
  KeyPinUnavailableError,
  RecipientPinUnreadableError,
} from "./ratchet_types";
import { is_remembered_handshake_floor_enforced } from "./crypto_enforcement_policy";
import { record_peer_identity_event } from "./ratchet_verification_status";
import {
  bundle_advertises_account_binding,
  HANDSHAKE_DOWNGRADE_ERROR,
  minimum_x3dh_version,
  signed_bundle_x3dh_floor,
  X3DH_READ_VERSION_MAX,
  X3DH_VERSION_ACCOUNT_BOUND,
  X3DH_VERSION_MAX,
  X3DH_VERSION_ONE_TIME_BOUND,
  X3DH_VERSION_TRANSCRIPT_BOUND,
  type PrekeyBundle,
} from "./x3dh";

export class HandshakeFloorRefusedError extends KeyPinUnavailableError {
  readonly peer: string;

  constructor(peer: string) {
    super(peer);
    this.name = "HandshakeFloorRefusedError";
    this.peer = peer;
  }
}

export function send_handshake_floor(floor: PeerDowngradeFloor): number {
  return floor.x3dh_send_floor ?? floor.x3dh_version;
}

export function holds_handshake_floor(floor: PeerDowngradeFloor): boolean {
  return (
    send_handshake_floor(floor) >= X3DH_VERSION_ACCOUNT_BOUND ||
    floor.pq_seen ||
    floor.pq_signed_seen
  );
}

export function settle_rejected_bundle(
  peer: string,
  floor: PeerDowngradeFloor,
  rejection: { downgraded: boolean; verified: boolean },
): void {
  const held = holds_handshake_floor(floor);

  if (!rejection.downgraded && !held) return;

  record_peer_identity_event(peer, "downgraded");

  if (held && is_remembered_handshake_floor_enforced()) {
    throw new HandshakeFloorRefusedError(peer);
  }

  if (rejection.downgraded && held && rejection.verified) {
    throw new HandshakeFloorRefusedError(peer);
  }
}

export function note_handshake_downgrade(err: unknown, peer: string): void {
  if (err instanceof Error && err.message === HANDSHAKE_DOWNGRADE_ERROR) {
    record_peer_identity_event(peer, "downgraded");

    if (is_remembered_handshake_floor_enforced()) {
      throw new HandshakeFloorRefusedError(peer);
    }
  }
}

export async function refuse_classical_fallback(
  peer: string,
  own_bundle?: PrekeyBundle,
): Promise<void> {
  if (own_bundle || !is_remembered_handshake_floor_enforced()) return;

  const key = peer.trim().toLowerCase();
  const floor = await read_peer_downgrade_floor(key).catch(
    () => "unreadable" as const,
  );

  if (floor === "unreadable") throw new RecipientPinUnreadableError(key);
  if (!floor.pq_signed_seen) return;

  record_peer_identity_event(key, "downgraded");

  throw new HandshakeFloorRefusedError(key);
}

export function verified_handshake_ceiling(
  peer: string,
  remembered: number,
  bundle: PrekeyBundle,
  verified_by_pin: boolean,
  own_report_account_bound: boolean = true,
): number {
  if (
    !verified_by_pin ||
    remembered < X3DH_VERSION_ACCOUNT_BOUND ||
    bundle_advertises_account_binding(bundle)
  ) {
    return remembered;
  }

  if (!own_report_account_bound) return X3DH_VERSION_MAX;

  record_peer_identity_event(peer, "downgraded");

  if (is_remembered_handshake_floor_enforced()) {
    throw new HandshakeFloorRefusedError(peer);
  }

  return X3DH_VERSION_ONE_TIME_BOUND;
}

export function remembered_x3dh_from_bundle(
  bundle: PrekeyBundle,
  covers_pq: boolean,
): number | null {
  if (
    !covers_pq ||
    typeof bundle.x3dh_max_version !== "number" ||
    bundle.x3dh_max_version < X3DH_VERSION_TRANSCRIPT_BOUND
  ) {
    return null;
  }

  return signed_bundle_x3dh_floor(
    bundle,
    covers_pq,
    bundle_advertises_account_binding(bundle)
      ? X3DH_VERSION_ACCOUNT_BOUND
      : null,
  );
}

export function enforce_started_handshake_floor(
  peer: string,
  started_version: number | undefined,
  remembered: number | null,
): void {
  if (!is_remembered_handshake_floor_enforced() || remembered === null) return;

  const floor = Math.min(remembered, X3DH_READ_VERSION_MAX);

  if ((started_version ?? 1) >= floor) return;

  record_peer_identity_event(peer, "downgraded");

  throw new HandshakeFloorRefusedError(peer);
}

export async function note_stripped_lane_pq(
  peer: string,
  own_bundle?: PrekeyBundle,
): Promise<void> {
  if (own_bundle) return;

  const key = peer.trim().toLowerCase();
  const floor = await read_peer_downgrade_floor(key).catch(() => null);

  if (floor === null || floor === "unreadable") {
    if (is_remembered_handshake_floor_enforced()) {
      throw new RecipientPinUnreadableError(key);
    }

    return;
  }

  if (!floor.pq_seen && !floor.pq_signed_seen) return;

  record_peer_identity_event(key, "downgraded");

  if (floor.pq_signed_seen && is_remembered_handshake_floor_enforced()) {
    throw new HandshakeFloorRefusedError(key);
  }
}

export function v5_without_one_time_prekey(
  x3dh_version: number | undefined,
  one_time_prekey_id: number | undefined,
): boolean {
  return (
    (x3dh_version ?? 1) >= X3DH_VERSION_ACCOUNT_BOUND &&
    typeof one_time_prekey_id !== "number"
  );
}

export function started_without_one_time_prekey(started: {
  x3dh_version?: number;
  one_time_prekey_id?: number;
}): boolean {
  return v5_without_one_time_prekey(
    started.x3dh_version,
    started.one_time_prekey_id,
  );
}

export function is_below_remembered_x3dh(
  received: number | undefined,
  remembered: number,
): boolean {
  const floor = Math.min(remembered, X3DH_READ_VERSION_MAX);

  return (received ?? 1) < Math.max(floor, minimum_x3dh_version());
}

export function opened_below_handshake_floor(
  received: number | undefined,
  one_time_prekey_id: number | undefined,
  remembered: number,
): boolean {
  return (
    v5_without_one_time_prekey(received, one_time_prekey_id) ||
    is_below_remembered_x3dh(received, remembered)
  );
}
