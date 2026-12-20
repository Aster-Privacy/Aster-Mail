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

const h = vi.hoisted(() => ({
  put: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  on_sign: () => undefined as void,
}));

vi.mock("../api/client", () => ({
  api_client: { get: vi.fn(), put: (...args: unknown[]) => h.put(...args) },
}));

vi.mock("./key_manager_pgp", () => ({
  sign_ratchet_prekey_bundle: async () => "c2lnbmVk",
}));

vi.mock("./published_signing_key", () => ({
  select_published_signing_key: async () => {
    await Promise.resolve();
    h.on_sign();

    return "owner-key";
  },
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => undefined,
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => "passphrase",
  get_vault_from_memory: () => null,
  get_vault_owner_id: () => h.vault_owner,
  on_keys_ready: () => () => undefined,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.session_user,
}));

const { upload_prekey_bundle_result } = await import("./ratchet_prekey_bundle");

const vault_a = {
  identity_key: "owner-key",
  ratchet_identity_public: "aWRlbnRpdHk=",
  ratchet_signed_prekey_public: "cHJla2V5",
  ratchet_pq_identity_public: "cHE=",
} as unknown as Parameters<typeof upload_prekey_bundle_result>[0];

describe("prekey bundle publish across an account switch", () => {
  beforeEach(() => {
    h.put.mockReset();
    h.put.mockResolvedValue({ data: {} });
    h.vault_owner = "user-a";
    h.session_user = "user-a";
    h.on_sign = () => undefined;
  });

  it("publishes for the account that started the upload", async () => {
    const result = await upload_prekey_bundle_result(vault_a);

    expect(result.ok).toBe(true);
    expect(h.put).toHaveBeenCalledTimes(1);
  });

  it("sends nothing when the account switches while the upload waits", async () => {
    h.on_sign = () => {
      h.vault_owner = "user-b";
      h.session_user = "user-b";
    };

    const result = await upload_prekey_bundle_result(vault_a);

    expect(h.put).not.toHaveBeenCalled();
    expect(result.ok).toBe(false);
  });

  it("stops when another refresh finishes during signing", async () => {
    let selected = true;

    h.on_sign = () => {
      selected = false;
    };

    const result = await upload_prekey_bundle_result(
      vault_a,
      "user-a",
      () => selected,
    );

    expect(h.put).not.toHaveBeenCalled();
    expect(result.ok).toBe(false);
  });

  it("sends nothing when only the session moved to another account", async () => {
    h.on_sign = () => {
      h.session_user = "user-b";
    };

    await upload_prekey_bundle_result(vault_a);

    expect(h.put).not.toHaveBeenCalled();
  });

  it("sends nothing when the vault has no known owner", async () => {
    h.vault_owner = null;

    await upload_prekey_bundle_result(vault_a);

    expect(h.put).not.toHaveBeenCalled();
  });
});
