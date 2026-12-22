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
import type { EncryptedVault } from "./key_manager_core";

import { is_own_address_identity_key } from "./address_sender_identity";
import { is_own_sender_address } from "./ratchet_opening_verdict";
import {
  check_sender_identity_continuity,
  type SenderIdentityContinuity,
} from "./sender_identity_authentication";

export function is_own_identity_key(
  vault: EncryptedVault,
  identity_key: string | undefined,
): boolean {
  if (!identity_key) return false;
  if (vault.ratchet_identity_public === identity_key) return true;

  return (vault.ratchet_previous_keys ?? []).some(
    (previous) => previous.ratchet_identity_public === identity_key,
  );
}

export function is_own_session_sender(
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  vault: EncryptedVault,
): boolean {
  return (
    is_own_sender_address(sender_email, our_email) &&
    (is_own_identity_key(vault, sender_identity_key) ||
      is_own_address_identity_key(vault, [sender_email], sender_identity_key))
  );
}

export async function sender_continuity(
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  vault: EncryptedVault,
  session_bound: boolean,
): Promise<SenderIdentityContinuity> {
  if (
    session_bound &&
    is_own_session_sender(our_email, sender_email, sender_identity_key, vault)
  ) {
    return "known";
  }

  return check_sender_identity_continuity(
    sender_email,
    sender_identity_key,
  ).catch(() => "unreadable" as const);
}
