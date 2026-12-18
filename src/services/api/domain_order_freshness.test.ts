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

vi.mock("./client", () => ({ api_client: { get } }));

import { get_domain_order, list_domain_orders } from "./domains";

describe("domain order reads", () => {
  beforeEach(() => {
    get.mockReset();
    get.mockResolvedValue({ data: null });
  });

  it("reads one order from the server on every poll", async () => {
    await get_domain_order("order-1");

    expect(get).toHaveBeenCalledWith(
      "/addresses/v1/domains/purchase/orders/order-1",
      expect.objectContaining({ skip_cache: true }),
    );
  });

  it("lists orders from the server every time", async () => {
    await list_domain_orders();

    expect(get).toHaveBeenCalledWith(
      "/addresses/v1/domains/purchase/orders",
      expect.objectContaining({ skip_cache: true }),
    );
  });
});
