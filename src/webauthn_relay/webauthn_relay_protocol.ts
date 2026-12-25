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
import {
  CALENDAR_WEB_ORIGIN,
  NEW_CALENDAR_WEB_ORIGIN,
  NEW_MAIL_WEB_ORIGIN,
} from "@/lib/session_handoff/session_handoff_protocol";

export const WEBAUTHN_RELAY_PROTOCOL = "aster-webauthn-relay-1";

export const WEBAUTHN_RELAY_OPENER_ORIGINS: readonly string[] = [
  NEW_MAIL_WEB_ORIGIN,
  NEW_CALENDAR_WEB_ORIGIN,
  CALENDAR_WEB_ORIGIN,
];

export type RelayErrorCode = "cancelled" | "failed";

export interface RelayCredentialDescriptor {
  id: string;
  transports?: string[];
}

export interface RelayGetOptions {
  challenge: string;
  rp_id: string;
  allow_credentials: RelayCredentialDescriptor[];
  timeout?: number;
  user_verification?: string;
  mediation?: string;
  prf_first?: string;
}

export interface RelayCreateOptions {
  challenge: string;
  rp: { id: string; name: string };
  user: { id: string; name: string; display_name: string };
  pub_key_cred_params: { alg: number }[];
  timeout?: number;
  attestation?: string;
  authenticator_selection?: {
    authenticator_attachment?: string;
    resident_key?: string;
    user_verification?: string;
  };
  exclude_credentials?: RelayCredentialDescriptor[];
  hints?: string[];
  prf_followup_first?: string;
}

export type RelayRequest =
  | { id: string; kind: "get"; options: RelayGetOptions }
  | { id: string; kind: "create"; options: RelayCreateOptions };

export interface RelayAssertion {
  type: "public-key";
  raw_id: string;
  authenticator_data: string;
  client_data_json: string;
  signature: string;
  user_handle: string | null;
  prf_first: string | null;
}

export interface RelayPrfFollowup {
  authenticator_data: string;
  prf_first: string;
}

export interface RelayAttestation {
  type: "public-key";
  raw_id: string;
  attestation_object: string;
  client_data_json: string;
  transports: string[];
  prf_followup: RelayPrfFollowup | null;
}

export type RelayOutcome =
  | { kind: "get"; credential: RelayAssertion }
  | { kind: "create"; credential: RelayAttestation }
  | { kind: "error"; code: RelayErrorCode };

const REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{43}$/;
const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;
const MAX_CHALLENGE_LENGTH = 1024;
const MIN_CHALLENGE_LENGTH = 16;
const MAX_CREDENTIAL_ID_LENGTH = 1366;
const MAX_USER_ID_LENGTH = 128;
const MAX_PRF_INPUT_LENGTH = 128;
const MAX_NAME_LENGTH = 512;
const MAX_CREDENTIALS = 64;
const MAX_PUB_KEY_PARAMS = 16;
const MIN_TIMEOUT_MS = 1000;
const MAX_TIMEOUT_MS = 600_000;

const TRANSPORTS = ["usb", "nfc", "ble", "smart-card", "hybrid", "internal"];
const USER_VERIFICATION = ["required", "preferred", "discouraged"];
const MEDIATION = ["required", "optional"];
const ATTESTATION = ["none", "indirect", "direct", "enterprise"];
const ATTACHMENT = ["platform", "cross-platform"];
const RESIDENT_KEY = ["discouraged", "preferred", "required"];
const HINTS = ["client-device", "security-key", "hybrid"];

function is_plain_record(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const proto = Object.getPrototypeOf(value);

  return proto === Object.prototype || proto === null;
}

function has_only_keys(
  record: Record<string, unknown>,
  allowed: readonly string[],
): boolean {
  return Object.keys(record).every((key) => allowed.includes(key));
}

function is_base64url(
  value: unknown,
  min_length: number,
  max_length: number,
): value is string {
  return (
    typeof value === "string" &&
    value.length >= min_length &&
    value.length <= max_length &&
    BASE64URL_PATTERN.test(value)
  );
}

function is_text(value: unknown, max_length: number): value is string {
  return (
    typeof value === "string" && value.length > 0 && value.length <= max_length
  );
}

function is_one_of(value: unknown, allowed: readonly string[]): boolean {
  return typeof value === "string" && allowed.includes(value);
}

function is_optional_one_of(
  value: unknown,
  allowed: readonly string[],
): boolean {
  return value === undefined || is_one_of(value, allowed);
}

function is_optional_timeout(value: unknown): boolean {
  return (
    value === undefined ||
    (typeof value === "number" &&
      Number.isInteger(value) &&
      value >= MIN_TIMEOUT_MS &&
      value <= MAX_TIMEOUT_MS)
  );
}

