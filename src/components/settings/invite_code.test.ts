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

import { extract_invite_code } from "@/components/settings/invite_code";

describe("extract_invite_code", () => {
  it("accepts a code in any case", () => {
    expect(extract_invite_code("ab3k9qzt")).toBe("AB3K9QZT");
  });

  it("strips spaces and dashes", () => {
    expect(extract_invite_code(" AB3K-9QZT ")).toBe("AB3K9QZT");
  });

  it("reads the code from an invite link", () => {
    expect(
      extract_invite_code("https://astermail.org/invite/AB3K9QZT?x=1"),
    ).toBe("AB3K9QZT");
  });

  it("reads the code from a ref parameter", () => {
    expect(extract_invite_code("https://astermail.org/?ref=ab3k9qzt")).toBe(
      "AB3K9QZT",
    );
  });

  it("rejects empty and too short input", () => {
    expect(extract_invite_code("")).toBeNull();
    expect(extract_invite_code("ab")).toBeNull();
  });

  it("rejects input longer than a code", () => {
    expect(extract_invite_code("A".repeat(17))).toBeNull();
  });
});
