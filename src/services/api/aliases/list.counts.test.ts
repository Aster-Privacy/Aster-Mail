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

const get = vi.hoisted(() => vi.fn());

vi.mock("../client", () => ({ api_client: { get } }));

import { get_alias_counts } from "./list";

describe("get_alias_counts", () => {
  beforeEach(() => get.mockReset());

  it("passes on the domains offered to the account", async () => {
    get.mockResolvedValue({
      data: {
        current_count: 2,
        max_aliases: -1,
        can_create: true,
        offered_domains: ["aster.me", "astermail.org"],
      },
    });

    expect((await get_alias_counts()).data).toEqual({
      count: 2,
      max: -1,
      can_create: true,
      offered_domains: ["aster.me", "astermail.org"],
    });
  });

  it("leaves the domains out when the server sends none", async () => {
    get.mockResolvedValue({ data: { count: 1, max: 5, can_create: true } });

    expect((await get_alias_counts()).data).toEqual({
      count: 1,
      max: 5,
      can_create: true,
    });
  });
});
