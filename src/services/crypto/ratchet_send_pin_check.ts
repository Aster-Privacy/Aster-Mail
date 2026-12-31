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
import { remembered_x3dh_from_bundle } from "./handshake_version_memory";
import {
  check_and_pin_identity,
  read_peer_downgrade_floor,
} from "./ratchet_identity_pin";
import { type ResolvedDirectoryEntry } from "./address_identity_directory";
import { type BundleVerification } from "./ratchet_own_bundle";
import {
  bundle_has_signed_pq_identity,
  bundle_is_downgraded,
  type PrekeyBundle,
} from "./x3dh";

export async function send_would_refuse_pin(
  peer: string,
  resolved: ResolvedDirectoryEntry<PrekeyBundle>,
  verification: BundleVerification,
  covers_pq: boolean,
): Promise<boolean> {
  const bundle = resolved.entry;

  if (bundle_is_downgraded(bundle)) return false;

  const advertises_pq = Boolean(bundle.pq_kem_public_key);
  const signs_pq = bundle_has_signed_pq_identity(bundle, covers_pq);
  const floor = await read_peer_downgrade_floor(peer);

  if (floor === "unreadable") return false;
  if (!signs_pq && floor.pq_signed_seen) return false;
  if (!advertises_pq && floor.pq_seen) return false;

  const status = await check_and_pin_identity(
    peer,
    bundle.kem_identity_key,
    covers_pq && verification.owner_pin === "ok",
    advertises_pq,
    resolved.scoped,
    remembered_x3dh_from_bundle(bundle, covers_pq),
    signs_pq,
    verification.signed_at ?? null,
    resolved.trust === "endorsed",
    bundle,
    false,
  );

  return status === "drift";
}
