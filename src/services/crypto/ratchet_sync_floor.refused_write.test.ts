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
  last_owner: "account-a" as string | null,
  during_write: null as (() => void) | null,
  refuse_writes: true,
  writes: 0,
  cleared: [] as ((event: { same_owner: boolean }) => void)[],
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => vault.current,
  get_vault_owner_id: () => vault.owner,
  get_last_vault_owner_id: () => vault.last_owner,
  on_vault_cleared: (callback: (event: { same_owner: boolean }) => void) => {
    vault.cleared.push(callback);

    return () => undefined;
  },
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: vi.fn(async ({ next }: { next: Vault }) => {
    vault.writes += 1;
    const during_write = vault.during_write;

    vault.during_write = null;
    during_write?.();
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
  begin_sync_floor_removal,
  end_sync_floor_removal,
  forget_held_sync_floors,
  note_sync_floor_origin,
  raise_sync_floor,
  read_known_sync_floor,
  read_sync_floor,
} from "./ratchet_sync_floor";
import { raise_sync_counter } from "./ratchet_sync_counter";
import {
  account_write_refused,
  release_account_write_block,
  reset_account_write_gate,
} from "./account_write_gate";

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
  vault.last_owner = owner;
  vault.current = vault_for(owner);
}

describe("the sync floor when its writes are refused", () => {
  beforeEach(() => {
    forget_held_sync_floors();
    vaults.clear();
    vault.refuse_writes = true;
    vault.writes = 0;
    vault.during_write = null;
    vi.mocked(raise_sync_counter).mockClear();
    reset_account_write_gate();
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

  it("keeps a floor whose first vault write is in flight during a lock", async () => {
    await raise_sync_floor("conv-in-flight", 6);
    vault.during_write = clear_vault_like_the_app;
    await flush_vault_sync_floors();

    unlock("account-a");

    expect(await read_sync_floor("conv-in-flight")).toBe(6);
  });

  it("keeps a floor whose first vault write is in flight during an account switch", async () => {
    await raise_sync_floor("conv-switched", 5);
    vault.during_write = () => {
      clear_vault_like_the_app();
      unlock("account-b");
    };
    await flush_vault_sync_floors();

    expect(await read_sync_floor("conv-switched")).toBe(0);

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-switched")).toBe(5);
  });

  it("writes nothing when the account changes before the vault write", async () => {
    vault.refuse_writes = false;
    await raise_sync_floor("conv-before-write", 5);

    const flush = flush_vault_sync_floors();

    clear_vault_like_the_app();
    unlock("account-b");
    await flush;

    expect(vault.writes).toBe(0);
    expect(vault_for("account-b").ratchet_sync_floors).toEqual({});

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-before-write")).toBe(5);
  });

  it("keeps a floor raised while the vault is locked for the locked account", async () => {
    clear_vault_like_the_app();
    await raise_sync_floor("conv-late", 4);

    unlock("account-b");

    expect(await read_sync_floor("conv-late")).toBe(0);

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-late")).toBe(4);
  });

  it("forgets only the removed account's held floors", async () => {
    await raise_sync_floor("conv-removed", 3);
    clear_vault_like_the_app();
    unlock("account-b");
    await raise_sync_floor("conv-kept", 2);

    forget_held_sync_floors("account-a");

    expect(await read_sync_floor("conv-kept")).toBe(2);

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-removed")).toBe(0);
  });

  it("files a late reply under the account that started the sync", async () => {
    const started_by_a = note_sync_floor_origin({ user_id: "account-a" });

    clear_vault_like_the_app();
    unlock("account-b");
    await raise_sync_floor("conv-late-reply", 9, started_by_a);

    expect(await read_sync_floor("conv-late-reply")).toBe(0);
    expect(raise_sync_counter).not.toHaveBeenCalled();

    vault.refuse_writes = false;
    await flush_vault_sync_floors();

    expect(vault_for("account-b").ratchet_sync_floors["conv-late-reply"]).toBe(
      undefined,
    );

    clear_vault_like_the_app();
    unlock("account-a");

    expect(await read_sync_floor("conv-late-reply")).toBe(9);
  });

  it("drops a reply that lands after its account signed out", async () => {
    const before_sign_out = note_sync_floor_origin({ user_id: "account-a" });

    forget_held_sync_floors();
    await raise_sync_floor("conv-purged", 9, before_sign_out);

    const before_removal = note_sync_floor_origin({ user_id: "account-a" });

    forget_held_sync_floors("account-a");
    await raise_sync_floor("conv-removed-late", 4, before_removal);

    expect(await read_sync_floor("conv-purged")).toBe(0);
    expect(await read_sync_floor("conv-removed-late")).toBe(0);
    expect(raise_sync_counter).not.toHaveBeenCalled();
  });

  it("refuses floor writes for an account while it is being removed", async () => {
    vault.refuse_writes = false;
    const before_removal = note_sync_floor_origin({ user_id: "account-a" });

    begin_sync_floor_removal("account-a");
    const during_removal = note_sync_floor_origin({ user_id: "account-a" });

    await raise_sync_floor("conv-removing", 6, before_removal);
    await raise_sync_floor("conv-removing", 7, during_removal);
    await raise_sync_floor("conv-removing-plain", 3);
    await flush_vault_sync_floors();

    expect(raise_sync_counter).not.toHaveBeenCalled();
    expect(vault_for("account-a").ratchet_sync_floors["conv-removing"]).toBe(
      undefined,
    );
    expect(
      vault_for("account-a").ratchet_sync_floors["conv-removing-plain"],
    ).toBe(undefined);

    end_sync_floor_removal("account-a");
    await raise_sync_floor("conv-removing", 8, during_removal);

    expect(raise_sync_counter).not.toHaveBeenCalled();
    expect(await read_sync_floor("conv-removing")).toBe(0);

    await raise_sync_floor(
      "conv-removing",
      9,
      note_sync_floor_origin({ user_id: "account-a" }),
    );

    expect(raise_sync_counter).not.toHaveBeenCalled();

    release_account_write_block("account-a");
    await raise_sync_floor(
      "conv-removing",
      9,
      note_sync_floor_origin({ user_id: "account-a" }),
    );

    expect(raise_sync_counter).toHaveBeenCalledTimes(1);
  });

  it("keeps a removed account blocked when its vault is stored again or cleared", async () => {
    vault.refuse_writes = false;

    unlock("account-a");
    begin_sync_floor_removal("account-a");
    end_sync_floor_removal("account-a");

    for (const callback of vault.cleared) callback({ same_owner: true });
    clear_vault_like_the_app();
    unlock("account-a");
    await raise_sync_floor(
      "conv-removed-restored",
      4,
      note_sync_floor_origin({ user_id: "account-a" }),
    );
    await flush_vault_sync_floors();

    expect(account_write_refused("account-a")).toBe(true);
    expect(raise_sync_counter).not.toHaveBeenCalled();
    expect(
      vault_for("account-a").ratchet_sync_floors["conv-removed-restored"],
    ).toBe(undefined);
  });

  it("stops blocking a removed account only when it is added again", async () => {
    unlock("account-a");
    begin_sync_floor_removal("account-a");
    end_sync_floor_removal("account-a");

    expect(account_write_refused("account-a")).toBe(true);

    release_account_write_block("account-a");

    expect(account_write_refused("account-a")).toBe(false);
  });

  it("does not keep blocking an account that was added again during removal", () => {
    unlock("account-a");
    begin_sync_floor_removal("account-a");
    end_sync_floor_removal("account-a", { still_removed: false });

    expect(account_write_refused("account-a")).toBe(false);
  });

  it("hands the counter the moment the floor raise started", async () => {
    vault.refuse_writes = false;
    vi.mocked(raise_sync_counter).mockImplementationOnce(async () => undefined);

    await raise_sync_floor(
      "conv-epoch",
      5,
      note_sync_floor_origin({ user_id: "account-a" }),
    );

    const since = vi.mocked(raise_sync_counter).mock.calls[0]?.[3];

    expect(vi.mocked(raise_sync_counter).mock.calls[0]?.[4]).toBe("account-a");

    begin_sync_floor_removal("account-a");
    end_sync_floor_removal("account-a");
    clear_vault_like_the_app();

    expect(account_write_refused("account-a", since)).toBe(true);
  });
});
