//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { sanitize_html } from "./html_sanitizer";

const STYLE_BLOCK = "<style><!--\np.MsoNormal{margin:0in;}\n--></style>";
const PARAGRAPH = '<p class="MsoNormal">Hi team</p>';

function rendered(html: string, sandbox_mode = true): Document {
  const result = sanitize_html(html, {
    external_content_mode: "ask",
    sandbox_mode,
  });

  return new DOMParser().parseFromString(
    `<body>${result.html}</body>`,
    "text/html",
  );
}

function style_texts(doc: Document): string[] {
  return Array.from(
    doc.querySelectorAll("style"),
    (el) => el.textContent ?? "",
  );
}

describe("sender styles wrapped in comment delimiters", () => {
  it.each([
    ["no head element", `<html>${STYLE_BLOCK}<body>${PARAGRAPH}</body></html>`],
    ["a style inside the body", `<div>${STYLE_BLOCK}${PARAGRAPH}</div>`],
    [
      "a style before the content",
      `<body>${STYLE_BLOCK}<div>${PARAGRAPH}</div></body>`,
    ],
  ])("keeps the paragraph rules with %s", (_name, html) => {
    const styles = style_texts(rendered(html));

    expect(styles).toHaveLength(1);
    expect(styles[0]).toContain("p.MsoNormal{margin:0in;}");
    expect(styles[0]).not.toContain("<!--");
  });

  it("keeps a head style exactly once", () => {
    const styles = style_texts(
      rendered(
        `<html><head>${STYLE_BLOCK}</head><body>${PARAGRAPH}</body></html>`,
      ),
    );

    expect(styles).toHaveLength(1);
    expect(styles[0]).toContain("p.MsoNormal{margin:0in;}");
  });

  it("still removes a style that carries markup", () => {
    const styles = style_texts(
      rendered(`<div><style><!--\np{}</p><img src=x>\n--></style></div>`),
    );

    expect(styles).toHaveLength(0);
  });

  it("still drops sender styles outside the sandbox", () => {
    const doc = rendered(`<div>${STYLE_BLOCK}${PARAGRAPH}</div>`, false);

    expect(style_texts(doc)).toHaveLength(0);
    expect(doc.body.textContent).toContain("Hi team");
  });
});
