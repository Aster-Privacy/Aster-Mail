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
  is_address_change_resumable,
  save_pending_address_change,
} from "./pending_address_change";

const pending = {
  current_address: "old@astermail.org",
  local_part: "newname",
  domain: "aster.me",
  expires_at: new Date(Date.now() + 600_000).toISOString(),
};

describe("is_address_change_resumable", () => {
  beforeEach(() => sessionStorage.clear());

  it("offers a resume only while the dialog is closed", () => {
    expect(is_address_change_resumable(pending.current_address, false)).toBe(
      false,
    );
    save_pending_address_change(pending);

    expect(is_address_change_resumable(pending.current_address, false)).toBe(
      true,
    );
    expect(is_address_change_resumable(pending.current_address, true)).toBe(
      false,
    );
    expect(is_address_change_resumable(undefined, false)).toBe(false);
  });
});
