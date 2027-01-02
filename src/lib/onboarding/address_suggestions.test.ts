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
  address_candidates,
  alias_candidates,
  display_name_from_address,
} from "./address_suggestions";

const DOMAINS = ["astermail.org", "aster.cx"];
const full = (list: { local_part: string; domain: string }[]) =>
  list.map((item) => `${item.local_part}@${item.domain}`);

describe("address_candidates", () => {
  it("offers name forms, then another domain, then numbers", () => {
    expect(
      full(
        address_candidates("lucas", "Lucas Findley", "astermail.org", DOMAINS),
      ),
    ).toEqual([
      "lucas.findley@astermail.org",
      "lucasf@astermail.org",
      "lfindley@astermail.org",
      "lucas@aster.cx",
      "lucas1@astermail.org",
      "lucas2@astermail.org",
      "lucas3@astermail.org",
    ]);
  });

  it("never offers a dotted copy of the taken address", () => {
    expect(
      full(
        address_candidates(
          "lucasfindley",
          "Lucas Findley",
          "astermail.org",
          DOMAINS,
        ),
      ),
    ).not.toContain("lucas.findley@astermail.org");
  });

  it("drops offensive results", () => {
    expect(address_candidates("shit", "", "astermail.org", DOMAINS)).toEqual(
      [],
    );
  });
});

describe("alias_candidates", () => {
  it("builds three chips from the person's own name", () => {
    expect(alias_candidates("Lucas Findley").map((list) => list[0])).toEqual([
      "lucas.shop",
      "lucas.news",
      "lucas.signup",
    ]);
  });

  it("keeps the purpose when the first choice is taken", () => {
    expect(alias_candidates("Lucas Findley")[0]).toEqual([
      "lucas.shop",
      "lucasf.shop",
      "lucas.findley.shop",
    ]);
    expect(alias_candidates("Lucas")[1]).toEqual([
      "lucas.news",
      "my.lucas.news",
    ]);
  });

  it("returns nothing without a name", () => {
    expect(alias_candidates("  ")).toEqual([]);
  });
});

describe("display_name_from_address", () => {
  it("capitalizes the words and drops digits", () => {
    expect(display_name_from_address("lucas.findley92")).toBe("Lucas Findley");
  });
});
