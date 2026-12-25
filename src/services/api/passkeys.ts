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
import type { RelayPrfFollowup } from "@/webauthn_relay/webauthn_relay_protocol";
import type { TotpVerifyResponse } from "./totp";
import type {
  HardwareKeyRegistrationCompleteResponse,
  HardwareKeyRegistrationOptions,
} from "./webauthn";

import { api_client, ApiResponse } from "./client";
import { default_guard_device_name } from "@/services/guard/guard_device_label";
import { clear_csrf_cache } from "./csrf";
import {
  initiate_hardware_key_registration,
  complete_hardware_key_registration,
} from "./webauthn";
import {
  create_passkey_credential,
  get_passkey_credential,
  is_prompt_canceled,
  read_prf_followup,
} from "./passkey_window";
import { describe_security_key_error } from "./webauthn_errors";

import { ignore_error } from "@/lib/ignore_error";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  assertion_verified_user,
  seal_passphrase_with_prf,
} from "@/services/crypto/passkey_prf_wrap";

async function get_prf_eval(): Promise<ArrayBuffer> {
  return crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("aster-vault-prf-eval-v1"),
  );
}

export interface PasskeyInitiateResponse {
  challenge: string;
  challenge_token: string;
  rpId: string;
  timeout: number;
  userVerification: string;
}

export interface PasskeyVerifyRequest {
  id: string;
  raw_id: string;
  response: {
    authenticator_data: string;
    client_data_json: string;
    signature: string;
    user_handle: string | null;
  };
  type: string;
  challenge_token: string;
  remember_me?: boolean;
}

function base64url_to_array_buffer(base64url: string): ArrayBuffer {
  let base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");

  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes.buffer;
}

function array_buffer_to_base64url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function passkey_login_initiate(): Promise<
  ApiResponse<PasskeyInitiateResponse>
> {
  return api_client.post<PasskeyInitiateResponse>(
    "/core/v1/auth/passkeys/initiate",
    {},
  );
}

export async function passkey_login_verify(
  request: PasskeyVerifyRequest,
): Promise<ApiResponse<TotpVerifyResponse>> {
  const response = await api_client.post<TotpVerifyResponse>(
    "/core/v1/auth/passkeys/verify",
    { ...request, device_label: default_guard_device_name() },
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
  }

  return response;
}

export async function perform_passkey_login(
  options: PasskeyInitiateResponse,
  remember_me?: boolean,
): Promise<ApiResponse<TotpVerifyResponse>> {
  const prf_eval = await get_prf_eval();
  const public_key: PublicKeyCredentialRequestOptions = {
    challenge: base64url_to_array_buffer(options.challenge),
    rpId: options.rpId,
    allowCredentials: [],
    timeout: options.timeout,
    userVerification: "required",
    // WebAuthn L3 hint - ignored by older browsers, prefers platform auth on Chrome/Edge
    ...({ hints: ["client-device"] } as object),
    ...({ extensions: { prf: { eval: { first: prf_eval } } } } as object),
  };

  if (!options.challenge_token) {
    return {
      data: undefined,
      error: get_active_translations().errors.authentication_failed,
    };
  }

  let credential: PublicKeyCredential | null;

  try {
    credential = await get_passkey_credential({
      publicKey: public_key,
      mediation: "required" as CredentialMediationRequirement,
    });
  } catch (err) {
    if (is_prompt_canceled(err)) {
      return { data: undefined, error: "passkey_cancelled" };
    }

    return {
      data: undefined,
      error: get_active_translations().errors.authentication_failed,
    };
  }

  if (!credential) {
    return { data: undefined, error: "passkey_cancelled" };
  }

  const assertion = credential.response as AuthenticatorAssertionResponse;

  const user_handle =
    assertion.userHandle && assertion.userHandle.byteLength > 0
      ? btoa(
          Array.from(new Uint8Array(assertion.userHandle), (b) =>
            String.fromCharCode(b),
          ).join(""),
        )
      : null;

  const prf_output: ArrayBuffer | null = assertion_verified_user(
    assertion.authenticatorData,
  )
    ? ((credential.getClientExtensionResults() as any)?.prf?.results?.first ??
      null)
    : null;
  const prf_credential_id = new Uint8Array(credential.rawId);

  const result = await passkey_login_verify({
    id: credential.id,
    raw_id: array_buffer_to_base64url(credential.rawId),
    response: {
      authenticator_data: array_buffer_to_base64url(
        assertion.authenticatorData,
      ),
      client_data_json: array_buffer_to_base64url(assertion.clientDataJSON),
      signature: array_buffer_to_base64url(assertion.signature),
      user_handle,
    },
    type: credential.type,
    challenge_token: options.challenge_token,
    remember_me,
  });

  if (result.data && prf_output) {
    result.data.prf_output = prf_output;
    result.data.prf_credential_id = prf_credential_id;
  }

  return result;
}

