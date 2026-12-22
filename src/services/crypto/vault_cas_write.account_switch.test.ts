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
}));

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
});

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
