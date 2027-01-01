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
import { beforeEach, describe, expect, it } from "vitest";

import {
  can_show_unasked_window,
  claim_unasked_window,
  reset_unasked_window,
} from "./unasked_window";

describe("unasked windows", () => {
  beforeEach(reset_unasked_window);

  it("shows one kind of window per visit", () => {
    expect(claim_unasked_window("recovery")).toBe(true);
    expect(claim_unasked_window("recovery")).toBe(true);
    expect(claim_unasked_window("new_domain")).toBe(false);
    expect(can_show_unasked_window("special_offer")).toBe(false);
  });

  it("starts over on the next visit", () => {
    claim_unasked_window("special_offer");
    reset_unasked_window();
    expect(claim_unasked_window("new_domain")).toBe(true);
  });
});
