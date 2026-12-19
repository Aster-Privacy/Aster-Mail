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

import {
  PARTNER_FIELD_ORDER,
  empty_partner_application,
  is_valid_partner_website,
  partner_error_for_server_code,
  validate_partner_application,
} from "./partner_application";

const COMPLETE = {
  company: "Example Reviews",
  website: "example.com",
  contact_name: "Robin Example",
  site_type: "review_site",
  audience: "10k_100k",
  commission: "30",
  promotion_plan: "A place in our yearly list of private email services.",
};

describe("partner application", () => {
  it("accepts a complete application", () => {
    expect(validate_partner_application(COMPLETE)).toEqual({});
  });

  it("reports every field that is still empty", () => {
    expect(
      Object.keys(validate_partner_application(empty_partner_application())),
    ).toEqual(PARTNER_FIELD_ORDER);
  });

  it("treats spaces as empty and counts the trimmed plan", () => {
    const errors = validate_partner_application({
      ...COMPLETE,
      company: "   ",
      promotion_plan: `short${" ".repeat(40)}`,
    });

    expect(Object.keys(errors)).toEqual(["company", "promotion_plan"]);
  });

  it.each([
    "example.com",
    "https://example.com/best-email?year=2026",
    "http://sub.example.co.uk",
    "www.beispiel-überblick.de",
    " example.com ",
  ])("accepts the website %s", (website) => {
    expect(is_valid_partner_website(website)).toBe(true);
  });

  it.each([
    "",
    "example",
    "localhost",
    "ftp://example.com",
    "javascript:alert(1)",
    "https://user:secret@example.com",
    "my site.com",
    "10.0.0.1",
    `example.com/${"a".repeat(300)}`,
  ])("rejects the website %s", (website) => {
    expect(is_valid_partner_website(website)).toBe(false);
  });

  it("maps server codes to the matching field", () => {
    expect(partner_error_for_server_code("AFFILIATE_WEBSITE_INVALID")).toEqual({
      website: "settings.partner_error_website",
    });
    expect(partner_error_for_server_code("SERVICE_UNAVAILABLE")).toBeNull();
    expect(partner_error_for_server_code(undefined)).toBeNull();
  });
});
