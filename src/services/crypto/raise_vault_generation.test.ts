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
import type { EncryptedVault } from "./key_manager_core";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  owner: "user-raise" as string | null,
  vault: null as unknown,
  write: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  is_vault_owned_by: (user_id: string) => h.owner === user_id,
}));

vi.mock("./vault_cas_write", () => ({ write_vault_merged: h.write }));

import { raise_vault_generation } from "./raise_vault_generation";
import {
  pin_vault_generation,
  read_vault_generation_pin,
} from "./vault_generation";

const USER_ID = "user-raise";

function vault_at(vault_generation: number): EncryptedVault {
  return {
    identity_key: "identity",
    previous_keys: [],
    vault_generation,
  } as unknown as EncryptedVault;
}

function open_vault(generation: number): void {
  h.vault = vault_at(generation);
  pin_vault_generation(USER_ID, vault_at(generation));
}

beforeEach(() => {
  localStorage.clear();
  h.owner = USER_ID;
  h.write.mockReset();
  h.write.mockImplementation(async ({ next }: { next: EncryptedVault }) => {
    const vault = vault_at(read_vault_generation_pin(USER_ID) + 1);

    h.vault = { ...next, ...vault };
    pin_vault_generation(USER_ID, vault);

    return { status: "written", vault };
  });
});

describe("raise_vault_generation", () => {
  it("saves an accepted vault once with a higher number", async () => {
    open_vault(9);
    open_vault(6);

    expect(await raise_vault_generation(USER_ID)).toBe(true);
    expect(await raise_vault_generation(USER_ID)).toBe(false);
    expect(h.write).toHaveBeenCalledTimes(1);
    expect(h.write.mock.calls[0][0].user_id).toBe(USER_ID);
    expect(read_vault_generation_pin(USER_ID)).toBe(10);
  });

  it("saves nothing when the number is current", async () => {
    open_vault(9);

    expect(await raise_vault_generation(USER_ID)).toBe(false);
    expect(h.write).not.toHaveBeenCalled();
  });

  it("saves nothing for another account", async () => {
    open_vault(9);
    open_vault(6);
    h.owner = "someone-else";

    expect(await raise_vault_generation(USER_ID)).toBe(false);
    expect(h.write).not.toHaveBeenCalled();
  });

  it("tries again after a failed save and keeps the saved number", async () => {
    open_vault(9);
    open_vault(6);
    h.write.mockResolvedValueOnce({ status: "failed", error: "unavailable" });

    expect(await raise_vault_generation(USER_ID)).toBe(false);
    expect(read_vault_generation_pin(USER_ID)).toBe(9);
    expect(await raise_vault_generation(USER_ID)).toBe(true);
  });
});
