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
import {
  check_owner_key_pin,
  flag_recipient_untrusted,
} from "./ratchet_identity_pin";
import { RecipientKeyUntrustedError } from "./ratchet_types";

export async function commit_owner_pin_on_reuse(
  directory: DirectoryVerdict | null,
  recipient_username: string,
  recipient_email: string,
  identity_key: string,
): Promise<void> {
  if (directory?.trust !== "account") return;

  const pin_id = (recipient_email ?? recipient_username).toLowerCase();
  const { data } = await get_recipient_public_key(
    recipient_username,
    recipient_email,
  );
  const status = data?.public_key
    ? await check_owner_key_pin(pin_id, data.public_key, identity_key)
    : "unknown";

  if (status !== "changed") return;

  await flag_recipient_untrusted(pin_id);
  throw new RecipientKeyUntrustedError(recipient_email);
}
