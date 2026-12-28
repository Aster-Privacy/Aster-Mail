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

import { stripe_locale } from "./stripe_locale";

import { set_display_locale } from "@/utils/date_format";

afterEach(() => {
  set_display_locale(undefined);
});

describe("Stripe locale", () => {
  it("uses Indonesian for Stripe Elements", () => {
    set_display_locale("id");

    expect(stripe_locale()).toBe("id");
  });

  it("uses Traditional Chinese for Stripe Elements", () => {
    set_display_locale("zh-TW");

    expect(stripe_locale()).toBe("zh-TW");
  });
});
