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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  post: vi.fn(async (_path: string, _body: unknown) => ({ data: {} })),
}));

vi.mock("./webauthn", () => ({
  initiate_hardware_key_registration: vi.fn(),
  complete_hardware_key_registration: vi.fn(async () => ({
    data: { key_id: "key_1", success: true },
  })),
}));

vi.mock("./client", () => ({ api_client: { post: h.post } }));

vi.mock("./csrf", () => ({ clear_csrf_cache: vi.fn() }));

vi.mock("@/lib/i18n/translations", () => ({
  get_active_translations: () => ({
    passkeys: { unnamed_passkey: "Passkey" },
    errors: {},
  }),
}));

import { register_platform_passkey } from "./passkeys";

import { open_passphrase_with_prf } from "@/services/crypto/passkey_prf_wrap";

const PASSPHRASE = "test passphrase";
const RAW_ID = new Uint8Array([1, 2, 3]);
const PRF_OUTPUT = new Uint8Array(32).fill(9).buffer;
const USER_VERIFIED = 0x05;
const USER_PRESENT_ONLY = 0x01;

const registration_options = {
  challenge: "AAAA",
  challenge_token: "token",
  rp: { name: "Aster", id: "app.astermail.org" },
  user: { id: "user", name: "user", displayName: "user" },
  pubKeyCredParams: [{ type: "public-key", alg: -7 }],
  timeout: 60000,
  attestation: "none",
  authenticatorSelection: {
    residentKey: "required",
    userVerification: "required",
  },
};

function attestation() {
  return {
    rawId: RAW_ID.buffer,
    type: "public-key",
    response: {
      attestationObject: new Uint8Array([4]).buffer,
      clientDataJSON: new Uint8Array([5]).buffer,
      getTransports: () => ["internal"],
    },
    getClientExtensionResults: () => ({ prf: { enabled: true } }),
  };
}

function assertion(flags: number, prf_output: ArrayBuffer | null) {
  const authenticator_data = new Uint8Array(37);

  authenticator_data[32] = flags;

  return {
    rawId: RAW_ID.buffer,
    response: { authenticatorData: authenticator_data.buffer },
    getClientExtensionResults: () =>
      prf_output ? { prf: { results: { first: prf_output } } } : {},
  };
}

describe("setting up vault unlock while adding a passkey", () => {
  const create_mock = vi.fn(async (_options: unknown) => attestation());
  const get_mock = vi.fn();
  const original_credentials = Object.getOwnPropertyDescriptor(
    navigator,
    "credentials",
  );

  beforeEach(() => {
    create_mock.mockClear();
    get_mock.mockReset();
    h.post.mockClear();
    Object.defineProperty(navigator, "credentials", {
      configurable: true,
      value: { create: create_mock, get: get_mock },
    });
    vi.stubGlobal("PublicKeyCredential", {
      isUserVerifyingPlatformAuthenticatorAvailable: async () => true,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (original_credentials) {
      Object.defineProperty(navigator, "credentials", original_credentials);
    } else {
      Reflect.deleteProperty(navigator, "credentials");
    }
  });

  const created_public_key = () =>
    (
      create_mock.mock.calls[0][0] as {
        publicKey: PublicKeyCredentialCreationOptions;
      }
    ).publicKey;

  async function register_and_settle() {
    await register_platform_passkey(null, PASSPHRASE, registration_options);
    await vi.waitFor(() => expect(get_mock).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  it("requests prf when the passkey is created", async () => {
    get_mock.mockResolvedValue(assertion(USER_VERIFIED, PRF_OUTPUT));

    await register_and_settle();

    expect(created_public_key().extensions).toEqual({ prf: {} });
    expect(created_public_key().authenticatorSelection?.userVerification).toBe(
      "required",
    );
  });

  it("leaves prf out when there is no passphrase to wrap", async () => {
    await register_platform_passkey(null, undefined, registration_options);

    expect(created_public_key().extensions).toBeUndefined();
    expect(get_mock).not.toHaveBeenCalled();
  });

  it("stores a wrap that only the same prf output and credential open", async () => {
    get_mock.mockResolvedValue(assertion(USER_VERIFIED, PRF_OUTPUT));

    await register_and_settle();

    expect(get_mock.mock.calls[0][0].publicKey.userVerification).toBe(
      "required",
    );
    expect(h.post).toHaveBeenCalledTimes(1);
    const [path, body] = h.post.mock.calls[0] as unknown as [
      string,
      { prf_encrypted_passphrase: string; prf_nonce: string },
    ];
    const open = (output: ArrayBuffer, credential_id: Uint8Array) =>
      open_passphrase_with_prf(
        output,
        body.prf_encrypted_passphrase,
        body.prf_nonce,
        credential_id,
      );

    expect(path).toBe("/core/v1/auth/hardware-keys/key_1/prf");
    expect(await open(PRF_OUTPUT, RAW_ID)).toBe(PASSPHRASE);
    expect(await open(new Uint8Array(32).buffer, RAW_ID)).toBeNull();
    expect(await open(PRF_OUTPUT, new Uint8Array([7]))).toBeNull();
  });

  it("stores nothing when the authenticator returns no prf result", async () => {
    get_mock.mockResolvedValue(assertion(USER_VERIFIED, null));

    await register_and_settle();

    expect(h.post).not.toHaveBeenCalled();
  });

  it("stores nothing when the user was not verified", async () => {
    get_mock.mockResolvedValue(assertion(USER_PRESENT_ONLY, PRF_OUTPUT));

    await register_and_settle();

    expect(h.post).not.toHaveBeenCalled();
  });
});
