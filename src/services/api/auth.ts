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
import type { StepUpCredentials } from "./step_up";
import type { StepUpHardwareKeyAssertion } from "./webauthn";

import { api_client, ApiResponse } from "./client";
import { default_guard_device_name } from "@/services/guard/guard_device_label";
import { clear_csrf_cache } from "./csrf";
import { is_totp_required_response } from "./totp";
import { forget_totp_required } from "./step_up_cache";

import { apply_sign_in_scope } from "@/lib/suspension_state";
import { note_sign_out_response } from "@/lib/finish_sign_out_marker";
import { ignore_error } from "@/lib/ignore_error";
import { note_account_info } from "@/services/lockdown_pending";
import {
  is_login_v3_pinned,
  sign_in_v3,
  take_pending_login_v3_entry,
  unpin_login_v3,
} from "@/services/crypto/login_v3";

interface RecoveryShareData {
  code_hash: string;
  code_salt: string;
  encrypted_recovery_key: string;
  recovery_key_nonce: string;
}

interface ClientPgpKeyData {
  fingerprint: string;
  key_id: string;
  public_key_armored: string;
  ["encrypted_private_key"]: string;
  ["private_key_nonce"]: string;
  algorithm: string;
  key_size: number;
}

interface RegisterRequest {
  username: string;
  display_name?: string;
  profile_color?: string;
  email_domain?: string;
  user_hash: string;
  password_hash: string;
  password_hash_v2?: string;
  password_salt: string;
  argon2_params: {
    memory: number;
    iterations: number;
    parallelism: number;
  };
  identity_key: string;
  signed_prekey: string;
  signed_prekey_signature: string;
  encrypted_vault: string;
  vault_nonce: string;
  vault_format?: number;
  remember_me?: boolean;
  encrypted_vault_backup?: string;
  vault_backup_nonce?: string;
  recovery_key_salt?: string;
  recovery_shares?: RecoveryShareData[];
  backup_key_fingerprints?: string[];
  pgp_key?: ClientPgpKeyData;
  captcha_token?: string;
  referral_code?: string;
  acquisition_source?: string;
  acquisition_medium?: string;
  acquisition_campaign?: string;
  acquisition_content?: string;
  acquisition_term?: string;
  reddit_click_id?: string;
  client_platform?: string;
  recovery_email?: string;
  reservation_claim_token?: string;
  accepted_rule_version?: number;
}

interface RegisterResponse {
  user_id: string;
  username: string;
  email: string;
  csrf_token: string;
  access_token?: string;
  recovery_email_required?: boolean;
}

interface GetSaltRequest {
  user_hash: string;
}

interface GetSaltResponse {
  salt: string;
  kdf_version?: number;
  login_v3?: boolean;
  login_v3_enroll?: boolean;
}

interface LoginRequest {
  user_hash: string;
  password_hash: string;
  remember_me?: boolean;
  captcha_token?: string;
  client_platform?: string;
  is_adding_account?: boolean;
  sign_in_group?: string;
}

interface LoginResponse {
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
}

interface UserInfoResponse {
  user_id: string;
  username: string | null;
  email: string | null;
  display_name: string | null;
  profile_color: string | null;
  profile_picture: string | null;
  created_at: string;
  identity_key: string | null;
  lockdown_mode_enabled?: boolean;
}

interface ReEncryptedAlias {
  id: string;
  encrypted_local_part: string;
  local_part_nonce: string;
  encrypted_display_name?: string;
  display_name_nonce?: string;
  alias_address_hash: string;
  encrypted_note?: string;
  note_nonce?: string;
}

type ReEncryptedContact = import("../crypto/contact_rekey").ContactRekeyPayload;

interface ReEncryptedPin {
  id: string;
  encrypted_sender: string;
  sender_nonce: string;
}

interface ReEncryptedAliasContact {
  id: string;
  encrypted_contact: string;
  contact_nonce: string;
}

interface ReEncryptedDestination {
  id: string;
  encrypted_destination: string;
  destination_nonce: string;
}

interface ReEncryptedDirectory {
  id: string;
  encrypted_label: string;
  label_nonce: string;
}

