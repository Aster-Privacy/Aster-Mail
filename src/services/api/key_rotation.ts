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
import type { EncryptedVault } from "../crypto/key_manager_core";
import type { ReauthProof } from "./step_up";

import {
  open_vault_for_write,
  write_vault_merged,
} from "../crypto/vault_cas_write";

import { api_client } from "./client";

export interface IdentityKeyStatus {
  key_created_at: string | null;
  key_age_hours: number | null;
  key_fingerprint: string | null;
  current_public_key: string | null;
}

export interface RotateIdentityKeyRequest {
  new_identity_key: string;
  rotation_signature: string;
  rotation_signature_pgp?: string;
  new_signed_prekey?: string;
  new_signed_prekey_id?: number;
  new_signed_prekey_signature?: string;
  encrypted_vault?: string;
  vault_nonce?: string;
  vault_format?: number;
  vault_key_fingerprints?: string[];
  storage_key_ids?: { current: string; retained: string[] };
  storage_key_ids_version?: number;
  vault_kdf_iterations?: number;
  expected_vault_sha256?: string;
}

export interface RotateIdentityKeyResponse {
  success: boolean;
  new_identity_key: string;
  rotated_at: string;
  new_key_fingerprint: string | null;
}

export async function get_identity_key_status(): Promise<{
  data?: IdentityKeyStatus;
  error?: string;
}> {
  const response = await api_client.get<IdentityKeyStatus>(
    "/crypto/v1/keys/identity/status",
  );

  if (response.error) {
    return { error: response.error };
  }

  return { data: response.data ?? undefined };
}

export async function rotate_identity_key(
  request: RotateIdentityKeyRequest,
): Promise<{
  data?: RotateIdentityKeyResponse;
  error?: string;
  error_code?: string;
  status?: number;
  server_code?: string;
}> {
  const response = await api_client.post<RotateIdentityKeyResponse>(
    "/crypto/v1/keys/identity/rotate",
    request,
  );

  if (response.error) {
    return {
      error: response.error,
      error_code: response.server_code,
      status: response.status,
      server_code: response.server_code,
    };
  }

  return { data: response.data ?? undefined };
}

export async function update_vault(
  encrypted_vault: string,
  vault_nonce: string,
  vault_format?: number,
  expected_user_id?: string,
  preserve_pq_prekeys?: boolean,
  vault?: EncryptedVault | null,
  base?: EncryptedVault | null,
): Promise<{ success: boolean; error?: string; vault?: EncryptedVault }> {
  const opened = await open_vault_for_write(encrypted_vault, vault_nonce, vault);

  if (!opened) return { success: false, error: "vault_unavailable" };

  const result = await write_vault_merged({
    next: opened.next,
    base,
    passphrase: opened.passphrase,
    user_id: expected_user_id,
    vault_format,
    preserve_pq_prekeys: preserve_pq_prekeys ?? false,
  });

  if (result.status === "written") {
    return { success: true, vault: result.vault };
  }

  if (result.status === "failed") {
    return { success: false, error: result.error };
  }

  return { success: false, error: result.status };
}

export interface VaultHistoryEntry {
  encrypted_vault: string;
  vault_nonce: string;
  archived_at: string;
  vault_kdf_iterations?: number | null;
}

export async function get_vault_history(): Promise<{
  data?: { entries: VaultHistoryEntry[] };
  error?: string;
}> {
  const response = await api_client.get<{ entries: VaultHistoryEntry[] }>(
    "/crypto/v1/keys/vault/history",
  );

  if (response.error) {
    return { error: response.error };
  }

  return { data: response.data ?? undefined };
}

export interface RepublishPgpKeyResponse {
  fingerprint: string;
  success: boolean;
}

export async function republish_pgp_key(
  pgp_key_data: Record<string, unknown>,
  proof?: ReauthProof,
): Promise<{
  data?: RepublishPgpKeyResponse;
  error?: string;
  code?: string;
  status?: number;
}> {
  const response = await api_client.post<RepublishPgpKeyResponse>(
    "/crypto/v1/keys/pgp/republish",
    proof ? { ...pgp_key_data, ...proof } : pgp_key_data,
  );

  if (response.error) {
    return {
      error: response.error,
      code: response.server_code ?? response.code,
      status: response.status,
    };
  }

  return { data: response.data ?? undefined };
}

export interface RepublishIdentityKeyResponse {
  success: boolean;
  republished_at: string;
}

export async function republish_identity_key(
  new_identity_key: string,
  proof?: ReauthProof,
): Promise<{
  data?: RepublishIdentityKeyResponse;
  error?: string;
  code?: string;
  status?: number;
}> {
  const response = await api_client.post<RepublishIdentityKeyResponse>(
    "/crypto/v1/keys/identity/republish",
    proof ? { new_identity_key, ...proof } : { new_identity_key },
  );

  if (response.error) {
    return {
      error: response.error,
      code: response.server_code ?? response.code,
      status: response.status,
    };
  }

  return { data: response.data ?? undefined };
}

export interface CompactKeyEntry {
  fingerprint: string;
  public_key: string;
  has_copy: boolean;
}

export async function list_compact_public_keys(): Promise<{
  data?: { keys: CompactKeyEntry[] };
  error?: string;
}> {
  return api_client.get<{ keys: CompactKeyEntry[] }>(
    "/crypto/v1/keys/pgp/compact-copies",
    { skip_cache: true },
  );
}

export async function put_compact_public_key(
  fingerprint: string,
  public_key: string,
): Promise<{ data?: { stored: boolean }; error?: string }> {
  return api_client.put<{ stored: boolean }>(
    "/crypto/v1/keys/pgp/compact-copies",
    { fingerprint, public_key },
  );
}
