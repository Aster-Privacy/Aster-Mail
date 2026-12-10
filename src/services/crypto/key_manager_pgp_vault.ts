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
import { import_passphrase_material } from "@/services/crypto/session_secret";
import { assert_vault_salt_not_auth_salt } from "./auth_salt_guard";
import {
  HASH_ALG,
  array_to_base64,
  base64_to_array,
  compute_hash,
  create_encrypted_key_handle,
  encrypt_key_material,
  generate_key_id,
  generate_random_bytes,
  log_key_usage,
  pin_fingerprint,
  type EncryptedVault,
  type SecureVaultHandle,
  type VaultEncryptionResult,
} from "./key_manager_core";

import {
  VAULT_KDF_ITERATIONS_LEGACY,
  note_opened_vault_iterations,
  note_vault_written,
  record_vault_kdf_iterations,
  vault_kdf_attempt_order,
  write_vault_at_level,
  type SealedVault,
  type VaultKdfIterations,
} from "./vault_level2";

import {
  note_own_vault_opened,
  note_own_vault_sealed,
  own_vault_open_refuses_unbound,
  vault_write_binds,
} from "./vault_binding";

import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import { vault_retires_format } from "@/services/format_retirement/record";

const VAULT_SCHEME_VERSION = 1;
const VAULT_AAD_PREFIX = "aster-vault-v";

function build_vault_aad(version: number): Uint8Array {
  const encoder = new TextEncoder();

  return encoder.encode(`${VAULT_AAD_PREFIX}${version}`);
}

async function derive_vault_key(
  passphrase: Uint8Array,
  salt: Uint8Array,
  iterations: VaultKdfIterations,
  usage: KeyUsage,
): Promise<CryptoKey> {
  const key_material = await import_passphrase_material(passphrase, [
    "deriveKey",
  ]);

  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: HASH_ALG,
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    [usage],
  );
}

interface OpenedVaultBytes {
  bytes: ArrayBuffer;
  bound: boolean;
}

export class VaultKdfDowngradeRefusedError extends Error {
  constructor() {
    super("vault kdf downgrade refused");
    this.name = "VaultKdfDowngradeRefusedError";
  }
}

export class UnboundVaultRefusedError extends Error {
  constructor() {
    super("unbound vault refused");
    this.name = "UnboundVaultRefusedError";
  }
}

async function open_vault_with_key(
  key: CryptoKey,
  nonce: Uint8Array,
  ciphertext: Uint8Array,
  refuse_unbound = false,
): Promise<OpenedVaultBytes> {
  try {
    const bytes = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: nonce,
        additionalData: build_vault_aad(VAULT_SCHEME_VERSION),
      },
      key,
      ciphertext,
    );

    return { bytes, bound: true };
  } catch (bound_error) {
    const bytes = await crypto.subtle
      .decrypt({ name: "AES-GCM", iv: nonce }, key, ciphertext)
      .catch(() => {
        throw bound_error;
      });

    if (refuse_unbound) throw new UnboundVaultRefusedError();

    return { bytes, bound: false };
  }
}

async function open_vault_bytes(
  encrypted_vault: string,
  vault_nonce: string,
  passphrase: Uint8Array,
  iterations_hint?: VaultKdfIterations,
  own_vault = true,
  admit_unbound = false,
): Promise<ArrayBuffer> {
  const combined = base64_to_array(encrypted_vault);
  const nonce = base64_to_array(vault_nonce);

  await assert_vault_salt_not_auth_salt(combined);

  const salt = combined.slice(0, 16);
  const ciphertext = combined.slice(16);
  const refuse_unbound =
    own_vault && !admit_unbound && own_vault_open_refuses_unbound();
  let last_error: unknown;

  for (const iterations of vault_kdf_attempt_order(
    encrypted_vault,
    iterations_hint,
  )) {
    try {
      const key = await derive_vault_key(
        passphrase,
        salt,
        iterations,
        "decrypt",
      );
      const opened = await open_vault_with_key(
        key,
        nonce,
        ciphertext,
        refuse_unbound,
      );

      record_vault_kdf_iterations(encrypted_vault, iterations);
      if (own_vault) {
        note_opened_vault_iterations(iterations);
        note_own_vault_opened(opened.bound, iterations);
      }

      return opened.bytes;
    } catch (caught) {
      if (caught instanceof UnboundVaultRefusedError) throw caught;
      last_error = caught;
    }
  }

  throw last_error;
}

