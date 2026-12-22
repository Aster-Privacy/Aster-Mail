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

const post = vi.hoisted(() => vi.fn());

vi.mock("../client", () => ({ api_client: { post } }));
vi.mock("./crypto", async (import_original) => {
  const actual = await import_original<typeof import("./crypto")>();

  return {
    ...actual,
    compute_alias_hash: vi.fn(async () => "alias-hash"),
    compute_routing_hash: vi.fn(async () => "routing-hash"),
    compute_legacy_routing_hash: vi.fn(async () => undefined),
    encrypt_alias_field: vi.fn(async () => ({
      encrypted: "sealed",
      nonce: "nonce",
    })),
  };
});

import { check_alias_availability, create_alias } from "./crud";

describe("name sent with an alias request", () => {
  beforeEach(() => {
    post.mockReset();
    post.mockResolvedValue({ error: "unavailable" });
  });

  it("sends the normalized name for the new domain", async () => {
    await create_alias(" Support ", "aster.me");
    await check_alias_availability(" Support ", "aster.me");

    expect(post).toHaveBeenCalledTimes(2);
    expect(post.mock.calls[0][1].local_part).toBe("support");
    expect(post.mock.calls[1][1].local_part).toBe("support");
  });

  it.each(["astermail.org", "aster.cx", "astermail.me", "astermail.net"])(
    "keeps the name private for %s",
    async (domain) => {
      await create_alias("support", domain);
      await check_alias_availability("support", domain);

      expect(post).toHaveBeenCalledTimes(2);
      expect(post.mock.calls[0][1]).not.toHaveProperty("local_part");
      expect(post.mock.calls[1][1]).not.toHaveProperty("local_part");
    },
  );
});
