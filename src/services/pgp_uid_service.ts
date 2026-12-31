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
import { assert_not_session_handle, decrypt_private_key_for_session } from "@/services/crypto/session_secret";
import type { EncryptedVault } from "@/services/crypto/key_manager_core";
import type { Key } from "openpgp";

import { load_openpgp } from "@/services/crypto/openpgp_loader";
import {
  prepare_pgp_key_data,
  encrypt_vault,
} from "@/services/crypto/key_manager";
import { update_vault, republish_pgp_key } from "@/services/api/key_rotation";
import {
  get_vault_from_memory,
  get_raw_passphrase_from_memory,
  MASTER_KEY_VAULT_FORMAT,
} from "@/services/crypto/memory_key_store";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";
import {
  session_password_needed,
  with_session_password,
} from "@/services/crypto/session_password_access";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "@/services/crypto/publish_owner";
import { ignore_error } from "@/lib/ignore_error";
import { identity_addresses_for } from "@/utils/address_dots";
import { schedule_compact_public_keys } from "@/services/crypto/compact_public_key";

interface UserId {
  name?: string;
  email?: string;
}

export interface IdentityAddress {
  email: string;
  name?: string;
}

export type IdentityAddressResult = "unchanged" | "updated" | "failed";

const UID_EMAIL_PATTERN =
  /^[^\p{C}\p{Z}@<>\u005C]+@[^\p{C}\p{Z}@<>\u005C]+[^\p{C}\p{Z}\p{P}]$/u;

function existing_user_ids(key: Key): UserId[] {
  const ids: UserId[] = [];

  for (const user of key.users) {
    if (user.revocationSignatures.length > 0) continue;

    const packet = user.userID;

    if (!packet) continue;

    const name = packet.name.trim();
    const email = packet.email.trim();

    if (email && !UID_EMAIL_PATTERN.test(email)) continue;
    if (!name && !email) continue;

    ids.push(email ? { name, email } : { name });
  }

  return ids;
}

function safe_uid_name(name: string, fallback: string): string {
  const cleaned = name
    .replace(/[<>@]/g, " ")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned || fallback;
}

function has_email(ids: UserId[], email: string): boolean {
  const target = email.toLowerCase();

  return ids.some((id) => (id.email ?? "").toLowerCase() === target);
}

function missing_addresses(
  user_ids: UserId[],
  addresses: IdentityAddress[],
): IdentityAddress[] {
  const missing: IdentityAddress[] = [];

  for (const address of addresses) {
    const email = address.email.trim();

    if (!email || has_email(user_ids, email)) continue;
    if (has_email(missing, email)) continue;

    missing.push({ email, name: address.name });
  }

  return missing;
}

export async function add_address_to_identity_key(
  vault: EncryptedVault,
  passphrase: string,
  new_address: string,
  display_name: string,
): Promise<EncryptedVault | null> {
  return add_addresses_to_identity_key(
    vault,
    passphrase,
    [{ email: new_address, name: display_name }],
    "first",
  );
}

export async function add_addresses_to_identity_key(
  vault: EncryptedVault,
  passphrase: string,
  addresses: IdentityAddress[],
  placement: "first" | "last",
): Promise<EncryptedVault | null> {
  const openpgp = await load_openpgp();

  const private_key = await openpgp.readPrivateKey({
    armoredKey: vault.identity_key,
  });

  const user_ids = existing_user_ids(private_key);
  const missing = missing_addresses(user_ids, addresses);

  if (missing.length === 0) return null;

  if (missing.some((entry) => !UID_EMAIL_PATTERN.test(entry.email))) {
    throw new Error("invalid identity address");
  }

  const added: UserId[] = missing.map((entry) => ({
    name: safe_uid_name(entry.name ?? "", entry.email),
    email: entry.email,
  }));

  const unlocked = private_key.isDecrypted()
    ? private_key
    : await decrypt_private_key_for_session(private_key, passphrase);

  const expires_at = await unlocked.getExpirationTime();
  const created_at = unlocked.getCreationTime().getTime();
  const key_expiration_time =
    expires_at instanceof Date
      ? Math.max(0, Math.round((expires_at.getTime() - created_at) / 1000))
      : 0;

  assert_not_session_handle(passphrase);
  const reformatted = await openpgp.reformatKey({
    privateKey: unlocked,
    userIDs:
      placement === "first" ? [...added, ...user_ids] : [...user_ids, ...added],
    keyExpirationTime: key_expiration_time,
    date: unlocked.getCreationTime(),
    format: "object",
  });

  const protected_key = await openpgp.encryptKey({
    privateKey: reformatted.privateKey,
    passphrase,
  });

  return with_legacy_identity_key(vault, protected_key.armor());
}

const RENEWAL_MARGIN_MS = 7 * 24 * 60 * 60 * 1000;

