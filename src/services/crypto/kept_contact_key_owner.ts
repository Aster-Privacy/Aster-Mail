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

import { hkdf } from "@noble/hashes/hkdf.js";
import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64, base64_to_array } from "./base64";

export const KEPT_CONTACT_OWNER_PREFIX = "astermail_kept_contact_owner_";

const OWNER_SALT = new TextEncoder().encode("aster-kept-contact-owner-v1");

type OwnerVault = Pick<
  EncryptedVault,
  "data_kek" | "data_kek_random" | "legacy_keks"
>;

function owner_key(user_id: string): string {
  return `${KEPT_CONTACT_OWNER_PREFIX}${user_id}`;
}

function owner_tag(secret: string, user_id: string): string | null {
  try {
    const raw = base64_to_array(secret);

    if (raw.length < 32) return null;

    const account = new TextEncoder().encode(user_id);
    const key = hkdf(sha256, raw, OWNER_SALT, account, 32);

    return array_to_base64(hmac(sha256, key, account));
  } catch {
    return null;
  }
}

function owner_secrets(vault: OwnerVault | null | undefined): string[] {
  if (vault?.data_kek_random !== true || !vault.data_kek) return [];

  return [
    vault.data_kek,
    ...(vault.legacy_keks ?? []).map((entry) => entry.k),
  ].filter((secret) => typeof secret === "string" && secret.length > 0);
}

export function contact_key_owner_bound(
  user_id: string,
  vault: OwnerVault | null | undefined,
): boolean {
  try {
    const stored = localStorage.getItem(owner_key(user_id));

    if (!stored) return false;

    return owner_secrets(vault).some(
      (secret) => owner_tag(secret, user_id) === stored,
    );
  } catch {
    return false;
  }
}

export function bind_contact_key_owner(
  user_id: string,
  vault: OwnerVault | null | undefined,
): void {
  const [current] = owner_secrets(vault);
  const tag = current ? owner_tag(current, user_id) : null;

  if (!tag) return;
  try {
    localStorage.setItem(owner_key(user_id), tag);
  } catch {
    return;
  }
}
