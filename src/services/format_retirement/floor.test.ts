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
import { afterEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  owner: "user-1" as string | null,
  writes: [] as unknown[],
  status: "written",
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_password_v1_storage_kek_id: vi.fn(),
  get_vault_from_memory: () => ({ identity_key: "k" }),
  get_vault_owner_id: () => h.owner,
  has_vault_in_memory_for: (user_id: string) => user_id === h.owner,
}));

vi.mock("@/services/crypto/vault_cas_write", () => ({
  fetch_latest_vault: vi.fn(),
  vault_passphrase: vi.fn(),
  write_vault_merged: vi.fn(async (request: { next: unknown }) => {
    h.writes.push(request.next);

    return { status: h.status };
  }),
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock_bounded: (task: () => Promise<boolean>) => task(),
}));

import { reset_format_retirements } from "./record";

import { record_format_floor } from "./index";

afterEach(() => {
  h.owner = "user-1";
  h.writes = [];
  h.status = "written";
  reset_format_retirements();
});

describe("record_format_floor", () => {
  it("writes the floor into the vault record", async () => {
    expect(await record_format_floor("inbound_pq_floor")).toBe(true);
    expect(h.writes).toEqual([
      expect.objectContaining({
        format_retirements: {
          v: 1,
          classes: { inbound_pq_floor: { v: 1, at: expect.any(String) } },
        },
      }),
    ]);
  });

  it("writes nothing while the vault is locked", async () => {
    h.owner = null;

    expect(await record_format_floor("inbound_pq_floor")).toBe(false);
    expect(h.writes).toEqual([]);
  });

  it("writes once when two envelopes open at the same time", async () => {
    const results = await Promise.all([
      record_format_floor("inbound_pq_floor"),
      record_format_floor("inbound_pq_floor"),
    ]);

    expect(results.filter(Boolean)).toHaveLength(1);
    expect(h.writes).toHaveLength(1);
  });

  it("reports a failed write so a later envelope tries again", async () => {
    h.status = "conflict";

    expect(await record_format_floor("inbound_pq_floor")).toBe(false);
    h.status = "written";
    expect(await record_format_floor("inbound_pq_floor")).toBe(true);
  });
});
