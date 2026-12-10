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
import { base64_to_array, compute_hash } from "../key_manager_core";
import {
  open_contact,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "../contact_entries";
import {
  highest_x3dh_seen,
  load_identity_pin,
  type StoredIdentityPin,
} from "../ratchet_pin_records";
import { IDENTITY_PIN_PREFIX } from "../storage_key_names";
import {
  X3DH_VERSION_ACCOUNT_BOUND,
  X3DH_VERSION_MAX,
  type PrekeyBundle,
} from "../x3dh";

import { ignore_error } from "@/lib/ignore_error";

export async function mark_completed_handshake_in_lock(
  slot: ContactSlot,
  existing: StoredIdentityPin,
): Promise<void> {
  if (existing.x3dh_completed) return;

  await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
    ...existing,
    x3dh_completed: true,
  } satisfies StoredIdentityPin);
}

export async function note_completed_handshake(
  peer: string,
  kem_identity_key: string,
  started_version: number | undefined,
  covers_pq: boolean = true,
): Promise<void> {
  const version = started_version ?? 0;
  const completed = version >= X3DH_VERSION_ACCOUNT_BOUND;

  if (!completed && (!covers_pq || version < X3DH_VERSION_MAX)) return;

  try {
    const slot = await open_contact(peer);

    if (!slot) return;

    const fingerprint = await compute_hash(base64_to_array(kem_identity_key));

    await with_contact_lock(slot, async () => {
      const read = await load_identity_pin(slot);

      if (
        read.state !== "found" ||
        read.conflict ||
        read.value.fingerprint !== fingerprint
      ) {
        return;
      }

      if (completed) {
        await mark_completed_handshake_in_lock(slot, read.value);

        return;
      }

      if (highest_x3dh_seen(read.value.x3dh_seen, null) >= X3DH_VERSION_MAX) {
        return;
      }

      await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
        ...read.value,
        x3dh_seen: X3DH_VERSION_MAX,
      } satisfies StoredIdentityPin);
    });
  } catch (caught) {
    ignore_error(
      "services/crypto/completed_handshake:note_completed_handshake",
      caught,
    );
  }
}

export async function note_started_handshake(
  peer: string,
  outcome: { started: { x3dh_version?: number }; bundle: PrekeyBundle },
  covers_pq: boolean,
): Promise<PrekeyBundle> {
  await note_completed_handshake(
    peer,
    outcome.bundle.kem_identity_key,
    outcome.started.x3dh_version,
    covers_pq,
  );

  return outcome.bundle;
}