export async function identity_key_needs_renewal(
  key: Key,
  now: Date = new Date(),
): Promise<boolean> {
  const expires_at = await key.getExpirationTime();

  if (
    expires_at instanceof Date &&
    expires_at.getTime() - now.getTime() < RENEWAL_MARGIN_MS
  ) {
    return true;
  }

  try {
    await key.getEncryptionKey(undefined, now);

    return false;
  } catch {
    return true;
  }
}

export async function renew_identity_key_expiry(
  vault: EncryptedVault,
  passphrase: string,
): Promise<EncryptedVault | null> {
  const openpgp = await load_openpgp();

  try {
    const private_key = await openpgp.readPrivateKey({
      armoredKey: vault.identity_key,
    });

    if (!(await identity_key_needs_renewal(private_key))) return null;

    const user_ids = existing_user_ids(private_key);

    if (user_ids.length === 0) return null;

    const unlocked = private_key.isDecrypted()
      ? private_key
      : await decrypt_private_key_for_session(private_key, passphrase);

    assert_not_session_handle(passphrase);
    const renewed = await openpgp.reformatKey({
      privateKey: unlocked,
      userIDs: user_ids,
      keyExpirationTime: 0,
      format: "object",
    });

    if (
      renewed.privateKey.getFingerprint() !== private_key.getFingerprint() ||
      (await identity_key_needs_renewal(renewed.privateKey))
    ) {
      return null;
    }

    const protected_key = await openpgp.encryptKey({
      privateKey: renewed.privateKey,
      passphrase,
    });

    return with_legacy_identity_key(vault, protected_key.armor());
  } catch (caught) {
    ignore_error("services/pgp_uid_service:renew_identity_key_expiry", caught);

    return null;
  }
}

function with_legacy_identity_key(
  vault: EncryptedVault,
  identity_key: string,
): EncryptedVault {
  return {
    ...vault,
    identity_key,
    legacy_identity_keys: [
      vault.identity_key,
      ...(vault.legacy_identity_keys ?? []).filter(
        (armored) => armored && armored !== vault.identity_key,
      ),
    ],
  };
}

export async function republish_renewed_identity_key(
  owner_user_id: string | null = capture_publish_owner(),
): Promise<boolean> {
  if (!owner_user_id) return false;
  if (!get_raw_passphrase_from_memory() && session_password_needed()) {
    const deferred = await with_session_password(
      () => republish_renewed_identity_key(owner_user_id),
      { interactive: false, defer_key: "identity_key_renewal" },
    );

    return deferred ?? false;
  }

  const result = await run_identity_republish(
    renew_identity_key_expiry,
    true,
    owner_user_id,
  );

  if (result === "failed") return false;
  if (capture_publish_owner() !== owner_user_id) return false;

  const identity_key = get_vault_from_memory()?.identity_key;

  if (!identity_key) return false;

  try {
    const openpgp = await load_openpgp();
    const key = await openpgp.readPrivateKey({ armoredKey: identity_key });

    return !(await identity_key_needs_renewal(key));
  } catch {
    return false;
  }
}

let uid_update_in_flight: {
  key: string;
  run: Promise<IdentityAddressResult>;
} | null = null;

export async function republish_identity_with_new_address(
  new_address: string,
  display_name: string,
  owner_user_id: string | null = capture_publish_owner(),
): Promise<boolean> {
  const result = await shared_identity_republish(
    [{ email: new_address, name: display_name }],
    "first",
    true,
    owner_user_id,
  );

  return result !== "failed";
}

const attempted_address_heals = new Set<string>();

export function identity_addresses_missing_from_key(
  key: Key,
  email: string,
  display_name: string,
): IdentityAddress[] {
  const name = display_name.trim() || email.split("@")[0] || email;

  return missing_addresses(
    existing_user_ids(key),
    identity_addresses_for(email).map((address) => ({ email: address, name })),
  );
}

export async function ensure_published_key_has_account_addresses(
  published_armored: string,
  email: string,
  display_name: string,
  owner_user_id: string | null = capture_publish_owner(),
): Promise<IdentityAddressResult> {
  if (!email.includes("@")) return "unchanged";

  const openpgp = await load_openpgp();
  const published_key = await openpgp.readKey({
    armoredKey: published_armored,
  });
  const missing = identity_addresses_missing_from_key(
    published_key,
    email,
    display_name,
  );

  if (missing.length === 0) return "unchanged";
  if (capture_publish_owner() !== owner_user_id) return "failed";

  const vault = get_vault_from_memory();

  if (
    !vault?.identity_key?.trimStart().startsWith("-----BEGIN PGP PRIVATE KEY")
  ) {
    return "unchanged";
  }

  const vault_key = await openpgp.readPrivateKey({
    armoredKey: vault.identity_key,
  });
  const fingerprint = published_key.getFingerprint().toLowerCase();

  if (vault_key.getFingerprint().toLowerCase() !== fingerprint) {
    return "unchanged";
  }

  const marker = `${owner_user_id ?? ""}|${fingerprint}|${email.toLowerCase()}`;

  if (attempted_address_heals.has(marker)) return "unchanged";

  attempted_address_heals.add(marker);

  const wanted = identity_addresses_for(email);
  const name = display_name.trim() || email.split("@")[0] || email;
  const display_missing = missing.some(
    (entry) => entry.email.toLowerCase() === wanted[0].toLowerCase(),
  );

  const result = await shared_identity_republish(
    wanted.map((address) => ({ email: address, name })),
    display_missing ? "first" : "last",
    true,
    owner_user_id,
  );

  if (result === "failed" && !(await publish_owner_is_current(owner_user_id))) {
    attempted_address_heals.delete(marker);
  }

  return result;
}

