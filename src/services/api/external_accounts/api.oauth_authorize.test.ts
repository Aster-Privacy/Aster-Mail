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
import { describe, it, expect, beforeEach, vi } from "vitest";

const post_mock = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: { post: (...args: unknown[]) => post_mock(...args) },
}));
vi.mock("@/services/api/external_accounts/crypto", () => ({
  generate_account_token: async () => "account_token",
  encrypt_account_data: async () => ({
    encrypted_account_data: "data",
    account_data_nonce: "nonce",
    integrity_hash: "hash",
  }),
  decrypt_account_data: async () => null,
}));

import { start_oauth_authorize } from "@/services/api/external_accounts/api";

describe("provider sign-in request", () => {
  beforeEach(() => {
    post_mock.mockReset();
    post_mock.mockResolvedValue({ data: { authorize_url: "url" } });
  });

  it("asks the server to hold syncing until setup is saved", async () => {
    await start_oauth_authorize("microsoft", undefined, { await_setup: true });

    expect(post_mock.mock.calls[0][1]).toMatchObject({ await_setup: true });
  });

  it("sends no hold when the caller has no setup step", async () => {
    await start_oauth_authorize("microsoft", undefined, { await_setup: false });

    expect(post_mock.mock.calls[0][1]).not.toHaveProperty("await_setup");
  });
});
