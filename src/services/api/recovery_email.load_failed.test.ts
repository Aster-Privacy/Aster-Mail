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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { api_client } from "./client";
import { clear_recovery_email_cache, get_recovery_email } from "./recovery_email";

const vault = { identity_key: "identity" } as unknown as EncryptedVault;

describe("get_recovery_email load failures", () => {
  beforeEach(() => clear_recovery_email_cache());

  afterEach(() => {
    vi.restoreAllMocks();
    clear_recovery_email_cache();
  });

  it("reports an error response as a failed load", async () => {
    vi.spyOn(api_client, "get").mockResolvedValue({
      error: "unavailable",
      code: "SERVER_ERROR",
    } as never);

    expect((await get_recovery_email(vault)).load_failed).toBe(true);
  });

  it("reports a thrown request as a failed load", async () => {
    vi.spyOn(api_client, "get").mockRejectedValue(new Error("offline"));

    expect((await get_recovery_email(vault)).load_failed).toBe(true);
  });

  it("does not report a missing recovery email as a failed load", async () => {
    vi.spyOn(api_client, "get").mockResolvedValue({
      data: {
        encrypted_email: null,
        email_nonce: null,
        verified: null,
        has_server_enc: false,
        exists: false,
      },
    } as never);

    const result = await get_recovery_email(vault);

    expect(result.load_failed).toBeFalsy();
    expect(result.data.exists).toBe(false);
  });
});
