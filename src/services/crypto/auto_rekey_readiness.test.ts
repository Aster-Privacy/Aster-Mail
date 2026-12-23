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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  ready: false,
  owner: "account-a",
  list_aliases: vi.fn(async () => ({ data: { aliases: [], total: 0 } })),
  vault: { identity_key: "identity", data_kek: "", legacy_keks: [{ k: "" }] },
}));

vi.mock("./memory_key_store", async (original) => ({
  ...(await original<object>()),
  get_vault_owner_id: () => h.owner,
  get_vault_from_memory: () => h.vault,
}));

vi.mock("./storage_write_key", async (original) => ({
  ...(await original<object>()),
  load_storage_write_key_bytes: async () => new Uint8Array(32).fill(7),
}));

vi.mock("@/services/api/stored_key_readiness", () => ({
  get_stored_field_readiness: async () => h.ready,
}));

vi.mock("@/services/api/aliases", () => ({ list_aliases: h.list_aliases }));

vi.mock("@/services/api/contacts", () => ({
  list_contacts: async () => ({ data: { items: [], total: 0 } }),
}));

vi.mock("@/services/api/auth", () => ({ rekey_user_data: vi.fn() }));

describe("moving older rows on unlock", () => {
  beforeEach(() => {
    vi.resetModules();
    h.list_aliases.mockClear();
    h.vault.legacy_keks = [{ k: btoa(String.fromCharCode(...new Uint8Array(32).fill(9))) }];
  });

  it("waits until every client on the account reads bound rows", async () => {
    const { auto_rekey_if_needed } = await import("./auto_rekey");

    h.ready = false;
    expect(await auto_rekey_if_needed()).toBe(false);
    expect(h.list_aliases).not.toHaveBeenCalled();

    h.ready = true;
    await auto_rekey_if_needed();
    expect(h.list_aliases).toHaveBeenCalled();
  });
});
