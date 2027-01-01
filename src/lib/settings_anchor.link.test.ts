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
import { afterEach, describe, expect, it } from "vitest";

import {
  consume_pending_settings_anchor,
  set_pending_settings_anchor,
} from "./settings_anchor";

describe("settings links with an anchor", () => {
  afterEach(() => {
    window.location.hash = "";
    sessionStorage.clear();
  });

  it("jumps to the section named in the link once", () => {
    window.location.hash = "#sec-passkeys";

    expect(consume_pending_settings_anchor()).toBe("sec-passkeys");
    expect(consume_pending_settings_anchor()).toBeNull();
  });

  it("prefers the section the app asked for", () => {
    window.location.hash = "#sec-sessions";
    set_pending_settings_anchor("sec-2fa");

    expect(consume_pending_settings_anchor()).toBe("sec-2fa");
  });

  it("ignores any other hash", () => {
    window.location.hash = "#<img>";

    expect(consume_pending_settings_anchor()).toBeNull();
  });
});
