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

vi.mock("./ratchet_conversation", () => ({
  get_sync_encryption_key: vi.fn(),
}));

vi.mock("./ratchet_sync", async () => {
  const { RatchetLookupUnavailableError } =
    await import("./ratchet_lookup_outcome");

  return {
    confirm_server_state_for_send: vi.fn(),
    RatchetStateUnconfirmedError: class extends RatchetLookupUnavailableError {},
    RatchetStateMissingError: class extends RatchetLookupUnavailableError {},
    RatchetStateUnusableCopyError: class extends RatchetLookupUnavailableError {},
  };
});

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  archive_ratchet_state: vi.fn(),
}));

import { adopt_server_state_before_send } from "./ratchet_send_io";
import { get_sync_encryption_key } from "./ratchet_conversation";
import { confirm_server_state_for_send } from "./ratchet_sync";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import { type DoubleRatchet } from "./double_ratchet";

const fake_ratchet = {
  serialize: vi.fn(async () => ({ state: {} })),
  adopt_state: vi.fn(),
} as unknown as DoubleRatchet;

describe("adopt_server_state_before_send", () => {
  beforeEach(() => {
    vi.mocked(get_sync_encryption_key).mockResolvedValue(
      {} as Awaited<ReturnType<typeof get_sync_encryption_key>>,
    );
    vi.mocked(confirm_server_state_for_send).mockReset();
  });

  it("fails the send when the synced copy could not be fetched", async () => {
    vi.mocked(confirm_server_state_for_send).mockRejectedValue(
      new RatchetLookupUnavailableError(),
    );

    await expect(
      adopt_server_state_before_send("conv", fake_ratchet),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
  });

  it("keeps sending on the local state when the synced copy is refused", async () => {
    vi.mocked(confirm_server_state_for_send).mockRejectedValue(
      new Error("Synced ratchet state refused"),
    );

    await expect(
      adopt_server_state_before_send("conv", fake_ratchet),
    ).resolves.toBeNull();
  });

  it("keeps sending when no synced copy exists", async () => {
    vi.mocked(confirm_server_state_for_send).mockResolvedValue(null);

    await expect(
      adopt_server_state_before_send("conv", fake_ratchet),
    ).resolves.toBeNull();
  });

  it("fails the send when the synced copy cannot be merged", async () => {
    vi.mocked(confirm_server_state_for_send).mockResolvedValue({
      state: { conversation_id: "conv" },
      versioned: true,
    } as unknown as Awaited<ReturnType<typeof confirm_server_state_for_send>>);
    const ratchet = {
      serialize: vi.fn(async () => {
        throw new Error("state cannot be read");
      }),
      adopt_state: vi.fn(),
    } as unknown as DoubleRatchet;

    await expect(
      adopt_server_state_before_send("conv", ratchet),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    expect(ratchet.adopt_state).not.toHaveBeenCalled();
  });
});
