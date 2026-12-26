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
import type { EncryptedVault } from "./key_manager";

import { beforeEach, describe, expect, it, vi } from "vitest";

const put = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => ({ error: "unexpected" }),
    put: (...args: unknown[]) => put(...args),
  },
}));

vi.mock("./address_identity_entry", async (original) => ({
  ...(await original<typeof import("./address_identity_entry")>()),
  sign_address_entry: (_vault: EncryptedVault, address: string) => ({
    address,
    kem_identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_signature: "signature",
  }),
}));

vi.mock("./address_entry_owner_binding", () => ({
  sign_entry_owner: async () => "owner",
  verify_entry_owner: async () => null,
}));

const { clear_address_identity_directory_state, publish_address_entries } =
  await import("./address_identity_directory");

const vault = { ratchet_identity_key: "key" } as EncryptedVault;
const ADDRESSES = ["one@example.com", "two@example.com", "three@example.com"];

describe("address publishing after a rate limit reply", () => {
  beforeEach(() => {
    put.mockReset();
    clear_address_identity_directory_state();
    localStorage.clear();
  });

  it("stops the batch and publishes again after the wait", async () => {
    vi.useFakeTimers();
    put.mockResolvedValue({
      error: "rate limited",
      status: 429,
      retry_after_secs: 60,
    });

    await publish_address_entries(vault, ADDRESSES);
    await publish_address_entries(vault, ADDRESSES);

    expect(put).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(60_001);
    put.mockResolvedValue({ data: { success: true, active: false } });
    await publish_address_entries(vault, ADDRESSES);

    expect(put).toHaveBeenCalledTimes(1 + ADDRESSES.length);
    vi.useRealTimers();
  });
});
