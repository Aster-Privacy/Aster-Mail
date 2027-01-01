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
import { expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ on_onion: false }));

vi.mock("@/lib/onion_host", () => ({ is_onion_host: () => state.on_onion }));

import { flatten_nav_items, get_nav_items } from "./settings_content_helpers";

const ids = () =>
  flatten_nav_items(get_nav_items((key) => key)).map((item) => item.id);

it("lists only pages that open on the onion site", () => {
  expect(ids()).toEqual(expect.arrayContaining(["import", "referral"]));

  state.on_onion = true;

  expect(ids()).not.toContain("import");
  expect(ids()).not.toContain("referral");
  expect(ids()).toContain("bridge");
});
