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

import { has_editor_content } from "./helpers";

function find_inner_html_owner(): object {
  let proto: object | null = HTMLDivElement.prototype;

  while (proto && !Object.prototype.hasOwnProperty.call(proto, "innerHTML")) {
    proto = Object.getPrototypeOf(proto);
  }

  if (!proto) throw new Error("innerHTML accessor not found");

  return proto;
}

function record_live_document_parses(run: () => void): string[] {
  const owner = find_inner_html_owner();
  const original = Object.getOwnPropertyDescriptor(owner, "innerHTML")!;
  const live_parses: string[] = [];

  Object.defineProperty(owner, "innerHTML", {
    ...original,
    set(this: Element, value: string) {
      if (this.ownerDocument === document && value) live_parses.push(value);
      original.set!.call(this, value);
    },
  });

  try {
    run();
  } finally {
    Object.defineProperty(owner, "innerHTML", original);
  }

  return live_parses;
}

describe("has_editor_content", () => {
  it("detects text, images, rules and tables", () => {
    expect(has_editor_content("<p>Best regards</p>")).toBe(true);
    expect(has_editor_content('<img src="data:image/png;base64,AA==">')).toBe(
      true,
    );
    expect(has_editor_content("<hr>")).toBe(true);
    expect(has_editor_content("<table><tr><td></td></tr></table>")).toBe(true);
  });

  it("treats empty markup as no content", () => {
    expect(has_editor_content("")).toBe(false);
    expect(has_editor_content("<div><br></div>")).toBe(false);
    expect(has_editor_content("<p>\u200b \u200b</p>")).toBe(false);
  });

  it("never parses signature markup into the live document", () => {
    const markup =
      '<img src="https://example.invalid/x.png" onerror="window.__sig_hit=1" onload="window.__sig_hit=2"><p>Hi</p>';
    let result = false;

    const live_parses = record_live_document_parses(() => {
      result = has_editor_content(markup);
    });

    expect(result).toBe(true);
    expect(live_parses).toEqual([]);
  });

  it("does not run handlers from signature markup", async () => {
    has_editor_content(
      '<img src="https://example.invalid/y.png" onerror="window.__sig_hit=3" onload="window.__sig_hit=4">',
    );

    await new Promise((resolve) => setTimeout(resolve, 20));

    expect((window as unknown as { __sig_hit?: number }).__sig_hit).toBe(
      undefined,
    );
  });
});
