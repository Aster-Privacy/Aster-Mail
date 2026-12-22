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

import {
  select_private_key_matching_public,
  verify_ratchet_prekey_bundle_detailed,
} from "./key_manager_pgp";

import { load_openpgp } from "@/services/crypto/openpgp_loader";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "@/services/crypto/publish_owner";

const CACHE_TTL_MS = 5 * 60 * 1000;
const PGP_PRIVATE_KEY_HEADER = "-----BEGIN PGP PRIVATE KEY";

const heal_attempted_account_ids = new Set<string>();

interface CacheEntry {
  public_key: string;
  fetched_at: number;
}

let cache: CacheEntry | null = null;

export function reset_published_signing_key_cache(): void {
  cache = null;
}

export function reset_published_key_heal_attempts(): void {
  heal_attempted_account_ids.clear();
}

async function current_account_email(): Promise<string | null> {
  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);

  return account?.user?.email ?? null;
}

async function fetch_published_public_key(): Promise<string | null> {
  const now = Date.now();

  if (cache && now - cache.fetched_at < CACHE_TTL_MS) {
    return cache.public_key;
  }

  const email = await current_account_email();

  if (!email) return null;

  const { get_recipient_public_key } = await import("@/services/api/keys");
  const response = await get_recipient_public_key(email.split("@")[0], email);
  const public_key = response.data?.public_key;

  if (!public_key) return null;

  cache = { public_key, fetched_at: now };

  return public_key;
}

export function signing_key_candidates(vault: EncryptedVault): string[] {
  return [vault.identity_key, ...(vault.previous_keys ?? [])].filter(
    (key): key is string => typeof key === "string" && key.length > 0,
  );
}

export async function select_published_signing_key(
  vault: EncryptedVault,
): Promise<string | null> {
  const owner_user_id = capture_publish_owner();
  const candidates = signing_key_candidates(vault);

  if (candidates.length === 0) return vault.identity_key;

  let published: string | null;

  try {
    published = await fetch_published_public_key();
  } catch {
    return vault.identity_key;
  }

  if (!published) return vault.identity_key;

  await load_openpgp();

  try {
    const matching = await select_private_key_matching_public(
      candidates,
      published,
    );

    if (matching) return matching;
  } catch {
    return vault.identity_key;
  }

  const healed = await heal_published_key_mismatch(vault, owner_user_id);

  return healed ? vault.identity_key : null;
}

export interface PublishedBundleBinding {
  kem_identity_key: string;
  signed_prekey: string;
  signed_prekey_signature: string;
  pq_kem_public_key?: string | null;
}

export async function published_bundle_needs_resigning(
  vault: EncryptedVault,
  bundle: PublishedBundleBinding,
): Promise<boolean> {
  try {
    const candidates = signing_key_candidates(vault);

    if (candidates.length === 0) return false;

    const { get_passphrase_from_memory } = await import("./memory_key_store");

    if (!get_passphrase_from_memory()) return false;

    reset_published_signing_key_cache();

    const published = await fetch_published_public_key();

    if (!published) return false;

    const verification = await verify_ratchet_prekey_bundle_detailed(
      bundle.signed_prekey_signature,
      bundle.kem_identity_key,
      bundle.signed_prekey,
      published,
      bundle.pq_kem_public_key ?? null,
    );

    if (verification.verdict !== "tampered") return false;

    const held = await select_private_key_matching_public(
      candidates,
      published,
    );

    return held !== null;
  } catch {
    return false;
  }
}

async function heal_published_key_mismatch(
  vault: EncryptedVault,
  owner_user_id: string | null,
): Promise<boolean> {
  if (!vault.identity_key.trimStart().startsWith(PGP_PRIVATE_KEY_HEADER)) {
    return false;
  }

  const email = await current_account_email();

  if (!email || heal_attempted_account_ids.has(email)) return false;

  const { get_passphrase_from_memory } = await import("./memory_key_store");
  const passphrase = get_passphrase_from_memory();

  if (!passphrase) return false;
  if (!(await publish_owner_is_current(owner_user_id))) return false;

  heal_attempted_account_ids.add(email);

  const { republish_identity_key } = await import("./ensure_pgp_key_published");
  const healed = await republish_identity_key(
    vault.identity_key,
    passphrase,
    owner_user_id,
  );

  if (healed) reset_published_signing_key_cache();
  else if (!(await publish_owner_is_current(owner_user_id))) {
    heal_attempted_account_ids.delete(email);
  }

  return healed;
}
