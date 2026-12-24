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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";
import type {
  CreateSharedMailboxParams,
  SharedMailboxGrantInfo,
} from "@/services/api/shared_mailboxes";
import type { FamilyMemberInfo } from "@/services/api/family";

import {
  hash_email,
  derive_password_hash,
  generate_identity_keypair,
  prepare_pgp_key_data,
  generate_signed_prekey,
  encrypt_vault,
} from "@/services/crypto/key_manager";
import {
  encrypt_message,
  decrypt_message_verified_with_any_key,
  derive_public_keys_from_private,
  has_usable_signing_key,
  reprotect_pgp_key,
  type sender_signing_key,
} from "@/services/crypto/key_manager_pgp";
import { array_to_base64 } from "@/services/crypto/key_manager_core";
import {
  get_vault_from_memory,
  get_passphrase_from_memory,
} from "@/services/crypto/memory_key_store";
import { MASTER_KEY_VAULT_FORMAT } from "@/services/crypto/memory_key_store";
import {
  collect_prior_storage_keys,
  install_random_storage_key,
} from "@/services/crypto/storage_write_key";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { with_legacy_identity_texts } from "@/services/crypto/identity_key_materials";
import { decrypt_private_key_for_session } from "@/services/crypto/session_secret";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import {
  prepare_vault_write,
  type PreparedVaultWrite,
} from "@/services/crypto/key_manager_pgp_vault";
import {
  VAULT_KDF_ITERATIONS_LEGACY,
  type VaultKdfIterations,
} from "@/services/crypto/vault_level2";
import {
  get_recipient_public_key,
  is_internal_email,
} from "@/services/api/keys";
import { assert_owner_key_trusted } from "@/services/send_queue_recipients";
import { get_active_translations } from "@/lib/i18n/translations";
import { same_address_ignoring_dots } from "@/utils/address_dots";

export const SHARED_MAILBOX_GRANT_VERSION = 1;

export interface SharedMailboxGrantPayload {
  v: number;
  mailbox_user_id: string;
  email: string;
  login_secret: string;
}

export interface GeneratedSharedMailbox {
  params: Omit<CreateSharedMailboxParams, "wrapped_grant">;
  login_secret: string;
  email: string;
  vault_data: EncryptedVault;
}

function generate_login_secret(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const secret = array_to_base64(bytes);

  bytes.fill(0);

  return secret;
}

export async function generate_shared_mailbox_material(
  username: string,
  email_domain: string,
  allocated_storage_bytes: number,
): Promise<GeneratedSharedMailbox> {
  const email = `${username}@${email_domain}`;
  const login_secret = generate_login_secret();

  const user_hash = await hash_email(email);
  const salt = crypto.getRandomValues(new Uint8Array(32));
  const {
    hash: password_hash,
    salt: password_salt,
    hash_v2: password_hash_v2,
  } = await derive_password_hash(login_secret, salt);

  const identity_keypair = await generate_identity_keypair(
    username,
    email,
    login_secret,
  );

  const { keypair: signed_prekey, signature } = await generate_signed_prekey(
    username,
    email,
    login_secret,
    identity_keypair.secret_key,
  );

  const master_key = crypto.getRandomValues(new Uint8Array(32));
  const vault_data: EncryptedVault = {
    identity_key: identity_keypair.secret_key,
    signed_prekey: signed_prekey.public_key,
    signed_prekey_private: signed_prekey.secret_key,
    recovery_codes: [],
    data_kek: array_to_base64(master_key),
    data_kek_random: true,
    vault_format: MASTER_KEY_VAULT_FORMAT,
    mk_created_at: new Date().toISOString(),
  };

  master_key.fill(0);

  const { encrypted_vault, vault_nonce } = await encrypt_vault(
    vault_data,
    login_secret,
    undefined,
    false,
  );

  return {
    params: {
      username,
      email_domain,
      user_hash,
      password_hash,
      password_hash_v2,
      password_salt,
      argon2_params: { memory: 65536, iterations: 3, parallelism: 4 },
      identity_key: btoa(identity_keypair.public_key),
      signed_prekey: btoa(signed_prekey.public_key),
      signed_prekey_signature: btoa(signature),
      encrypted_vault,
      vault_nonce,
      vault_format: MASTER_KEY_VAULT_FORMAT,
      allocated_storage_bytes,
      pgp_key: await prepare_pgp_key_data(identity_keypair, login_secret),
    },
    login_secret,
    email,
    vault_data,
  };
}

