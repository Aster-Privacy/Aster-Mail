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
  RelayAssertion,
  RelayAttestation,
  RelayCreateOptions,
  RelayCredentialDescriptor,
  RelayGetOptions,
  RelayPrfFollowup,
} from "@/webauthn_relay/webauthn_relay_protocol";

import { MAIL_WEB_ORIGIN } from "@/lib/session_handoff/session_handoff_protocol";
import {
  WEBAUTHN_RELAY_PROTOCOL,
  base64url_to_bytes,
  bytes_to_base64url,
  is_allowed_opener_origin,
} from "@/webauthn_relay/webauthn_relay_protocol";

const WINDOW_URL = `${MAIL_WEB_ORIGIN}/webauthn_relay.html`;
const WINDOW_NAME = "aster_passkey";
const WINDOW_FEATURES = "popup,width=480,height=640";
const WINDOW_RP_ID = new URL(MAIL_WEB_ORIGIN).hostname;
const CLOSED_POLL_MS = 500;
const CLOSED_GRACE_MS = 1000;
const MIN_TIMEOUT_MS = 1000;
const MAX_TIMEOUT_MS = 600_000;
const MAX_FIELD_LENGTH = 1_000_000;
const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;

type WindowRequest =
  | { kind: "get"; options: RelayGetOptions }
  | { kind: "create"; options: RelayCreateOptions };

interface PendingPrompt {
  request: WindowRequest;
  refusal: unknown;
  popup: Window | null;
  resolve(credential: PublicKeyCredential): void;
  reject(error: unknown): void;
  stop_listening(): void;
}

const listeners = new Set<() => void>();
const prf_followups = new WeakMap<object, RelayPrfFollowup | null>();

let pending: PendingPrompt | null = null;
let page_refused = false;

function notify(): void {
  listeners.forEach((listener) => listener());
}

export function subscribe_passkey_window(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) cancel_passkey_window();
  };
}

export function is_passkey_window_waiting(): boolean {
  return pending !== null;
}

export function reset_passkey_window(): void {
  cancel_passkey_window();
  page_refused = false;
}

function take_pending(): PendingPrompt | null {
  const current = pending;

  if (!current) return null;

  pending = null;
  current.stop_listening();
  notify();

  return current;
}

function canceled_error(): DOMException {
  return new DOMException("", "AbortError");
}

export function cancel_passkey_window(): void {
  const current = take_pending();

  if (!current) return;

  current.popup?.close();
  current.reject(canceled_error());
}

export function is_prompt_canceled(error: unknown): boolean {
  return (
    error instanceof DOMException &&
    (error.name === "NotAllowedError" || error.name === "AbortError")
  );
}

function is_record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function is_encoded(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= MAX_FIELD_LENGTH &&
    BASE64URL_PATTERN.test(value)
  );
}

function is_prf_followup(value: unknown): value is RelayPrfFollowup {
  return (
    is_record(value) &&
    is_encoded(value.authenticator_data) &&
    is_encoded(value.prf_first)
  );
}

function is_assertion(value: unknown): value is RelayAssertion {
  return (
    is_record(value) &&
    value.type === "public-key" &&
    is_encoded(value.raw_id) &&
    is_encoded(value.authenticator_data) &&
    is_encoded(value.client_data_json) &&
    is_encoded(value.signature) &&
    (value.user_handle === null || is_encoded(value.user_handle)) &&
    (value.prf_first === null || is_encoded(value.prf_first))
  );
}

function is_attestation(value: unknown): value is RelayAttestation {
  return (
    is_record(value) &&
    value.type === "public-key" &&
    is_encoded(value.raw_id) &&
    is_encoded(value.attestation_object) &&
    is_encoded(value.client_data_json) &&
    Array.isArray(value.transports) &&
    value.transports.every((item) => typeof item === "string") &&
    (value.prf_followup === null || is_prf_followup(value.prf_followup))
  );
}

function to_buffer(value: string): ArrayBuffer {
  return new Uint8Array(base64url_to_bytes(value)).buffer;
}

function build_assertion(result: RelayAssertion): PublicKeyCredential {
  const prf_first = result.prf_first;

  return {
    id: result.raw_id,
    rawId: to_buffer(result.raw_id),
    type: "public-key",
    authenticatorAttachment: null,
    response: {
      authenticatorData: to_buffer(result.authenticator_data),
      clientDataJSON: to_buffer(result.client_data_json),
      signature: to_buffer(result.signature),
      userHandle: result.user_handle ? to_buffer(result.user_handle) : null,
    },
    getClientExtensionResults: () =>
      prf_first ? { prf: { results: { first: to_buffer(prf_first) } } } : {},
  } as unknown as PublicKeyCredential;
}

