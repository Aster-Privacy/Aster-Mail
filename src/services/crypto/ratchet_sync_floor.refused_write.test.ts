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

type Vault = { ratchet_sync_floors: Record<string, number> };

const vault = vi.hoisted(() => ({
  current: { ratchet_sync_floors: {} } as Vault | null,
  owner: "account-a" as string | null,
  refuse_writes: true,
  writes: 0,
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
  write_vault_merged: vi.fn(async ({ next }: { next: Vault }) => {
    vault.writes += 1;
    if (vault.refuse_writes) throw new Error("vault write refused");
    vault.current = next;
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
  forget_held_sync_floors,
  raise_sync_floor,
  read_known_sync_floor,
  read_sync_floor,
} from "./ratchet_sync_floor";

const vaults = new Map<string, Vault>();

function vault_for(owner: string): Vault {
  let held = vaults.get(owner);

  if (!held) {
    held = { ratchet_sync_floors: {} };
    vaults.set(owner, held);
  }

  return held;
}

function clear_vault_like_the_app(): void {
  vault.current = null;
  vault.owner = null;
  for (const callback of vault.cleared) callback({ same_owner: false });
}

function unlock(owner: string): void {
  vault.owner = owner;
  vault.current = vault_for(owner);
}

describe("the sync floor when its writes are refused", () => {
  beforeEach(() => {
    forget_held_sync_floors();
    vaults.clear();
    vault.refuse_writes = true;
    vault.writes = 0;
    unlock("account-a");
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

  it("keeps a refused floor across a lock or a session timeout", async () => {
    await raise_sync_floor("conv-locked", 6);
    await flush_vault_sync_floors();

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-locked")).toBe(6);
    expect(await read_known_sync_floor("conv-locked")).toBe(6);
  });

  it("keeps each account's floor across an account switch", async () => {
    await raise_sync_floor("conv-owned", 5);
    await flush_vault_sync_floors();

    clear_vault_like_the_app();
    unlock("account-b");

    expect(await read_sync_floor("conv-owned")).toBe(0);
    expect(await read_known_sync_floor("conv-owned")).toBe(0);

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-owned")).toBe(5);
  });

  it("retries an unwritten floor on a flush with nothing new pending", async () => {
    await raise_sync_floor("conv-retry", 7);
    await flush_vault_sync_floors();

    expect(vault.writes).toBe(1);

    vault.refuse_writes = false;
    await flush_vault_sync_floors();

    expect(vault.writes).toBe(2);
    expect(vault.current?.ratchet_sync_floors["conv-retry"]).toBe(7);
  });

  it("forgets held floors on sign-out", async () => {
    await raise_sync_floor("conv-signed-out", 8);
    await flush_vault_sync_floors();

    forget_held_sync_floors();

    expect(await read_sync_floor("conv-signed-out")).toBe(0);
  });
});
