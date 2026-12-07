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
import { beforeEach, describe, expect, it, vi } from "vitest";

const put = vi.fn();
let signed_keys_required = false;

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("../api/client", () => ({
  api_client: { get: vi.fn(), put: (...args: unknown[]) => put(...args) },
}));

vi.mock("./crypto_enforcement_policy", async (import_original) => ({
  ...(await import_original<typeof import("./crypto_enforcement_policy")>()),
  is_signed_ratchet_keys_required: () => signed_keys_required,
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => undefined,
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => null,
  get_vault_from_memory: () => null,
  on_keys_ready: () => () => undefined,
}));

const { upload_prekey_bundle_result } = await import("./ratchet_prekey_bundle");

const vault = {
  ratchet_identity_public: "aWRlbnRpdHk=",
  ratchet_signed_prekey_public: "cHJla2V5",
} as unknown as Parameters<typeof upload_prekey_bundle_result>[0];

describe("prekey bundle publish without an owner key", () => {
  beforeEach(() => {
    put.mockReset();
    put.mockResolvedValue({ data: {} });
    signed_keys_required = false;
  });

  it("keeps publishing the hash format while signed keys are not required", async () => {
    const result = await upload_prekey_bundle_result(vault);

    expect(result.ok).toBe(true);
    expect(put).toHaveBeenCalledTimes(1);
    expect(typeof put.mock.calls[0][1].signed_prekey_signature).toBe("string");
  });

  it("publishes nothing when signed keys are required", async () => {
    signed_keys_required = true;

    const result = await upload_prekey_bundle_result(vault);

    expect(put).not.toHaveBeenCalled();
    expect(result).toEqual({ ok: false, code: "unsigned_refused" });
  });
});
