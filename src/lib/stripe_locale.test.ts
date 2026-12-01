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

import { afterEach, describe, expect, it, vi } from "vitest";

import { app_locale } from "@/utils/date_format";

import { stripe_locale } from "./stripe_locale";

vi.mock("@/utils/date_format", () => ({
  app_locale: vi.fn(),
}));

const mock_app_locale = vi.mocked(app_locale);

afterEach(() => {
  mock_app_locale.mockReset();
});

describe("Stripe locale", () => {
  it("uses Indonesian for the Indonesian app locale", () => {
    mock_app_locale.mockReturnValue("id");

    expect(stripe_locale()).toBe("id");
  });

  it("normalizes a regional Indonesian app locale", () => {
    mock_app_locale.mockReturnValue("id-ID");

    expect(stripe_locale()).toBe("id");
  });
});
