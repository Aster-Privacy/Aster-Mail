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
import type { MigratorContext } from "../migrator";
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { describe, expect, it, vi } from "vitest";

import {
  create_ratchet_unbound_migrator,
  type RatchetUnboundDeps,
} from "./ratchet_unbound";

function context(): MigratorContext {
  return {
    user_id: "user-1",
    vault: {} as EncryptedVault,
    state: {},
    is_active: () => true,
  };
}

function deps(sessions: Record<string, boolean[]>): RatchetUnboundDeps {
  return {
    list_sessions: async () => Object.keys(sessions),
    session_bound_flags: async (id) => sessions[id],
  };
}

describe("ratchet_unbound migrator", () => {
  it("never rewrites stored sessions", async () => {
    const migrator = create_ratchet_unbound_migrator(deps({ a: [false] }));

    expect(await migrator.detect(context())).toBe(false);
    expect(await migrator.rewrap_batch(context(), 10)).toMatchObject({
      migrated: 0,
      done: true,
    });
  });

  it("counts every session that still accepts unbound headers", async () => {
    const migrator = create_ratchet_unbound_migrator(
      deps({ a: [true], b: [false], c: [true, false], d: [] }),
    );

    expect(await migrator.count(context())).toBe(2);
    expect(await migrator.verify(context())).toBe(false);
  });

  it("allows the marker once every session is bound", async () => {
    const migrator = create_ratchet_unbound_migrator(
      deps({ a: [true], b: [true, true] }),
    );

    expect(await migrator.count(context())).toBe(0);
    expect(await migrator.verify(context())).toBe(true);
  });

  it("allows the marker for an account with no sessions", async () => {
    const migrator = create_ratchet_unbound_migrator(deps({}));

    expect(await migrator.count(context())).toBe(0);
  });

  it("does not count past a session store that cannot be read", async () => {
    const migrator = create_ratchet_unbound_migrator({
      list_sessions: vi.fn(async () => {
        throw new Error("storage locked");
      }),
      session_bound_flags: vi.fn(),
    });

    await expect(migrator.count(context())).rejects.toThrow("storage locked");
  });
});
