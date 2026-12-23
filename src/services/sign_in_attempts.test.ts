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
import { describe, expect, it } from "vitest";

import {
  create_sign_in_group,
  is_rate_limited_answer,
  order_sign_in_domains,
} from "@/services/sign_in_attempts";

const domains = ["aster.me", "astermail.org", "aster.cx"] as const;

describe("order_sign_in_domains", () => {
  it("keeps the order when no address is known", () => {
    expect(order_sign_in_domains("alice", domains, [])).toEqual(domains);
    expect(order_sign_in_domains("alice", domains, ["bob@aster.cx"])).toEqual(
      domains,
    );
  });

  it("moves a known address first and keeps every domain", () => {
    expect(
      order_sign_in_domains("al.ice", domains, ["alice@aster.cx"]),
    ).toEqual(["aster.cx", "aster.me", "astermail.org"]);
  });

  it("follows the order of several known addresses", () => {
    expect(
      order_sign_in_domains("alice", domains, [
        "alice@aster.cx",
        "alice@astermail.org",
      ]),
    ).toEqual(["aster.cx", "astermail.org", "aster.me"]);
  });
});

describe("create_sign_in_group", () => {
  it("makes a new value each time for several addresses", () => {
    const first = create_sign_in_group(2);

    expect(first).toMatch(/^[0-9a-f-]{36}$/);
    expect(create_sign_in_group(2)).not.toBe(first);
  });

  it("makes none for one address", () => {
    expect(create_sign_in_group(1)).toBeUndefined();
  });
});

describe("is_rate_limited_answer", () => {
  it("recognizes the code or the status", () => {
    expect(is_rate_limited_answer({ code: "RATE_LIMIT_EXCEEDED" })).toBe(true);
    expect(is_rate_limited_answer({ status: 429 })).toBe(true);
  });

  it("leaves other answers alone", () => {
    expect(
      is_rate_limited_answer({
        status: 401,
        server_code: "INVALID_CREDENTIALS",
      }),
    ).toBe(false);
    expect(is_rate_limited_answer({ code: "NETWORK_ERROR" })).toBe(false);
    expect(
      is_rate_limited_answer({ status: 429, server_code: "GUARD_PAUSED" }),
    ).toBe(false);
  });
});
