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
import type { ReauthProof } from "./step_up";

import { api_client, ApiResponse } from "./client";
import { clear_csrf_cache } from "./csrf";
import { forget_totp_required, remember_totp_required } from "./step_up_cache";
import { apply_sign_in_scope } from "@/lib/suspension_state";

export interface TotpSetupInitiateResponse {
  secret: string;
  otpauth_uri: string;
  setup_token: string;
}

export interface TotpSetupVerifyRequest {
  code: string;
  setup_token: string;
}

export interface TotpSetupVerifyResponse {
  success: boolean;
  backup_codes: string[];
}

export interface TotpVerifyRequest {
  code: string;
  pending_login_token: string;
  trust_device?: boolean;
  device_label?: string;
  remember_me?: boolean;
}

export interface TotpVerifyResponse {
  user_id: string;
  username: string;
  email: string;
  csrf_token: string;
  encrypted_vault: string;
  vault_nonce: string;
  vault_recovered_write_count?: number;
  access_token?: string;
  needs_prekey_replenishment?: boolean;
  is_suspended?: boolean;
  session_scope?: string;
  prf_encrypted_passphrase?: string;
  prf_nonce?: string;
  prf_output?: ArrayBuffer;
  prf_credential_id?: Uint8Array;
}

export interface TotpBackupCodeRequest {
  code: string;
  pending_login_token: string;
  trust_device?: boolean;
  device_label?: string;
  remember_me?: boolean;
}

export interface TotpStatusResponse {
  enabled: boolean;
  backup_codes_remaining: number;
  verified_at?: string;
}

export interface TotpDisableRequest {
  code: string;
  password_hash: string;
}

export interface TotpDisableResponse {
  success: boolean;
}

export interface TotpRegenerateBackupCodesRequest {
  code: string;
  password_hash: string;
}

export interface TotpRegenerateBackupCodesResponse {
  backup_codes: string[];
}

export interface TotpRequiredResponse {
  totp_required: boolean;
  pending_login_token: string;
  available_methods?: string[];
}

export async function initiate_totp_setup(
  proof?: ReauthProof,
): Promise<ApiResponse<TotpSetupInitiateResponse>> {
  return api_client.post<TotpSetupInitiateResponse>(
    "/core/v1/auth/totp/setup/initiate",
    proof ?? {},
  );
}

export async function verify_totp_setup(
  request: TotpSetupVerifyRequest,
): Promise<ApiResponse<TotpSetupVerifyResponse>> {
  const response = await api_client.post<TotpSetupVerifyResponse>(
    "/core/v1/auth/totp/setup/verify",
    request,
  );

  if (response.data) forget_totp_required();

  return response;
}

export async function verify_totp_login(
  request: TotpVerifyRequest,
): Promise<ApiResponse<TotpVerifyResponse>> {
  const response = await api_client.post<TotpVerifyResponse>(
    "/core/v1/auth/totp/verify",
    request,
  );

  if (response.data) {
    clear_csrf_cache();
    if (response.data.access_token) {
      api_client.set_dev_token(
        response.data.access_token,
        (response.data as { refresh_token?: string }).refresh_token,
      );
    }
    api_client.set_authenticated(true);
    apply_sign_in_scope(response.data);
  }

  return response;
}

export async function verify_backup_code_login(
  request: TotpBackupCodeRequest,
): Promise<ApiResponse<TotpVerifyResponse>> {
  const response = await api_client.post<TotpVerifyResponse>(
    "/core/v1/auth/totp/backup-code",
    request,
  );

  if (response.data) {
    clear_csrf_cache();
    if (response.data.access_token) {
      api_client.set_dev_token(
        response.data.access_token,
        (response.data as { refresh_token?: string }).refresh_token,
      );
    }
    api_client.set_authenticated(true);
    apply_sign_in_scope(response.data);
  }

  return response;
}

export async function get_totp_status(): Promise<
  ApiResponse<TotpStatusResponse>
> {
  const response = await api_client.get<TotpStatusResponse>(
    "/core/v1/auth/totp/status",
  );

  if (typeof response.data?.enabled === "boolean") {
    remember_totp_required(response.data.enabled);
  }

  return response;
}

export async function disable_totp(
  request: TotpDisableRequest,
): Promise<ApiResponse<TotpDisableResponse>> {
  const response = await api_client.post<TotpDisableResponse>(
    "/core/v1/auth/totp/disable",
    request,
  );

  if (response.data) forget_totp_required();

  return response;
}

export async function regenerate_backup_codes(
  request: TotpRegenerateBackupCodesRequest,
): Promise<ApiResponse<TotpRegenerateBackupCodesResponse>> {
  return api_client.post<TotpRegenerateBackupCodesResponse>(
    "/core/v1/auth/totp/backup-codes/regenerate",
    request,
  );
}

export type TotpErrorKind =
  | "locked"
  | "rate_limited"
  | "pending_expired"
  | "replayed"
  | "invalid_code"
  | "invalid_backup_code"
  | "other";

export function classify_totp_error(response: {
  code?: string;
  server_code?: string;
}): TotpErrorKind {
  if (response.server_code === "ACCOUNT_LOCKED") return "locked";
  if (response.server_code === "PENDING_LOGIN_EXPIRED")
    return "pending_expired";
  if (response.server_code === "TOTP_CODE_REPLAYED") return "replayed";
  if (response.code === "RATE_LIMIT_EXCEEDED") return "rate_limited";
  if (response.server_code === "INVALID_BACKUP_CODE")
    return "invalid_backup_code";
  if (response.server_code === "INVALID_TWO_FACTOR_CODE") return "invalid_code";

  return "other";
}

export function is_totp_required_response(
  response: unknown,
): response is TotpRequiredResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "totp_required" in response &&
    (response as TotpRequiredResponse).totp_required === true
  );
}
