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
import {
  is_handshake_v5_advertised,
  is_remembered_handshake_floor_enforced,
} from "./crypto_enforcement_policy";
import {
  note_persistent_downgrade,
  note_signed_handshake_drop,
} from "./handshake_keys/downgrade_marker";
import {
  bundle_advertises_account_binding,
  HANDSHAKE_DOWNGRADE_ERROR,
  minimum_x3dh_version,
  signed_bundle_x3dh_floor,
  X3DH_READ_VERSION_MAX,
  X3DH_VERSION_ACCOUNT_BOUND,
  X3DH_VERSION_KEY_BOUND,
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

export function holds_handshake_floor(floor: PeerDowngradeFloor): boolean {
  return (
    floor.x3dh_version >= X3DH_VERSION_ACCOUNT_BOUND ||
    floor.pq_seen ||
    floor.pq_signed_seen
  );
}

export async function settle_rejected_bundle(
  peer: string,
  floor: PeerDowngradeFloor,
  rejection: { downgraded: boolean; verified: boolean },
): Promise<void> {
  const held = holds_handshake_floor(floor);

  if (!rejection.downgraded && !held) return;

  await note_persistent_downgrade(peer);

  if (held && is_remembered_handshake_floor_enforced()) {
    throw new HandshakeFloorRefusedError(peer);
  }

  if (rejection.downgraded && held && rejection.verified) {
    throw new HandshakeFloorRefusedError(peer);
  }
}

export async function note_handshake_downgrade(
  err: unknown,
  peer: string,
): Promise<void> {
  if (err instanceof Error && err.message === HANDSHAKE_DOWNGRADE_ERROR) {
    await note_persistent_downgrade(peer);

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
  if (!holds_handshake_floor(floor)) return;

  await note_persistent_downgrade(key);

  if (floor.pq_signed_seen) throw new HandshakeFloorRefusedError(key);
}

const signed_drops = new Set<string>();

export function clear_signed_handshake_drops(): void {
  signed_drops.clear();
}

export async function lowest_accepted_handshake(
  peer: string,
  remembered: number,
  bundle: PrekeyBundle,
  verified_by_pin: boolean,
  own_version_capped = false,
): Promise<number> {
  const key = peer.trim().toLowerCase();

  if (bundle_advertises_account_binding(bundle)) signed_drops.delete(key);

  if (
    !verified_by_pin ||
    remembered < X3DH_VERSION_ACCOUNT_BOUND ||
    bundle_advertises_account_binding(bundle)
  ) {
    return remembered;
  }

  if (bundle.signing_public_key) {
    signed_drops.add(key);

    if (!own_version_capped) await note_signed_handshake_drop(key);

    return X3DH_VERSION_KEY_BOUND;
  }

  signed_drops.delete(key);
  await note_persistent_downgrade(peer, "unsigned");

  if (is_remembered_handshake_floor_enforced()) {
    throw new HandshakeFloorRefusedError(peer);
  }

  return is_handshake_v5_advertised()
    ? remembered
    : X3DH_VERSION_ONE_TIME_BOUND;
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
      : Math.min(
          Math.floor(bundle.x3dh_max_version),
          X3DH_VERSION_ONE_TIME_BOUND,
        ),
  );
}

export function floor_without_one_time_prekey(remembered: number): number {
  return remembered === X3DH_VERSION_ONE_TIME_BOUND
    ? X3DH_VERSION_KEY_BOUND
    : Math.min(remembered, X3DH_READ_VERSION_MAX);
}

export async function enforce_started_handshake_floor(
  peer: string,
  outcome: {
    started: { x3dh_version?: number };
    bundle: { x3dh_max_version?: number | null };
  },
  remembered: number | null,
): Promise<void> {
  if (remembered === null) return;

  const version = outcome.started.x3dh_version ?? 1;
  const ceiling = Math.min(remembered, X3DH_READ_VERSION_MAX);
  const hard_floor = floor_without_one_time_prekey(remembered);
  const lowered = (outcome.bundle.x3dh_max_version ?? 1) < ceiling;

  if (version >= ceiling) return;
  if (version >= hard_floor && !lowered) return;

  await note_persistent_downgrade(peer);

  if (version < hard_floor && is_remembered_handshake_floor_enforced()) {
    throw new HandshakeFloorRefusedError(peer);
  }
}

export async function reused_session_below_floor(
  bootstrap: { x3dh_version?: number } | null | undefined,
  peer: string,
  advertised?: PrekeyBundle | null,
): Promise<boolean> {
  const key = peer.trim().toLowerCase();

  if (advertised && bundle_advertises_account_binding(advertised)) {
    signed_drops.delete(key);
  }

  const floor = await read_peer_downgrade_floor(peer).catch(() => null);

  if (!bootstrap || !floor || floor === "unreadable") return false;

  const accepted = signed_drops.has(key)
    ? X3DH_VERSION_KEY_BOUND
    : X3DH_VERSION_ACCOUNT_BOUND;

  return (
    (bootstrap.x3dh_version ?? 1) <
    (floor.x3dh_version >= X3DH_VERSION_ACCOUNT_BOUND
      ? accepted
      : floor_without_one_time_prekey(floor.x3dh_version))
  );
}

export async function received_session_floor_allows(
  x3dh_version: number,
  peer: string,
  advertised?: PrekeyBundle | null,
): Promise<boolean> {
  const floor = await read_peer_downgrade_floor(peer).catch(() => null);

  if (!floor || floor === "unreadable") return false;

  if (
    x3dh_version < X3DH_VERSION_ACCOUNT_BOUND &&
    (floor.x3dh_version >= X3DH_VERSION_ACCOUNT_BOUND ||
      Object.keys(floor.bound_at).length > 0)
  ) {
    return false;
  }

  return !(await reused_session_below_floor(
    { x3dh_version },
    peer,
    advertised,
  ));
}

export async function account_binding_stripped(
  peer: string,
  bundle: PrekeyBundle,
): Promise<boolean> {
  if (bundle_advertises_account_binding(bundle) || bundle.signing_public_key) {
    return false;
  }

  const floor = await read_peer_downgrade_floor(peer).catch(() => null);

  return (
    !!floor &&
    floor !== "unreadable" &&
    floor.x3dh_version >= X3DH_VERSION_ACCOUNT_BOUND
  );
}

export async function note_stripped_lane_pq(
  peer: string,
  own_bundle?: PrekeyBundle,
): Promise<void> {
  if (own_bundle) return;

  const key = peer.trim().toLowerCase();
  const floor = await read_peer_downgrade_floor(key).catch(() => null);

  if (floor === null || floor === "unreadable") {
    throw new RecipientPinUnreadableError(key);
  }

  if (!floor.pq_seen && !floor.pq_signed_seen) return;

  await note_persistent_downgrade(key);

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
  const floor =
    remembered >= X3DH_VERSION_ACCOUNT_BOUND
      ? Math.min(remembered, X3DH_READ_VERSION_MAX)
      : Math.min(remembered, X3DH_VERSION_TRANSCRIPT_BOUND);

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
