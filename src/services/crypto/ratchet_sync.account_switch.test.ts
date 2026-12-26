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
import { describe, it, expect, vi } from "vitest";

const session = vi.hoisted(() => ({ account_id: "user-1" }));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: vi.fn(async () => session.account_id),
}));

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => true),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("./ratchet_sync_counter", () => ({
  read_sync_counter: vi.fn(async () => 0),
  read_known_sync_counter: vi.fn(async () => 0),
  raise_sync_counter: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { post: vi.fn(), put: vi.fn(), get: vi.fn(), delete: vi.fn() },
}));

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  save_ratchet_state: vi.fn(),
  load_ratchet_state: vi.fn(),
  list_ratchet_conversations: vi.fn(),
  archive_ratchet_state: vi.fn(),
}));

import { sync_ratchet_to_server } from "./ratchet_sync";

import { api_client } from "@/services/api/client";

describe("ratchet upload after an account switch", () => {
  it("uploads nothing into the account switched to mid-sync", async () => {
    vi.mocked(api_client.get).mockImplementation(async () => {
      session.account_id = "user-2";

      return { error: "not found", code: "NOT_FOUND" };
    });
    vi.mocked(api_client.post).mockResolvedValue({
      data: { state_version: 1 },
    });

    const key = await crypto.subtle.importKey(
      "raw",
      new Uint8Array(32),
      { name: "AES-GCM" },
      false,
      ["encrypt", "decrypt"],
    );
    const ratchet = {
      serialize: async () => ({ state: {} }),
      get_conversation_id: () => "conv-switch",
    } as unknown as Parameters<typeof sync_ratchet_to_server>[0];

    await expect(
      sync_ratchet_to_server(ratchet, {
        state_key: key,
        compat_key: key,
        user_id: "user-1",
      }),
    ).rejects.toThrow("different account");

    expect(api_client.post).not.toHaveBeenCalled();
    expect(api_client.put).not.toHaveBeenCalled();
  });
});
