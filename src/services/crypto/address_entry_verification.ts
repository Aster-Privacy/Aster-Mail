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
import type { DirectoryVerdict } from "./address_identity_directory";
import type { BundleVerification } from "./ratchet_own_bundle";
import type { PrekeyBundle } from "./x3dh";

import {
  is_recipient_bundle_accepted,
  is_recipient_flagged_untrusted,
  type OwnerKeyPinStatus,
} from "./ratchet_identity_pin";

function address_entry_owner_pin({
  trust,
  owner_pin,
}: DirectoryVerdict): OwnerKeyPinStatus {
  if (trust === "replaced") return "changed";

  return owner_pin ?? (trust === "endorsed" ? "ok" : "first");
}

export async function verify_address_entry_bundle(
  bundle: PrekeyBundle,
  pin_id: string,
  directory: DirectoryVerdict,
): Promise<BundleVerification> {
  const flagged_untrusted = await is_recipient_flagged_untrusted(pin_id);

  if (directory.trust === "invalid") {
    return {
      verdict: "tampered",
      format: "v2",
      strict: true,
      owner_pin: "unknown",
      flagged_untrusted,
      accepted_by_user: await is_recipient_bundle_accepted(pin_id, bundle),
      owner_public_key: null,
    };
  }

  const owner_pin = address_entry_owner_pin(directory);

  return {
    verdict: "verified",
    format: "v2",
    strict: directory.trust !== "entry" || directory.owner_pin !== undefined,
    owner_pin,
    flagged_untrusted,
    accepted_by_user: false,
    owner_public_key: directory.owner_public_key ?? null,
    self_bound: true,
    signed_at: directory.signed_at ?? null,
  };
}
