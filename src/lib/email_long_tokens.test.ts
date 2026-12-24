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

import { build_email_body_css } from "./email_body_styles";
import {
  LONG_TOKEN_MARK,
  WIDE_LINES_MARK,
  mark_long_tokens,
  mark_wide_lines,
} from "./email_long_tokens";

const CHAR_WIDTH = 7;
const LONG_URL = `https://privacy.example.org/requests/5f1c2d3e?state=${"eyJhbGciOiJIUzI1NiJ9".repeat(30)}`;

function mount(html: string): HTMLElement {
  const doc = document.implementation.createHTMLDocument("");

  doc.body.innerHTML = html;
  doc.createRange = () => {
    let start = 0;
    let end = 0;

    return {
      setStart: (_node: Node, offset: number) => {
        start = offset;
      },
      setEnd: (_node: Node, offset: number) => {
        end = offset;
      },
      getBoundingClientRect: () => ({ width: (end - start) * CHAR_WIDTH }),
    } as unknown as Range;
  };

  return doc.body;
}

function marked_tags(body: HTMLElement): string[] {
  return Array.from(body.querySelectorAll(`[${LONG_TOKEN_MARK}]`)).map(
    (el) => el.tagName,
  );
}

describe("wrapping unbroken tokens wider than the reading pane", () => {
  it("marks a link whose text is a long unbroken url", () => {
    const body = mount(
      `<table width="440"><tr><td><p>Or copy and paste this link into your web browser:<br><a href="${LONG_URL}">${LONG_URL}</a></p></td></tr></table>`,
    );

    expect(mark_long_tokens(body, 400)).toBe(true);
    expect(marked_tags(body)).toEqual(["A"]);
  });

  it("marks plain text that holds a long unbroken token", () => {
    const body = mount(`<p>Your code: <span>${LONG_URL}</span></p>`);

    mark_long_tokens(body, 400);

    expect(marked_tags(body)).toEqual(["SPAN"]);
  });

  it("leaves a long word that fits the pane alone", () => {
    const body = mount(
      '<table><tr><td width="40">Price</td><td>Rechtsschutzversicherungsgesellschaften</td></tr></table>',
    );

    expect(mark_long_tokens(body, 400)).toBe(false);
    expect(marked_tags(body)).toEqual([]);
  });

  it("leaves preformatted blocks and style sheets alone", () => {
    const body = mount(
      `<style>.hero{background:url(data:image/png;base64,${"A".repeat(400)})}</style><pre><code>${LONG_URL}</code></pre>`,
    );

    expect(mark_long_tokens(body, 400)).toBe(false);
  });

  it("never marks the root, so wide tables keep their layout", () => {
    const body = mount(
      `${LONG_URL}<table width="1600"><tr><td>Hi</td></tr></table>`,
    );

    expect(mark_long_tokens(body, 400)).toBe(false);
    expect(body.hasAttribute(LONG_TOKEN_MARK)).toBe(false);
  });

  it("does nothing without a usable width", () => {
    const body = mount(`<p>${LONG_URL}</p>`);

    expect(mark_long_tokens(body, 0)).toBe(false);
  });

  it("lets marked text wrap anywhere in the email styles", () => {
    expect(build_email_body_css()).toMatch(
      new RegExp(`\\[${LONG_TOKEN_MARK}\\] \\{\\s*overflow-wrap: anywhere`),
    );
  });
});

function mount_block(html: string, scroll: number, client: number) {
  const body = mount(html);
  const block = body.firstElementChild as HTMLElement;

  Object.defineProperty(block, "scrollWidth", { value: scroll });
  Object.defineProperty(block, "clientWidth", { value: client });

  return { body, block };
}

describe("wrapping preformatted lines wider than the reading pane", () => {
  it("marks a block whose lines run past its own box", () => {
    const { body, block } = mount_block("<pre>long line</pre>", 900, 380);

    expect(mark_wide_lines(body, 400)).toBe(true);
    expect(block.hasAttribute(WIDE_LINES_MARK)).toBe(true);
    expect(mark_wide_lines(body, 400)).toBe(false);
  });

  it("marks a block that stretched its container past the pane", () => {
    const { body } = mount_block("<pre>long line</pre>", 900, 900);

    expect(mark_wide_lines(body, 400)).toBe(true);
  });

  it("marks an element styled to keep its lines unbroken", () => {
    const { body } = mount_block(
      '<div style="white-space: pre">long line</div>',
      900,
      380,
    );

    expect(mark_wide_lines(body, 400)).toBe(true);
  });

  it("leaves blocks that fit alone", () => {
    const { body } = mount_block("<pre>short</pre>", 380, 380);

    expect(mark_wide_lines(body, 400)).toBe(false);
  });

  it("leaves wide text that is not preformatted alone", () => {
    const { body } = mount_block(
      '<div style="white-space: nowrap">menu</div>',
      900,
      380,
    );

    expect(mark_wide_lines(body, 400)).toBe(false);
  });

  it("lets marked blocks wrap in the email styles", () => {
    expect(build_email_body_css()).toMatch(
      new RegExp(`\\[${WIDE_LINES_MARK}\\][^{]*\\{\\s*white-space: pre-wrap`),
    );
  });
});
