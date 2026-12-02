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

const get = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    get: (...args: unknown[]) => get(...args),
  },
}));

import {
  get_sync_format_readiness,
  reset_sync_format_readiness_cache,
} from "./sync_format_readiness";

describe("get_sync_format_readiness", () => {
  beforeEach(() => {
    get.mockReset();
    reset_sync_format_readiness_cache();
  });

  it("reports a known answer when the server replies", async () => {
    get.mockResolvedValue({
      data: { ratchet_sync_v3_ready: true, recovery_backup_v2_ready: true },
    });

    await expect(get_sync_format_readiness()).resolves.toEqual({
      ratchet_sync_bound: true,
      recovery_backup_bound: true,
      known: true,
    });
  });

  it("reports an unknown answer after a failed request and asks again later", async () => {
    get
      .mockResolvedValueOnce({ error: "unavailable", status: 503 })
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({
        data: { ratchet_sync_v3_ready: false, recovery_backup_v2_ready: true },
      });

    await expect(get_sync_format_readiness()).resolves.toMatchObject({
      recovery_backup_bound: false,
      known: false,
    });
    await expect(get_sync_format_readiness()).resolves.toMatchObject({
      known: false,
    });
    await expect(get_sync_format_readiness()).resolves.toMatchObject({
      recovery_backup_bound: true,
      known: true,
    });
    expect(get).toHaveBeenCalledTimes(3);
  });

  it("treats a server without the readiness route as known and not ready", async () => {
    get.mockResolvedValue({ error: "not found", status: 404 });

    await expect(get_sync_format_readiness()).resolves.toEqual({
      ratchet_sync_bound: false,
      recovery_backup_bound: false,
      known: true,
    });
  });
});
