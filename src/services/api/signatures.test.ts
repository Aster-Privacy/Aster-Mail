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
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ put: vi.fn(async () => ({ data: {} })) }));

vi.mock("@/services/api/client", () => ({
  api_client: { put: mocks.put },
}));
vi.mock("@/services/crypto/storage_write_key", () => ({
  get_storage_write_crypto_key: async () => ({}),
}));
vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: async () => new TextEncoder().encode("text"),
}));

import { decrypt_signature, update_signature } from "./signatures";

const row = {
  id: "s1",
  encrypted_name: "",
  name_nonce: "",
  encrypted_content: "",
  content_nonce: "",
  is_default: true,
  is_html: false,
  alias_id: null as string | null,
  placement: null,
  created_at: "",
  updated_at: "",
};

describe("signatures from either server", () => {
  it("reads the single address an older server returns", async () => {
    const signature = await decrypt_signature({ ...row, alias_id: "a1" });

    expect(signature.address_ids).toEqual(["a1"]);
    expect(signature.is_default).toBe(false);
  });

  it("keeps a default that also has addresses", async () => {
    const signature = await decrypt_signature({
      ...row,
      address_ids: ["primary", "a1"],
    });

    expect(signature.address_ids).toEqual(["primary", "a1"]);
    expect(signature.is_default).toBe(true);
  });

  it("sends no address fields unless they are given", async () => {
    await update_signature("s1", { is_html: true });

    expect(mocks.put).toHaveBeenCalledWith("/mail/v1/signatures/s1", {
      is_html: true,
    });
  });
});
