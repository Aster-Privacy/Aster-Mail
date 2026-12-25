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
import type { EmailParams } from "./send_queue_types";

import { get_cached_preferences } from "./api/preferences";
import { find_saved_recipient_key } from "./crypto/ratchet_identity_pin";
import { is_listed_pgp_recipient } from "./recipient_lock_state";
import { create_error } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";

const EXPIRY_REFUSED_STATUS = 422;

async function has_saved_key(address: string): Promise<boolean> {
  const saved = await find_saved_recipient_key(
    address.trim().toLowerCase(),
  ).catch(() => null);

  return !!saved && !saved.unreadable && !saved.accepted_missing;
}

export async function has_saved_key_under_default(
  outside_recipients: string[],
  encrypts_by_default = get_cached_preferences()?.encrypt_emails === true,
): Promise<boolean> {
  if (!encrypts_by_default) return false;

  for (const recipient of outside_recipients) {
    if (await has_saved_key(recipient)) return true;
  }

  return false;
}

async function expiry_drops_encryption(
  email: Pick<
    EmailParams,
    "encryption_options" | "force_pgp" | "pgp_recipients"
  >,
  outside_recipients: string[],
): Promise<boolean> {
  if (
    outside_recipients.some((recipient) =>
      is_listed_pgp_recipient(email.pgp_recipients, recipient),
    )
  ) {
    return true;
  }

  if (typeof email.force_pgp === "boolean") return email.force_pgp;

  return has_saved_key_under_default(
    outside_recipients,
    email.encryption_options?.encrypt_emails === true || undefined,
  );
}

export async function assert_expiry_keeps_encryption(
  email: Pick<
    EmailParams,
    | "encryption_options"
    | "expires_at"
    | "expiry_password"
    | "secure_external"
    | "force_pgp"
    | "pgp_recipients"
  >,
  outside_recipients: string[],
): Promise<void> {
  if (!email.expires_at && !email.expiry_password) return;
  if (email.secure_external && email.expiry_password) return;
  if (outside_recipients.length === 0) return;
  if (!(await expiry_drops_encryption(email, outside_recipients))) return;

  throw create_error(
    "encryption_failed",
    get_active_translations().common.expiry_no_pgp,
    EXPIRY_REFUSED_STATUS,
    "expiry_without_encryption",
  );
}
