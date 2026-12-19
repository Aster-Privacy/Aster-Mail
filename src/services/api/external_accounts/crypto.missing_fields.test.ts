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
import { describe, it, expect, vi } from "vitest";

let stored_json = "";

vi.mock("@/services/crypto/storage_write_key", () => ({
  get_storage_write_crypto_key: async () => ({}) as CryptoKey,
  get_storage_write_hmac_key: async () => ({}) as CryptoKey,
  verify_with_storage_lookup_keys: async () => true,
}));
vi.mock("@/services/crypto/legacy_ios_envelope", () => ({
  decrypt_with_ios_storage_keys: async () =>
    new TextEncoder().encode(stored_json).buffer,
}));

import { decrypt_account_data } from "@/services/api/external_accounts/crypto";

describe("decrypt_account_data", () => {
  it("fills in text fields the Android app leaves out", async () => {
    stored_json = JSON.stringify({
      email: "person@gmail.com",
      created_at: "2026-12-01T00:00:00Z",
    });

    const data = await decrypt_account_data("AAAA", "AAAA");

    expect(data).toEqual({
      email: "person@gmail.com",
      display_name: "",
      label_name: "",
      label_color: "",
      created_at: "2026-12-01T00:00:00Z",
    });
  });

  it.each([
    ["null", null],
    ["a number", 42],
    ["an object", { name: "Work" }],
  ])("turns text fields stored as %s into empty text", async (_, value) => {
    stored_json = JSON.stringify({
      email: "person@gmail.com",
      display_name: value,
      label_name: value,
      label_color: value,
      created_at: "2026-12-01T00:00:00Z",
    });

    const data = await decrypt_account_data("AAAA", "AAAA");

    expect(data).toEqual({
      email: "person@gmail.com",
      display_name: "",
      label_name: "",
      label_color: "",
      created_at: "2026-12-01T00:00:00Z",
    });
  });

  it("keeps the fields when they are present", async () => {
    stored_json = JSON.stringify({
      email: "person@example.com",
      display_name: "Person",
      label_name: "Work",
      label_color: "#EF4444",
      created_at: "2026-12-01T00:00:00Z",
    });

    const data = await decrypt_account_data("AAAA", "AAAA");

    expect(data.display_name).toBe("Person");
    expect(data.label_name).toBe("Work");
    expect(data.label_color).toBe("#EF4444");
  });
});
