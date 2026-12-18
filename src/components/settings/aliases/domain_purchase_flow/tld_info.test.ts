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

import { get_tld_info, region_name } from "./tld_info";

describe("get_tld_info", () => {
  it("classifies generic endings", () => {
    expect(get_tld_info("asterexample.com")).toEqual({
      tld: "com",
      kind: "generic",
      region: null,
    });
    expect(get_tld_info("asterexample.xyz").kind).toBe("generic");
  });

  it("flags HTTPS-only endings", () => {
    expect(get_tld_info("asterexample.app").kind).toBe("https");
    expect(get_tld_info("ASTEREXAMPLE.DEV").kind).toBe("https");
  });

  it("separates open and local country codes", () => {
    expect(get_tld_info("asterexample.io")).toEqual({
      tld: "io",
      kind: "country_open",
      region: "IO",
    });
    expect(get_tld_info("asterexample.co.uk").region).toBe("GB");
    expect(get_tld_info("asterexample.fr").kind).toBe("country_local");
  });

  it("names regions and falls back to the code", () => {
    expect(region_name("FR", "en")).toBe("France");
    expect(region_name("ZZZ", "en")).toBe("ZZZ");
  });
});