interface ReEncryptedDomainAddress {
  id: string;
  encrypted_local_part: string;
  local_part_nonce: string;
  local_part_hash: string;
  encrypted_display_name?: string;
  display_name_nonce?: string;
  encrypted_note?: string;
  note_nonce?: string;
  encrypted_websites?: string;
  websites_nonce?: string;
}

interface RekeyRequest {
  re_encrypted_aliases?: ReEncryptedAlias[];
  re_encrypted_contacts?: ReEncryptedContact[];
  re_encrypted_pins?: ReEncryptedPin[];
  re_encrypted_alias_contacts?: ReEncryptedAliasContact[];
  re_encrypted_destinations?: ReEncryptedDestination[];
  re_encrypted_directories?: ReEncryptedDirectory[];
  re_encrypted_domain_addresses?: ReEncryptedDomainAddress[];
}

interface RekeyResponse {
  success: boolean;
  aliases_updated: number;
  contacts_updated: number;
}

interface ChangePasswordRequest {
  current_password_hash: string;
  new_password_hash: string;
  new_password_hash_v2?: string;
  new_password_salt: string;
  new_encrypted_vault: string;
  new_vault_nonce: string;
  vault_format?: number;
  re_encrypted_aliases?: ReEncryptedAlias[];
  re_encrypted_contacts?: ReEncryptedContact[];
  re_encrypted_pins?: ReEncryptedPin[];
  re_encrypted_alias_contacts?: ReEncryptedAliasContact[];
  re_encrypted_destinations?: ReEncryptedDestination[];
  re_encrypted_directories?: ReEncryptedDirectory[];
  re_encrypted_domain_addresses?: ReEncryptedDomainAddress[];
  unreadable_alias_ids?: string[];
  vault_key_fingerprints?: string[];
  storage_key_ids?: { current: string; retained: string[] };
  storage_key_ids_version?: number;
  vault_kdf_iterations?: number;
  keep_device_lock_id?: string;
  vault_history_absorbed?: boolean;
  vault_history_absorbed_sha256?: string[];
  expected_vault_sha256?: string;
  totp_code?: string;
  hardware_key_assertion?: StepUpHardwareKeyAssertion;
}

interface ChangePasswordResponse {
  success: boolean;
  message: string;
  csrf_token?: string;
  access_token?: string;
  refresh_token?: string;
}

interface LoginAlertsStatusResponse {
  enabled: boolean;
}

interface SetLoginAlertsResponse {
  success: boolean;
  enabled: boolean;
}

export async function check_registration_availability(
  username: string,
  domain: string,
): Promise<ApiResponse<{ available: boolean }>> {
  return api_client.post<{ available: boolean }>(
    "/core/v1/auth/register/availability",
    { username, domain },
  );
}

export async function register_user(
  request: RegisterRequest,
): Promise<ApiResponse<RegisterResponse>> {
  const response = await api_client.post<RegisterResponse>(
    "/core/v1/auth/register",
    request,
  );

  if (response.data) {
    clear_csrf_cache();
    if (response.data.csrf_token) {
      api_client.set_csrf(response.data.csrf_token);
    }
    if (response.data.access_token) {
      api_client.set_dev_token(
        response.data.access_token,
        (response.data as { refresh_token?: string }).refresh_token,
      );
    }
    api_client.set_authenticated(true);
  }

  return response;
}

export async function get_user_salt(
  request: GetSaltRequest,
): Promise<ApiResponse<GetSaltResponse>> {
  return api_client.post<GetSaltResponse>("/core/v1/auth/salt", request);
}

export interface CheckoutHandoff {
  sealed_password: string;
  nonce: string;
}

export const CHECKOUT_HANDOFF_ERROR = "CheckoutHandoffError";

export class CheckoutHandoffError extends Error {
  constructor() {
    super("checkout handoff unavailable");
    this.name = CHECKOUT_HANDOFF_ERROR;
  }
}

