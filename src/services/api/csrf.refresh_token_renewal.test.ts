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

import { csrf_cookie_went_missing, set_csrf_token } from "./csrf";

function set_document_cookie(value: string): void {
  Object.defineProperty(document, "cookie", {
    configurable: true,
    get: () => value,
  });
}

describe("csrf token taken from a refresh response", () => {
  it("reports the cookie as missing once it expires before any request", () => {
    set_document_cookie("csrf_token=session-a:1000.refreshed");
    set_csrf_token("session-a:1000.refreshed");
    set_document_cookie("other=1");

    expect(csrf_cookie_went_missing()).toBe(true);
  });
});
