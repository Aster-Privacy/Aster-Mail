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
  while_reading_account: null as (() => void) | null,
  cleared: [] as Array<(event: { same_owner: boolean }) => void>,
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
  get_current_account: async () => {
    const during = state.while_reading_account;

    state.while_reading_account = null;
    during?.();

    return { user: { id: state.account } };
  },
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: vi.fn(async () => state.server_vault),
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => "pass",
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () => state.memory,
  on_vault_cleared: (listener: (event: { same_owner: boolean }) => void) => {
    state.cleared.push(listener);

    return () => {};
  },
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
import { decrypt_vault } from "./key_manager";
import { api_client } from "../api/client";

function clear_loaded_vault(same_owner: boolean): void {
  state.cleared.forEach((listener) => listener({ same_owner }));
}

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
  state.while_reading_account = null;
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

  it("forgets the opened vault when the account is closed", async () => {
    state.server_vault = vault_at(6, "new-identity");
    await fetch_refreshed_vault();
    vi.mocked(api_client.get).mockClear();

    clear_loaded_vault(false);
    await fetch_refreshed_vault();

    expect(api_client.get).toHaveBeenCalledTimes(1);
  });

  it("reuses the opened vault while the same account stays loaded", async () => {
    state.server_vault = vault_at(6, "new-identity");
    const first = await fetch_refreshed_vault();

    vi.mocked(api_client.get).mockClear();
    clear_loaded_vault(true);

    expect(first).not.toBeNull();
    expect(await fetch_refreshed_vault()).toBe(first);
    expect(api_client.get).not.toHaveBeenCalled();
  });

  it("drops a vault that opens after the account was closed", async () => {
    state.server_vault = vault_at(6, "new-identity");
    vi.mocked(decrypt_vault).mockImplementationOnce(async () => {
      clear_loaded_vault(false);

      return state.server_vault as EncryptedVault;
    });

    expect(await fetch_refreshed_vault()).toBeNull();

    vi.mocked(api_client.get).mockClear();
    expect((await fetch_refreshed_vault())?.vault).toBe(state.server_vault);
    expect(api_client.get).toHaveBeenCalledTimes(1);
  });

  it("returns nothing when the account closes while it is read", async () => {
    state.server_vault = vault_at(6, "new-identity");
    await fetch_refreshed_vault();
    vi.mocked(api_client.get).mockClear();
    state.while_reading_account = () => clear_loaded_vault(false);

    await expect(fetch_refreshed_vault()).resolves.toBeNull();
    expect(api_client.get).not.toHaveBeenCalled();
  });

  it("shares one request when two callers follow an account change", async () => {
    state.server_vault = vault_at(6, "new-identity");
    await fetch_refreshed_vault();
    vi.mocked(api_client.get).mockClear();
    state.account = "user-next";

    const [first, second] = await Promise.all([
      fetch_refreshed_vault(),
      fetch_refreshed_vault(),
    ]);

    expect(first?.user_id).toBe("user-next");
    expect(second).toBe(first);
    expect(api_client.get).toHaveBeenCalledTimes(1);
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
