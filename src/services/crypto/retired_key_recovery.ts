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
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  owner_key_fingerprint,
  read_recipient_pins,
} from "./ratchet_identity_pin";
import {
  RecipientKeysChangedError,
  base64_to_hex,
  snapshot_recipient_keys,
  trust_recipient_identity,
  type RecipientKeySnapshot,
} from "./recipient_identity_check";
import { lookup_parts } from "./recipient_lookup_parts";
import { is_offered_key_retired } from "./retired_identity_keys";
import { compute_safety_number, hex_fingerprint_bytes } from "./safety_number";
import {
  mark_safety_number_verified,
  own_account_fingerprint,
  type SafetyNumberView,
} from "./safety_number_status";

export type ReplacedKeyRecovery = "allowed" | "changed" | "failed";

export interface ReplacedKeyView {
  shown: RecipientKeySnapshot;
  safety: SafetyNumberView;
  identity_groups: string[];
}

function hex_groups(hex: string): string[] {
  return hex.match(/.{1,4}/g) ?? [];
}

export async function load_replaced_key_view(
  raw_email: string,
): Promise<ReplacedKeyView | null> {
  const { pin_id } = lookup_parts(raw_email);

  if (!pin_id) return null;

  try {
    const pins = await read_recipient_pins(pin_id);

    if (pins.health === "unreadable") return null;

    const shown = await snapshot_recipient_keys(pin_id);

    if (!shown?.owner_public_key) return null;

    const kem_fingerprint = shown.binding
      ? await compute_hash(base64_to_array(shown.binding.kem_identity_key))
      : null;
    const owner_fingerprint = await owner_key_fingerprint(
      shown.owner_public_key,
    );

    if (!is_offered_key_retired(pins, kem_fingerprint, owner_fingerprint)) {
      return null;
    }

    const own = await own_account_fingerprint();
    const own_bytes = hex_fingerprint_bytes(own);
    const contact_bytes = hex_fingerprint_bytes(owner_fingerprint);

    if (!own || !own_bytes || !contact_bytes) return null;

    return {
      shown,
      safety: {
        email: pin_id,
        groups: await compute_safety_number(own_bytes, contact_bytes),
        state: "unverified",
        own_fingerprint: own,
        contact_fingerprint: owner_fingerprint,
        unpinned_key: null,
      },
      identity_groups: kem_fingerprint
        ? hex_groups(base64_to_hex(kem_fingerprint))
        : [],
    };
  } catch {
    return null;
  }
}

export async function allow_replaced_contact_keys(
  view: ReplacedKeyView,
): Promise<ReplacedKeyRecovery> {
  try {
    if ((await own_account_fingerprint()) !== view.safety.own_fingerprint) {
      return "failed";
    }

    const result = await trust_recipient_identity(
      view.safety.email,
      view.shown,
      true,
    );

    if (result !== "trusted") return "failed";
  } catch (error) {
    return error instanceof RecipientKeysChangedError ? "changed" : "failed";
  }

  await mark_safety_number_verified(view.safety);

  return "allowed";
}
