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
import type { DoubleRatchet } from "./double_ratchet";
import type { RatchetRecipientData } from "./ratchet_types";

import { fingerprint_from_hex } from "./handshake_keys/bundle_signing";
import { note_owner_key_evidence } from "./owner_key_evidence";
import {
  get_cached_ratchet_sender_key,
  read_cached_opening,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import { published_owner_fingerprint } from "./ratchet_receive_io";
import { is_replaced_key } from "./retired_identity_keys";
import { lookup_owner_key_pin } from "./ratchet_identity_pin";
import { X3DH_VERSION_ACCOUNT_BOUND } from "./x3dh";

export const checked_owners = new WeakMap<DoubleRatchet, string>();

export function checked_owner(ratchet: DoubleRatchet) {
  const owner_fingerprint = checked_owners.get(ratchet);

  return owner_fingerprint ? { owner_fingerprint } : {};
}

export async function opened_owner_claim(
  sender_email: string,
  dedupe_key: string,
  binding: PlaintextBinding,
): Promise<string | undefined> {
  const opening = await read_cached_opening(dedupe_key, binding);

  if (opening?.owner_fingerprint && !opening.account_unbound) {
    await note_owner_key_evidence(
      sender_email,
      await get_cached_ratchet_sender_key(dedupe_key, binding),
      opening.owner_fingerprint,
      opening.sent_at ?? 0,
    );
  }

  return opening?.owner_fingerprint;
}

type OwnerClaimStanding =
  "none" | "matched" | "outdated" | "refused" | "unknown";

function claims_owner(
  data: RatchetRecipientData | null,
): data is RatchetRecipientData {
  return (
    !!data?.ephemeral_key && (data.x3dh_v ?? 0) >= X3DH_VERSION_ACCOUNT_BOUND
  );
}

export async function owner_claim_standing(
  data: RatchetRecipientData | null,
  sender_email: string,
  opened_fingerprint?: string,
): Promise<OwnerClaimStanding> {
  if (opened_fingerprint) {
    if (data?.ifp && data.ifp !== opened_fingerprint) return "refused";
  } else if (!claims_owner(data)) {
    return "none";
  }

  const ifp = opened_fingerprint ?? data?.ifp;

  if (!ifp || !fingerprint_from_hex(ifp)) return "refused";

  const peer = sender_email.trim().toLowerCase();

  try {
    const pin = await lookup_owner_key_pin(peer);

    if (pin === "unreadable" || pin?.conflict) return "unknown";
    if (is_replaced_key(pin, ifp)) return "outdated";
    if (pin?.fingerprint === ifp) return "matched";
    if (pin) return opened_fingerprint ? "outdated" : "refused";

    const published = await published_owner_fingerprint(peer);

    if (published === null) return "unknown";

    return published === ifp ? "matched" : "outdated";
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