function is_string_list(
  value: unknown,
  allowed: readonly string[],
  max_items: number,
): boolean {
  return (
    Array.isArray(value) &&
    value.length <= max_items &&
    value.every((item) => is_one_of(item, allowed))
  );
}

function is_descriptor_list(value: unknown): boolean {
  if (!Array.isArray(value) || value.length > MAX_CREDENTIALS) return false;

  return value.every(
    (item) =>
      is_plain_record(item) &&
      has_only_keys(item, ["id", "transports"]) &&
      is_base64url(item.id, 1, MAX_CREDENTIAL_ID_LENGTH) &&
      (item.transports === undefined ||
        is_string_list(item.transports, TRANSPORTS, TRANSPORTS.length)),
  );
}

function is_optional_prf_input(value: unknown): boolean {
  return value === undefined || is_base64url(value, 1, MAX_PRF_INPUT_LENGTH);
}

export function is_relay_get_options(
  value: unknown,
  expected_rp_id: string,
): value is RelayGetOptions {
  return (
    is_plain_record(value) &&
    has_only_keys(value, [
      "challenge",
      "rp_id",
      "allow_credentials",
      "timeout",
      "user_verification",
      "mediation",
      "prf_first",
    ]) &&
    is_base64url(value.challenge, MIN_CHALLENGE_LENGTH, MAX_CHALLENGE_LENGTH) &&
    value.rp_id === expected_rp_id &&
    is_descriptor_list(value.allow_credentials) &&
    is_optional_timeout(value.timeout) &&
    is_optional_one_of(value.user_verification, USER_VERIFICATION) &&
    is_optional_one_of(value.mediation, MEDIATION) &&
    is_optional_prf_input(value.prf_first)
  );
}

function is_authenticator_selection(value: unknown): boolean {
  if (value === undefined) return true;

  return (
    is_plain_record(value) &&
    has_only_keys(value, [
      "authenticator_attachment",
      "resident_key",
      "user_verification",
    ]) &&
    is_optional_one_of(value.authenticator_attachment, ATTACHMENT) &&
    is_optional_one_of(value.resident_key, RESIDENT_KEY) &&
    is_optional_one_of(value.user_verification, USER_VERIFICATION)
  );
}

function is_pub_key_params(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= MAX_PUB_KEY_PARAMS &&
    value.every(
      (item) =>
        is_plain_record(item) &&
        has_only_keys(item, ["alg"]) &&
        typeof item.alg === "number" &&
        Number.isInteger(item.alg),
    )
  );
}

export function is_relay_create_options(
  value: unknown,
  expected_rp_id: string,
): value is RelayCreateOptions {
  if (
    !is_plain_record(value) ||
    !has_only_keys(value, [
      "challenge",
      "rp",
      "user",
      "pub_key_cred_params",
      "timeout",
      "attestation",
      "authenticator_selection",
      "exclude_credentials",
      "hints",
      "prf_followup_first",
    ])
  ) {
    return false;
  }

  const rp = value.rp;
  const user = value.user;

  return (
    is_base64url(value.challenge, MIN_CHALLENGE_LENGTH, MAX_CHALLENGE_LENGTH) &&
    is_plain_record(rp) &&
    has_only_keys(rp, ["id", "name"]) &&
    rp.id === expected_rp_id &&
    is_text(rp.name, MAX_NAME_LENGTH) &&
    is_plain_record(user) &&
    has_only_keys(user, ["id", "name", "display_name"]) &&
    is_base64url(user.id, 1, MAX_USER_ID_LENGTH) &&
    is_text(user.name, MAX_NAME_LENGTH) &&
    is_text(user.display_name, MAX_NAME_LENGTH) &&
    is_pub_key_params(value.pub_key_cred_params) &&
    is_optional_timeout(value.timeout) &&
    is_optional_one_of(value.attestation, ATTESTATION) &&
    is_authenticator_selection(value.authenticator_selection) &&
    (value.exclude_credentials === undefined ||
      is_descriptor_list(value.exclude_credentials)) &&
    (value.hints === undefined ||
      is_string_list(value.hints, HINTS, HINTS.length)) &&
    is_optional_prf_input(value.prf_followup_first)
  );
}

export function parse_relay_request(
  value: unknown,
  expected_rp_id: string,
): RelayRequest | null {
  if (
    !is_plain_record(value) ||
    !has_only_keys(value, ["protocol", "type", "id", "kind", "options"]) ||
    value.protocol !== WEBAUTHN_RELAY_PROTOCOL ||
    value.type !== "request" ||
    typeof value.id !== "string" ||
    !REQUEST_ID_PATTERN.test(value.id)
  ) {
    return null;
  }

  if (
    value.kind === "get" &&
    is_relay_get_options(value.options, expected_rp_id)
  ) {
    return { id: value.id, kind: "get", options: value.options };
  }

  if (
    value.kind === "create" &&
    is_relay_create_options(value.options, expected_rp_id)
  ) {
    return { id: value.id, kind: "create", options: value.options };
  }

  return null;
}

