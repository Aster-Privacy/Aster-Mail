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
import { beforeEach, describe, expect, it, vi } from "vitest";

import { resolve_inline_pgp_sender_keys } from "@/services/crypto/sender_verification";

const h = vi.hoisted(() => ({ lockdown: false, lookup: vi.fn() }));

vi.mock("@/services/lockdown_store", async (import_original) => ({
  ...(await import_original<typeof import("@/services/lockdown_store")>()),
  is_any_lockdown_active: () => h.lockdown,
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  discover_external_key: h.lookup,
}));

describe("sender key lookup for signed mail", () => {
  beforeEach(() => {
    h.lockdown = false;
    h.lookup.mockReset();
    h.lookup.mockResolvedValue({ data: undefined });
  });

  it("sends no lookup in Lockdown Mode", async () => {
    h.lockdown = true;

    await expect(
      resolve_inline_pgp_sender_keys("someone@example.com"),
    ).resolves.toEqual([]);
    expect(h.lookup).not.toHaveBeenCalled();
  });

  it("looks the key up otherwise", async () => {
    await resolve_inline_pgp_sender_keys("someone@example.com");

    expect(h.lookup).toHaveBeenCalledWith("someone@example.com");
  });
});
