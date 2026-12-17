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
import type {
  EncryptedVault,
  PgpKeyData,
} from "@/services/crypto/key_manager_core";

import { user_facing_error } from "@/utils/user_facing_error";
import {
  generate_identity_keypair,
  prepare_pgp_key_data,
  encrypt_vault,
} from "@/services/crypto/key_manager";
import { update_vault, republish_pgp_key } from "@/services/api/key_rotation";
import {
  get_vault_from_memory,
  get_raw_passphrase_from_memory,
  get_vault_owner_id,
  MASTER_KEY_VAULT_FORMAT,
} from "@/services/crypto/memory_key_store";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";
import { begin_gated_vault_write } from "@/services/crypto/gated_vault_write";
import {
  session_password_needed,
  with_session_password,
} from "@/services/crypto/session_password_access";
import { get_current_account } from "@/services/account_manager";
import { ignore_error } from "@/lib/ignore_error";
import {
  MAX_PREVIOUS_KEYS,
  PreviousKeysFullError,
  ensure_previous_keys_fit,
} from "@/services/crypto/identity_key_materials";

let rekey_in_progress = false;

export interface RekeyBuild {
  new_vault: EncryptedVault;
  pgp_key_data: PgpKeyData;
}

export async function build_pgp_rekey(
  current_vault: EncryptedVault,
  password: string,
  user_email: string,
  user_name: string,
): Promise<RekeyBuild> {
  const existing_previous = current_vault.previous_keys ?? [];

  if (existing_previous.length >= MAX_PREVIOUS_KEYS) {
    throw new PreviousKeysFullError();
  }

  const new_keypair = await generate_identity_keypair(
    user_name,
    user_email,
    password,
  );

  const deduped = ensure_previous_keys_fit([
    new_keypair.secret_key,
    ...existing_previous.filter((k) => k !== new_keypair.secret_key),
  ]);

  const new_vault: EncryptedVault = {
    ...current_vault,
    previous_keys: deduped,
  };

  const pgp_key_data = await prepare_pgp_key_data(new_keypair, password);

  return { new_vault, pgp_key_data };
}

export interface RekeyResult {
  success: boolean;
  error?: string;
  new_vault?: EncryptedVault;
  fingerprint?: string;
}

export async function perform_pgp_rekey(
  current_vault: EncryptedVault,
  password: string,
  user_email: string,
  user_name: string,
): Promise<RekeyResult> {
  try {
    const { new_vault, pgp_key_data } = await build_pgp_rekey(
      current_vault,
      password,
      user_email,
      user_name,
    );

    const { encrypted_vault, vault_nonce } = await encrypt_vault(
      new_vault,
      password,
    );

    const current_account = await get_current_account();
    const vault_saved = await update_vault(
      encrypted_vault,
      vault_nonce,
      current_vault.data_kek ? MASTER_KEY_VAULT_FORMAT : new_vault.vault_format,
      current_account?.user?.id,
      true,
      new_vault,
      current_vault,
    );

    if (!vault_saved.success) {
      return {
        success: false,
        error: vault_saved.error ?? "Failed to persist vault",
      };
    }

    const published = await republish_pgp_key(
      pgp_key_data as unknown as Record<string, unknown>,
    );

    if (published.error || !published.data?.success) {
      return {
        success: false,
        error: published.error ?? "Failed to republish key",
      };
    }

    return {
      success: true,
      new_vault,
      fingerprint: published.data.fingerprint,
    };
  } catch (error) {
    return {
      success: false,
      error: user_facing_error(error, "Unknown re-key error"),
    };
  }
}

export async function rekey_pgp_if_needed(
  user_email: string | null,
  user_name: string | null,
): Promise<boolean> {
  if (rekey_in_progress) return false;
  if (!user_email) return false;

  if (!get_vault_from_memory()) return false;
  if (!get_raw_passphrase_from_memory()) {
    if (!session_password_needed()) return false;

    const deferred = await with_session_password(
      () => rekey_pgp_if_needed(user_email, user_name),
      { interactive: false, defer_key: "pgp_rekey" },
    );

    return deferred ?? false;
  }

  const owner_user_id = get_vault_owner_id();

  if (!owner_user_id) return false;

  rekey_in_progress = true;
  const vault_gate = begin_gated_vault_write(owner_user_id);

  try {
    return await with_vault_write_lock(async () => {
      const { sync_vault_with_server } = await import(
        "@/services/crypto/ensure_ratchet_keys"
      );
      const freshness = await sync_vault_with_server();

      if (freshness.status === "unverified") return false;

      const vault =
        freshness.status === "adopted"
          ? freshness.vault
          : get_vault_from_memory();
      const passphrase = get_raw_passphrase_from_memory();

      if (!vault || !passphrase) return false;

      const result = await perform_pgp_rekey(
        vault,
        passphrase,
        user_email,
        user_name || user_email,
      );

      if (!result.success || !result.new_vault) return false;
      if (!(await vault_gate.adopt(result.new_vault, passphrase))) return false;

      const { upload_prekey_bundle } = await import(
        "@/services/crypto/ratchet_manager"
      );

      await upload_prekey_bundle(result.new_vault, owner_user_id).catch((caught) =>
        ignore_error("services/pgp_rekey_service:rekey_pgp_if_needed", caught),
      );

      return true;
    });
  } catch (caught) {
    ignore_error("services/pgp_rekey_service:rekey_pgp_if_needed", caught);

    return false;
  } finally {
    rekey_in_progress = false;
  }
}
