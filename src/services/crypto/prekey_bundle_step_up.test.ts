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
import { beforeEach, describe, expect, it, vi } from "vitest";

import { register_key_publish_prompt } from "@/services/crypto/key_publish_step_up";

const put = vi.fn();
let held_vault: unknown = null;

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("../api/client", () => ({
  api_client: { get: vi.fn(), put: (...args: unknown[]) => put(...args) },
}));

vi.mock("./handshake_keys/bundle_signing", () => ({
  note_account_bound_upload: () => undefined,
  sign_prekey_bundle_upload: async () => ({
    signature: "c2lnbmVk",
    account_fields: {},
  }),
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => undefined,
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => "passphrase",
  get_vault_from_memory: () => held_vault,
  on_keys_ready: () => () => undefined,
}));

vi.mock("./ensure_ratchet_keys", () => ({
  server_vault_holds_publish_keys: async () => true,
}));

vi.mock("@/services/api/step_up", () => ({
  is_reauth_required: (code?: string) => code === "STEP_UP_REQUIRED",
  to_reauth_proof: () => ({ password_hash: "proof" }),
}));

const { upload_prekey_bundle_result } = await import("./ratchet_prekey_bundle");

type Vault = Parameters<typeof upload_prekey_bundle_result>[0];

function vault_for(identity: string): Vault {
  return {
    identity_key: "owner-key",
    ratchet_identity_public: identity,
    ratchet_signed_prekey_public: "cHJla2V5",
    ratchet_pq_identity_public: "cHE=",
  } as unknown as Vault;
}

const refused = { error: "refused", code: "STEP_UP_REQUIRED" };
const prompt = vi.fn();

describe("prekey bundle publish confirmation", () => {
  beforeEach(() => {
    put.mockReset();
    prompt.mockReset();
    register_key_publish_prompt(prompt);
  });

  it("does not ask when the server accepts a first upload", async () => {
    put.mockResolvedValue({ data: {} });

    const result = await upload_prekey_bundle_result(vault_for("Zmlyc3Q="));

    expect(result.ok).toBe(true);
    expect(prompt).not.toHaveBeenCalled();
  });

  it("asks for the password and publishes again with the proof", async () => {
    held_vault = vault_for("c2Vjb25k");
    put.mockImplementation(async (_path, body) =>
      body.password_hash ? { data: {} } : refused,
    );
    prompt.mockImplementation(async (_purpose, submit) => {
      expect(await submit({ password: "pw" })).toBe(true);
    });

    await upload_prekey_bundle_result(held_vault as Vault);

    await vi.waitFor(() => expect(put).toHaveBeenCalledTimes(2));
    expect(put.mock.calls[1][1].password_hash).toBe("proof");
  });

  it("does not ask twice for the same key after a decline", async () => {
    put.mockResolvedValue(refused);
    prompt.mockResolvedValue(undefined);

    await upload_prekey_bundle_result(vault_for("dGhpcmQ="));
    await upload_prekey_bundle_result(vault_for("dGhpcmQ="));

    expect(prompt).toHaveBeenCalledTimes(1);
  });
});
