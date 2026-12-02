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
import { describe, it, expect, vi, beforeEach } from "vitest";

const h = vi.hoisted(() => ({
  api_get: vi.fn(),
  api_post: vi.fn(),
  rotate: vi.fn(),
  storage: true,
}));

vi.mock("./ec_prekey_store", () => ({
  ec_one_time_storage_available: async () => h.storage,
  encrypt_ec_one_time_secret: async () => ({
    encrypted_secret: "sealed",
    secret_nonce: "nonce",
  }),
  save_ec_one_time_secret: async () => undefined,
  has_local_ec_one_time_secret: async () => false,
  delete_local_ec_one_time_secret: async () => undefined,
}));

vi.mock("./ensure_ratchet_keys", () => ({
  rotate_shared_ratchet_identity: h.rotate,
}));

vi.mock("../api/client", () => ({
  api_client: { get: h.api_get, post: h.api_post },
}));

import {
  replenish_ec_one_time_prekeys,
  reset_ec_prekey_replenishment_state,
} from "./ec_prekey_service";

function status(extra: Record<string, unknown>) {
  return {
    data: { accepted: true, available: 20, target: 20, max_upload: 20, ...extra },
  };
}

beforeEach(() => {
  h.api_get.mockReset();
  h.api_post.mockReset();
  h.rotate.mockReset();
  h.storage = true;
  h.rotate.mockResolvedValue(true);
  reset_ec_prekey_replenishment_state();
});

describe("shared identity rotation signal", () => {
  it("replaces the identity once when the server says it must rotate", async () => {
    h.api_get.mockResolvedValue(status({ identity_must_rotate: true }));

    await replenish_ec_one_time_prekeys();
    await replenish_ec_one_time_prekeys();

    expect(h.rotate).toHaveBeenCalledTimes(1);
  });

  it("does nothing when the flag is false, missing, or not a boolean", async () => {
    for (const extra of [
      { identity_must_rotate: false },
      {},
      { identity_must_rotate: "true" },
      { identity_must_rotate: 1 },
    ]) {
      h.api_get.mockResolvedValue(status(extra));
      reset_ec_prekey_replenishment_state();

      await replenish_ec_one_time_prekeys();
    }

    expect(h.rotate).not.toHaveBeenCalled();
  });

  it("does not retry in a loop when the rotation fails", async () => {
    h.api_get.mockResolvedValue(status({ identity_must_rotate: true }));
    h.rotate.mockRejectedValue(new Error("refused"));

    await expect(replenish_ec_one_time_prekeys()).resolves.toBe(0);
    await replenish_ec_one_time_prekeys();

    expect(h.rotate).toHaveBeenCalledTimes(1);
  });

  it("rotates even when the server does not accept one-time keys", async () => {
    h.api_get.mockResolvedValue({
      data: { accepted: false, identity_must_rotate: true },
    });

    await replenish_ec_one_time_prekeys();

    expect(h.rotate).toHaveBeenCalledTimes(1);
    expect(h.api_post).not.toHaveBeenCalled();
  });

  it("does not rotate when the status request fails", async () => {
    h.api_get.mockResolvedValue({ error: "unavailable" });

    await replenish_ec_one_time_prekeys();

    expect(h.rotate).not.toHaveBeenCalled();
  });

  it("rotates once when the browser cannot store one-time keys", async () => {
    h.storage = false;
    h.api_get.mockResolvedValue(status({ identity_must_rotate: true }));

    await replenish_ec_one_time_prekeys();
    await replenish_ec_one_time_prekeys();

    expect(h.rotate).toHaveBeenCalledTimes(1);
    expect(h.api_get).toHaveBeenCalledTimes(1);
    expect(h.api_post).not.toHaveBeenCalled();
  });
});
