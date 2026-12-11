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
  opens: true,
  memory: null as EncryptedVault | null,
  stored: [] as EncryptedVault[],
  requests: 0,
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: vi.fn(async () => {
      state.requests++;

      return { data: { encrypted_vault: "sealed", vault_nonce: "nonce" } };
    }),
  },
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-own-refresh" } }),
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: vi.fn(async () => {
    if (!state.opens) throw new Error("wrong secret");

    return state.server_vault;
  }),
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => "pass",
  get_vault_from_memory: () => state.memory,
  store_vault_in_memory: vi.fn(async (vault: EncryptedVault) => {
    state.stored.push(vault);
    state.memory = vault;
  }),
}));

import {
  refresh_own_keys_once,
  reset_own_key_refresh_state,
} from "./own_key_refresh";
import { pin_vault_generation } from "./vault_generation";
import { reset_vault_refresh_state } from "./vault_refresh";

function vault_at(generation: number, identity: string): EncryptedVault {
  return {
    identity_key: "id",
    vault_generation: generation,
    ratchet_identity_public: identity,
  } as unknown as EncryptedVault;
}

beforeEach(() => {
  reset_vault_refresh_state();
  reset_own_key_refresh_state();
  state.stored = [];
  state.requests = 0;
  state.opens = true;
  state.memory = vault_at(5, "current-identity");
  pin_vault_generation("user-own-refresh", state.memory);
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe("refresh_own_keys_once", () => {
  it("adopts a newer vault", async () => {
    state.server_vault = vault_at(6, "new-identity");

    expect(await refresh_own_keys_once("served-a")).toBe(true);
    expect(state.stored).toEqual([state.server_vault]);
  });

  it("shares one request between concurrent callers", async () => {
    state.server_vault = vault_at(6, "new-identity");

    expect(
      await Promise.all([
        refresh_own_keys_once("served-a"),
        refresh_own_keys_once("served-a"),
        refresh_own_keys_once("served-a"),
      ]),
    ).toEqual([true, true, true]);
    expect(state.requests).toBe(1);
    expect(state.stored).toHaveLength(1);
  });

  it("refuses an older copy of the vault and does not ask again", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    state.server_vault = vault_at(2, "old-identity");

    expect(await refresh_own_keys_once("served-a")).toBe(false);

    vi.setSystemTime(Date.now() + 60 * 60 * 1000);
    state.server_vault = vault_at(6, "new-identity");

    expect(await refresh_own_keys_once("served-a")).toBe(false);
    expect(state.requests).toBe(1);
    expect(state.stored).toHaveLength(0);
  });

  it("refuses a vault that the user's secret does not open", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    state.server_vault = vault_at(6, "new-identity");
    state.opens = false;

    expect(await refresh_own_keys_once("served-a")).toBe(false);

    vi.setSystemTime(Date.now() + 60 * 60 * 1000);

    expect(await refresh_own_keys_once("served-a")).toBe(false);
    expect(state.requests).toBe(1);
    expect(state.stored).toHaveLength(0);
  });

  it("stops asking once many different keys were served", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    state.server_vault = vault_at(2, "old-identity");

    for (let index = 0; index < 40; index++) {
      vi.setSystemTime(Date.now() + 60 * 60 * 1000);

      expect(await refresh_own_keys_once(`served-${index}`)).toBe(false);
    }

    expect(state.requests).toBe(16);
    expect(state.stored).toHaveLength(0);
  });
});
