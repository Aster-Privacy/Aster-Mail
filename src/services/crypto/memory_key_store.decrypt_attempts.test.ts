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
import { describe, it, expect, beforeEach, vi } from "vitest";

const forget_decrypt_attempts = vi.hoisted(() => vi.fn());

vi.mock("./account_key_loader", () => ({
  load_account_keys_for_session: vi.fn().mockResolvedValue(0),
}));

vi.mock("@/services/crypto/decrypt_readiness", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/decrypt_readiness")
  >()),
  forget_decrypt_attempts,
}));

import { clear_vault_from_memory } from "./memory_key_store";

describe("decrypt attempt counts across vault clears", () => {
  beforeEach(() => {
    forget_decrypt_attempts.mockClear();
  });

  it("keeps attempt counts when the same owner's vault is refreshed", () => {
    clear_vault_from_memory({ keep_account_keys: true });

    expect(forget_decrypt_attempts).not.toHaveBeenCalled();
  });

  it("forgets attempt counts on sign-out", () => {
    clear_vault_from_memory();

    expect(forget_decrypt_attempts).toHaveBeenCalledTimes(1);
  });
});
