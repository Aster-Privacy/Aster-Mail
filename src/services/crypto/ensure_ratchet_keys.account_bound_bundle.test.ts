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
import type { EncryptedVault } from "./key_manager_core";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { generate_ratchet_keys } from "./ratchet_keys";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  published: null as Record<string, unknown> | null,
  server_vault: null as Record<string, unknown> | null,
  current: true,
  checks: 0,
  uploads: 0,
}));

vi.mock("./handshake_keys/account_bound_publication", () => ({
  is_account_bound_bundle_current: async () => {
    h.checks += 1;

    return h.current;
  },
}));

vi.mock("./memory_key_store", () => ({
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "passphrase",
  store_vault_in_memory: async () => {},
  get_vault_owner_id: () => "user-A",
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({
    user: { id: "user-A", email: "user-a@example.test" },
  }),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  upload_prekey_bundle_result: async () => {
    h.uploads += 1;

    return { ok: true };
  },
}));

vi.mock("./key_manager_pgp", async (original) => ({
  ...(await original<typeof import("./key_manager_pgp")>()),
  read_ratchet_prekey_signature_format: async () => "v2",
}));

vi.mock("./published_signing_key", () => ({
  published_bundle_needs_resigning: async () => false,
}));

vi.mock("./envelope_capability", () => ({
  report_envelope_capability_if_due: async () => null,
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: async (url: string) => {
      const data = url.includes("/ratchet/identity/")
        ? h.published
        : url === "/crypto/v1/keys/vault"
          ? h.server_vault
          : null;

      return data
        ? { data }
        : { error: "Resource not found", code: "NOT_FOUND" };
    },
    post: async () => ({ data: {} }),
    put: async () => ({ data: {} }),
  },
}));

import { encrypt_vault } from "./key_manager";
import { ensure_ratchet_keys } from "./ensure_ratchet_keys";

beforeEach(async () => {
  const keys = (await generate_ratchet_keys())!;

  h.vault = {
    identity_key: "identity",
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
  h.published = {
    kem_identity_key: keys.identity_public,
    signed_prekey: keys.signed_prekey_public,
    signed_prekey_signature: "signature",
    pq_kem_public_key: keys.pq_identity_public,
  };
  h.current = true;
  h.checks = 0;
  h.uploads = 0;
  localStorage.clear();
  localStorage.setItem("astermail_ratchet_regen_v4", "1");

  const sealed = await encrypt_vault(h.vault as EncryptedVault, "passphrase");

  h.server_vault = { ...sealed };
  localStorage.setItem(
    "astermail_encrypted_vault_user-A",
    sealed.encrypted_vault,
  );
  localStorage.setItem("astermail_vault_nonce_user-A", sealed.vault_nonce);
});

describe("account bound bundle during the key check", () => {
  it("uploads nothing when the stored account signature is current", async () => {
    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.checks).toBe(1);
    expect(h.uploads).toBe(0);
  });

  it("uploads the bundle again when the account signature is not current", async () => {
    h.current = false;

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.checks).toBe(1);
    expect(h.uploads).toBe(1);
  });
});