function build_attestation(result: RelayAttestation): PublicKeyCredential {
  const credential = {
    id: result.raw_id,
    rawId: to_buffer(result.raw_id),
    type: "public-key",
    authenticatorAttachment: null,
    response: {
      attestationObject: to_buffer(result.attestation_object),
      clientDataJSON: to_buffer(result.client_data_json),
      getTransports: () => [...result.transports],
    },
    getClientExtensionResults: () => ({}),
  } as unknown as PublicKeyCredential;

  prf_followups.set(credential, result.prf_followup);

  return credential;
}

export function read_prf_followup(
  credential: PublicKeyCredential,
): RelayPrfFollowup | null | undefined {
  return prf_followups.get(credential);
}

function read_credential(
  request: WindowRequest,
  message: Record<string, unknown>,
): PublicKeyCredential | null {
  if (message.kind !== request.kind) return null;

  if (request.kind === "create") {
    return is_attestation(message.credential)
      ? build_attestation(message.credential)
      : null;
  }

  if (!is_assertion(message.credential)) return null;

  const raw_id = message.credential.raw_id;
  const allowed = request.options.allow_credentials;

  if (allowed.length > 0 && !allowed.some((item) => item.id === raw_id)) {
    return null;
  }

  return build_assertion(message.credential);
}

function random_request_id(): string {
  return bytes_to_base64url(crypto.getRandomValues(new Uint8Array(32)));
}

function listen_to_window(current: PendingPrompt, popup: Window): () => void {
  const id = random_request_id();
  let request_sent = false;
  let grace_timer: number | undefined;

  const on_message = (event: MessageEvent) => {
    if (event.origin !== MAIL_WEB_ORIGIN || event.source !== popup) return;

    const message: unknown = event.data;

    if (!is_record(message) || message.protocol !== WEBAUTHN_RELAY_PROTOCOL) {
      return;
    }

    if (message.type === "ready") {
      if (request_sent) return;
      request_sent = true;
      popup.postMessage(
        {
          protocol: WEBAUTHN_RELAY_PROTOCOL,
          type: "request",
          id,
          kind: current.request.kind,
          options: current.request.options,
        },
        MAIL_WEB_ORIGIN,
      );

      return;
    }

    if (message.id !== id || pending !== current) return;

    if (message.type === "result") {
      const credential = read_credential(current.request, message);

      take_pending();
      if (credential) current.resolve(credential);
      else current.reject(new DOMException("", "UnknownError"));
    } else if (message.type === "error") {
      take_pending();
      current.reject(
        message.code === "cancelled"
          ? canceled_error()
          : new DOMException("", "UnknownError"),
      );
    }
  };

  const closed_timer = window.setInterval(() => {
    if (!popup.closed) return;

    window.clearInterval(closed_timer);
    grace_timer = window.setTimeout(() => {
      if (pending === current) cancel_passkey_window();
    }, CLOSED_GRACE_MS);
  }, CLOSED_POLL_MS);

  window.addEventListener("message", on_message);

  return () => {
    window.removeEventListener("message", on_message);
    window.clearInterval(closed_timer);
    window.clearTimeout(grace_timer);
  };
}

export function open_passkey_window(): void {
  const current = pending;

  if (!current) return;

  if (current.popup && !current.popup.closed) {
    current.popup.focus();

    return;
  }

  current.stop_listening();

  const popup = window.open(WINDOW_URL, WINDOW_NAME, WINDOW_FEATURES);

  if (!popup) {
    take_pending();
    current.reject(current.refusal);

    return;
  }

  current.popup = popup;
  current.stop_listening = listen_to_window(current, popup);
}

function request_in_window(
  request: WindowRequest,
  refusal: unknown,
): Promise<PublicKeyCredential> {
  if (pending) return Promise.reject(canceled_error());

  return new Promise((resolve, reject) => {
    pending = {
      request,
      refusal,
      popup: null,
      resolve,
      reject,
      stop_listening: () => undefined,
    };
    notify();
  });
}

function can_use_window(rp_id: string | undefined): boolean {
  return (
    rp_id === WINDOW_RP_ID &&
    listeners.size > 0 &&
    is_allowed_opener_origin(window.location.origin)
  );
}

function is_page_refusal(error: unknown): boolean {
  return error instanceof DOMException && error.name === "SecurityError";
}

function to_descriptors(
  list: PublicKeyCredentialDescriptor[] | undefined,
): RelayCredentialDescriptor[] {
  return (list ?? []).map((item) => ({
    id: bytes_to_base64url(item.id as ArrayBuffer | ArrayBufferView),
    ...(item.transports?.length ? { transports: [...item.transports] } : {}),
  }));
}