function get_platform_passkey_name(): string {
  const ua = navigator.userAgent;
  const base = get_active_translations().passkeys.unnamed_passkey;

  if (/iPhone|iPad|iPod/.test(ua)) return `${base} (iPhone/iPad)`;
  if (/Android/.test(ua)) return `${base} (Android)`;
  if (/Mac/.test(ua)) return `${base} (Mac)`;
  if (/Windows/.test(ua)) return `${base} (Windows)`;

  return base;
}

async function resolve_registration_options(
  prefetched_options?: HardwareKeyRegistrationOptions,
): Promise<ApiResponse<HardwareKeyRegistrationOptions>> {
  if (prefetched_options) return { data: prefetched_options };

  return initiate_hardware_key_registration();
}

export async function register_platform_passkey(
  friendly_name: string | null,
  vault_passphrase?: string,
  prefetched_options?: HardwareKeyRegistrationOptions,
): Promise<ApiResponse<HardwareKeyRegistrationCompleteResponse>> {
  const options_response =
    await resolve_registration_options(prefetched_options);

  if (!options_response.data) {
    return {
      data: undefined,
      error: options_response.error,
      server_code: options_response.server_code,
    };
  }

  const resolved_name = friendly_name ?? get_platform_passkey_name();
  const options = options_response.data;
  const prefer_this_device = await is_platform_passkey_available();
  const public_key: PublicKeyCredentialCreationOptions = {
    challenge: base64url_to_array_buffer(options.challenge),
    rp: { name: options.rp.name, id: options.rp.id },
    user: {
      id: base64url_to_array_buffer(
        btoa(options.user.id)
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, ""),
      ),
      name: options.user.name,
      displayName: options.user.displayName,
    },
    pubKeyCredParams: options.pubKeyCredParams.map((p) => ({
      type: p.type as PublicKeyCredentialType,
      alg: p.alg,
    })),
    timeout: options.timeout,
    attestation: options.attestation as AttestationConveyancePreference,
    authenticatorSelection: {
      ...(prefer_this_device
        ? { authenticatorAttachment: "platform" as AuthenticatorAttachment }
        : {}),
      residentKey: "required",
      userVerification: "required",
    },
    ...(prefer_this_device ? ({ hints: ["client-device"] } as object) : {}),
    ...((vault_passphrase ? { extensions: { prf: {} } } : {}) as object),
  };

  const started_at = Date.now();
  let credential: PublicKeyCredential | null;

  try {
    credential = await create_passkey_credential(
      { publicKey: public_key },
      vault_passphrase ? get_prf_eval : undefined,
    );
  } catch (err) {
    if (is_prompt_canceled(err)) {
      return { data: undefined, error: "passkey_cancelled" };
    }

    return {
      data: undefined,
      error: describe_security_key_error(
        err,
        "register",
        Date.now() - started_at,
        options.timeout,
      ),
    };
  }

  if (!credential) {
    return { data: undefined, error: "passkey_cancelled" };
  }

  const attestation_response =
    credential.response as AuthenticatorAttestationResponse;

  const transports: string[] = attestation_response.getTransports?.() ?? [];
  const is_platform_authenticator = transports.includes("internal");

  const actual_name = is_platform_authenticator
    ? resolved_name
    : `${resolved_name} (via password manager)`;

  const reg_result = await complete_hardware_key_registration({
    id: array_buffer_to_base64url(credential.rawId),
    raw_id: array_buffer_to_base64url(credential.rawId),
    response: {
      attestation_object: btoa(
        Array.from(
          new Uint8Array(attestation_response.attestationObject),
          (b) => String.fromCharCode(b),
        ).join(""),
      ),
      client_data_json: btoa(
        Array.from(new Uint8Array(attestation_response.clientDataJSON), (b) =>
          String.fromCharCode(b),
        ).join(""),
      ),
    },
    type: credential.type,
    name_encrypted: actual_name,
    challenge_token: options.challenge_token,
    is_passkey: true,
  });

  if (reg_result.data) {
    reg_result.data = {
      ...reg_result.data,
      is_platform_authenticator,
    } as typeof reg_result.data & { is_platform_authenticator: boolean };
  }

  if (
    reg_result.data?.success &&
    vault_passphrase &&
    is_platform_authenticator
  ) {
    const key_id = reg_result.data.key_id;
    const raw_credential_id = array_buffer_to_base64url(credential.rawId);

    setup_prf_passphrase(
      key_id,
      raw_credential_id,
      options.rp.id,
      vault_passphrase,
      read_prf_followup(credential),
    ).catch((caught) =>
      ignore_error("services/api/passkeys:register_platform_passkey", caught),
    );
  }

  return reg_result;
}