export async function ensure_identity_key_addresses(
  addresses: IdentityAddress[],
  force_republish = false,
  owner_user_id: string | null = capture_publish_owner(),
): Promise<IdentityAddressResult> {
  return shared_identity_republish(
    addresses,
    "last",
    force_republish,
    owner_user_id,
  );
}

async function shared_identity_republish(
  addresses: IdentityAddress[],
  placement: "first" | "last",
  always_republish: boolean,
  owner_user_id: string | null,
): Promise<IdentityAddressResult> {
  if (!owner_user_id) return "failed";

  const emails = addresses
    .map((address) => address.email.trim().toLowerCase())
    .sort()
    .join(",");
  const key = `${owner_user_id}|${placement}|${always_republish}|${emails}`;

  if (uid_update_in_flight?.key === key) return uid_update_in_flight.run;

  if (!get_raw_passphrase_from_memory() && session_password_needed()) {
    const deferred = await with_session_password(
      () =>
        shared_identity_republish(
          addresses,
          placement,
          always_republish,
          owner_user_id,
        ),
      { interactive: false, defer_key: `identity_republish:${key}` },
    );

    return deferred ?? "failed";
  }

  const run = run_identity_republish(
    (vault, passphrase) =>
      add_addresses_to_identity_key(vault, passphrase, addresses, placement),
    always_republish,
    owner_user_id,
  );

  uid_update_in_flight = { key, run };

  try {
    return await run;
  } finally {
    if (Object.is(uid_update_in_flight?.run, run)) uid_update_in_flight = null;
  }
}

async function run_identity_republish(
  transform: (
    vault: EncryptedVault,
    passphrase: string,
  ) => Promise<EncryptedVault | null>,
  always_republish: boolean,
  owner_user_id: string,
): Promise<IdentityAddressResult> {
  try {
    return await with_vault_write_lock(async () => {
      if (!(await publish_owner_is_current(owner_user_id))) return "failed";

      const { sync_vault_with_server } =
        await import("@/services/crypto/ensure_ratchet_keys");
      const freshness = await sync_vault_with_server();

      if (freshness.status === "unverified") return "failed";
      if (!(await publish_owner_is_current(owner_user_id))) return "failed";

      const current_vault =
        freshness.status === "adopted"
          ? freshness.vault
          : get_vault_from_memory();
      const passphrase = get_raw_passphrase_from_memory();

      if (!current_vault || !passphrase) return "failed";

      if (
        !current_vault.identity_key
          ?.trimStart()
          .startsWith("-----BEGIN PGP PRIVATE KEY")
      ) {
        return "failed";
      }

      const next_vault = await transform(current_vault, passphrase);

      if (!next_vault && !always_republish) return "unchanged";

      const published_vault = next_vault ?? current_vault;

      if (next_vault) {
        const { encrypted_vault, vault_nonce } = await encrypt_vault(
          next_vault,
          passphrase,
        );

        if (!(await publish_owner_is_current(owner_user_id))) return "failed";

        const vault_saved = await update_vault(
          encrypted_vault,
          vault_nonce,
          next_vault.data_kek
            ? MASTER_KEY_VAULT_FORMAT
            : next_vault.vault_format,
          owner_user_id,
          true,
          next_vault,
          current_vault,
        );

        if (!vault_saved.success) return "failed";
      }

      const openpgp = await load_openpgp();

      const private_key = await openpgp.readPrivateKey({
        armoredKey: published_vault.identity_key,
      });

      const pgp_key_data = await prepare_pgp_key_data(
        {
          public_key: private_key.toPublic().armor(),
          secret_key: published_vault.identity_key,
          fingerprint: private_key.getFingerprint().toUpperCase(),
        },
        passphrase,
      );

      if (!(await publish_owner_is_current(owner_user_id))) return "failed";

      const published = await republish_pgp_key(
        pgp_key_data as unknown as Record<string, unknown>,
      );

      if (published.data?.success !== true) return "failed";

      schedule_compact_public_keys();

      return next_vault ? "updated" : "unchanged";
    });
  } catch (caught) {
    ignore_error(
      "services/pgp_uid_service:republish_identity_with_new_address",
      caught,
    );

    return "failed";
  }
}
