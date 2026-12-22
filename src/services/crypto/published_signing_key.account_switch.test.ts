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

const h = vi.hoisted(() => ({
  send: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  on_match: () => undefined as void,
  on_prepare: () => undefined as void,
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: async () => ({
    data: { public_key: "published-key" },
  }),
}));

vi.mock("@/services/api/client", () => ({ api_client: { get: vi.fn() } }));

vi.mock("@/services/api/key_rotation", () => ({
  republish_pgp_key: (...args: unknown[]) => h.send(...args),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  prepare_pgp_key_data: async () => {
    h.on_prepare();

    return {};
  },
}));

vi.mock("@/services/crypto/pgp_key_policy", () => ({
  is_known_bad_key: () => false,
}));

vi.mock("@/services/crypto/vault_refresh", () => ({}));
vi.mock("@/services/crypto/session_password_access", () => ({}));

vi.mock("./key_manager_pgp", () => ({
  select_private_key_matching_public: async () => {
    h.on_match();

    return null;
  },
  verify_ratchet_prekey_bundle_detailed: vi.fn(),
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readPrivateKey: async () => ({
      toPublic: () => ({ armor: () => "public" }),
      getFingerprint: () => "ab",
    }),
  }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => null,
  get_passphrase_from_memory: () => "passphrase",
  get_raw_passphrase_from_memory: () => "passphrase",
  get_vault_owner_id: () => h.vault_owner,
  is_vault_owned_by: (id: string) => h.vault_owner === id,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.session_user,
  get_current_account: async () =>
    h.session_user
      ? {
          user: {
            id: h.session_user,
            email: `${h.session_user}@example.com`,
            display_name: h.session_user,
          },
        }
      : null,
}));

const {
  reset_published_key_heal_attempts,
  reset_published_signing_key_cache,
  select_published_signing_key,
} = await import("./published_signing_key");

const vault_a = {
  identity_key: "-----BEGIN PGP PRIVATE KEY BLOCK-----",
} as unknown as Parameters<typeof select_published_signing_key>[0];

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("signing key publish across an account switch", () => {
  beforeEach(() => {
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true } });
    h.on_match = () => undefined;
    h.on_prepare = () => undefined;
    return_to_first_account();
    reset_published_key_heal_attempts();
    reset_published_signing_key_cache();
  });

  it("publishes for the account that started the selection", async () => {
    expect(await select_published_signing_key(vault_a)).toBe(
      vault_a.identity_key,
    );
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("sends nothing when the account switches during the lookup", async () => {
    h.on_match = switch_account;

    expect(await select_published_signing_key(vault_a)).toBeNull();
    expect(h.send).not.toHaveBeenCalled();
  });

  it("publishes on the next selection after a stopped one", async () => {
    h.on_prepare = switch_account;

    expect(await select_published_signing_key(vault_a)).toBeNull();
    expect(h.send).not.toHaveBeenCalled();

    h.on_prepare = () => undefined;
    return_to_first_account();
    reset_published_signing_key_cache();

    expect(await select_published_signing_key(vault_a)).toBe(
      vault_a.identity_key,
    );
    expect(h.send).toHaveBeenCalledTimes(1);
  });
});
