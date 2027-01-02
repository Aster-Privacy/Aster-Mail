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
import type { TranslationKey } from "@/lib/i18n/types";

import { api_client } from "@/services/api/client";
import { is_auth_salt_collision } from "@/services/crypto/auth_salt_guard";
import {
  decrypt_vault,
  type EncryptedVault,
} from "@/services/crypto/key_manager";
import { hold_vault_open_floor } from "@/services/crypto/vault_open_floor_check";
import { carry_fitting_ratchet_keys } from "@/services/crypto/recovered_key_sets";
import { merge_unswept_server_known_keks } from "@/services/crypto/server_known_keys";
import {
  accept_recovered_vault,
  server_reports_new_recovery,
  is_rolled_back_vault,
  with_saved_vault_markers,
} from "@/services/crypto/vault_generation";

export type PasswordChangeVaultFailure =
  | "session_expired"
  | "wrong_password"
  | "salt_collision"
  | "out_of_date"
  | "rolled_back"
  | "unavailable";

export const PASSWORD_CHANGE_VAULT_ERROR_KEYS: Record<
  PasswordChangeVaultFailure,
  TranslationKey
> = {
  session_expired: "settings.session_expired_sign_in",
  wrong_password: "settings.current_password_incorrect",
  salt_collision: "errors.auth_salt_collision",
  out_of_date: "settings.password_change_vault_out_of_date",
  rolled_back: "errors.vault_rolled_back",
  unavailable: "settings.failed_get_auth_data",
};

export type PasswordChangeVault =
  | {
      kind: "ok";
      vault: EncryptedVault;
      server_blob: {
        encrypted_vault: string;
        vault_nonce: string;
        vault_sha256: string | null;
      } | null;
    }
  | { kind: "error"; reason: PasswordChangeVaultFailure };

function read_cached_vault(
  user_id: string,
): { encrypted_vault: string; vault_nonce: string } | null {
  try {
    const encrypted_vault = localStorage.getItem(
      `astermail_encrypted_vault_${user_id}`,
    );
    const vault_nonce = localStorage.getItem(
      `astermail_vault_nonce_${user_id}`,
    );

    if (!encrypted_vault || !vault_nonce) return null;

    return { encrypted_vault, vault_nonce };
  } catch {
    return null;
  }
}

function password_failure(error: unknown): PasswordChangeVaultFailure {
  return is_auth_salt_collision(error) ? "salt_collision" : "wrong_password";
}

async function decrypt_cached_vault(
  user_id: string,
  current_password: string,
): Promise<PasswordChangeVault> {
  const cached = read_cached_vault(user_id);

  if (!cached) return { kind: "error", reason: "session_expired" };

  try {
    const vault = await decrypt_vault(
      cached.encrypted_vault,
      cached.vault_nonce,
      current_password,
    );

    return {
      kind: "ok",
      vault: with_saved_vault_markers(user_id, vault),
      server_blob: null,
    };
  } catch (error) {
    return { kind: "error", reason: password_failure(error) };
  }
}

export async function load_password_change_vault(
  user_id: string,
  current_password: string,
): Promise<PasswordChangeVault> {
  let response;

  try {
    response = await api_client.get<{
      encrypted_vault: string;
      vault_nonce: string;
      vault_sha256?: string | null;
      vault_recovered_write_count?: number;
    }>("/core/v1/auth/vault");
  } catch {
    return { kind: "error", reason: "unavailable" };
  }

  if (response.error) {
    if (response.code === "NOT_FOUND") {
      return decrypt_cached_vault(user_id, current_password);
    }

    return { kind: "error", reason: "unavailable" };
  }

  const encrypted_vault = response.data?.encrypted_vault;
  const vault_nonce = response.data?.vault_nonce;

  if (!encrypted_vault || !vault_nonce) {
    return { kind: "error", reason: "unavailable" };
  }

  try {
    const new_recovery = server_reports_new_recovery(
      user_id,
      response.data?.vault_recovered_write_count,
    );
    const vault = await decrypt_vault(
      encrypted_vault,
      vault_nonce,
      current_password,
      undefined,
      true,
      new_recovery,
    );
    const recovered = accept_recovered_vault(
      user_id,
      vault,
      response.data?.vault_recovered_write_count,
    );

    if (!recovered && is_rolled_back_vault(user_id, vault)) {
      return { kind: "error", reason: "rolled_back" };
    }

    if (recovered || new_recovery) {
      hold_vault_open_floor(user_id, { recovered: true, vault });
    }

    const vault_sha256 = response.data?.vault_sha256?.trim() || null;

    return {
      kind: "ok",
      vault: with_saved_vault_markers(user_id, vault),
      server_blob: { encrypted_vault, vault_nonce, vault_sha256 },
    };
  } catch (server_error) {
    const cached = await decrypt_cached_vault(user_id, current_password);

    if (cached.kind === "ok") {
      return { kind: "error", reason: "out_of_date" };
    }

    if (cached.reason === "session_expired") {
      return { kind: "error", reason: password_failure(server_error) };
    }

    return cached;
  }
}

export function adopt_memory_storage_fields(
  vault: EncryptedVault,
  memory_vault: EncryptedVault | null,
): void {
  const unswept = merge_unswept_server_known_keks(
    [
      vault.unswept_server_known_keks,
      memory_vault?.unswept_server_known_keks,
    ],
    [
      ...(vault.server_known_swept_ids ?? []),
      ...(memory_vault?.server_known_swept_ids ?? []),
    ],
  );

  vault.data_kek = memory_vault?.data_kek;
  vault.data_kek_random = memory_vault?.data_kek_random;
  vault.storage_rekey = memory_vault?.storage_rekey;
  vault.vault_format = memory_vault?.vault_format;
  vault.mk_created_at = memory_vault?.mk_created_at;
  vault.legacy_identity_keys = memory_vault?.legacy_identity_keys
    ? [...memory_vault.legacy_identity_keys]
    : vault.legacy_identity_keys;
  vault.legacy_keks = memory_vault?.legacy_keks
    ? [...memory_vault.legacy_keks]
    : vault.legacy_keks;
  vault.set_aside_storage_keks =
    memory_vault?.set_aside_storage_keks ?? vault.set_aside_storage_keks;

  if (unswept.length > 0) vault.unswept_server_known_keks = unswept;
}

export function keep_device_keys(
  vault: EncryptedVault,
  memory_vault: EncryptedVault | null,
): EncryptedVault {
  const kept = carry_fitting_ratchet_keys(vault, memory_vault);

  if (
    memory_vault?.ratchet_regen_v4_done &&
    memory_vault.ratchet_identity_public === kept.ratchet_identity_public
  ) {
    return { ...kept, ratchet_regen_v4_done: true };
  }

  return kept;
}
