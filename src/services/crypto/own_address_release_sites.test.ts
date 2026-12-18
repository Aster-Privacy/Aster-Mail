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
import { describe, it, expect } from "vitest";

import ghost_desktop from "@/components/settings/ghost_aliases_section.tsx?raw";
import ghost_mobile from "@/pages/mobile/settings/ghost_aliases_section.tsx?raw";
import alias_list from "@/components/settings/aliases/alias_list.tsx?raw";

function started_before(source: string, request: string): boolean {
  const at = source.indexOf(request);

  if (at < 0) return false;

  const before = source.slice(Math.max(0, at - 400), at);

  return /begin_address_release\(\)/.test(before);
}

describe("address release start in list views", () => {
  it.each([
    ["desktop ghost list", ghost_desktop, "await expire_ghost_alias(alias_id)"],
    ["mobile ghost list", ghost_mobile, "await expire_ghost_alias(alias_id)"],
    ["bulk alias delete", alias_list, "delete_alias(id).catch("],
  ])(
    "starts the release in the %s before the request",
    (_, source, request) => {
      expect(started_before(source, request)).toBe(true);
    },
  );

  it.each([
    [
      "desktop ghost list",
      ghost_desktop,
      /release_deleted_ghost_alias\(release,/,
    ],
    [
      "mobile ghost list",
      ghost_mobile,
      /release_deleted_ghost_alias\(release,/,
    ],
    ["bulk alias delete", alias_list, /release_deleted_alias\(release, alias,/],
  ])("hands the early start to the release in the %s", (_, source, call) => {
    expect(call.test(source)).toBe(true);
  });
});
