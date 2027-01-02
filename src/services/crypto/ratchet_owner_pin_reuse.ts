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
import { get_recipient_public_key } from "../api/keys";
import type { DirectoryVerdict } from "./address_identity_directory";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  check_owner_key_pin,
  flag_recipient_untrusted,
  lookup_identity_pin_record,
} from "./ratchet_identity_pin";
import type { OwnerPinOrigin } from "./owner_pin_order";
import type { BundleVerification } from "./ratchet_own_bundle";
import {
  RecipientKeyUntrustedError,
  RecipientPinUnreadableError,
} from "./ratchet_types";

export async function session_contradicts_pin(
  pin_id: string,
  identity_key: string | null | undefined,
): Promise<boolean> {
  if (!identity_key) return false;

  const pinned = await lookup_identity_pin_record(pin_id);

  if (!pinned) return false;
  if (pinned === "unreadable") throw new RecipientPinUnreadableError(pin_id);

  return (
    pinned.conflict === true ||
    pinned.fingerprint !== (await compute_hash(base64_to_array(identity_key)))
  );
}

export async function commit_verified_owner_pin(
  pin_id: string,
  owner_public_key: string | null | undefined,
  identity_key: string,
  recipient_email: string,
  origin: OwnerPinOrigin = "reused_session",
): Promise<void> {
  const status = owner_public_key
    ? await check_owner_key_pin(
        pin_id,
        owner_public_key,
        identity_key,
        true,
        origin,
      )
    : "unknown";

  if (status !== "changed") return;

  await flag_recipient_untrusted(pin_id);
  throw new RecipientKeyUntrustedError(recipient_email);
}

export async function commit_bundle_owner_pin(
  pin_id: string,
  verification: Pick<BundleVerification, "verdict" | "owner_public_key">,
  identity_key: string,
  recipient_email: string,
  origin: OwnerPinOrigin,
): Promise<void> {
  if (verification.verdict !== "verified") return;

  await commit_verified_owner_pin(
    pin_id,
    verification.owner_public_key,
    identity_key,
    recipient_email,
    origin,
  );
}

export async function commit_owner_pin_on_reuse(
  directory: DirectoryVerdict | null,
  recipient_username: string,
  recipient_email: string,
  identity_key: string,
): Promise<void> {
  if (directory?.owner_public_key) {
    await commit_verified_owner_pin(
      (recipient_email ?? recipient_username).toLowerCase(),
      directory.owner_public_key,
      identity_key,
      recipient_email,
    );

    return;
  }

  if (directory?.trust !== "account") return;

  const { data } = await get_recipient_public_key(
    recipient_username,
    recipient_email,
  );

  await commit_verified_owner_pin(
    (recipient_email ?? recipient_username).toLowerCase(),
    data?.public_key,
    identity_key,
    recipient_email,
  );
}
