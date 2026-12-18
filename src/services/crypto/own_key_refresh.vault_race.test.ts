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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { beforeAll, beforeEach, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  user: "",
  answer: null as unknown,
  while_keys_are_read: null as null | (() => Promise<void>),
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_current_account: async () => ({ user: { id: h.user } }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ data: h.answer })),
  },
}));

vi.mock("@/services/crypto/own_identity_keys", async (import_original) => {
  const real =
    await import_original<
      typeof import("@/services/crypto/own_identity_keys")
    >();

  return {
    ...real,
    read_own_identity_keys: async (
      vault: Parameters<typeof real.read_own_identity_keys>[0],
    ) => {
      const answer = await real.read_own_identity_keys(vault);
      const pending = h.while_keys_are_read;

      h.while_keys_are_read = null;
      if (pending) await pending();

      return answer;
    },
  };
});

import { encrypt_vault } from "@/services/crypto/key_manager";
import {
  get_vault_from_memory,
  store_vault_in_memory,
} from "@/services/crypto/memory_key_store";
import {
  refresh_own_keys_once,
  reset_own_key_refresh_state,
} from "@/services/crypto/own_key_refresh";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";

const PASSPHRASE = "test passphrase";

let first_key = "";
let renewed_key = "";
let run = 0;

async function make_key(date: string): Promise<string> {
  return (
    await openpgp.generateKey({
      type: "ecc",
      curve: "curve25519Legacy",
      userIDs: [{ email: "owner@astermail.org" }],
      format: "armored",
      date: new Date(date),
    })
  ).privateKey;
}

function make_vault(
  previous: string[],
  generation: number,
  codes: string[],
): EncryptedVault {
  return {
    identity_key: first_key,
    previous_keys: previous,
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: codes,
    vault_generation: generation,
    vault_generation_ready: true,
    ratchet_identity_public: "ratchet",
  } as unknown as EncryptedVault;
}

async function serve(vault: EncryptedVault): Promise<void> {
  const sealed = await encrypt_vault(vault, PASSPHRASE);

  h.answer = {
    encrypted_vault: sealed.encrypted_vault,
    vault_nonce: sealed.vault_nonce,
  };
}

beforeAll(async () => {
  first_key = await make_key("2024-01-01T00:00:00Z");
  renewed_key = await make_key("2025-01-01T00:00:00Z");
}, 60000);

beforeEach(() => {
  run++;
  h.user = `user-${run}`;
  h.while_keys_are_read = null;
  localStorage.clear();
  reset_vault_refresh_state();
  reset_own_key_refresh_state();
});

it("stores a served vault that adds an own key", async () => {
  await store_vault_in_memory(make_vault([], 4, ["first"]), PASSPHRASE, h.user);
  await serve(make_vault([renewed_key], 5, ["first"]));

  expect(await refresh_own_keys_once("served")).toBe(true);
  expect(get_vault_from_memory()?.vault_generation).toBe(5);
}, 60000);

it("keeps a vault stored while the own keys are compared", async () => {
  await store_vault_in_memory(make_vault([], 4, ["first"]), PASSPHRASE, h.user);
  await serve(make_vault([renewed_key], 5, ["first"]));
  h.while_keys_are_read = () =>
    store_vault_in_memory(
      make_vault([renewed_key], 6, ["second"]),
      PASSPHRASE,
      h.user,
    );

  expect(await refresh_own_keys_once("served")).toBe(false);
  expect(get_vault_from_memory()?.vault_generation).toBe(6);
  expect(get_vault_from_memory()?.recovery_codes).toEqual(["second"]);
}, 60000);
