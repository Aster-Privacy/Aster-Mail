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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

import { array_to_base64 } from "./base64";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  status: vi.fn(),
  decrypt_vault: vi.fn(),
  passphrase: vi.fn(),
  owned: vi.fn(),
}));

vi.mock("../api/client", () => ({ api_client: { get: mocks.get } }));
vi.mock("../api/key_rotation", () => ({
  get_identity_key_status: mocks.status,
}));
vi.mock("./key_manager", () => ({ decrypt_vault: mocks.decrypt_vault }));
vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: mocks.passphrase,
  is_vault_owned_by: mocks.owned,
}));
vi.mock("./openpgp_loader", () => ({
  load_openpgp: async () => import("openpgp"),
}));

const { prove_held_identity } = await import("./held_identity_proof");

const user_id = "11111111-2222-3333-4444-555555555555";

let identity_key = "";
let published_key = "";
let other_identity_key = "";

async function make_key() {
  return openpgp.generateKey({
    userIDs: [{ name: "Owner", email: "owner@astermail.org" }],
    format: "armored",
  });
}

function publish(armored: string) {
  mocks.status.mockResolvedValue({
    data: { current_public_key: btoa(armored) },
  });
}

describe("prove_held_identity", () => {
  beforeAll(async () => {
    const owner = await make_key();

    identity_key = owner.privateKey;
    published_key = owner.publicKey;
    other_identity_key = (await make_key()).privateKey;
  });

  beforeEach(() => {
    mocks.passphrase.mockReturnValue("passphrase");
    mocks.owned.mockReturnValue(true);
    mocks.get.mockResolvedValue({
      data: {
        encrypted_vault: "vault",
        vault_nonce: "nonce",
        vault_sha256: "vault-hash",
      },
    });
    mocks.decrypt_vault.mockResolvedValue({ identity_key });
    publish(published_key);
  });

  it("names the published key and the vault that holds it", async () => {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(published_key),
    );

    expect(await prove_held_identity(user_id)).toEqual({
      identity_key_sha256: array_to_base64(new Uint8Array(digest)),
      vault_sha256: "vault-hash",
    });
    expect(mocks.decrypt_vault).toHaveBeenCalledWith(
      "vault",
      "nonce",
      "passphrase",
    );
  });

  it("reports nothing when the vault holds another key", async () => {
    mocks.decrypt_vault.mockResolvedValue({
      identity_key: other_identity_key,
    });

    expect(await prove_held_identity(user_id)).toBeNull();
  });

  it("reports nothing when the vault has no identity key", async () => {
    mocks.decrypt_vault.mockResolvedValue({ identity_key: "" });

    expect(await prove_held_identity(user_id)).toBeNull();
  });

  it("reports nothing without a vault hash from the server", async () => {
    mocks.get.mockResolvedValue({
      data: { encrypted_vault: "vault", vault_nonce: "nonce" },
    });

    expect(await prove_held_identity(user_id)).toBeNull();
  });

  it("fails so the report is retried while the vault is locked", async () => {
    mocks.passphrase.mockReturnValue(null);

    await expect(prove_held_identity(user_id)).rejects.toThrow();
  });
});
