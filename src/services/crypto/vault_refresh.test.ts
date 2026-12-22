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
import type { EncryptedVault } from "./key_manager";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  server_vault: null as EncryptedVault | null,
  memory: null as EncryptedVault | null,
  stored: [] as EncryptedVault[],
  marker: undefined as number | undefined,
  owner: null as string | null,
  account: "user-refresh",
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({
      data: {
        encrypted_vault: "sealed",
        vault_nonce: "nonce",
        vault_recovered_write_count: state.marker,
      },
    })),
  },
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({ user: { id: state.account } }),
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: vi.fn(async () => state.server_vault),
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => "pass",
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () => state.memory,
  is_vault_owned_by: (user_id: string) =>
    state.owner === null || state.owner === user_id,
  store_vault_in_memory: vi.fn(async (vault: EncryptedVault) => {
    state.stored.push(vault);
  }),
}));

import {
  adopt_own_key_vault_outcome,
  adopt_refreshed_vault,
  fetch_refreshed_vault,
  reset_vault_refresh_state,
} from "./vault_refresh";
import {
  pin_vault_generation,
  read_vault_generation_pin,
} from "./vault_generation";
import {
  begin_account_write_block,
  end_account_write_block,
  reset_account_write_gate,
} from "./account_write_gate";
import { store_vault_in_memory } from "./memory_key_store";

function vault_at(generation: number, identity: string): EncryptedVault {
  return {
    identity_key: "id",
    vault_generation: generation,
    ratchet_identity_public: identity,
  } as unknown as EncryptedVault;
}

beforeEach(() => {
  reset_vault_refresh_state();
  reset_account_write_gate();
  state.stored = [];
  state.marker = undefined;
  state.owner = "user-refresh";
  state.account = "user-refresh";
  state.memory = vault_at(5, "current-identity");
  pin_vault_generation("user-refresh", state.memory);
});

afterEach(() => {
  localStorage.clear();
});

describe("vault refresh", () => {
  it("refuses an older copy of the vault", async () => {
    state.server_vault = vault_at(2, "old-identity");

    expect(await fetch_refreshed_vault()).toBeNull();
    await expect(
      adopt_refreshed_vault({
        vault: state.server_vault,
        encrypted_vault: "sealed",
        vault_nonce: "nonce",
        user_id: "user-refresh",
      }),
    ).resolves.toBe(false);
    expect(state.stored).toHaveLength(0);
  });

  it("adopts a newer copy of the vault", async () => {
    state.server_vault = vault_at(6, "new-identity");

    const refreshed = await fetch_refreshed_vault();

    expect(refreshed?.vault).toBe(state.server_vault);
    await expect(adopt_refreshed_vault(refreshed as NonNullable<typeof refreshed>)).resolves.toBe(true);
    expect(state.stored).toHaveLength(1);
  });

  it("refuses an older copy after a recovery report", async () => {
    state.server_vault = vault_at(2, "old-identity");
    state.marker = 3;

    const refreshed = await fetch_refreshed_vault();

    expect(refreshed).toBeNull();
    expect(read_vault_generation_pin("user-refresh")).toBe(5);
    expect(state.stored).toHaveLength(0);
  });

  it("never loads the vault of an account that was removed", async () => {
    state.server_vault = vault_at(6, "new-identity");

    const refreshed = await fetch_refreshed_vault();

    begin_account_write_block("user-refresh");
    end_account_write_block("user-refresh", { keep_blocked: true });

    await expect(
      adopt_refreshed_vault(refreshed as NonNullable<typeof refreshed>),
    ).resolves.toBe(false);
    expect(state.stored).toHaveLength(0);
    expect(
      localStorage.getItem("astermail_encrypted_vault_user-refresh"),
    ).toBeNull();
  });

  it.each([
    ["the open vault belongs to another account", "user-next", "user-next"],
    ["no vault is open for the account in use", null, "user-next"],
  ])("leaves memory alone when %s", async (_name, owner, account) => {
    state.server_vault = vault_at(6, "new-identity");

    const refreshed = (await fetch_refreshed_vault()) as NonNullable<
      Awaited<ReturnType<typeof fetch_refreshed_vault>>
    >;

    state.owner = owner;
    state.account = account;

    await expect(adopt_refreshed_vault(refreshed)).resolves.toBe(false);
    await expect(adopt_own_key_vault_outcome(refreshed)).resolves.toBe(
      "interrupted",
    );
    expect(state.stored).toHaveLength(0);
    expect(
      localStorage.getItem("astermail_encrypted_vault_user-refresh"),
    ).toBeNull();
  });

  it("keeps a refreshed vault out of storage when removal starts during the adopt", async () => {
    state.server_vault = vault_at(6, "new-identity");

    const refreshed = await fetch_refreshed_vault();

    vi.mocked(store_vault_in_memory).mockImplementationOnce(async () => {
      begin_account_write_block("user-refresh");
    });

    await expect(
      adopt_refreshed_vault(refreshed as NonNullable<typeof refreshed>),
    ).resolves.toBe(false);
    end_account_write_block("user-refresh");
    expect(
      localStorage.getItem("astermail_encrypted_vault_user-refresh"),
    ).toBeNull();
  });
});