export async function encrypt_vault(
  vault: EncryptedVault,
  password: string,
  iterations: VaultKdfIterations = VAULT_KDF_ITERATIONS_LEGACY,
  own_vault = true,
): Promise<VaultEncryptionResult> {
  const encoder = new TextEncoder();
  const vault_json = JSON.stringify(vault);
  const vault_data = encoder.encode(vault_json);

  const nonce = generate_random_bytes(12);
  const salt = generate_random_bytes(16);

  const passphrase_bytes = encoder.encode(password);
  const key = await derive_vault_key(
    passphrase_bytes,
    salt,
    iterations,
    "encrypt",
  );

  zero_uint8_array(passphrase_bytes);

  const bind =
    vault_write_binds(own_vault) ||
    vault_retires_format(vault, "vault_unbound");
  const algorithm: AesGcmParams = bind
    ? {
        name: "AES-GCM",
        iv: nonce,
        additionalData: build_vault_aad(VAULT_SCHEME_VERSION),
      }
    : { name: "AES-GCM", iv: nonce };

  const encrypted = await crypto.subtle.encrypt(algorithm, key, vault_data);

  if (own_vault) note_own_vault_sealed(bind);

  const combined = new Uint8Array(salt.length + encrypted.byteLength);

  combined.set(salt, 0);
  combined.set(new Uint8Array(encrypted), salt.length);

  const encrypted_vault = array_to_base64(combined);

  record_vault_kdf_iterations(encrypted_vault, iterations);

  return {
    encrypted_vault,
    vault_nonce: array_to_base64(nonce),
  };
}

export interface PreparedVaultWrite {
  sealed: SealedVault;
  iterations: VaultKdfIterations;
  write<R extends { error?: unknown }>(
    send: (
      sealed: SealedVault,
      field: { vault_kdf_iterations?: VaultKdfIterations },
    ) => Promise<R>,
  ): Promise<{
    response: R;
    sealed: SealedVault;
    iterations: VaultKdfIterations;
  }>;
}

export async function prepare_vault_write(
  vault: EncryptedVault,
  password: string,
  first: VaultKdfIterations,
  own_vault = true,
): Promise<PreparedVaultWrite> {
  const source: EncryptedVault = { ...vault };
  const sealed = await encrypt_vault(source, password, first, own_vault);

  return {
    sealed,
    iterations: first,
    write: async (send) => {
      const written = await write_vault_at_level(
        first,
        async (iterations) =>
          iterations === first
            ? sealed
            : encrypt_vault(source, password, iterations, own_vault),
        send,
        own_vault,
      );

      if (written.response.error) return written;

      if (own_vault) {
        note_vault_written(written.sealed, written.iterations);
      } else {
        record_vault_kdf_iterations(
          written.sealed.encrypted_vault,
          written.iterations,
        );
      }

      return written;
    },
  };
}