export async function register_security_key(
  friendly_name: string | null,
  prefetched_options?: HardwareKeyRegistrationOptions,
): Promise<ApiResponse<HardwareKeyRegistrationCompleteResponse>> {
  const options_response =
    await resolve_registration_options(prefetched_options);

  if (!options_response.data) {
    return {
      data: undefined,
      error: options_response.error,
      server_code: options_response.server_code,
    };
  }

  const options = options_response.data;
  const resolved_name =
    friendly_name ?? get_active_translations().passkeys.unnamed_security_key;
  const public_key: PublicKeyCredentialCreationOptions = {
    challenge: base64url_to_array_buffer(options.challenge),
    rp: { name: options.rp.name, id: options.rp.id },
    user: {
      id: base64url_to_array_buffer(
        btoa(options.user.id)
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, ""),
      ),
      name: options.user.name,
      displayName: options.user.displayName,
    },
    pubKeyCredParams: options.pubKeyCredParams.map((p) => ({
      type: p.type as PublicKeyCredentialType,
      alg: p.alg,
    })),
    timeout: options.timeout,
    attestation: options.attestation as AttestationConveyancePreference,
    authenticatorSelection: {
      authenticatorAttachment: "cross-platform",
      residentKey: "discouraged",
      userVerification: "preferred",
    },
    ...({ hints: ["security-key"] } as object),
  };

  let credential: PublicKeyCredential | null;

  try {
    credential = await create_passkey_credential({ publicKey: public_key });
  } catch (err) {
    if (is_prompt_canceled(err)) {
      return { data: undefined, error: "passkey_cancelled" };
    }
    const detail =
      err instanceof Error ? `${err.name}: ${err.message}` : String(err);

    return { data: undefined, error: detail };
  }

  if (!credential) {
    return { data: undefined, error: "passkey_cancelled" };
  }

  const attestation_response =
    credential.response as AuthenticatorAttestationResponse;

  return complete_hardware_key_registration({
    id: array_buffer_to_base64url(credential.rawId),
    raw_id: array_buffer_to_base64url(credential.rawId),
    response: {
      attestation_object: btoa(
        Array.from(
          new Uint8Array(attestation_response.attestationObject),
          (b) => String.fromCharCode(b),
        ).join(""),
      ),
      client_data_json: btoa(
        Array.from(new Uint8Array(attestation_response.clientDataJSON), (b) =>
          String.fromCharCode(b),
        ).join(""),
      ),
    },
    type: credential.type,
    name_encrypted: resolved_name,
    challenge_token: options.challenge_token,
    is_passkey: false,
  });
}

async function setup_prf_passphrase(
  key_id: string,
  credential_id: string,
  rp_id: string,
  passphrase: string,
  window_followup?: RelayPrfFollowup | null,
): Promise<void> {
  if (window_followup !== undefined) {
    if (!window_followup) return;

    await store_prf_passphrase(
      key_id,
      base64url_to_array_buffer(credential_id),
      base64url_to_array_buffer(window_followup.authenticator_data),
      base64url_to_array_buffer(window_followup.prf_first),
      passphrase,
    );

    return;
  }

  const prf_eval = await get_prf_eval();

  let credential: PublicKeyCredential | null;

  try {
    credential = await get_passkey_credential({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)).buffer,
        rpId: rp_id,
        allowCredentials: [
          { type: "public-key", id: base64url_to_array_buffer(credential_id) },
        ],
        userVerification: "required",
        timeout: 60000,
        ...({ extensions: { prf: { eval: { first: prf_eval } } } } as object),
      },
    });
  } catch {
    return;
  }

  if (!credential) return;

  const assertion = credential.response as AuthenticatorAssertionResponse;

  const prf_output: ArrayBuffer | null =
    (credential.getClientExtensionResults() as any)?.prf?.results?.first ??
    null;

  if (!prf_output) return;

  await store_prf_passphrase(
    key_id,
    credential.rawId,
    assertion.authenticatorData,
    prf_output,
    passphrase,
  );
}

async function store_prf_passphrase(
  key_id: string,
  credential_id: ArrayBuffer,
  authenticator_data: ArrayBuffer,
  prf_output: ArrayBuffer,
  passphrase: string,
): Promise<void> {
  if (!assertion_verified_user(authenticator_data)) return;

  const enc = await seal_passphrase_with_prf(
    prf_output,
    passphrase,
    new Uint8Array(credential_id),
  );

  if (!enc) return;

  await api_client.post(`/core/v1/auth/hardware-keys/${key_id}/prf`, {
    prf_encrypted_passphrase: enc.encrypted,
    prf_nonce: enc.nonce,
  });
}

export function is_passkey_supported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.PublicKeyCredential !== "undefined"
  );
}

export async function is_platform_passkey_available(): Promise<boolean> {
  if (!is_passkey_supported()) return false;
  try {
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}