export async function redeem_checkout_handoff(
  code: string,
): Promise<CheckoutHandoff> {
  const response = await api_client.post<CheckoutHandoff>(
    "/core/v1/auth/checkout-handoff/redeem",
    { code },
  );

  if (
    response.error ||
    !response.data ||
    typeof response.data.sealed_password !== "string" ||
    typeof response.data.nonce !== "string"
  ) {
    throw new CheckoutHandoffError();
  }

  return {
    sealed_password: response.data.sealed_password,
    nonce: response.data.nonce,
  };
}

interface RetiredLoginSaltsResponse {
  retired_salts?: unknown;
}

export async function get_retired_login_salts(): Promise<string[]> {
  const response = await api_client.get<RetiredLoginSaltsResponse>(
    "/core/v1/auth/me/login-salt",
  );
  if (response.error) throw new Error(response.error);

  const salts = response.data?.retired_salts;

  if (!Array.isArray(salts)) return [];

  return salts.filter((entry): entry is string => typeof entry === "string");
}

async function notify_standard_protection(): Promise<void> {
  try {
    const [{ show_toast }, { get_active_translations }] = await Promise.all([
      import("@/components/toast/simple_toast"),
      import("@/lib/i18n/translations"),
    ]);

    show_toast(
      get_active_translations().auth.sign_in_standard_protection,
      "info",
    );
  } catch (caught) {
    ignore_error("services/api/auth:standard_protection_notice", caught);
  }
}

const STANDARD_SIGN_IN_CONSENT_MS = 5 * 60 * 1000;
export const LOGIN_V3_UNAVAILABLE = "LOGIN_V3_UNAVAILABLE";
export const LOGIN_V3_REQUIRED = "LOGIN_V3_REQUIRED";

let standard_sign_in_consent: { user_hash: string; until: number } | null =
  null;

function take_standard_sign_in_consent(user_hash: string): boolean {
  const consent = standard_sign_in_consent;

  standard_sign_in_consent = null;

  return (
    !!consent && consent.user_hash === user_hash && Date.now() < consent.until
  );
}

export function forget_standard_sign_in_consent(): void {
  standard_sign_in_consent = null;
}

async function enhanced_sign_in_unavailable<T>(
  user_hash: string,
  older_method_requested: boolean,
): Promise<ApiResponse<T>> {
  standard_sign_in_consent = {
    user_hash,
    until: Date.now() + STANDARD_SIGN_IN_CONSENT_MS,
  };

  let message = "";

  try {
    const { get_active_translations } = await import("@/lib/i18n/translations");

    const auth_strings = get_active_translations().auth;

    message = older_method_requested
      ? auth_strings.sign_in_older_method_requested
      : auth_strings.sign_in_enhanced_unavailable;
  } catch (caught) {
    ignore_error("services/api/auth:enhanced_unavailable_message", caught);
  }

  return {
    error: message || LOGIN_V3_UNAVAILABLE,
    code: "CONFLICT",
    status: 409,
    server_code: LOGIN_V3_UNAVAILABLE,
  };
}

async function enhanced_sign_in_required<T>(): Promise<ApiResponse<T>> {
  forget_standard_sign_in_consent();

  let message = "";

  try {
    const { get_active_translations } = await import(
      "@/lib/i18n/translations"
    );

    message = get_active_translations().auth.sign_in_enhanced_required;
  } catch (caught) {
    ignore_error("services/api/auth:enhanced_required_message", caught);
  }

  return {
    error: message || LOGIN_V3_REQUIRED,
    code: "CONFLICT",
    status: 409,
    server_code: LOGIN_V3_REQUIRED,
  };
}

