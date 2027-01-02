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
import * as openpgp from "openpgp";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  is_openpgp_identity_key,
  repair_identity_key,
  vault_identity_public_key,
} from "./identity_republish";
import { register_key_publish_prompt } from "./key_publish_step_up";

const api = vi.hoisted(() => ({
  republish_identity_key: vi.fn(),
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/api/key_rotation", () => api);

vi.mock("@/services/api/step_up", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/step_up")>()),
  derive_step_up_credentials: vi.fn(async () => ({
    password_hash: "password-proof",
  })),
}));

let vault_identity_key = "";
let vault_public_key = "";

function raw_identity_b64(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));

  return btoa(String.fromCharCode(...bytes));
}

beforeAll(async () => {
  const generated = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ email: "someone@example.com" }],
    passphrase: "correct horse",
    format: "armored",
  });

  vault_identity_key = generated.privateKey;
  vault_public_key = generated.publicKey;
});

beforeEach(() => {
  api.republish_identity_key.mockReset();
});

let unregister: (() => void) | null = null;

afterEach(() => {
  unregister?.();
  unregister = null;
});

describe("identity key repair", () => {
  it("recognizes a raw stored identity as not OpenPGP", async () => {
    expect(await is_openpgp_identity_key(raw_identity_b64())).toBe(false);
    expect(await is_openpgp_identity_key(btoa(vault_public_key))).toBe(true);
  });

  it("derives the public half of the vault identity", async () => {
    const armored = await vault_identity_public_key(vault_identity_key);
    const expected = await openpgp.readKey({ armoredKey: vault_public_key });
    const derived = await openpgp.readKey({ armoredKey: armored ?? "" });

    expect(derived.getFingerprint()).toBe(expected.getFingerprint());
  });

  it("republishes the vault identity with the password proof", async () => {
    api.republish_identity_key.mockResolvedValue({
      data: { success: true, republished_at: "2026-12-18T00:00:00Z" },
    });

    const outcome = await repair_identity_key(
      raw_identity_b64(),
      vault_identity_key,
      "correct horse",
      "user-1",
    );

    expect(outcome).toBe("repaired");
    expect(api.republish_identity_key).toHaveBeenCalledTimes(1);

    const [sent_key, proof] = api.republish_identity_key.mock.calls[0];
    const sent = await openpgp.readKey({ armoredKey: atob(sent_key) });
    const expected = await openpgp.readKey({ armoredKey: vault_public_key });

    expect(sent.getFingerprint()).toBe(expected.getFingerprint());
    expect(sent.isPrivate()).toBe(false);
    expect(proof).toEqual({ password_hash: "password-proof" });
  });

  it("asks for a second factor when the password alone is refused", async () => {
    api.republish_identity_key
      .mockResolvedValueOnce({ error: "step up", code: "TOTP_REQUIRED" })
      .mockResolvedValueOnce({
        data: { success: true, republished_at: "2026-12-18T00:00:00Z" },
      });
    unregister = register_key_publish_prompt(async (purpose, submit) => {
      expect(purpose).toBe("identity_repair");
      await submit({ password_hash: "password-proof", totp_code: "123456" });
    });

    const outcome = await repair_identity_key(
      raw_identity_b64(),
      vault_identity_key,
      "correct horse",
      "user-1",
    );

    expect(outcome).toBe("repaired");
    expect(api.republish_identity_key.mock.calls[1][1]).toEqual({
      password_hash: "password-proof",
      totp_code: "123456",
    });
  });

  it("leaves an OpenPGP identity alone", async () => {
    const outcome = await repair_identity_key(
      btoa(vault_public_key),
      vault_identity_key,
      "correct horse",
      "user-1",
    );

    expect(outcome).toBe("not_needed");
    expect(api.republish_identity_key).not.toHaveBeenCalled();
  });

  it("republishes the vault identity over a key the vault does not hold", async () => {
    api.republish_identity_key.mockResolvedValue({
      data: { success: true, republished_at: "2027-01-01T00:00:00Z" },
    });

    const other = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ email: "someone@example.com" }],
      format: "armored",
    });
    const outcome = await repair_identity_key(
      btoa(other.publicKey),
      vault_identity_key,
      "correct horse",
      "user-1",
    );

    expect(outcome).toBe("repaired");
    expect(api.republish_identity_key).toHaveBeenCalledTimes(1);
  });

  it("cannot repair a vault that holds a raw identity", async () => {
    const outcome = await repair_identity_key(
      raw_identity_b64(),
      raw_identity_b64(),
      "correct horse",
      "user-1",
    );

    expect(outcome).toBe("unavailable");
    expect(api.republish_identity_key).not.toHaveBeenCalled();
  });

  it("reports a republish the server refuses", async () => {
    api.republish_identity_key.mockResolvedValue({
      error: "conflict",
      code: "IDENTITY_KEY_NOT_PUBLISHED",
      status: 409,
    });

    const outcome = await repair_identity_key(
      raw_identity_b64(),
      vault_identity_key,
      "correct horse",
      "user-1",
    );

    expect(outcome).toBe("failed");
  });
});
