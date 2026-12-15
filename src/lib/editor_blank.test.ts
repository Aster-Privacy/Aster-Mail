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

import { clear_editor_when_blank } from "@/lib/editor_blank";

function editor_with(html: string): HTMLElement {
  const el = document.createElement("div");

  el.setAttribute("contenteditable", "true");
  el.innerHTML = html;
  document.body.appendChild(el);

  return el;
}

describe("clear_editor_when_blank", () => {
  it.each(["<br>", "<div><br></div>", "<p><br></p>", "<br/>"])(
    "empties an editor left holding %s after the text is deleted",
    (html) => {
      const el = editor_with(html);

      clear_editor_when_blank(el);

      expect(el.innerHTML).toBe("");
      expect(el.matches(":empty")).toBe(true);
    },
  );

  it.each([
    "hello<br>",
    "<div>hello</div>",
    "<div><br></div><div><br></div>",
    '<img src="data:image/png;base64,AA==">',
    "<div><img src=\"data:image/png;base64,AA==\"><br></div>",
  ])("keeps the content %s", (html) => {
    const el = editor_with(html);

    clear_editor_when_blank(el);

    expect(el.innerHTML).toBe(html);
  });

  it("ignores a missing editor", () => {
    expect(() => clear_editor_when_blank(null)).not.toThrow();
  });
});
