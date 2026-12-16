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
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

import type { BootstrapSeenSecret } from "./bootstrap_seen_map";
import { encrypted_get, encrypted_set } from "./encrypted_storage";
import { load_storage_write_key_bytes } from "./storage_write_key";

const SECRET_STORE_PREFIX = "ratchet_bootstrap_seen_secret_";
const LOST_STORE_PREFIX = "astermail_bootstrap_seen_lost_";
const MAX_TAG = 0xffff;

export function bootstrap_seen_scope(
  vault: { ratchet_identity_public?: string; identity_key?: string } | null,
): string | null {
  const owner = vault?.ratchet_identity_public || vault?.identity_key;

  if (!owner) return null;

  return bytesToHex(
    sha256(new TextEncoder().encode(`bootstrap_seen:${owner}`)).slice(0, 8),
  );
}

async function storage_key(): Promise<CryptoKey | null> {
  const master = await load_storage_write_key_bytes();

  if (!master) return null;

  try {
    return await crypto.subtle.importKey(
      "raw",
      master,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  } finally {
    master.fill(0);
  }
}

export async function recall_bootstrap_seen_secret(
  scope: string | null,
): Promise<BootstrapSeenSecret | null> {
  if (!scope) return null;

  try {
    const key = await storage_key();
    const stored = key
      ? await encrypted_get<BootstrapSeenSecret>(
          `${SECRET_STORE_PREFIX}${scope}`,
          key,
        )
      : null;

    return stored &&
      typeof stored.secret === "string" &&
      typeof stored.generation === "number"
      ? { secret: stored.secret, generation: stored.generation }
      : null;
  } catch {
    return null;
  }
}

export async function remember_bootstrap_seen_secret(
  scope: string | null,
  value: BootstrapSeenSecret | null,
): Promise<void> {
  if (!scope || !value) return;

  try {
    const key = await storage_key();

    if (key) await encrypted_set(`${SECRET_STORE_PREFIX}${scope}`, value, key);
  } catch {
    return;
  }
}

export function load_lost_bootstrap_tags(scope: string | null): number[] {
  if (!scope) return [];

  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(`${LOST_STORE_PREFIX}${scope}`) ?? "[]",
    );

    return Array.isArray(stored)
      ? stored.filter(
          (tag): tag is number =>
            Number.isInteger(tag) && tag >= 0 && tag <= MAX_TAG,
        )
      : [];
  } catch {
    return [];
  }
}

export function save_lost_bootstrap_tags(
  scope: string | null,
  tags: Iterable<number>,
): void {
  if (!scope) return;

  const list = [...new Set(tags)];

  try {
    if (list.length) {
      localStorage.setItem(`${LOST_STORE_PREFIX}${scope}`, JSON.stringify(list));
    } else {
      localStorage.removeItem(`${LOST_STORE_PREFIX}${scope}`);
    }
  } catch {
    return;
  }
}
