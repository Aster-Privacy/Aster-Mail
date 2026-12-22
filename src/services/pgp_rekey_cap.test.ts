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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { describe, it, expect, vi, beforeEach } from "vitest";

const update_vault = vi.fn();
const republish_pgp_key = vi.fn();

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/api/key_rotation", () => ({
  update_vault: (...args: unknown[]) => update_vault(...args),
  republish_pgp_key: (...args: unknown[]) => republish_pgp_key(...args),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-1" } }),
}));

import { build_pgp_rekey, perform_pgp_rekey } from "./pgp_rekey_service";

import { MAX_PREVIOUS_KEYS } from "@/services/crypto/identity_key_materials";

const password = "correct horse battery staple";

function vault_with_previous(count: number): EncryptedVault {
  return {
    identity_key: "IDENTITY",
    previous_keys: Array.from({ length: count }, (_, i) => `PRIOR_${i}`),
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
  };
}

describe("previous key cap on rekey", () => {
  beforeEach(() => {
    update_vault.mockReset();
    republish_pgp_key.mockReset();
  });

  it("keeps every old key on the 33rd and later rekeys", async () => {
    let vault = vault_with_previous(32);
    const seeded = [...(vault.previous_keys ?? [])];
    const generated: string[] = [];

    for (let round = 0; round < 4; round++) {
      const { new_vault } = await build_pgp_rekey(
        vault,
        password,
        "user@example.com",
        "User",
      );

      generated.unshift(new_vault.previous_keys![0]);
      vault = { ...new_vault, pending_rekey_fingerprint: undefined };
    }

    expect(vault.previous_keys).toHaveLength(36);
    expect(vault.previous_keys).toEqual([...generated, ...seeded]);
  });

  it("refuses a rekey at the cap and leaves the vault untouched", async () => {
    const vault = vault_with_previous(MAX_PREVIOUS_KEYS);
    const before = structuredClone(vault);

    const result = await perform_pgp_rekey(
      vault,
      password,
      "user@example.com",
      "User",
    );

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/maximum number of decryption keys/);
    expect(result.new_vault).toBeUndefined();
    expect(update_vault).not.toHaveBeenCalled();
    expect(republish_pgp_key).not.toHaveBeenCalled();
    expect(vault).toEqual(before);
  });
});