export function get_grant_signing_keys(): sender_signing_key[] {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();

  if (!vault || !passphrase) {
    throw new Error(
      get_active_translations().common.encryption_vault_not_available,
    );
  }

  return [vault.identity_key, ...(vault.previous_keys ?? [])].map(
    (armored_secret_key) => ({ armored_secret_key, passphrase }),
  );
}

export async function get_own_grant_public_key(): Promise<string> {
  const vault = get_vault_from_memory();

  if (!vault?.identity_key) {
    throw new Error(
      get_active_translations().common.encryption_vault_not_available,
    );
  }

  const [public_key] = await derive_public_keys_from_private([
    vault.identity_key,
  ]);

  if (!public_key) throw new Error("own public key unavailable");

  return public_key;
}

export async function fetch_member_public_key(
  username: string,
  email: string,
): Promise<string> {
  const response = await get_recipient_public_key(username, email);

  if (response.error || !response.data?.public_key) {
    throw new Error(response.error || "member public key unavailable");
  }

  const public_key = response.data.public_key;

  try {
    await assert_owner_key_trusted(email, public_key);
  } catch {
    throw new Error(
      get_active_translations().shared_mailboxes.member_key_untrusted,
    );
  }

  return public_key;
}

export interface RotationGrantee {
  member_user_id: string;
  username: string;
  email: string;
}

function names_same_member(
  listed_email: string,
  member_email: string,
): boolean {
  if (listed_email.toLowerCase() === member_email.toLowerCase()) return true;

  return (
    is_internal_email(listed_email) &&
    is_internal_email(member_email) &&
    same_address_ignoring_dots(listed_email, member_email)
  );
}

export function plan_rotation_grantees(
  grants: SharedMailboxGrantInfo[],
  members: FamilyMemberInfo[],
): RotationGrantee[] | null {
  const planned: RotationGrantee[] = [];

  for (const grant of grants) {
    if (planned.some((p) => p.member_user_id === grant.member_user_id)) {
      continue;
    }

    const member = members.find(
      (m) => m.user_id === grant.member_user_id && m.status === "active",
    );

    if (!member) return null;

    const member_email = `${member.username}@${member.email_domain}`;
    const listed_email =
      grant.username && grant.email_domain
        ? `${grant.username}@${grant.email_domain}`
        : member_email;

    if (!names_same_member(listed_email, member_email)) return null;

    planned.push({
      member_user_id: member.user_id,
      username: member.username,
      email: member_email,
    });
  }

  return planned;
}

export function same_grantees(
  listed: RotationGrantee[],
  confirmed: RotationGrantee[],
): boolean {
  return (
    listed.length === confirmed.length &&
    listed.every((grantee) =>
      confirmed.some(
        (other) =>
          other.member_user_id === grantee.member_user_id &&
          other.email === grantee.email,
      ),
    )
  );
}

export async function seal_grant(
  payload: SharedMailboxGrantPayload,
  recipient_public_key: string,
  signing_keys: sender_signing_key | sender_signing_key[],
): Promise<string> {
  if (!(await has_usable_signing_key(signing_keys))) {
    throw new Error("no usable signing key for shared mailbox grant");
  }

  const armored = await encrypt_message(
    JSON.stringify(payload),
    recipient_public_key,
    signing_keys,
  );

  return btoa(armored);
}

export interface OpenedGrant {
  payload: SharedMailboxGrantPayload;
  verified: boolean;
}

export async function open_grant(
  wrapped_grant: string,
  identity_private_keys: string | string[],
  passphrase: string,
  granter_public_keys: string | string[],
): Promise<OpenedGrant> {
  const armored = atob(wrapped_grant);
  const secret_keys = Array.isArray(identity_private_keys)
    ? identity_private_keys
    : [identity_private_keys];
  const verification_keys = Array.isArray(granter_public_keys)
    ? granter_public_keys
    : [granter_public_keys];
  const result = await decrypt_message_verified_with_any_key(
    armored,
    secret_keys,
    passphrase,
    verification_keys,
  );

  const payload = JSON.parse(result.plaintext) as SharedMailboxGrantPayload;

  if (
    payload.v !== SHARED_MAILBOX_GRANT_VERSION ||
    typeof payload.mailbox_user_id !== "string" ||
    typeof payload.email !== "string" ||
    typeof payload.login_secret !== "string"
  ) {
    throw new Error("invalid shared mailbox grant payload");
  }

  return { payload, verified: result.verification === "verified" };
}

