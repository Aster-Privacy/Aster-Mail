//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  owner: null as string | null,
  account: null as string | null,
  passphrase: null as string | null,
  get: vi.fn(),
  put: vi.fn(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () =>
    h.account ? { user: { id: h.account } } : null,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: (...args: unknown[]) => h.get(...args),
    put: (...args: unknown[]) => h.put(...args),
  },
}));

vi.mock("./memory_key_store", async (original) => ({
  ...(await original<typeof import("./memory_key_store")>()),
  get_vault_owner_id: () => h.owner,
  get_passphrase_from_memory: () => h.passphrase,
}));

vi.mock("./vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: async () => [],
}));

import {
  clear_vault_from_memory,
  get_vault_from_memory,
} from "./memory_key_store";
import { write_vault_merged } from "./vault_cas_write";

const vault = {
  identity_key: "identity",
  signed_prekey: "prekey",
  signed_prekey_private: "prekey-private",
  recovery_codes: [],
};

beforeEach(() => {
  vi.clearAllMocks();
  h.get.mockResolvedValue({ error: "offline" });
  h.passphrase = null;
  localStorage.clear();
  clear_vault_from_memory();
});

function stored_vault_names(): string[] {
  return Object.keys(localStorage).filter((name) =>
    name.startsWith("astermail_encrypted_vault_"),
  );
}

describe("write_vault_merged without a named account", () => {
  it("stops when the loaded vault belongs to another account", async () => {
    h.owner = "user-1";
    h.account = "user-2";

    const result = await write_vault_merged({
      next: vault,
      base: vault,
      passphrase: "shared-password",
    });

    expect(result).toEqual({ status: "failed", error: "account_changed" });
    expect(h.get).not.toHaveBeenCalled();
    expect(h.put).not.toHaveBeenCalled();
  });

  it("goes on when the loaded vault belongs to the current account", async () => {
    h.owner = "user-1";
    h.account = "user-1";

    await write_vault_merged({
      next: vault,
      base: vault,
      passphrase: "shared-password",
    });

    expect(h.get).toHaveBeenCalledTimes(1);
  });
});

describe("write_vault_merged for a named account", () => {
  it(
    "leaves the next account alone when it is loaded during the upload",
    { timeout: 120000 },
    async () => {
      h.owner = "user-1";
      h.account = "user-1";
      h.get.mockResolvedValue({ error: "missing", code: "NOT_FOUND" });
      h.put.mockImplementation(async () => {
        h.owner = "user-2";
        h.account = "user-2";

        return { data: { success: true } };
      });

      const result = await write_vault_merged({
        next: vault,
        base: vault,
        passphrase: "shared-password",
        user_id: "user-1",
      });

      expect(h.put).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ status: "failed", error: "account_changed" });
      expect(stored_vault_names()).toEqual([]);
      expect(get_vault_from_memory()).toBeNull();
    },
  );

  it(
    "keeps the written vault while the same account stays loaded",
    { timeout: 120000 },
    async () => {
      h.owner = "user-1";
      h.account = "user-1";
      h.get.mockResolvedValue({ error: "missing", code: "NOT_FOUND" });
      h.put.mockResolvedValue({ data: { success: true } });

      const result = await write_vault_merged({
        next: vault,
        base: vault,
        passphrase: "shared-password",
        user_id: "user-1",
      });

      expect(result.status).toBe("written");
      expect(stored_vault_names()).toHaveLength(1);
    },
  );

  it("reports an account change when another account is loaded", async () => {
    h.owner = "user-2";
    h.account = "user-2";
    h.passphrase = "other-password";

    const result = await write_vault_merged({
      next: vault,
      base: vault,
      user_id: "user-1",
    });

    expect(result).toEqual({ status: "failed", error: "account_changed" });
    expect(h.get).not.toHaveBeenCalled();
    expect(h.put).not.toHaveBeenCalled();
  });
});
