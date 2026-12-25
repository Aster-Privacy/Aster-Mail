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
import { is_lookup_unsettled } from "./ratchet_lookup_outcome";

import { strip_plus_tag } from "@/utils/address_dots";

export function lookup_parts(email: string): {
  pin_id: string;
  username: string;
} {
  const pin_id = email.trim().toLowerCase();

  return { pin_id, username: strip_plus_tag(pin_id).split("@")[0] ?? "" };
}

interface OwnerKeyLookup {
  data?: { public_key?: string | null } | null;
  code?: string;
  status?: number;
}

export function owner_lookup_failed(lookup: OwnerKeyLookup | null): boolean {
  return !lookup || (!lookup.data && is_lookup_unsettled(lookup));
}

export function owner_key_withheld(lookup: OwnerKeyLookup | null): boolean {
  if (!lookup || lookup.data?.public_key) return false;

  return lookup.data ? true : !is_lookup_unsettled(lookup);
}

export function owner_unconfirmed(
  lookup: OwnerKeyLookup | null,
  pinned_owner: string | null,
  key_changed: boolean,
): boolean {
  if (pinned_owner === null || lookup?.data?.public_key) return false;

  return key_changed || owner_key_withheld(lookup);
}
