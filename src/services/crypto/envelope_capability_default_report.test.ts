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

const post = vi.fn();

vi.mock("../api/client", () => ({
  api_client: { post: (...args: unknown[]) => post(...args) },
}));

vi.mock("./held_identity_proof", () => ({
  local_vault_marker: () => "marker",
  prove_held_identity: async () => ({
    identity_key_sha256: "identity-digest",
    vault_sha256: "vault-digest",
  }),
}));

const { report_envelope_capability_if_due } =
  await import("./envelope_capability");

describe("the report a client sends by default", () => {
  beforeEach(() => {
    localStorage.clear();
    post.mockReset();
    post.mockResolvedValue({
      data: { success: true, min_supported_marker: null },
    });
  });

  it("carries only format versions and key fingerprints", async () => {
    await report_envelope_capability_if_due("user-1", true);

    expect(post).toHaveBeenCalledTimes(1);

    const body = post.mock.calls[0][1] as Record<string, unknown>;

    expect(body).not.toHaveProperty("held_identity_key_sha256");
    expect(body).not.toHaveProperty("held_vault_sha256");
  });
});
