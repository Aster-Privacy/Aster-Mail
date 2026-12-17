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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  owner: "held" as string | null,
  vault: { identity_key: "held_identity" } as Record<string, unknown> | null,
  sets: [] as string[],
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_vault_owner_id: () => h.owner,
}));

vi.mock("./storage_write_key", () => ({
  load_storage_write_key_bytes: async () => new Uint8Array(32).fill(7),
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(async () => null),
  encrypted_set: vi.fn(async (key: string) => {
    h.sets.push(key);
  }),
  encrypted_delete: vi.fn(async () => undefined),
}));

const ITEM = {
  tag: 3,
  key: new Uint8Array(7).fill(1),
  message: new Uint8Array(7).fill(2),
};

async function load() {
  vi.resetModules();

  const gate = await import("./account_write_gate");
  const local = await import("./bootstrap_seen_local");
  const claims = await import("./opening_claims");
  const owners = await import("./decrypt_scope_owners");

  return { gate, local, claims, owners };
}

function hold_removed(gate: typeof import("./account_write_gate")): void {
  gate.begin_account_write_block("held");
  gate.end_account_write_block("held", { keep_blocked: true });
}

describe("scoped decrypt writes for a removed account", () => {
  beforeEach(() => {
    h.owner = "held";
    h.vault = { identity_key: "held_identity" };
    h.sets = [];
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("keeps the undecided store and owner record unwritten", async () => {
    const { gate, claims } = await load();

    hold_removed(gate);
    await claims.note_opening_claim("m1:dh:0", "replayed");

    expect(Object.keys(localStorage)).toEqual([]);
  });

  it("keeps the replay stash unwritten", async () => {
    const { gate, local } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);

    hold_removed(gate);
    local.stash_bootstrap_seen_items(scope, [ITEM], [9]);

    expect(Object.keys(localStorage)).toEqual([]);
  });

  it("keeps the replay secret unwritten", async () => {
    const { gate, local } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);

    hold_removed(gate);
    await local.remember_bootstrap_seen_secret(scope, {
      secret: "ab",
      generation: 1,
    });

    expect(h.sets).toEqual([]);
  });

  it("drops writes that began before the removal", async () => {
    const { gate, local } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);
    const ticket = local.decrypt_write_ticket();

    gate.begin_account_write_block("held");
    gate.end_account_write_block("held");
    local.stash_bootstrap_seen_items(scope, [ITEM], [], ticket);
    await local.remember_bootstrap_seen_secret(
      scope,
      { secret: "ab", generation: 1 },
      ticket,
    );

    expect(Object.keys(localStorage)).toEqual([]);
    expect(h.sets).toEqual([]);
  });

  it("drops the replay secret once the owner clears", async () => {
    const { gate, local } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);
    const pending = local.remember_bootstrap_seen_secret(scope, {
      secret: "ab",
      generation: 1,
    });

    gate.begin_account_write_block("held");
    h.owner = null;
    await pending;

    expect(h.sets).toEqual([]);
  });

  it("drops undecided openings once the owner clears", async () => {
    vi.stubGlobal("navigator", {
      ...navigator,
      locks: {
        request: async (_name: string, run: () => unknown) => {
          await Promise.resolve();

          return run();
        },
      },
    });

    const { gate, local, claims } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);
    const pending = claims.note_opening_claim("m1:dh:0", "replayed");

    gate.begin_account_write_block("held");
    h.owner = null;
    await pending;

    const keys = local.bootstrap_seen_scope_keys(scope as string);

    expect(localStorage.getItem(keys.undecided)).toBeNull();
  });

  it("refuses scoped writes when no owner holds the vault", async () => {
    h.owner = null;

    const { local, claims } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);

    await claims.note_opening_claim("m1:dh:0", "replayed");
    local.stash_bootstrap_seen_items(scope, [ITEM], [9]);
    await local.remember_bootstrap_seen_secret(scope, {
      secret: "ab",
      generation: 1,
    });

    expect(Object.keys(localStorage)).toEqual([]);
    expect(h.sets).toEqual([]);
  });

  it("still writes every store for an account that stays", async () => {
    const { local, claims } = await load();
    const scope = local.bootstrap_seen_scope(h.vault as never);

    await claims.note_opening_claim("m1:dh:0", "replayed");
    local.stash_bootstrap_seen_items(scope, [ITEM], [9]);
    await local.remember_bootstrap_seen_secret(scope, {
      secret: "ab",
      generation: 1,
    });

    const keys = local.bootstrap_seen_scope_keys(scope as string);

    expect(localStorage.getItem(keys.undecided)).not.toBeNull();
    expect(localStorage.getItem(keys.stash)).not.toBeNull();
    expect(
      localStorage.getItem("astermail_decrypt_scopes_held"),
    ).not.toBeNull();
    expect(h.sets).toEqual([keys.secret]);
  });
});
