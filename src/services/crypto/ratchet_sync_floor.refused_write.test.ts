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
import { describe, it, expect, vi, beforeEach } from "vitest";

const vault = vi.hoisted(() => ({
  current: { ratchet_sync_floors: {} } as {
    ratchet_sync_floors: Record<string, number>;
  },
  owner: "account-a" as string | null,
  cleared: [] as ((event: { same_owner: boolean }) => void)[],
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => vault.current,
  get_vault_owner_id: () => vault.owner,
  on_vault_cleared: (callback: (event: { same_owner: boolean }) => void) => {
    vault.cleared.push(callback);

    return () => undefined;
  },
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: vi.fn(async () => {
    throw new Error("vault write refused");
  }),
}));

vi.mock("./ratchet_sync_counter", () => ({
  read_sync_counter: vi.fn(async () => 0),
  read_known_sync_counter: vi.fn(async () => 0),
  raise_sync_counter: vi.fn(async () => {
    throw new Error("local write refused");
  }),
}));

import {
  flush_vault_sync_floors,
  raise_sync_floor,
  read_known_sync_floor,
  read_sync_floor,
} from "./ratchet_sync_floor";

function clear_vault(same_owner: boolean): void {
  for (const callback of vault.cleared) callback({ same_owner });
}

describe("the sync floor when its writes are refused", () => {
  beforeEach(() => {
    vault.owner = "account-a";
  });

  it("keeps the raised floor after the vault refuses it", async () => {
    await raise_sync_floor("conv-refused", 4);
    await flush_vault_sync_floors();

    expect(await read_sync_floor("conv-refused")).toBe(4);
    expect(await read_known_sync_floor("conv-refused")).toBe(4);
  });

  it("keeps the floor across a later flush that writes nothing", async () => {
    await raise_sync_floor("conv-later", 3);
    await flush_vault_sync_floors();
    await raise_sync_floor("conv-other", 1);
    await flush_vault_sync_floors();

    expect(await read_sync_floor("conv-later")).toBe(3);
  });

  it("holds a refused floor only for the account that raised it", async () => {
    await raise_sync_floor("conv-owned", 5);
    await flush_vault_sync_floors();

    vault.owner = "account-b";

    expect(await read_sync_floor("conv-owned")).toBe(0);
    expect(await read_known_sync_floor("conv-owned")).toBe(0);

    vault.owner = "account-a";

    expect(await read_sync_floor("conv-owned")).toBe(5);
  });

  it("forgets held floors on sign-out or an account switch but not on a lock", async () => {
    await raise_sync_floor("conv-session", 6);
    await flush_vault_sync_floors();

    expect(vault.cleared.length).toBeGreaterThan(0);

    clear_vault(true);

    expect(await read_sync_floor("conv-session")).toBe(6);

    clear_vault(false);

    expect(await read_sync_floor("conv-session")).toBe(0);
    expect(await read_known_sync_floor("conv-session")).toBe(0);
  });
});