export function is_allowed_opener_origin(origin: string): boolean {
  return WEBAUTHN_RELAY_OPENER_ORIGINS.includes(origin);
}

export function ready_message(): Record<string, string> {
  return { protocol: WEBAUTHN_RELAY_PROTOCOL, type: "ready" };
}

export function outcome_message(
  request_id: string,
  outcome: RelayOutcome,
): Record<string, unknown> {
  if (outcome.kind === "error") {
    return {
      protocol: WEBAUTHN_RELAY_PROTOCOL,
      type: "error",
      id: request_id,
      code: outcome.code,
    };
  }

  return {
    protocol: WEBAUTHN_RELAY_PROTOCOL,
    type: "result",
    id: request_id,
    kind: outcome.kind,
    credential: outcome.credential,
  };
}

export function base64url_to_bytes(value: string): Uint8Array {
  let base64 = value.replace(/-/g, "+").replace(/_/g, "/");

  while (base64.length % 4 !== 0) {
    base64 += "=";
  }

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

export function bytes_to_base64url(value: ArrayBuffer | ArrayBufferView): string {
  const bytes =
    value instanceof ArrayBuffer
      ? new Uint8Array(value)
      : new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  let binary = "";

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function to_descriptors(
  list: RelayCredentialDescriptor[],
): PublicKeyCredentialDescriptor[] {
  return list.map((item) => ({
    type: "public-key",
    id: base64url_to_bytes(item.id),
    ...(item.transports
      ? { transports: item.transports as AuthenticatorTransport[] }
      : {}),
  }));
}

export function to_request_options(
  options: RelayGetOptions,
): CredentialRequestOptions {
  const public_key: PublicKeyCredentialRequestOptions = {
    challenge: base64url_to_bytes(options.challenge),
    rpId: options.rp_id,
    allowCredentials: to_descriptors(options.allow_credentials),
    ...(options.timeout !== undefined ? { timeout: options.timeout } : {}),
    ...(options.user_verification
      ? {
          userVerification:
            options.user_verification as UserVerificationRequirement,
        }
      : {}),
    ...(options.prf_first
      ? {
          extensions: {
            prf: { eval: { first: base64url_to_bytes(options.prf_first) } },
          } as AuthenticationExtensionsClientInputs,
        }
      : {}),
  };

  return {
    publicKey: public_key,
    ...(options.mediation
      ? { mediation: options.mediation as CredentialMediationRequirement }
      : {}),
  };
}

export function to_creation_options(
  options: RelayCreateOptions,
): CredentialCreationOptions {
  const selection = options.authenticator_selection;
  const public_key: PublicKeyCredentialCreationOptions = {
    challenge: base64url_to_bytes(options.challenge),
    rp: { id: options.rp.id, name: options.rp.name },
    user: {
      id: base64url_to_bytes(options.user.id),
      name: options.user.name,
      displayName: options.user.display_name,
    },
    pubKeyCredParams: options.pub_key_cred_params.map((param) => ({
      type: "public-key",
      alg: param.alg,
    })),
    ...(options.timeout !== undefined ? { timeout: options.timeout } : {}),
    ...(options.attestation
      ? { attestation: options.attestation as AttestationConveyancePreference }
      : {}),
    ...(selection
      ? {
          authenticatorSelection: {
            ...(selection.authenticator_attachment
              ? {
                  authenticatorAttachment:
                    selection.authenticator_attachment as AuthenticatorAttachment,
                }
              : {}),
            ...(selection.resident_key
              ? { residentKey: selection.resident_key as ResidentKeyRequirement }
              : {}),
            ...(selection.user_verification
              ? {
                  userVerification:
                    selection.user_verification as UserVerificationRequirement,
                }
              : {}),
          },
        }
      : {}),
    ...(options.exclude_credentials
      ? { excludeCredentials: to_descriptors(options.exclude_credentials) }
      : {}),
    ...((options.hints ? { hints: options.hints } : {}) as object),
  };

  return { publicKey: public_key };
}

export function prf_followup_options(
  raw_id: ArrayBuffer,
  rp_id: string,
  prf_first: string,
  challenge: Uint8Array,
): CredentialRequestOptions {
  return {
    publicKey: {
      challenge,
      rpId: rp_id,
      allowCredentials: [{ type: "public-key", id: raw_id }],
      userVerification: "required",
      timeout: 60_000,
      extensions: {
        prf: { eval: { first: base64url_to_bytes(prf_first) } },
      } as AuthenticationExtensionsClientInputs,
    },
  };
}

function read_prf_first(credential: PublicKeyCredential): string | null {
  try {
    const results = credential.getClientExtensionResults() as {
      prf?: { results?: { first?: unknown } };
    };
    const first = results.prf?.results?.first;

    if (first instanceof ArrayBuffer || ArrayBuffer.isView(first)) {
      return bytes_to_base64url(first);
    }
  } catch {
    return null;
  }

  return null;
}

export function serialize_assertion(
  credential: PublicKeyCredential,
): RelayAssertion {
  const response = credential.response as AuthenticatorAssertionResponse;

  return {
    type: "public-key",
    raw_id: bytes_to_base64url(credential.rawId),
    authenticator_data: bytes_to_base64url(response.authenticatorData),
    client_data_json: bytes_to_base64url(response.clientDataJSON),
    signature: bytes_to_base64url(response.signature),
    user_handle: response.userHandle
      ? bytes_to_base64url(response.userHandle)
      : null,
    prf_first: read_prf_first(credential),
  };
}

export function serialize_attestation(
  credential: PublicKeyCredential,
  prf_followup: RelayPrfFollowup | null,
): RelayAttestation {
  const response = credential.response as AuthenticatorAttestationResponse;
  let transports: string[] = [];

  try {
    transports = response.getTransports?.() ?? [];
  } catch {
    transports = [];
  }

  return {
    type: "public-key",
    raw_id: bytes_to_base64url(credential.rawId),
    attestation_object: bytes_to_base64url(response.attestationObject),
    client_data_json: bytes_to_base64url(response.clientDataJSON),
    transports: transports.filter((item) => TRANSPORTS.includes(item)),
    prf_followup,
  };
}

export function serialize_prf_followup(
  credential: PublicKeyCredential | null,
): RelayPrfFollowup | null {
  if (!credential) return null;

  const prf_first = read_prf_first(credential);

  if (!prf_first) return null;

  const response = credential.response as AuthenticatorAssertionResponse;

  return {
    authenticator_data: bytes_to_base64url(response.authenticatorData),
    prf_first,
  };
}

export function error_code_for(error: unknown): RelayErrorCode {
  const name =
    typeof error === "object" && error !== null
      ? (error as { name?: unknown }).name
      : undefined;

  return name === "NotAllowedError" || name === "AbortError"
    ? "cancelled"
    : "failed";
}

export type RelayRequestHandler = (request: RelayRequest, origin: string) => void;

export function create_relay_listener(
  opener: Window,
  rp_id: string,
  on_request: RelayRequestHandler,
): (event: MessageEvent) => void {
  let accepted = false;

  return (event: MessageEvent) => {
    if (accepted) return;
    if (!is_allowed_opener_origin(event.origin)) return;
    if (event.source !== opener) return;

    const request = parse_relay_request(event.data, rp_id);

    if (!request) return;

    accepted = true;
    on_request(request, event.origin);
  };
}

export interface RelayCeremonyDeps {
  credentials: Pick<CredentialsContainer, "get" | "create">;
  random_challenge(): Uint8Array;
}

async function run_prf_followup(
  deps: RelayCeremonyDeps,
  credential: PublicKeyCredential,
  options: RelayCreateOptions,
  transports: string[],
): Promise<RelayPrfFollowup | null> {
  if (!options.prf_followup_first || !transports.includes("internal")) {
    return null;
  }

  try {
    const followup = (await deps.credentials.get(
      prf_followup_options(
        credential.rawId,
        options.rp.id,
        options.prf_followup_first,
        deps.random_challenge(),
      ),
    )) as PublicKeyCredential | null;

    return serialize_prf_followup(followup);
  } catch {
    return null;
  }
}

export async function run_relay_ceremony(
  deps: RelayCeremonyDeps,
  request: RelayRequest,
): Promise<RelayOutcome> {
  try {
    if (request.kind === "get") {
      const credential = (await deps.credentials.get(
        to_request_options(request.options),
      )) as PublicKeyCredential | null;

      if (!credential) return { kind: "error", code: "cancelled" };

      return { kind: "get", credential: serialize_assertion(credential) };
    }

    const credential = (await deps.credentials.create(
      to_creation_options(request.options),
    )) as PublicKeyCredential | null;

    if (!credential) return { kind: "error", code: "cancelled" };

    const attestation = serialize_attestation(credential, null);
    const prf_followup = await run_prf_followup(
      deps,
      credential,
      request.options,
      attestation.transports,
    );

    return { kind: "create", credential: { ...attestation, prf_followup } };
  } catch (error) {
    return { kind: "error", code: error_code_for(error) };
  }
}
