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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const owner = vi.hoisted(() => ({ id: null as string | null }));
const store_spy = vi.hoisted(() =>
  vi.fn(async (_vault: unknown, _pass: string, id?: string) => {
    owner.id = id ?? owner.id;
  }),
);

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => owner.id,
  store_vault_in_memory: store_spy,
}));

vi.mock("@/services/crypto/vault_cas_write", () => ({
  persist_local_vault: vi.fn(),
}));

import {
  begin_account_write_block,
  end_account_write_block,
  release_account_write_block,
  reset_account_write_gate,
} from "./account_write_gate";
import { begin_gated_vault_write } from "./gated_vault_write";

const USER = "6f1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d";
const OTHER = "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4e";
const VAULT = { identity_key: "identity" } as unknown as EncryptedVault;
const SEALED = { encrypted_vault: "sealed", vault_nonce: "nonce" };

describe("gated vault write", () => {
  beforeEach(() => {
    reset_account_write_gate();
    owner.id = USER;
    store_spy.mockClear();
  });

  afterEach(() => {
    reset_account_write_gate();
  });

  it("writes both copies for the vault owner", async () => {
    const write = vi.fn();
    const gate = begin_gated_vault_write(USER);

    expect(await gate.commit(VAULT, SEALED, "pass", write)).toBe(true);
    expect(write).toHaveBeenCalledWith(USER, "sealed", "nonce");
    expect(store_spy).toHaveBeenCalledWith(VAULT, "pass", USER);
  });

  it("writes nothing once a removal starts after the write began", async () => {
    const write = vi.fn();
    const gate = begin_gated_vault_write(USER);

    begin_account_write_block(USER);
    end_account_write_block(USER);
    release_account_write_block(USER);

    expect(await gate.commit(VAULT, SEALED, "pass", write)).toBe(false);
    expect(write).not.toHaveBeenCalled();
    expect(store_spy).not.toHaveBeenCalled();
  });

  it("writes nothing while the account stays blocked", async () => {
    const write = vi.fn();

    begin_account_write_block(USER);
    end_account_write_block(USER, { keep_blocked: true });

    const gate = begin_gated_vault_write(USER);

    expect(gate.persist(SEALED, write)).toBe(false);
    expect(await gate.adopt(VAULT, "pass")).toBe(false);
    expect(write).not.toHaveBeenCalled();
    expect(store_spy).not.toHaveBeenCalled();
  });

  it("writes nothing when another account owns the open vault", async () => {
    const write = vi.fn();
    const gate = begin_gated_vault_write(USER);

    owner.id = OTHER;

    expect(await gate.commit(VAULT, SEALED, "pass", write)).toBe(false);
    expect(write).not.toHaveBeenCalled();
    expect(store_spy).not.toHaveBeenCalled();
  });

  it("reports a refusal when the removal lands during the store", async () => {
    const gate = begin_gated_vault_write(USER);

    store_spy.mockImplementationOnce(async () => {
      begin_account_write_block(USER);
    });

    expect(await gate.adopt(VAULT, "pass")).toBe(false);
  });
});
