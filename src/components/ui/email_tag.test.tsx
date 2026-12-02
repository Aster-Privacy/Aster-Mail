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
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";

import { EmailTag, hex_to_variant } from "./email_tag";

describe("hex_to_variant", () => {
  it("renders stored blue and non-preset colors literally", () => {
    expect(hex_to_variant("#3b82f6")).toBe("custom");
    expect(hex_to_variant("#123456")).toBe("custom");
    expect(hex_to_variant("#ABC")).toBe("custom");
  });

  it("keeps the other presets on their named variant", () => {
    expect(hex_to_variant("#f97316")).toBe("orange");
    expect(hex_to_variant("#EF4444")).toBe("red");
    expect(hex_to_variant(" #ef4444 ")).toBe("red");
  });

  it("falls back to neutral without a usable color", () => {
    expect(hex_to_variant(null)).toBe("neutral");
    expect(hex_to_variant(undefined)).toBe("neutral");
    expect(hex_to_variant("not a color")).toBe("neutral");
  });
});

describe("EmailTag with a stored blue", () => {
  it("uses the literal color instead of the themed blue classes", () => {
    const html = renderToStaticMarkup(
      createElement(EmailTag, {
        label: "Blue",
        custom_color: "#3b82f6",
        variant: hex_to_variant("#3b82f6"),
      }),
    );

    expect(html).toContain("#3b82f6");
    expect(html).not.toContain("bg-blue-100");
  });
});