function to_timeout(value: number | undefined): { timeout?: number } {
  if (value === undefined || !Number.isFinite(value)) return {};

  return {
    timeout: Math.min(
      MAX_TIMEOUT_MS,
      Math.max(MIN_TIMEOUT_MS, Math.round(value)),
    ),
  };
}

function read_prf_input(
  options: PublicKeyCredentialRequestOptions,
): { prf_first?: string } {
  const extensions = options.extensions as
    | { prf?: { eval?: { first?: ArrayBuffer | ArrayBufferView } } }
    | undefined;
  const first = extensions?.prf?.eval?.first;

  return first ? { prf_first: bytes_to_base64url(first) } : {};
}

function to_window_get_options(
  options: CredentialRequestOptions,
  public_key: PublicKeyCredentialRequestOptions,
): RelayGetOptions {
  return {
    challenge: bytes_to_base64url(
      public_key.challenge as ArrayBuffer | ArrayBufferView,
    ),
    rp_id: WINDOW_RP_ID,
    allow_credentials: to_descriptors(public_key.allowCredentials),
    ...to_timeout(public_key.timeout),
    ...(public_key.userVerification
      ? { user_verification: public_key.userVerification }
      : {}),
    ...(options.mediation ? { mediation: options.mediation } : {}),
    ...read_prf_input(public_key),
  };
}

function to_window_create_options(
  public_key: PublicKeyCredentialCreationOptions,
  prf_first: ArrayBuffer | undefined,
): RelayCreateOptions {
  const selection = public_key.authenticatorSelection;
  const hints = (public_key as { hints?: string[] }).hints;

  return {
    challenge: bytes_to_base64url(
      public_key.challenge as ArrayBuffer | ArrayBufferView,
    ),
    rp: { id: WINDOW_RP_ID, name: public_key.rp.name },
    user: {
      id: bytes_to_base64url(
        public_key.user.id as ArrayBuffer | ArrayBufferView,
      ),
      name: public_key.user.name,
      display_name: public_key.user.displayName || public_key.user.name,
    },
    pub_key_cred_params: public_key.pubKeyCredParams.map(({ alg }) => ({
      alg,
    })),
    ...to_timeout(public_key.timeout),
    ...(public_key.attestation ? { attestation: public_key.attestation } : {}),
    ...(selection
      ? {
          authenticator_selection: {
            ...(selection.authenticatorAttachment
              ? { authenticator_attachment: selection.authenticatorAttachment }
              : {}),
            ...(selection.residentKey
              ? { resident_key: selection.residentKey }
              : {}),
            ...(selection.userVerification
              ? { user_verification: selection.userVerification }
              : {}),
          },
        }
      : {}),
    ...(public_key.excludeCredentials?.length
      ? { exclude_credentials: to_descriptors(public_key.excludeCredentials) }
      : {}),
    ...(hints?.length ? { hints: [...hints] } : {}),
    ...(prf_first ? { prf_followup_first: bytes_to_base64url(prf_first) } : {}),
  };
}

async function prompt_with_fallback(
  rp_id: string | undefined,
  prompt_here: () => Promise<Credential | null>,
  build_request: () => Promise<WindowRequest>,
): Promise<PublicKeyCredential | null> {
  let refusal: unknown = new DOMException("", "SecurityError");

  if (!page_refused || !can_use_window(rp_id)) {
    try {
      return (await prompt_here()) as PublicKeyCredential | null;
    } catch (error) {
      if (!is_page_refusal(error) || !can_use_window(rp_id)) throw error;

      page_refused = true;
      refusal = error;
    }
  }

  return request_in_window(await build_request(), refusal);
}

export function get_passkey_credential(
  options: CredentialRequestOptions & {
    publicKey: PublicKeyCredentialRequestOptions;
  },
): Promise<PublicKeyCredential | null> {
  const public_key = options.publicKey;

  if (options.mediation === "conditional" || options.mediation === "silent") {
    return navigator.credentials.get(
      options,
    ) as Promise<PublicKeyCredential | null>;
  }

  return prompt_with_fallback(
    public_key.rpId,
    () => navigator.credentials.get(options),
    async () => ({
      kind: "get",
      options: to_window_get_options(options, public_key),
    }),
  );
}

export function create_passkey_credential(
  options: { publicKey: PublicKeyCredentialCreationOptions },
  get_prf_followup_input?: () => Promise<ArrayBuffer>,
): Promise<PublicKeyCredential | null> {
  const public_key = options.publicKey;

  return prompt_with_fallback(
    public_key.rp.id,
    () => navigator.credentials.create(options),
    async () => ({
      kind: "create",
      options: to_window_create_options(
        public_key,
        await get_prf_followup_input?.(),
      ),
    }),
  );
}
