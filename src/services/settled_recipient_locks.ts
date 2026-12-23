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
import { is_internal_recipient } from "./recipient_classification";
import {
  collect_pgp_recipients,
  type RecipientLockScope,
} from "./recipient_lock_state";

import { is_external_route_accepted } from "@/services/crypto/hosted_contact_route";

export interface SettledLockRequest {
  lock_scope: RecipientLockScope | null | undefined;
  recipients: string[];
  shown_locked: string[];
  pgp_override: boolean | null;
}

export async function collect_settled_pgp_recipients({
  lock_scope,
  recipients,
  shown_locked,
  pgp_override,
}: SettledLockRequest): Promise<string[]> {
  const listed = new Set(
    collect_pgp_recipients(
      lock_scope,
      recipients.filter((recipient) => !is_internal_recipient(recipient)),
      pgp_override,
    ),
  );

  for (const address of shown_locked) {
    if (listed.has(address) || is_internal_recipient(address)) continue;

    const accepted = await is_external_route_accepted(address).catch(
      () => false,
    );

    if (!accepted) listed.add(address);
  }

  return [...listed];
}
