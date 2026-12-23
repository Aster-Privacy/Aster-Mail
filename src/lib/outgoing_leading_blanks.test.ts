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
// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { prepare_outgoing_html } from "./outgoing_trailing_blanks";

const QUOTE =
  '<div class="aster_quote"><blockquote class="aster_quote_body">Earlier</blockquote></div>';

describe("leading blank lines in outgoing mail", () => {
  it("drops empty lines above the reply text", () => {
    expect(
      prepare_outgoing_html(
        `<div><br></div><div>&nbsp;</div><br><div>Hi</div><br><br>${QUOTE}`,
      ),
    ).toBe(`<div>Hi</div><br><br>${QUOTE}`);
  });

  it("drops empty lines nested inside the first block", () => {
    expect(prepare_outgoing_html("<div><br><br>Hi</div>")).toBe(
      "<div>Hi</div>",
    );
  });

  it("keeps empty lines between paragraphs", () => {
    const html = "<div>One</div><div><br></div><div><br></div><div>Two</div>";

    expect(prepare_outgoing_html(html)).toBe(html);
  });

  it("keeps a leading image", () => {
    const html = '<div><img src="cid:one"></div><div>Hi</div>';

    expect(prepare_outgoing_html(html)).toBe(html);
  });
});
