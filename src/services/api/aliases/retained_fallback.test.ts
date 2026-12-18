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
import type { EmailAlias } from "./types";

import { describe, expect, it, vi } from "vitest";

import { decrypt_alias } from "./crypto";

vi.mock("@/services/crypto/storage_write_key", () => ({
  get_storage_write_crypto_key: async () => null,
  load_storage_write_key_bytes: async () => null,
}));

function listed_alias(overrides: Partial<EmailAlias>): EmailAlias {
  return {
    id: "alias-1",
    encrypted_local_part: "AAAA",
    local_part_nonce: "AAAA",
    alias_address_hash: "hash",
    domain: "astermail.org",
    is_enabled: true,
    is_random: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

describe("decrypt_alias when the local part cannot be decrypted", () => {
  it("marks a retained primary local part as supplied by the server", async () => {
    const decrypted = await decrypt_alias(
      listed_alias({ is_retained_primary: true, retained_local_part: "old" }),
    );

    expect(decrypted.full_address).toBe("old@astermail.org");
    expect(decrypted.decryption_failed).toBe(false);
    expect(decrypted.local_part_from_server).toBe(true);
  });

  it("does not mark a row with no local part", async () => {
    const decrypted = await decrypt_alias(listed_alias({}));

    expect(decrypted.decryption_failed).toBe(true);
    expect(decrypted.local_part_from_server).toBeFalsy();
  });
});
