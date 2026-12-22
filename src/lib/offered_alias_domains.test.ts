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
  claimed_name_field,
  is_new_alias_domain,
  offered_alias_domains,
} from "./offered_alias_domains";

const BUILT_IN = ["astermail.org", "aster.cx", "astermail.me", "astermail.net"];

describe("offered alias domains", () => {
  it.each([undefined, [], ["example.com"]])(
    "keeps the current domains for %j",
    (offered) => {
      expect(offered_alias_domains(BUILT_IN, offered)).toEqual(BUILT_IN);
    },
  );

  it("never lists the new domain unless the server offers it", () => {
    expect(
      offered_alias_domains([...BUILT_IN, "aster.me"], ["astermail.org"]),
    ).not.toContain("aster.me");
  });

  it("puts the new domain first and drops an omitted standard domain", () => {
    expect(
      offered_alias_domains(BUILT_IN, ["aster.me", "astermail.org"]),
    ).toEqual(["aster.me", "astermail.org", "astermail.me", "astermail.net"]);
  });

  it("matches the new domain in any letter case and nothing similar", () => {
    expect(is_new_alias_domain(" Aster.ME ")).toBe(true);
    expect(is_new_alias_domain("mail.aster.me")).toBe(false);
    expect(is_new_alias_domain("notaster.me")).toBe(false);
    expect(claimed_name_field("sam", "aster.me")).toEqual({
      local_part: "sam",
    });
    expect(claimed_name_field("sam", "example.com")).toEqual({});
  });
});
