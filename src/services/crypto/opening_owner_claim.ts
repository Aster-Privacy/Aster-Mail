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
import type { RatchetRecipientData } from "./ratchet_types";

import { fingerprint_from_hex } from "./handshake_keys/bundle_signing";
import { published_owner_fingerprint } from "./ratchet_receive_io";
import { is_replaced_key } from "./retired_identity_keys";
import { lookup_owner_key_pin } from "./ratchet_identity_pin";
import { X3DH_VERSION_ACCOUNT_BOUND } from "./x3dh";

type OwnerClaimStanding =
  "none" | "matched" | "outdated" | "refused" | "unknown";

export async function owner_claim_standing(
  data: RatchetRecipientData | null,
  sender_email: string,
): Promise<OwnerClaimStanding> {
  if (!data?.ephemeral_key) return "none";
  if ((data.x3dh_v ?? 0) < X3DH_VERSION_ACCOUNT_BOUND) return "none";
  if (!data.ifp || !fingerprint_from_hex(data.ifp)) return "refused";

  const peer = sender_email.trim().toLowerCase();

  try {
    const pin = await lookup_owner_key_pin(peer);

    if (pin === "unreadable" || pin?.conflict) return "unknown";
    if (is_replaced_key(pin, data.ifp)) return "outdated";
    if (pin) return pin.fingerprint === data.ifp ? "matched" : "refused";

    const published = await published_owner_fingerprint(peer);

    if (published === null) return "unknown";

    return published === data.ifp ? "matched" : "outdated";
  } catch {
    return "unknown";
  }
}

export async function is_sender_owner_fingerprint(
  peer: string,
  fingerprint: string,
): Promise<boolean> {
  const pin = await lookup_owner_key_pin(peer);

  if (pin === "unreadable" || pin?.conflict) return false;
  if (pin) return pin.fingerprint === fingerprint;

  return (await published_owner_fingerprint(peer)) === fingerprint;
}
