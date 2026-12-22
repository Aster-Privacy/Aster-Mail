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
import type { IdentityRotationFields } from "@/services/key_rotation_service";
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  send: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  on_fetch: () => undefined as void,
  on_seal: () => undefined as void,
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/vault_cas_write")
  >()),
  fetch_latest_vault: async () => {
    h.on_fetch();

    return { kind: "missing" };
  },
}));

vi.mock("@/services/api/key_rotation", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/key_rotation")>()),
  rotate_identity_key: (...args: unknown[]) => h.send(...args),
}));

vi.mock("@/services/crypto/key_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/crypto/key_manager")>()),
  encrypt_vault: async () => {
    h.on_seal();

    return { encrypted_vault: "sealed", vault_nonce: "n" };
  },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_owner_id: () => h.vault_owner,
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account_id: async () => h.session_user,
}));

const { submit_identity_rotation } =
  await import("@/services/key_rotation_service");
const { reset_level2_state } = await import("@/services/crypto/vault_level2");

const fields: IdentityRotationFields = {
  new_identity_key: "new-identity",
  rotation_signature: "proof",
  vault_format: 2,
};
const new_vault = { identity_key: "new" } as unknown as EncryptedVault;

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("identity key rotation across an account switch", () => {
  beforeEach(() => {
    reset_level2_state();
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true } });
    h.on_fetch = () => undefined;
    h.on_seal = () => undefined;
    return_to_first_account();
  });

  it("rotates for the account that started the rotation", async () => {
    const result = await submit_identity_rotation(fields, new_vault, "pw");

    expect(result.ok).toBe(true);
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("sends nothing when the account switches during the vault lookup", async () => {
    h.on_fetch = switch_account;

    const result = await submit_identity_rotation(fields, new_vault, "pw");

    expect(result.ok).toBe(false);
    expect(h.send).not.toHaveBeenCalled();
  });

  it("sends nothing when the account switches while the vault is sealed", async () => {
    h.on_seal = switch_account;

    const stopped = await submit_identity_rotation(fields, new_vault, "pw");

    expect(stopped.ok).toBe(false);
    expect(h.send).not.toHaveBeenCalled();

    h.on_seal = () => undefined;
    return_to_first_account();

    const retried = await submit_identity_rotation(fields, new_vault, "pw");

    expect(retried.ok).toBe(true);
  });

  it("sends nothing for a vault that another account opened", async () => {
    const result = await submit_identity_rotation(
      fields,
      new_vault,
      "pw",
      undefined,
      "user-b",
    );

    expect(result.ok).toBe(false);
    expect(h.send).not.toHaveBeenCalled();
  });
});
