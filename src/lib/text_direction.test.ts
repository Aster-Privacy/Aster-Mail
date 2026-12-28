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

import {
  read_compose_editor_html,
  read_editable_quoted_html,
} from "@/lib/editable_quoted_html";
import {
  sanitize_compose_paste,
  sanitize_outgoing_html,
} from "@/lib/html_sanitizer_compose";
import { sync_list_direction } from "@/lib/text_direction";

const HEBREW = "\u05e9\u05dc\u05d5\u05dd";
const ARABIC = "\u0645\u0631\u062d\u0628\u0627";

function parse(html: string): HTMLDivElement {
  const host = document.createElement("div");

  host.innerHTML = html;

  return host;
}

function direction_of(html: string, text: string): string | null {
  const walker = document.createTreeWalker(parse(html), NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    if (walker.currentNode.textContent?.includes(text)) {
      return (
        walker.currentNode.parentElement
          ?.closest("[dir]")
          ?.getAttribute("dir") ?? null
      );
    }
  }

  return null;
}

describe("direction of each paragraph in composed mail", () => {
  it("gives each typed line its own direction", () => {
    const html = read_compose_editor_html(
      `Hello<br>${HEBREW} <b>world</b><br><br><div>${ARABIC}</div>`,
    );

    expect(direction_of(html, "Hello")).toBe("auto");
    expect(direction_of(html, HEBREW)).toBe("auto");
    expect(direction_of(html, ARABIC)).toBe("auto");
    expect(parse(html).querySelectorAll("br")).toHaveLength(1);
    expect(read_compose_editor_html(html)).toBe(html);
  });

  it("covers signatures, quotes and lists", () => {
    const html = read_compose_editor_html(
      `<div data-aster-signature="1">${ARABIC}<br>Dana</div>` +
        `<blockquote><p>${HEBREW}</p></blockquote>` +
        `<ul><li>${HEBREW}</li></ul>`,
    );
    const host = parse(html);

    expect(html.startsWith('<div data-aster-signature="1"')).toBe(true);
    expect(direction_of(html, ARABIC)).toBe("auto");
    expect(direction_of(html, "Dana")).toBe("auto");
    expect(host.querySelector("p")?.getAttribute("dir")).toBe("auto");
    expect(host.querySelector("ul")?.getAttribute("dir")).toBe("rtl");
    expect(host.querySelector("li")?.getAttribute("dir")).toBe("auto");
  });

  it("leaves left-to-right mail exactly as it was", () => {
    const html = "Hello<br><div>World</div><ul><li>One</li></ul>";

    expect(read_compose_editor_html(html)).toBe(html);
    expect(sanitize_outgoing_html(html)).toBe(html);
  });

  it("keeps a direction that the content already sets", () => {
    const html = `<div dir="ltr">${HEBREW}</div>`;

    expect(read_compose_editor_html(html)).toBe(html);
    expect(sanitize_outgoing_html(html)).toBe(html);
    expect(sanitize_compose_paste(html)).toContain('dir="ltr"');
  });

  it("sets direction in the quoted editor of a reply or forward", () => {
    const html = read_editable_quoted_html(
      parse(`<div>${HEBREW}</div><div>Hello</div>`),
    );

    expect(direction_of(html, HEBREW)).toBe("auto");
    expect(direction_of(html, "Hello")).toBe("auto");
  });

  it("sets direction on quoted content when the message is sent", () => {
    const html = sanitize_outgoing_html(
      `<div class="aster_quote"><blockquote>${ARABIC}</blockquote></div>`,
    );

    expect(direction_of(html, ARABIC)).toBe("auto");
  });

  it("turns a list back when its text changes to left to right", () => {
    const editor = parse(`<ul><li>${HEBREW}</li></ul>`);

    sync_list_direction(editor);
    expect(editor.querySelector("ul")?.getAttribute("dir")).toBe("rtl");

    editor.querySelector("li")!.textContent = "Hello";
    sync_list_direction(editor);
    expect(editor.querySelector("ul")?.hasAttribute("dir")).toBe(false);
  });
});
