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

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => true),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: vi.fn(),
    put: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  save_ratchet_state: vi.fn(),
  load_ratchet_state: vi.fn(),
  list_ratchet_conversations: vi.fn(),
  archive_ratchet_state: vi.fn(),
}));

import { load_ratchet_for_merge, type RatchetSyncKey } from "./ratchet_sync";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import { api_client } from "@/services/api/client";

const key = {} as RatchetSyncKey;

describe("load_ratchet_for_merge lookup outcome", () => {
  beforeEach(() => {
    vi.mocked(api_client.get).mockReset();
  });

  it.each([
    { error: "Service unavailable", status: 503 },
    { error: "Too many requests", status: 429 },
    { error: "Network error", code: "NETWORK_ERROR" },
    { error: "Timed out", code: "TIMEOUT_ERROR" },
  ])("reports an unsettled fetch as unavailable: %o", async (response) => {
    vi.mocked(api_client.get).mockResolvedValue(response as never);

    await expect(
      load_ratchet_for_merge(`conv-${JSON.stringify(response)}`, key),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
  });

  it("keeps a settled refusal as an ordinary failure", async () => {
    vi.mocked(api_client.get).mockResolvedValue({
      error: "Forbidden",
      status: 403,
    } as never);

    const outcome = load_ratchet_for_merge("conv-forbidden", key);

    await expect(outcome).rejects.toThrow("Forbidden");
    await expect(outcome).rejects.not.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );
  });

  it("returns null when no synced copy exists", async () => {
    vi.mocked(api_client.get).mockResolvedValue({
      error: "Not found",
      code: "NOT_FOUND",
      status: 404,
    } as never);

    await expect(
      load_ratchet_for_merge("conv-missing", key),
    ).resolves.toBeNull();
  });
});
