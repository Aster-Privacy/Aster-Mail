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
import type { RatchetKeySet } from "./key_manager_core";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import * as openpgp from "openpgp";

const state = vi.hoisted(() => ({
  server_vault: null as EncryptedVault | null,
  sealed: "sealed-1",
  opens: true,
  memory: null as EncryptedVault | null,
  passphrase: "pass" as string | null,
  stored: [] as EncryptedVault[],
  requests: 0,
  epoch: 0,
  owner: "user-own-refresh" as string | null,
  gate: null as Promise<void> | null,
  fails: false,
  on_keys_read: null as (() => void) | null,
  on_store: null as (() => void) | null,
  account: "user-own-refresh",
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: vi.fn(async () => {
      state.requests++;

      const sealed = state.sealed;

      if (state.gate) await state.gate;
      if (state.fails) return { error: "network" };

      return { data: { encrypted_vault: sealed, vault_nonce: "nonce" } };
    }),
  },
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({ user: { id: state.account } }),
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: vi.fn(async () => {
    if (!state.opens) throw new Error("wrong secret");

    return state.server_vault;
  }),
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => state.passphrase,
  get_vault_from_memory: () => state.memory,
  get_vault_account_epoch: () => state.epoch,
  is_vault_owned_by: (user_id: string) =>
    state.owner === null || state.owner === user_id,
  store_vault_in_memory: vi.fn(async (vault: EncryptedVault) => {
    state.stored.push(vault);
    state.memory = vault;
    state.on_store?.();
  }),
}));

vi.mock("./own_identity_keys", async (import_original) => {
  const actual = await import_original<typeof import("./own_identity_keys")>();

  return {
    ...actual,
    read_own_identity_keys: async (
      ...args: Parameters<typeof actual.read_own_identity_keys>
    ) => {
      const own = await actual.read_own_identity_keys(...args);

      state.on_keys_read?.();

      return own;
    },
  };
});

import {
  refresh_own_keys_once,
  reset_own_key_refresh_state,
} from "./own_key_refresh";
import { pin_vault_generation } from "./vault_generation";
import { reset_vault_refresh_state } from "./vault_refresh";

interface TestKey {
  privateKey: string;
  publicKey: string;
}

let first_key: TestKey;
let renewed_key: TestKey;
let other_key: TestKey;
let renewed_fingerprint = "";
let sealed_counter = 1;

async function make_key(date: Date): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    format: "armored",
    date,
  });
}

function vault_at(generation: number, identity: string): EncryptedVault {
  return {
    identity_key: "id",
    vault_generation: generation,
    ratchet_identity_public: identity,
  } as unknown as EncryptedVault;
}

function ratchet_set(name: string): RatchetKeySet {
  return {
    ratchet_identity_key: `${name}-secret`,
    ratchet_identity_public: `${name}-public`,
    ratchet_signed_prekey: `${name}-prekey-secret`,
    ratchet_signed_prekey_public: `${name}-prekey-public`,
  } as RatchetKeySet;
}

function own_vault(
  identity: TestKey,
  previous: TestKey[],
  extra: Partial<EncryptedVault> = {},
): EncryptedVault {
  return {
    identity_key: identity.privateKey,
    previous_keys: previous.map((key) => key.privateKey),
    vault_generation: 5,
    ...ratchet_set("live"),
    ...extra,
  } as unknown as EncryptedVault;
}

function hold(vault: EncryptedVault): void {
  state.memory = vault;
  pin_vault_generation("user-own-refresh", vault);
}

function serve(vault: EncryptedVault): void {
  sealed_counter++;
  state.sealed = `sealed-${sealed_counter}`;
  state.server_vault = vault;
}

function gate(): () => void {
  let open: () => void = () => {};

  state.gate = new Promise<void>((resolve) => {
    open = resolve;
  });

  return open;
}

beforeAll(async () => {
  first_key = await make_key(new Date("2024-01-01T00:00:00.000Z"));
  renewed_key = await make_key(new Date("2025-01-01T00:00:00.000Z"));
  other_key = await make_key(new Date("2025-06-01T00:00:00.000Z"));
  renewed_fingerprint = (
    await openpgp.readKey({ armoredKey: renewed_key.publicKey })
  )
    .getFingerprint()
    .toLowerCase();
}, 30000);

beforeEach(() => {
  reset_vault_refresh_state();
  reset_own_key_refresh_state();
  sealed_counter++;
  state.sealed = `sealed-${sealed_counter}`;
  state.stored = [];
  state.requests = 0;
  state.opens = true;
  state.passphrase = "pass";
  state.epoch = 0;
  state.owner = "user-own-refresh";
  state.gate = null;
  state.fails = false;
  state.on_keys_read = null;
  state.on_store = null;
  state.account = "user-own-refresh";
  state.memory = vault_at(5, "current-identity");
  pin_vault_generation("user-own-refresh", state.memory);
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe("an own key check cut short by a change on this device", () => {
  it("asks again when the vault in memory was replaced while own keys were compared", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    let replaced = false;

    state.on_keys_read = () => {
      if (replaced) return;
      replaced = true;
      state.memory = { ...(state.memory as EncryptedVault) };
    };

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.requests).toBe(2);
  });

  it("does not ask again when the served copy holds no newer own key", async () => {
    hold(own_vault(first_key, [renewed_key]));
    serve(own_vault(first_key, []));

    expect(await refresh_own_keys_once("served-elsewhere")).toBe(false);
    expect(await refresh_own_keys_once("served-elsewhere")).toBe(false);
    expect(state.requests).toBe(1);
  });
});

describe("an own key check across an account switch", () => {
  it("lets the next account ask on its own while the last account's request hangs", async () => {
    const open = gate();

    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const last_account = refresh_own_keys_once(renewed_fingerprint);

    await vi.waitFor(() => expect(state.requests).toBe(1));

    state.epoch++;
    state.account = "user-next";
    state.owner = "user-next";
    reset_own_key_refresh_state();
    state.gate = null;
    state.memory = own_vault(other_key, [], ratchet_set("next"));
    pin_vault_generation("user-next", state.memory);
    serve(own_vault(other_key, [renewed_key], ratchet_set("next")));

    const next_account = refresh_own_keys_once(renewed_fingerprint);

    open();

    expect(await last_account).toBe(false);
    expect(await next_account).toBe(true);
    expect(state.requests).toBe(2);
    expect(state.memory?.identity_key).toBe(other_key.privateKey);
  });

  it("does not let a request from the last account use up the next account's attempt", async () => {
    const open = gate();

    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const last_account = refresh_own_keys_once(renewed_fingerprint);

    await vi.waitFor(() => expect(state.requests).toBe(1));

    state.epoch++;
    state.account = "user-next";
    state.owner = "user-next";
    state.memory = own_vault(other_key, [], ratchet_set("next"));
    pin_vault_generation("user-next", state.memory);
    open();

    expect(await last_account).toBe(false);

    serve(own_vault(other_key, [renewed_key], ratchet_set("next")));
    state.gate = null;

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.requests).toBe(2);
  });
});
