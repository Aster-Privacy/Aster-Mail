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

const h = vi.hoisted(() => ({
  send: vi.fn(),
  install: vi.fn(),
  add_addresses: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  vault: null as Record<string, unknown> | null,
  lookup: { code: "NOT_FOUND" } as Record<string, unknown>,
  on_lookup: () => undefined as void,
  on_prepare: () => undefined as void,
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: async () => ({ status: "current" }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => {
      h.on_lookup();

      return h.lookup;
    },
  },
}));

vi.mock("@/services/api/key_rotation", () => ({
  republish_pgp_key: (...args: unknown[]) => h.send(...args),
  get_identity_key_status: async () => ({}),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  prepare_pgp_key_data: async (keys: { public_key: string }) => {
    h.on_prepare();

    return { public_key_armored: keys.public_key };
  },
}));

vi.mock("@/services/crypto/vault_refresh", () => ({
  adopt_refreshed_vault: async () => true,
  fetch_refreshed_vault: async () => null,
}));

vi.mock("@/services/crypto/session_password_access", () => ({
  session_password_needed: () => false,
  with_session_password: async () => null,
}));

vi.mock("@/services/crypto/install_missing_identity_key", () => ({
  install_missing_identity_key: (...args: unknown[]) => h.install(...args),
}));

vi.mock("@/services/pgp_uid_service", () => ({
  identity_key_needs_renewal: async () => false,
  ensure_published_key_has_account_addresses: (...args: unknown[]) =>
    h.add_addresses(...args),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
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

const { register_key_publish_prompt } = await import("./key_publish_step_up");
const {
  ensure_pgp_key_published,
  republish_identity_key,
  reset_pgp_publish_attempt,
} = await import("./ensure_pgp_key_published");

let vault_key = "";
let public_key = "";

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("missing key publish across an account switch", () => {
  beforeAll(async () => {
    const generated = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ email: "user-a@example.com" }],
      passphrase: "passphrase",
      format: "armored",
    });

    vault_key = generated.privateKey;
    public_key = generated.publicKey;
  });

  beforeEach(() => {
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true } });
    h.install.mockReset();
    h.install.mockResolvedValue(true);
    h.add_addresses.mockReset();
    h.vault = { identity_key: vault_key };
    h.lookup = { code: "NOT_FOUND" };
    h.on_lookup = () => undefined;
    h.on_prepare = () => undefined;
    return_to_first_account();
    reset_pgp_publish_attempt();
  });

  it("publishes for the account that started the check", async () => {
    expect(await ensure_pgp_key_published()).toBe("healed");
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("sends nothing when the account switches during the lookup", async () => {
    h.on_lookup = switch_account;

    expect(await ensure_pgp_key_published()).not.toBe("healed");
    expect(h.send).not.toHaveBeenCalled();
  });

  it("sends nothing when the account switches while the key is prepared", async () => {
    h.on_prepare = switch_account;

    expect(await ensure_pgp_key_published()).not.toBe("healed");
    expect(h.send).not.toHaveBeenCalled();
  });

  it("publishes on the next check after a stopped one", async () => {
    h.on_lookup = switch_account;
    await ensure_pgp_key_published();

    h.on_lookup = () => undefined;
    return_to_first_account();
    h.send.mockClear();

    expect(await ensure_pgp_key_published()).toBe("healed");
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("adds no address when the account switches during the lookup", async () => {
    h.lookup = { data: { public_key_armored: public_key } };
    h.on_lookup = switch_account;

    await ensure_pgp_key_published();

    expect(h.add_addresses).not.toHaveBeenCalled();
  });

  it("installs no key when the account switches during the lookup", async () => {
    h.vault = { identity_key: "" };
    h.on_lookup = switch_account;

    expect(await ensure_pgp_key_published()).not.toBe("healed");
    expect(h.install).not.toHaveBeenCalled();
  });

  it("asks for the password only from the key check", async () => {
    h.send.mockImplementation(async (_key: unknown, proof?: unknown) =>
      proof
        ? { data: { success: true } }
        : { error: "refused", code: "STEP_UP_REQUIRED" },
    );
    const prompt = vi.fn(
      async (
        _purpose: unknown,
        submit: (credentials: { password_hash: string }) => Promise<boolean>,
      ) => {
        await submit({ password_hash: "hash" });
      },
    );
    const unregister = register_key_publish_prompt(prompt);

    expect(
      await republish_identity_key(vault_key, "passphrase", "user-a"),
    ).toBe(false);
    expect(prompt).not.toHaveBeenCalled();

    expect(await ensure_pgp_key_published()).toBe("healed");
    expect(prompt).toHaveBeenCalledTimes(1);
    unregister();
  });
});
