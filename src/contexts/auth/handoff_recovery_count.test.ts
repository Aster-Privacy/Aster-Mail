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

const api = vi.hoisted(() => ({
  get: vi.fn(),
  cached_user_id: null as string | null,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: api.get,
    get_cached_user_info: () =>
      api.cached_user_id ? { user_id: api.cached_user_id } : null,
  },
}));

const { fetch_handoff_recovery_count } =
  await import("./handoff_recovery_count");

const USER = "11111111-2222-4333-8444-555555555555";
const VAULT = "sealed-vault";

describe("the recovery count sent with a handed-over session", () => {
  beforeEach(() => {
    api.get.mockReset();
    api.cached_user_id = null;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("reads the count when the served vault is the handed-over one", async () => {
    api.get.mockResolvedValue({
      data: { encrypted_vault: VAULT, vault_recovered_write_count: 3 },
    });

    expect(await fetch_handoff_recovery_count(USER, VAULT)).toBe(3);
  });

  it("reports no newer recovery when the served vault differs", async () => {
    api.get.mockResolvedValue({
      data: { encrypted_vault: "another", vault_recovered_write_count: 9 },
    });

    expect(await fetch_handoff_recovery_count(USER, VAULT)).toBeUndefined();
  });

  it("reports no newer recovery for another signed-in account", async () => {
    api.cached_user_id = "66666666-7777-4888-8999-aaaaaaaaaaaa";
    api.get.mockResolvedValue({
      data: { encrypted_vault: VAULT, vault_recovered_write_count: 9 },
    });

    expect(await fetch_handoff_recovery_count(USER, VAULT)).toBeUndefined();
  });

  it("never fails sign-in when the request fails", async () => {
    api.get.mockRejectedValue(new Error("offline"));
    expect(await fetch_handoff_recovery_count(USER, VAULT)).toBeUndefined();

    api.get.mockResolvedValue({ error: "server" });
    expect(await fetch_handoff_recovery_count(USER, VAULT)).toBeUndefined();
  });

  it("stops waiting for a request that never answers", async () => {
    vi.useFakeTimers();
    api.get.mockReturnValue(new Promise(() => undefined));

    const pending = fetch_handoff_recovery_count(USER, VAULT);

    await vi.advanceTimersByTimeAsync(5_000);

    expect(await pending).toBeUndefined();
  });
});