export async function decrypt_vault_to_handles(
  encrypted_vault: string,
  vault_nonce: string,
  passphrase: Uint8Array,
  iterations_hint?: VaultKdfIterations,
): Promise<SecureVaultHandle> {
  const decrypted = await open_vault_bytes(
    encrypted_vault,
    vault_nonce,
    passphrase,
    iterations_hint,
  );

  const decoder = new TextDecoder();
  const vault_json = decoder.decode(decrypted);
  const vault: EncryptedVault = normalize_vault_fields(JSON.parse(vault_json));

  const encoder = new TextEncoder();

  const identity_key_bytes = encoder.encode(vault.identity_key);
  const identity_encrypted = await encrypt_key_material(
    identity_key_bytes,
    passphrase,
  );
  const identity_combined = new Uint8Array(
    identity_encrypted.salt.length +
      identity_encrypted.nonce.length +
      identity_encrypted.encrypted.length,
  );

  identity_combined.set(identity_encrypted.salt, 0);
  identity_combined.set(identity_encrypted.nonce, 32);
  identity_combined.set(identity_encrypted.encrypted, 44);

  const openpgp = await load_openpgp();

  const identity_secret_key = await openpgp.readPrivateKey({
    armoredKey: vault.identity_key,
  });
  const identity_fingerprint = identity_secret_key.getFingerprint();

  const signed_prekey_bytes = encoder.encode(vault.signed_prekey_private);
  const prekey_encrypted = await encrypt_key_material(
    signed_prekey_bytes,
    passphrase,
  );
  const prekey_combined = new Uint8Array(
    prekey_encrypted.salt.length +
      prekey_encrypted.nonce.length +
      prekey_encrypted.encrypted.length,
  );

  prekey_combined.set(prekey_encrypted.salt, 0);
  prekey_combined.set(prekey_encrypted.nonce, 32);
  prekey_combined.set(prekey_encrypted.encrypted, 44);

  const prekey_public = await openpgp.readKey({
    armoredKey: vault.signed_prekey,
  });
  const prekey_fingerprint = prekey_public.getFingerprint();

  const identity_handle = create_encrypted_key_handle(
    identity_combined,
    identity_fingerprint,
    "identity",
  );

  const prekey_handle = create_encrypted_key_handle(
    prekey_combined,
    prekey_fingerprint,
    "signed_prekey",
  );

  pin_fingerprint(identity_handle.key_id, identity_fingerprint, "identity");
  pin_fingerprint(prekey_handle.key_id, prekey_fingerprint, "signed_prekey");

  const recovery_codes_string = (vault.recovery_codes ?? []).join(",");
  const recovery_codes_bytes = encoder.encode(recovery_codes_string);
  const recovery_codes_hash = await compute_hash(recovery_codes_bytes);

  zero_uint8_array(identity_key_bytes);
  zero_uint8_array(signed_prekey_bytes);
  zero_uint8_array(new Uint8Array(decrypted));

  log_key_usage(identity_handle.key_id, "load", true, "vault_decrypt");
  log_key_usage(prekey_handle.key_id, "load", true, "vault_decrypt");

  return {
    identity_handle,
    signed_prekey_handle: prekey_handle,
    signed_prekey_public: vault.signed_prekey,
    recovery_codes_hash,
    vault_id: generate_key_id(),
    created_at: Date.now(),
  };
}

export async function decrypt_vault(
  encrypted_vault: string,
  vault_nonce: string,
  password: string,
  iterations_hint?: VaultKdfIterations,
  own_vault = true,
  admit_unbound = false,
): Promise<EncryptedVault> {
  const passphrase_bytes = new TextEncoder().encode(password);
  let decrypted: ArrayBuffer;

  try {
    decrypted = await open_vault_bytes(
      encrypted_vault,
      vault_nonce,
      passphrase_bytes,
      iterations_hint,
      own_vault,
      admit_unbound,
    );
  } finally {
    zero_uint8_array(passphrase_bytes);
  }

  const decoder = new TextDecoder();
  const vault_json = decoder.decode(decrypted);

  return normalize_vault_fields(JSON.parse(vault_json));
}

const MOBILE_PGP_PRIVATE_KEY_HEADER = "-----BEGIN PGP PRIVATE KEY";

export function normalize_vault_fields(vault: EncryptedVault): EncryptedVault {
  const raw = vault as EncryptedVault & {
    pgp_private_key?: string;
    identity_private_key?: string;
  };

  if (
    !raw.identity_key &&
    typeof raw.pgp_private_key === "string" &&
    raw.pgp_private_key.startsWith(MOBILE_PGP_PRIVATE_KEY_HEADER)
  ) {
    raw.identity_key = raw.pgp_private_key;
  }

  const mobile_identity = raw.identity_private_key;

  if (
    typeof mobile_identity === "string" &&
    mobile_identity.length > 0 &&
    mobile_identity !== raw.identity_key
  ) {
    const retained = Array.isArray(raw.legacy_identity_keys)
      ? raw.legacy_identity_keys
      : [];

    if (!retained.includes(mobile_identity)) {
      raw.legacy_identity_keys = [...retained, mobile_identity];
    }
  }

  return raw;
}

export async function vault_blob_is_bound(
  encrypted_vault: string,
  vault_nonce: string,
  password: string,
): Promise<boolean> {
  const combined = base64_to_array(encrypted_vault);
  const nonce = base64_to_array(vault_nonce);
  const salt = combined.slice(0, 16);
  const ciphertext = combined.slice(16);
  const passphrase = new TextEncoder().encode(password);

  try {
    for (const iterations of vault_kdf_attempt_order(encrypted_vault)) {
      const key = await derive_vault_key(
        passphrase,
        salt,
        iterations,
        "decrypt",
      );

      try {
        await crypto.subtle.decrypt(
          {
            name: "AES-GCM",
            iv: nonce,
            additionalData: build_vault_aad(VAULT_SCHEME_VERSION),
          },
          key,
          ciphertext,
        );

        return true;
      } catch {
        continue;
      }
    }

    return false;
  } finally {
    zero_uint8_array(passphrase);
  }
}
