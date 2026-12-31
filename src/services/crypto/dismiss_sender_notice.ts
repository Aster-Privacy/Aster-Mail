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
import { forget_handshake_downgrade } from "./handshake_keys/downgrade_marker";
import {
  acknowledge_identity_change,
  lookup_identity_pin_record,
} from "./ratchet_identity_pin";
import {
  dismiss_peer_identity_event,
  type PeerIdentityEvent,
} from "./ratchet_verification_status";

export async function shown_identity_fingerprint(
  peer: string,
): Promise<string | null | undefined> {
  const pin = await lookup_identity_pin_record(peer).catch(
    () => "unreadable" as const,
  );

  if (pin === "unreadable") return undefined;

  return pin?.fingerprint ?? null;
}

export async function dismiss_sender_notice(
  peer: string,
  event: PeerIdentityEvent,
  shown: string | null | undefined,
): Promise<void> {
  if (event === "unreadable") {
    dismiss_peer_identity_event(peer);

    return;
  }

  if (event === "downgraded") {
    dismiss_peer_identity_event(peer);
    await forget_handshake_downgrade(peer).catch(() => undefined);

    return;
  }

  await acknowledge_identity_change(peer, shown).catch(() => undefined);
}
