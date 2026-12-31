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
  is_alias_watched,
  reconcile_watched_aliases,
  set_alias_watched,
} from "./watched_aliases";

describe("set_alias_watched", () => {
  it("adds an address once and removes only that address", () => {
    const one = set_alias_watched(undefined, "Shop@example.com", true);
    const two = set_alias_watched(one, "news@example.com", true);

    expect(set_alias_watched(two, "shop@example.com", true)).toEqual([
      "shop@example.com",
      "news@example.com",
    ]);
    expect(is_alias_watched(two, "SHOP@example.com")).toBe(true);
    expect(set_alias_watched(two, "SHOP@example.com", false)).toEqual([
      "news@example.com",
    ]);
  });
});

describe("reconcile_watched_aliases", () => {
  it("keeps what two devices each switched on and off", () => {
    expect(reconcile_watched_aliases([], ["b@x.org"], ["a@x.org"])).toEqual([
      "a@x.org",
      "b@x.org",
    ]);
    expect(
      reconcile_watched_aliases(["a@x.org"], [], ["a@x.org", "c@x.org"]),
    ).toEqual(["c@x.org"]);
  });

  it("keeps saved and new addresses when the earlier list is unknown", () => {
    expect(
      reconcile_watched_aliases(undefined, ["b@x.org"], ["a@x.org"]),
    ).toEqual(["a@x.org", "b@x.org"]);
  });
});