export async function login_user(
  request: LoginRequest,
): Promise<ApiResponse<LoginResponse>> {
  const pending_v3 = take_pending_login_v3_entry(request.user_hash);
  const v1_proof = pending_v3?.v1_proof ?? null;
  const v3_response = v1_proof
    ? await sign_in_v3<LoginResponse>(request, v1_proof)
    : null;

  if (!v3_response && pending_v3?.required) {
    return enhanced_sign_in_required<LoginResponse>();
  }

  const expects_enhanced =
    !v3_response && (!!v1_proof || is_login_v3_pinned(request.user_hash));

  if (expects_enhanced && !take_standard_sign_in_consent(request.user_hash)) {
    return enhanced_sign_in_unavailable<LoginResponse>(
      request.user_hash,
      !v1_proof,
    );
  }

  if (v3_response) forget_standard_sign_in_consent();

  const left_pinned_method =
    !v3_response && is_login_v3_pinned(request.user_hash);
  const response =
    v3_response ??
    (await api_client.post<LoginResponse>("/core/v1/auth/login", {
      ...request,
      device_label: default_guard_device_name(),
    }));

  if (response.data && !is_totp_required_response(response.data)) {
    clear_csrf_cache();
    if (response.data.csrf_token) {
      api_client.set_csrf(response.data.csrf_token);
    }
    if (response.data.access_token) {
      api_client.set_dev_token(
        response.data.access_token,
        (response.data as { refresh_token?: string }).refresh_token,
      );
    }
    api_client.set_authenticated(true);
    apply_sign_in_scope(response.data);
  }

  if (left_pinned_method && response.data && !response.error) {
    unpin_login_v3(request.user_hash);
    void notify_standard_protection();
  }

  return response;
}

export async function get_user_info(): Promise<ApiResponse<UserInfoResponse>> {
  const response = await api_client.get<UserInfoResponse>("/core/v1/auth/me", {
    skip_cache: true,
  });

  note_account_info(response?.data);

  return response;
}

export async function logout_user(): Promise<void> {
  forget_totp_required();
  forget_standard_sign_in_consent();
  try {
    note_sign_out_response(await api_client.post("/core/v1/auth/logout", {}));
  } finally {
    api_client.set_authenticated(false);
  }
}

export function is_authenticated(): boolean {
  return api_client.is_authenticated();
}

export async function verify_auth_status(): Promise<boolean> {
  return api_client.verify_initial_auth();
}

export async function change_password(
  request: ChangePasswordRequest,
): Promise<ApiResponse<ChangePasswordResponse>> {
  return api_client.patch<ChangePasswordResponse>(
    "/core/v1/auth/me/password",
    request,
  );
}

export async function rekey_user_data(
  request: RekeyRequest,
): Promise<ApiResponse<RekeyResponse>> {
  return api_client.post<RekeyResponse>("/core/v1/auth/me/rekey", request);
}

export async function get_login_alerts_status(): Promise<
  ApiResponse<LoginAlertsStatusResponse>
> {
  return api_client.get<LoginAlertsStatusResponse>(
    "/core/v1/auth/login-alerts",
  );
}

export async function set_login_alerts(
  enabled: boolean,
): Promise<ApiResponse<SetLoginAlertsResponse>> {
  return api_client.put<SetLoginAlertsResponse>("/core/v1/auth/login-alerts", {
    enabled,
  });
}

export interface LoginEventEntry {
  id: string;
  device_type: string;
  browser: string;
  location: string | null;
  created_at: string;
}

interface LoginEventsResponse {
  events: LoginEventEntry[];
}

export async function get_login_events(): Promise<
  ApiResponse<LoginEventsResponse>
> {
  return api_client.get<LoginEventsResponse>("/core/v1/auth/login-events");
}

export interface InactivitySettingsResponse {
  inactivity_window_months: number;
}

export async function get_inactivity_settings(): Promise<
  ApiResponse<InactivitySettingsResponse>
> {
  return api_client.get<InactivitySettingsResponse>(
    "/core/v1/auth/inactivity-settings",
  );
}

export async function set_inactivity_settings(
  inactivity_window_months: number,
  credentials?: StepUpCredentials,
): Promise<ApiResponse<InactivitySettingsResponse>> {
  return api_client.put<InactivitySettingsResponse>(
    "/core/v1/auth/inactivity-settings",
    {
      inactivity_window_months,
      password_hash: credentials?.password_hash,
      totp_code: credentials?.totp_code,
      hardware_key_assertion: credentials?.hardware_key_assertion,
    },
  );
}

export type {
  RegisterRequest,
  RegisterResponse,
  GetSaltRequest,
  GetSaltResponse,
  LoginRequest,
  LoginResponse,
  UserInfoResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
};
