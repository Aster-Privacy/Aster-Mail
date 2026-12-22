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

import { is_same_body } from "./preloaded_body";

const HTML = "<p>current words</p>";

describe("is_same_body", () => {
  it("matches the body the content was made from", () => {
    expect(
      is_same_body(
        { html_content: HTML, body: "current words" },
        { html_content: HTML, body: "current words" },
      ),
    ).toBe(true);
    expect(is_same_body({ body: "text" }, { body: "text" })).toBe(true);
  });

  it("matches a copy that repeats its html as the body", () => {
    expect(
      is_same_body(
        { html_content: HTML, body: "current words" },
        { html_content: HTML, body: HTML },
      ),
    ).toBe(true);
  });

  it("refuses a repeated html when the content came from the text", () => {
    const blank = "<div></div>";

    expect(
      is_same_body(
        { html_content: blank, body: "earlier words" },
        { html_content: blank, body: blank },
      ),
    ).toBe(false);
  });

  it("refuses a body that changed in either part", () => {
    expect(
      is_same_body(
        { html_content: "<p>earlier words</p>", body: "current words" },
        { html_content: HTML, body: "current words" },
      ),
    ).toBe(false);
    expect(
      is_same_body(
        { html_content: HTML, body: "earlier words" },
        { html_content: HTML, body: "current words" },
      ),
    ).toBe(false);
    expect(is_same_body({ body: "earlier" }, { body: "current" })).toBe(false);
    expect(
      is_same_body({ html_content: HTML, body: "" }, { body: HTML }),
    ).toBe(false);
  });
});
