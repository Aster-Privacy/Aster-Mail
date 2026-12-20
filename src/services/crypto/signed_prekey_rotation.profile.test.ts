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
import type { EncryptedVault } from "./key_manager_core";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { replace_signed_prekey } from "./signed_prekey_rotation";

const state = vi.hoisted(() => ({
  owner: "first",
  epoch: 1,
  vault: null as EncryptedVault | null,
  locked: vi.fn(),
  write: vi.fn(),
  publish: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_owner_id: () => state.owner,
  get_vault_account_epoch: () => state.epoch,
  get_vault_from_memory: () => state.vault,
}));
vi.mock("./vault_write_lock", () => ({ with_vault_write_lock: state.locked }));
vi.mock("./vault_cas_write", () => ({ write_vault_merged: state.write }));
vi.mock("./ratchet_prekey_bundle", () => ({
  upload_prekey_bundle: state.publish,
}));

beforeEach(() => {
  state.owner = "first";
  state.epoch++;
  state.vault = {
    ratchet_identity_key: "identity-private",
    ratchet_identity_public: "identity-public",
    ratchet_signed_prekey: "original",
    ratchet_signed_prekey_public: "original-public",
  } as EncryptedVault;
  state.locked.mockReset().mockImplementation(async (run) => run());
  state.write.mockReset().mockImplementation(async ({ next }) => {
    state.vault = next;

    return { status: "written", vault: next };
  });
  state.publish.mockReset().mockResolvedValue(true);
});

describe("queued profile refresh", () => {
  it("uses the saved version and the original profile", async () => {
    expect(await replace_signed_prekey()).toBe(true);
    expect(state.publish).toHaveBeenCalledWith(
      state.vault,
      "first",
      expect.any(Function),
    );
    expect(state.vault?.ratchet_signed_prekey_public).not.toBe(
      "original-public",
    );
  });

  it("stops when a profile is reopened while waiting for the lock", async () => {
    state.locked.mockImplementationOnce(async (run) => {
      state.epoch += 2;

      return run();
    });
    expect(await replace_signed_prekey()).toBe(false);
    expect(state.write).not.toHaveBeenCalled();
    expect(state.publish).not.toHaveBeenCalled();
  });

  it("leaves a newer replacement in place", async () => {
    state.locked.mockImplementationOnce(async (run) => {
      state.vault = { ...state.vault!, ratchet_signed_prekey_public: "newer" };

      return run();
    });
    expect(await replace_signed_prekey()).toBe(false);
    expect(state.write).not.toHaveBeenCalled();
    expect(state.publish).not.toHaveBeenCalled();
  });

  it("stops when the profile changes after storage", async () => {
    state.write.mockImplementationOnce(async ({ next }) => {
      state.owner = "second";

      return { status: "written", vault: next };
    });
    expect(await replace_signed_prekey()).toBe(false);
    expect(state.publish).not.toHaveBeenCalled();
  });
});
