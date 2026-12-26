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

import { visible_quote_html } from "@/lib/visible_quote";

function text_of(html: string): string {
  return (
    new DOMParser().parseFromString(visible_quote_html(html), "text/html").body
      .textContent ?? ""
  );
}

describe("visible_quote_html", () => {
  it("keeps readable text and simple structure", () => {
    const { body } = new DOMParser().parseFromString(
      visible_quote_html("<p>Hello <b>Sam</b></p><ul><li>one</li></ul>"),
      "text/html",
    );

    expect(body.querySelector("p")?.textContent).toBe("Hello Sam");
    expect(body.querySelector("p b")?.textContent).toBe("Sam");
    expect(body.querySelector("ul li")?.textContent).toBe("one");
  });

  it.each([
    ["display", '<div style="display:none">tucked</div>'],
    ["visibility", '<div style="visibility:hidden">tucked</div>'],
    ["opacity", '<div style="opacity:0">tucked</div>'],
    ["font size", '<div style="font-size:0">tucked</div>'],
    ["color", '<div style="color:#ffffff">tucked</div>'],
    ["position", '<div style="position:absolute;left:-9999px">tucked</div>'],
    ["size", '<div style="height:0;overflow:hidden">tucked</div>'],
    ["attribute", "<div hidden>tucked</div>"],
  ])("leaves out text that is not shown because of its %s", (_name, html) => {
    const text = text_of(`<p>seen</p>${html}`);

    expect(text).toContain("seen");
    expect(text).not.toContain("tucked");
  });

  it("keeps nothing that loads from elsewhere", () => {
    const html = visible_quote_html(
      '<p style="background:url(https://example.com/a)">seen</p><img alt="Chart" src="https://example.com/b.png">',
    );

    expect(html).toContain("Chart");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("example.com");
  });

  it("shows where a link goes when its text differs", () => {
    expect(text_of('<a href="https://example.com/x">report</a>')).toContain(
      "report (https://example.com/x)",
    );
  });
});