export async function unseal_grant(
  wrapped_grant: string,
  identity_private_keys: string | string[],
  passphrase: string,
  granter_public_keys: string | string[],
): Promise<SharedMailboxGrantPayload> {
  const { payload, verified } = await open_grant(
    wrapped_grant,
    identity_private_keys,
    passphrase,
    granter_public_keys,
  );

  if (!verified) {
    throw new Error("shared mailbox grant signature could not be verified");
  }

  return payload;
}

async function is_locked_with(
  armored: string,
  secret: string,
): Promise<boolean> {
  const openpgp = await load_openpgp();

  try {
    const key = await openpgp.readPrivateKey({ armoredKey: armored });

    if (key.isDecrypted()) return false;
    await decrypt_private_key_for_session(key, secret);

    return true;
  } catch {
    return false;
  }
}

export async function generate_rotated_credential(
  vault_data: EncryptedVault,
  old_login_secret: string,
  iterations: VaultKdfIterations = VAULT_KDF_ITERATIONS_LEGACY,
): Promise<{
  login_secret: string;
  password_hash: string;
  password_hash_v2: string;
  password_salt: string;
  encrypted_vault: string;
  vault_nonce: string;
  vault_kdf_iterations: VaultKdfIterations;
  vault_write: PreparedVaultWrite;
}> {
  const login_secret = generate_login_secret();
  const salt = crypto.getRandomValues(new Uint8Array(32));
  const {
    hash: password_hash,
    salt: password_salt,
    hash_v2: password_hash_v2,
  } = await derive_password_hash(login_secret, salt);

  const previous_keys: string[] = [];
  const replaced_texts = [vault_data.identity_key];

  for (const armored of vault_data.previous_keys ?? []) {
    if (!(await is_locked_with(armored, old_login_secret))) {
      previous_keys.push(armored);
      continue;
    }

    previous_keys.push(
      await reprotect_pgp_key(armored, old_login_secret, login_secret),
    );
    replaced_texts.push(armored);
  }

  const rotated_vault: EncryptedVault = {
    ...with_legacy_identity_texts(vault_data, replaced_texts),
    ...(vault_data.previous_keys ? { previous_keys } : {}),
    identity_rotation_pending: true,
    identity_key: await reprotect_pgp_key(
      vault_data.identity_key,
      old_login_secret,
      login_secret,
    ),
    signed_prekey_private: await reprotect_pgp_key(
      vault_data.signed_prekey_private,
      old_login_secret,
      login_secret,
    ),
  };
  const prior_storage_keys = await collect_prior_storage_keys(
    vault_data,
    old_login_secret,
  );

  try {
    install_random_storage_key(rotated_vault, prior_storage_keys);
  } finally {
    prior_storage_keys.forEach(zero_uint8_array);
  }

  const vault_write = await prepare_vault_write(
    rotated_vault,
    login_secret,
    iterations,
    false,
  );

  return {
    login_secret,
    password_hash,
    password_hash_v2,
    password_salt,
    encrypted_vault: vault_write.sealed.encrypted_vault,
    vault_nonce: vault_write.sealed.vault_nonce,
    vault_kdf_iterations: iterations,
    vault_write,
  };
}

export async function build_mailbox_pgp_key_from_vault(
  vault: EncryptedVault,
  login_secret: string,
) {
  const [public_key] = await derive_public_keys_from_private([
    vault.identity_key,
  ]);

  if (!public_key) throw new Error("mailbox public key unavailable");

  const openpgp = await load_openpgp();
  const key_object = await openpgp.readKey({ armoredKey: public_key });
  const fingerprint = key_object.getFingerprint().toUpperCase();

  return prepare_pgp_key_data(
    { public_key, secret_key: vault.identity_key, fingerprint },
    login_secret,
  );
}
