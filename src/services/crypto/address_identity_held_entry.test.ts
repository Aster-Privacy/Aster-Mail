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

import { beforeEach, describe, expect, it, vi } from "vitest";

const get = vi.fn();
const put = vi.fn();

vi.mock("../api/client", () => ({
  api_client: {
    get: (...args: unknown[]) => get(...args),
    put: (...args: unknown[]) => put(...args),
  },
}));

vi.mock("./address_identity_entry", () => ({
  address_entry_forms: (address: string) => [address],
  matches_local_address_keys: () => true,
  sign_address_entry: (_vault: unknown, address: string) => ({ address }),
  verify_address_entry: () => ({ valid: true }),
}));

vi.mock("./address_lane_keys", () => ({
  ensure_address_lane_keys: async () => undefined,
  were_address_rows_tried: () => true,
}));

vi.mock("./address_entry_owner_binding", () => ({
  sign_entry_owner: async () => "owner",
  verify_entry_owner: async () => null,
}));

const { clear_address_identity_directory_state, refresh_held_address_entry } =
  await import("./address_identity_directory");

const vault = { ratchet_identity_key: "key" } as EncryptedVault;
const PRIMARY = "moved@astermail.org";

describe("the address entry of a primary address", () => {
  beforeEach(() => {
    get.mockReset();
    put.mockReset();
    put.mockResolvedValue({ data: { success: true, active: true } });
    clear_address_identity_directory_state();
    localStorage.clear();
  });

  it("is published again when the address already has one", async () => {
    get.mockResolvedValue({
      data: { address_scoped: true, kem_identity_key: "identity" },
    });

    await refresh_held_address_entry(vault, PRIMARY);

    expect(put).toHaveBeenCalledTimes(1);
  });

  it("is not created for an address that has none", async () => {
    get.mockResolvedValue({ status: 404, code: "NOT_FOUND" });

    await refresh_held_address_entry(vault, PRIMARY);

    expect(put).not.toHaveBeenCalled();
  });
});
