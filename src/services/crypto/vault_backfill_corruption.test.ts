// @vitest-environment happy-dom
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

import { describe, it, expect, beforeEach, vi } from "vitest";

import { encrypt_vault, decrypt_vault } from "./key_manager";

const h = vi.hoisted(() => ({
  state: {
    vault: null as EncryptedVault | null,
    passphrase: null as string | null,
    account_id: "user-A",
  },
  put_calls: [] as Array<{ encrypted_vault: string; vault_nonce: string }>,
  published: vi.fn(),
  upload_bundle: vi.fn(async () => ({ ok: true })),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  get_vault_owner_id: () => h.state.account_id,
  get_vault_from_memory: () => h.state.vault,
  get_passphrase_from_memory: () => h.state.passphrase,
  store_vault_in_memory: async () => {},
}));

vi.mock("./ratchet_manager", () => ({
  generate_ratchet_keys: async () => ({
    identity_jwk: "ratchet-identity-jwk",
    identity_public: "ratchet-identity-public",
    signed_prekey_jwk: "ratchet-signed-prekey-jwk",
    signed_prekey_public: "ratchet-signed-prekey-public",
    pq_identity_secret: "pq-identity-secret",
    pq_identity_public: "pq-identity-public",
  }),
  generate_pq_identity_keys: async () => ({
    pq_identity_secret: "pq-identity-secret",
    pq_identity_public: "pq-identity-public",
  }),
  upload_prekey_bundle: async () => {},
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({
    user: { id: h.state.account_id, email: "user-a@example.test" },
  }),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  upload_prekey_bundle_result: h.upload_bundle,
}));

vi.mock("../api/client", () => ({
  api_client: {
    put: async (
      _url: string,
      body: { encrypted_vault: string; vault_nonce: string },
    ) => {
      h.put_calls.push({
        encrypted_vault: body.encrypted_vault,
        vault_nonce: body.vault_nonce,
      });

      return {};
    },
    get: async (url: string) => {
      if (url.includes("/ratchet/identity/")) return h.published(url);

      const last = h.put_calls.length
        ? h.put_calls[h.put_calls.length - 1]
        : null;
      const encrypted_vault =
        last?.encrypted_vault ??
        localStorage.getItem(`astermail_encrypted_vault_${h.state.account_id}`);
      const vault_nonce =
        last?.vault_nonce ??
        localStorage.getItem(`astermail_vault_nonce_${h.state.account_id}`);

      if (!encrypted_vault || !vault_nonce) {
        return { error: "Resource not found", code: "NOT_FOUND" };
      }

      return { data: { encrypted_vault, vault_nonce } };
    },
  },
}));

import { ensure_ratchet_keys } from "./ensure_ratchet_keys";

const REAL_PASSWORD = "real-password-of-account-A";

function base_vault(): EncryptedVault {
  return {
    identity_key: "identity-A",
    signed_prekey: "signed-prekey",
    signed_prekey_private: "signed-prekey-private",
    recovery_codes: ["code-one", "code-two"],
  };
}

async function seed_login_vault(): Promise<void> {
  const login = await encrypt_vault(base_vault(), REAL_PASSWORD);

  localStorage.setItem(
    "astermail_encrypted_vault_user-A",
    login.encrypted_vault,
  );
  localStorage.setItem("astermail_vault_nonce_user-A", login.vault_nonce);
}

function authoritative_server_vault(): {
  encrypted_vault: string;
  vault_nonce: string;
} {
  if (h.put_calls.length) return h.put_calls[h.put_calls.length - 1];

  return {
    encrypted_vault: localStorage.getItem("astermail_encrypted_vault_user-A")!,
    vault_nonce: localStorage.getItem("astermail_vault_nonce_user-A")!,
  };
}

describe("ratchet backfill vault corruption", () => {
  beforeEach(async () => {
    h.put_calls.length = 0;
    h.upload_bundle.mockClear();
    h.published.mockReset();
    h.published.mockResolvedValue({
      error: "Resource not found",
      code: "NOT_FOUND",
    });
    h.state.account_id = "user-A";
    localStorage.clear();
    await seed_login_vault();
  });

  it("never leaves a server vault the account password cannot open (desynced passphrase)", async () => {
    h.state.vault = base_vault();
    h.state.passphrase = "passphrase-belonging-to-a-different-account";

    await ensure_ratchet_keys();

    const server = authoritative_server_vault();

    await expect(
      decrypt_vault(server.encrypted_vault, server.vault_nonce, REAL_PASSWORD),
    ).resolves.toMatchObject({ identity_key: "identity-A" });
  });

  it("still completes a legitimate backfill when the passphrase is correct", async () => {
    h.state.vault = base_vault();
    h.state.passphrase = REAL_PASSWORD;

    await ensure_ratchet_keys();

    const server = authoritative_server_vault();
    const decrypted = await decrypt_vault(
      server.encrypted_vault,
      server.vault_nonce,
      REAL_PASSWORD,
    );

    expect(decrypted.identity_key).toBe("identity-A");
    expect(decrypted.ratchet_identity_key).toBeTruthy();
  });

  it("adopts a newer server vault instead of overwriting it from a stale client", async () => {
    const newer_vault: EncryptedVault = {
      ...base_vault(),
      recovery_codes: ["newer-code"],
    };
    const newer = await encrypt_vault(newer_vault, REAL_PASSWORD);

    h.put_calls.push({
      encrypted_vault: newer.encrypted_vault,
      vault_nonce: newer.vault_nonce,
    });
    h.state.vault = base_vault();
    h.state.passphrase = REAL_PASSWORD;

    await ensure_ratchet_keys();

    const server = authoritative_server_vault();
    const decrypted = await decrypt_vault(
      server.encrypted_vault,
      server.vault_nonce,
      REAL_PASSWORD,
    );

    expect(decrypted.recovery_codes).toEqual(["newer-code"]);
    expect(decrypted.ratchet_identity_key).toBeTruthy();
  });

  it("writes nothing when the published key lookup fails", async () => {
    const before = authoritative_server_vault();

    h.published.mockResolvedValue({
      error: "Network error",
      code: "NETWORK_ERROR",
    });
    h.state.vault = base_vault();
    h.state.passphrase = REAL_PASSWORD;

    expect(await ensure_ratchet_keys()).toBe(false);

    expect(h.published).toHaveBeenCalled();
    expect(h.put_calls).toEqual([]);
    expect(h.upload_bundle).not.toHaveBeenCalled();
    expect(authoritative_server_vault()).toEqual(before);
    expect(h.state.vault.ratchet_identity_key).toBeUndefined();
  });

  it("creates keys when no key is published for the address", async () => {
    h.state.vault = base_vault();
    h.state.passphrase = REAL_PASSWORD;

    await ensure_ratchet_keys();

    const server = authoritative_server_vault();
    const decrypted = await decrypt_vault(
      server.encrypted_vault,
      server.vault_nonce,
      REAL_PASSWORD,
    );

    expect(h.published).toHaveBeenCalled();
    expect(h.put_calls.length).toBeGreaterThan(0);
    expect(decrypted.identity_key).toBe("identity-A");
    expect(decrypted.ratchet_identity_key).toBe("ratchet-identity-jwk");
  });
});
